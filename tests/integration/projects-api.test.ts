import { createMocks } from 'node-mocks-http';
import handler from '@/app/api/projects/route';
import { prisma } from '@/lib/prisma';

jest.mock('@/lib/prisma', () => ({
  prisma: {
    project: {
      findMany: jest.fn(),
      create: jest.fn(),
    },
  },
}));

describe('Projects API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/projects should return a list of projects', async () => {
    const projects = [
      { id: '1', name: 'Project 1', startDate: new Date(), endDate: new Date() },
      { id: '2', name: 'Project 2', startDate: new Date(), endDate: new Date() },
    ];
    prisma.project.findMany.mockResolvedValue(projects);

    const { req, res } = createMocks({ method: 'GET' });
    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual(projects);
  });

  test('POST /api/projects should create a new project', async () => {
    const newProject = { id: '3', name: 'New Project', startDate: new Date(), endDate: new Date() };
    prisma.project.create.mockResolvedValue(newProject);

    const { req, res } = createMocks({
      method: 'POST',
      body: {
        name: 'New Project',
        startDate: new Date().toISOString(),
        endDate: new Date().toISOString(),
      },
    });
    await handler(req, res);

    expect(res._getStatusCode()).toBe(201);
    expect(JSON.parse(res._getData())).toEqual(newProject);
  });

  test('POST /api/projects should return 400 if required fields are missing', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {},
    });
    await handler(req, res);

    expect(res._getStatusCode()).toBe(400);
    expect(JSON.parse(res._getData())).toEqual({ error: 'Missing required fields' });
  });
});

import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ProjectsPage } from '@/components/admin/projects-page';

// Mock the project actions
jest.mock('@/lib/admin/project-actions', () => ({
  getProjects: jest.fn(() => Promise.resolve([])),
  createProject: jest.fn((name, startDate, endDate) =>
    Promise.resolve({ id: '1', name, startDate, endDate })
  ),
}));

describe('ProjectsPage Component', () => {
  it('renders without crashing', async () => {
    render(<ProjectsPage />);
    expect(screen.getByText('Projects Management')).toBeInTheDocument();
  });

  it('displays a list of projects', async () => {
    const { getProjects } = require('@/lib/admin/project-actions');
    getProjects.mockResolvedValueOnce([
      { id: '1', name: 'Project 1', startDate: '2023-01-01', endDate: '2023-12-31' },
    ]);

    render(<ProjectsPage />);

    expect(await screen.findByText('Project 1')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('2023-12-31')).toBeInTheDocument();
  });

  it('adds a new project', async () => {
    render(<ProjectsPage />);

    fireEvent.change(screen.getByPlaceholderText('Project Name'), {
      target: { value: 'New Project' },
    });
    fireEvent.change(screen.getByPlaceholderText('Start Date'), {
      target: { value: '2023-01-01' },
    });
    fireEvent.change(screen.getByPlaceholderText('End Date'), {
      target: { value: '2023-12-31' },
    });

    fireEvent.click(screen.getByText('Add Project'));

    expect(await screen.findByText('New Project')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('2023-12-31')).toBeInTheDocument();
  });
});

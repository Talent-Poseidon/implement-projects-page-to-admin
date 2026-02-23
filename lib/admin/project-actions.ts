"use server";

import { prisma } from "@/lib/prisma";

export async function createProject(name: string, startDate: string, endDate: string) {
  return await prisma.project.create({
    data: {
      name,
      startDate,
      endDate,
    },
  });
}

export async function getProjects() {
  return await prisma.project.findMany();
}

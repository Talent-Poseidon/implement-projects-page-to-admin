"use client";

import { useState, useEffect } from "react";
import { Button, TextInput, Table } from "@mantine/core";
import { useRouter } from "next/navigation";
import { createProject, getProjects } from "@/lib/admin/project-actions";

interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [newProject, setNewProject] = useState({ name: "", startDate: "", endDate: "" });
  const router = useRouter();

  useEffect(() => {
    async function fetchProjects() {
      const projects = await getProjects();
      setProjects(projects);
    }
    fetchProjects();
  }, []);

  const handleAddProject = async () => {
    const project = await createProject(newProject.name, newProject.startDate, newProject.endDate);
    setProjects([...projects, project]);
    setNewProject({ name: "", startDate: "", endDate: "" });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Projects Management</h1>
      <div className="mt-4">
        <TextInput
          placeholder="Project Name"
          value={newProject.name}
          onChange={(e) => setNewProject({ ...newProject, name: e.currentTarget.value })}
        />
        <TextInput
          placeholder="Start Date"
          value={newProject.startDate}
          onChange={(e) => setNewProject({ ...newProject, startDate: e.currentTarget.value })}
        />
        <TextInput
          placeholder="End Date"
          value={newProject.endDate}
          onChange={(e) => setNewProject({ ...newProject, endDate: e.currentTarget.value })}
        />
        <Button onClick={handleAddProject}>Add Project</Button>
      </div>
      <Table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Start Date</th>
            <th>End Date</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td>{project.name}</td>
              <td>{project.startDate}</td>
              <td>{project.endDate}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
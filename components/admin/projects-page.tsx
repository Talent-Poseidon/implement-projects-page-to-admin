"use client";

import { useState, useEffect } from "react";
import { Button, TextInput } from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useRouter } from "next/navigation";
import { createProject, getProjects } from "@/lib/admin/project-actions";
import ProjectList from "./project-list";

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
    if (new Date(newProject.startDate) > new Date(newProject.endDate)) {
      alert("End date cannot be before start date.");
      return;
    }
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
        <DatePicker
          placeholder="Start Date"
          value={new Date(newProject.startDate)}
          onChange={(date) => setNewProject({ ...newProject, startDate: date.toISOString() })}
        />
        <DatePicker
          placeholder="End Date"
          value={new Date(newProject.endDate)}
          onChange={(date) => setNewProject({ ...newProject, endDate: date.toISOString() })}
        />
        <Button onClick={handleAddProject}>Add Project</Button>
      </div>
      <ProjectList projects={projects} />
    </div>
  );
}

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ProjectsPage } from "@/components/admin/projects-page";
import { prisma } from "@/lib/prisma";

export default async function AdminProjectsPage() {
  const session = await auth();

  if (!session?.user) redirect("/auth/login");

  // Double check role from DB to be safe
  const user = await prisma.user.findUnique({
      where: { email: session.user.email! },
  });

  if (!user || user.role !== "admin") redirect("/dashboard");

  return (
    <div>
      <ProjectsPage />
    </div>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { logActivity } from "@/lib/activity";

export async function getProjects() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const projects = await Project.find({ ownerId: (session.user as any).id }).sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(projects));
}

export async function createProject(formData: { name: string; description: string; status: string; priority: string; dueDate?: string }) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const project = await Project.create({
    ...formData,
    ownerId: (session.user as any).id,
  });

  await logActivity("created project", formData.name);

  revalidatePath("/projects");
  revalidatePath("/dashboard");
  return JSON.parse(JSON.stringify(project));
}

export async function updateProject(id: string, formData: any) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const project = await Project.findOneAndUpdate(
    { _id: id, ownerId: (session.user as any).id },
    formData,
    { new: true }
  );

  revalidatePath("/projects");
  return JSON.parse(JSON.stringify(project));
}

export async function deleteProject(id: string) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const project = await Project.findOne({ _id: id, ownerId: (session.user as any).id });
  if (project) {
    await logActivity("deleted project", project.name);
    await Project.findOneAndDelete({ _id: id, ownerId: (session.user as any).id });
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard");
  return { success: true };
}

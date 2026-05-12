"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Task from "@/models/Task";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { logActivity } from "@/lib/activity";

export async function getTasks(projectId?: string) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const query = projectId ? { projectId } : {};
  const tasks = await Task.find(query).sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(tasks));
}

export async function createTask(formData: any) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const task = await Task.create(formData);
  await logActivity("created task", formData.title);

  revalidatePath("/tasks");
  revalidatePath("/dashboard");
  revalidatePath(`/projects/${formData.projectId}`);
  return JSON.parse(JSON.stringify(task));
}

export async function updateTask(id: string, formData: any) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const task = await Task.findByIdAndUpdate(id, formData, { new: true });
  
  if (formData.status) {
    await logActivity("updated task status", task.title, `to ${formData.status}`);
  }

  revalidatePath("/tasks");
  revalidatePath("/dashboard");
  return JSON.parse(JSON.stringify(task));
}

export async function deleteTask(id: string) {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const task = await Task.findById(id);
  if (task) {
    await logActivity("deleted task", task.title);
    await Task.findByIdAndDelete(id);
  }

  revalidatePath("/tasks");
  revalidatePath("/dashboard");
  return { success: true };
}

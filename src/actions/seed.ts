"use server";

import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import Task from "@/models/Task";
import Activity from "@/models/Activity";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function seedDummyData() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");
  const userId = (session.user as any).id;

  // Check if data exists
  const projectCount = await Project.countDocuments({ ownerId: userId });
  if (projectCount > 0) return { message: "Data already exists" };

  // Create Projects
  const projects = await Project.insertMany([
    { name: "Marketing Campaign", description: "Q4 Marketing strategy and assets.", status: "Active", priority: "High", ownerId: userId },
    { name: "Mobile App Redesign", description: "Improving UI/UX for the mobile platform.", status: "Active", priority: "Medium", ownerId: userId },
    { name: "Internal Tools", description: "Dashboard for customer support.", status: "Pending", priority: "Low", ownerId: userId }
  ]);

  // Create Tasks for each project
  for (const project of projects) {
    await Task.insertMany([
      { title: "Define goals", status: "Completed", priority: "High", projectId: project._id },
      { title: "Review competitors", status: "Todo", priority: "Medium", projectId: project._id },
      { title: "Create initial sketches", status: "In Progress", priority: "High", projectId: project._id },
      { title: "Schedule kickoff meeting", status: "Todo", priority: "Low", projectId: project._id }
    ]);
  }

  // Create Activities
  await Activity.insertMany([
    { userId, userName: session.user.name, action: "created project", target: "Marketing Campaign" },
    { userId, userName: session.user.name, action: "completed task", target: "Define goals" },
    { userId, userName: session.user.name, action: "created project", target: "Mobile App Redesign" }
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/projects");
  revalidatePath("/tasks");
  revalidatePath("/analytics");

  return { success: true };
}

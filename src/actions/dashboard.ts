"use server";

import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import Task from "@/models/Task";
import Activity from "@/models/Activity";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getDashboardStats() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const totalProjects = await Project.countDocuments();
  const totalTasks = await Task.countDocuments();
  const completedTasks = await Task.countDocuments({ status: "Completed" });
  const pendingTasks = await Task.countDocuments({ status: { $ne: "Completed" } });

  const productivity = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalProjects,
    totalTasks,
    completedTasks,
    pendingTasks,
    productivity
  };
}

export async function getDetailedAnalytics() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const priorityCounts = await Task.aggregate([
    { $group: { _id: "$priority", count: { $sum: 1 } } }
  ]);

  const statusCounts = await Task.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  const priorityData = [
    { name: "High", value: priorityCounts.find(p => p._id === "High")?.count || 0, color: "hsl(var(--destructive))" },
    { name: "Medium", value: priorityCounts.find(p => p._id === "Medium")?.count || 0, color: "hsl(var(--primary))" },
    { name: "Low", value: priorityCounts.find(p => p._id === "Low")?.count || 0, color: "hsl(var(--muted-foreground))" },
  ];

  return {
    priorityData,
    statusCounts
  };
}

export async function getRecentActivities() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const activities = await Activity.find({})
    .sort({ createdAt: -1 })
    .limit(5);
  
  return JSON.parse(JSON.stringify(activities));
}

export async function getAIInsights() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const overdueTasks = await Task.countDocuments({
    status: { $ne: "Completed" },
    priority: "High"
  });

  const insights = [];

  if (overdueTasks > 0) {
    insights.push({
      title: "Optimize your workflow",
      description: `You have ${overdueTasks} high-priority tasks pending. Consider tackling them first thing today.`,
      icon: "Zap",
      color: "text-yellow-500"
    });
  } else {
    insights.push({
      title: "Workflow looking great",
      description: "No high-priority tasks are pending. Great job staying on top of your work!",
      icon: "CheckCircle",
      color: "text-green-500"
    });
  }

  const activeProjects = await Project.countDocuments({ status: "Active" });
  if (activeProjects > 3) {
    insights.push({
      title: "Team capacity reached",
      description: "Multiple active projects detected. Team workload is at 85%. Avoid starting new projects this week.",
      icon: "AlertCircle",
      color: "text-red-500"
    });
  } else {
    insights.push({
      title: "Capacity available",
      description: "The team has available bandwidth for new tasks or projects.",
      icon: "TrendingUp",
      color: "text-blue-500"
    });
  }

  return insights;
}

export async function getWeeklyActivity() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    last7Days.push(d);
  }

  const activityData = await Promise.all(last7Days.map(async (date) => {
    const nextDay = new Date(date);
    nextDay.setDate(date.getDate() + 1);

    const count = await Task.countDocuments({
      status: "Completed",
      updatedAt: { $gte: date, $lt: nextDay }
    });

    return {
      name: date.toLocaleDateString('en-US', { weekday: 'short' }),
      tasks: count
    };
  }));

  return activityData;
}

export async function getCompletionTrends() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const last6Weeks = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - (i * 7));
    last6Weeks.push(d);
  }

  const trendData = await Promise.all(last6Weeks.map(async (date, index) => {
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    const completed = await Task.countDocuments({
      status: "Completed",
      updatedAt: { $gte: weekStart, $lt: weekEnd }
    });

    const pending = await Task.countDocuments({
      status: { $ne: "Completed" },
      createdAt: { $lt: weekEnd }
    });

    return {
      name: `Week ${6 - index}`,
      completed,
      pending
    };
  }));

  return trendData.reverse();
}

export async function getAvgCompletionTime() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const completedTasks = await Task.find({ 
    status: "Completed",
    createdAt: { $exists: true },
    updatedAt: { $exists: true }
  });

  if (completedTasks.length === 0) return "0 Days";

  let totalMs = 0;
  completedTasks.forEach(task => {
    const start = new Date(task.createdAt).getTime();
    const end = new Date(task.updatedAt).getTime();
    totalMs += (end - start);
  });

  const avgMs = totalMs / completedTasks.length;
  const avgDays = (avgMs / (1000 * 60 * 60 * 24)).toFixed(1);

  return `${avgDays} Days`;
}

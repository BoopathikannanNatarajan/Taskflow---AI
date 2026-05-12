"use client";

import React from "react";
import { 
  Briefcase, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  AlertCircle,
  Zap
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";

import { createTask, getTasks } from "@/actions/task";
import { getProjects } from "@/actions/project";
import { getDashboardStats, getRecentActivities, getAIInsights, getWeeklyActivity } from "@/actions/dashboard";
import { seedDummyData } from "@/actions/seed";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import * as Icons from "lucide-react";

export default function DashboardPage() {
  const [projects, setProjects] = React.useState<any[]>([]);
  const [activities, setActivities] = React.useState<any[]>([]);
  const [insights, setInsights] = React.useState<any[]>([]);
  const [chartData, setChartData] = React.useState<any[]>([]);
  const [stats, setStats] = React.useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    productivity: 0
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const fetchData = async () => {
    try {
      const [projData, statsData, activityData, insightData, weeklyData] = await Promise.all([
        getProjects(),
        getDashboardStats(),
        getRecentActivities(),
        getAIInsights(),
        getWeeklyActivity()
      ]);
      setProjects(projData);
      setStats(statsData);
      setActivities(activityData);
      setInsights(insightData);
      setChartData(weeklyData);
    } catch (error) {
      console.error("Failed to fetch dashboard data");
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleSeed = async () => {
    try {
      const res = await seedDummyData();
      if (res.success) {
        toast.success("Sample data seeded!");
        fetchData();
      } else {
        toast.info(res.message);
      }
    } catch (error) {
      toast.error("Failed to seed data");
    }
  };

  const handleQuickAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      projectId: formData.get("projectId") as string,
      status: "Todo",
      priority: formData.get("priority") || "Medium",
    };

    try {
      if (!data.projectId || data.projectId === "Select project") {
        toast.error("Please select a project");
        return;
      }
      await createTask(data);
      toast.success("Task created successfully!");
      (e.target as HTMLFormElement).reset();
      
      // Refresh all data
      const [newStats, newActivity, newInsights, newChart] = await Promise.all([
        getDashboardStats(),
        getRecentActivities(),
        getAIInsights(),
        getWeeklyActivity()
      ]);
      setStats(newStats);
      setActivities(newActivity);
      setInsights(newInsights);
      setChartData(newChart);
    } catch (error) {
      toast.error("Failed to create task");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your projects.</p>
        </div>
        <Button variant="outline" onClick={handleSeed}>
          Seed Sample Data
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Projects", value: stats.totalProjects, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Total Tasks", value: stats.totalTasks, icon: CheckSquare, color: "text-purple-500", bg: "bg-purple-500/10" },
          { label: "Completed", value: stats.completedTasks, icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
          { label: "Pending", value: stats.pendingTasks, icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card hover:shadow-2xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                Current active items
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Main Chart */}
        <Card className="col-span-4 glass-card">
          <CardHeader>
            <CardTitle>Productivity Overview</CardTitle>
            <CardDescription>Daily task completion rate over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" opacity={0.1} />
                  <XAxis 
                    dataKey="name" 
                    stroke="currentColor" 
                    opacity={0.5} 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="currentColor" 
                    opacity={0.5} 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--primary)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="tasks" 
                    stroke="var(--primary)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorTasks)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AI Suggestions Card */}
        <Card className="col-span-3 glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Icons.Sparkles className="h-5 w-5 text-primary" />
              AI Insights
            </CardTitle>
            <CardDescription>Smart suggestions based on your recent activity.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {insights.map((insight, i) => {
              const IconComponent = (Icons as any)[insight.icon] || Icons.HelpCircle;
              return (
                <div key={i} className="p-4 rounded-xl bg-muted/50 border border-primary/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <IconComponent className={`h-4 w-4 ${insight.color}`} />
                    <span className="text-sm font-semibold">{insight.title}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              );
            })}
            <div className="pt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium">Productivity Rate</span>
                <span className="text-muted-foreground">{stats.productivity}%</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${stats.productivity}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Track the latest changes in your workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {activities.length === 0 ? (
                <p className="text-center py-10 text-muted-foreground italic">No recent activity.</p>
              ) : (
                activities.map((activity) => (
                  <div key={activity._id} className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <CheckSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        <span className="text-primary font-bold">{activity.userName}</span> {activity.action} <span className="underline decoration-primary/30">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Quick Add</CardTitle>
            <CardDescription>Create a new task instantly.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleQuickAdd} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Task Title</label>
                <Input 
                  name="title"
                  type="text" 
                  placeholder="What needs to be done?" 
                  required
                  className="bg-muted border-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Project</label>
                <select 
                  name="projectId"
                  required
                  className="w-full bg-muted border-none rounded-lg px-3 py-2 text-sm focus:ring-1 ring-primary outline-none appearance-none"
                >
                  <option>Select project</option>
                  {projects.map((p) => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create Task"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

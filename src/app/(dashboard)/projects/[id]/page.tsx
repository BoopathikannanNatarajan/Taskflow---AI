"use client";

import React from "react";
import { useParams } from "next/navigation";
import { 
  Plus, 
  Calendar, 
  Flag, 
  CheckCircle2, 
  Circle,
  MoreVertical,
  ArrowLeft
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription 
} from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getTasks, createTask, updateTask } from "@/actions/task";
import { toast } from "sonner";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const [tasks, setTasks] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchTasks = async () => {
    try {
      const data = await getTasks(id as string);
      setTasks(data);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchTasks();
  }, [id]);

  const handleCreateTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      priority: formData.get("priority") as string,
      projectId: id,
    };

    try {
      await createTask(data);
      toast.success("Task added!");
      fetchTasks();
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast.error("Failed to add task");
    }
  };

  const handleToggle = async (task: any) => {
    try {
      const newStatus = task.status === "Completed" ? "Todo" : "Completed";
      await updateTask(task._id, { status: newStatus });
      fetchTasks();
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <Link 
          href="/projects" 
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">Project Details</h1>
          <p className="text-sm text-muted-foreground">ID: {id}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Tasks</CardTitle>
                <CardDescription>Manage tasks specific to this project.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleCreateTask} className="flex gap-2">
                <Input name="title" placeholder="Add a new task..." required className="flex-1" />
                <select name="priority" defaultValue="Medium" className="bg-muted rounded-md px-2 text-sm outline-none">
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <Button type="submit" size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </form>

              <div className="space-y-2 mt-6">
                {loading ? (
                  <p>Loading tasks...</p>
                ) : tasks.length === 0 ? (
                  <p className="text-center py-10 text-muted-foreground italic">No tasks yet for this project.</p>
                ) : (
                  tasks.map((task) => (
                    <div key={task._id} className="flex items-center gap-3 p-3 rounded-lg border bg-background/50 hover:bg-accent transition-colors">
                      <button onClick={() => handleToggle(task)}>
                        {task.status === "Completed" ? (
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                      </button>
                      <span className={task.status === "Completed" ? "line-through opacity-50" : ""}>
                        {task.title}
                      </span>
                      <div className="ml-auto flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px]">{task.priority}</Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Project Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase">Status</p>
                <Badge>Active</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase">Progress</p>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/2 rounded-full" />
                </div>
                <p className="text-[10px] text-right text-muted-foreground">50% Complete</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

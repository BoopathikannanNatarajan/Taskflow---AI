"use client";

import React from "react";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  MoreVertical, 
  Plus, 
  Search,
  Tag,
  AlertTriangle
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { getProjects } from "@/actions/project";
import { createTask, getTasks, updateTask, deleteTask } from "@/actions/task";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function TasksPage() {
  const [tasks, setTasks] = React.useState<any[]>([]);
  const [projects, setProjects] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error("Failed to fetch projects");
    }
  };

  React.useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  const handleCreateTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      projectId: formData.get("projectId") as string,
      priority: formData.get("priority") as string,
      status: "Todo",
    };

    try {
      if (!data.projectId || data.projectId === "Select project") {
        toast.error("Please select a project");
        return;
      }
      await createTask(data);
      toast.success("Task added!");
      setOpen(false);
      fetchTasks();
    } catch (error) {
      toast.error("Failed to add task");
    }
  };

  const handleToggleComplete = async (task: any) => {
    try {
      const newStatus = task.status === "Completed" ? "Todo" : "Completed";
      await updateTask(task._id, { status: newStatus });
      toast.success(`Task marked as ${newStatus}`);
      fetchTasks();
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "High": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "Medium": return <Clock className="h-4 w-4 text-yellow-500" />;
      case "Low": return <Clock className="h-4 w-4 text-green-500" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground">Keep track of your individual items and deadlines.</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={
            <Button className="shadow-lg shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          } />
          <DialogContent className="glass-card sm:max-w-[425px]">
            <form onSubmit={handleCreateTask}>
              <DialogHeader>
                <DialogTitle>Add New Task</DialogTitle>
                <DialogDescription>
                  Create a new task and assign it to a project.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input name="title" placeholder="Task title" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project</label>
                  <select name="projectId" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option>Select project</option>
                    {projects.map(p => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Priority</label>
                  <select name="priority" defaultValue="Medium" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Create Task</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search tasks..." 
            className="pl-9 bg-background/50" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="cursor-pointer hover:bg-accent">All</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent">Todo</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent">In Progress</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent">Completed</Badge>
        </div>
      </div>

      <div className="grid gap-4">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-20 w-full bg-muted animate-pulse rounded-xl" />)
        ) : filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <CheckCircle2 className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No tasks found</h3>
            <p className="text-muted-foreground">You're all caught up or try a different search.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <Card key={task._id} className={cn(
              "group glass-card transition-all hover:translate-x-1 duration-300",
              task.status === "Completed" && "opacity-60"
            )}>
              <CardContent className="p-4 flex items-center gap-4">
                <button 
                  onClick={() => handleToggleComplete(task)}
                  className="shrink-0 hover:text-primary transition-colors"
                >
                  {task.status === "Completed" ? (
                    <CheckCircle2 className="h-6 w-6 text-primary fill-primary/20" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground" />
                  )}
                </button>
                
                <div className="flex-1 min-w-0">
                  <h4 className={cn(
                    "font-semibold truncate",
                    task.status === "Completed" && "line-through"
                  )}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      {getPriorityIcon(task.priority)}
                      {task.priority} Priority
                    </span>
                    {task.tags?.map((tag: string) => (
                      <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit Task</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => deleteTask(task._id).then(fetchTasks)}>
                        Delete Task
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

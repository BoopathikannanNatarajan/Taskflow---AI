"use client";

import React from "react";
import { 
  Users, 
  Mail, 
  MessageSquare, 
  MoreHorizontal,
  Plus,
  Shield,
  Clock
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const members = [
  { name: "Alex Rivera", role: "Product Manager", status: "Active", avatar: "https://i.pravatar.cc/150?u=alex", email: "alex@taskflow.ai" },
  { name: "Sarah Chen", role: "Lead Designer", status: "In Meeting", avatar: "https://i.pravatar.cc/150?u=sarah", email: "sarah@taskflow.ai" },
  { name: "Michael Knight", role: "Senior Developer", status: "Coding", avatar: "https://i.pravatar.cc/150?u=mike", email: "mike@taskflow.ai" },
  { name: "Elena Rodriguez", role: "QA Engineer", status: "Testing", avatar: "https://i.pravatar.cc/150?u=elena", email: "elena@taskflow.ai" },
];

export default function TeamPage() {
  const [open, setOpen] = React.useState(false);

  const handleInvite = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    
    // Mock invitation
    toast.success(`Invitation sent to ${email}`);
    setOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">Team Members</h1>
          <p className="text-muted-foreground">Manage your team and track their availability.</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={
            <Button className="shadow-lg shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" />
              Invite Member
            </Button>
          } />
          <DialogContent className="glass-card sm:max-w-[425px]">
            <form onSubmit={handleInvite}>
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
                <DialogDescription>
                  Send an invitation email to a new team member.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input name="email" type="email" placeholder="colleague@example.com" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Role</label>
                  <select name="role" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="Member">Member</option>
                    <option value="Admin">Admin</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Send Invitation</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {members.map((member, i) => (
          <Card key={i} className="glass-card hover:shadow-2xl transition-all duration-300 group overflow-hidden">
            <div className="h-2 bg-primary/20 group-hover:bg-primary transition-colors" />
            <CardHeader className="text-center pb-2">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <Avatar className="h-20 w-20 border-4 border-background shadow-xl">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-background" />
                </div>
              </div>
              <CardTitle className="text-lg">{member.name}</CardTitle>
              <CardDescription>{member.role}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {member.status}
                </Badge>
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <Button variant="outline" size="icon" className="rounded-full h-9 w-9">
                  <Mail className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full h-9 w-9">
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle>Team Activity</CardTitle>
            <CardDescription>Recent actions from your team members.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {members.map((member, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-bold">{member.name}</span> commented on <span className="text-primary font-medium hover:underline cursor-pointer">"UI Redesign"</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {i + 1} hour ago
                    </p>
                    <div className="mt-2 p-3 rounded-lg bg-muted/50 text-sm italic text-muted-foreground border-l-2 border-primary/30">
                      "The new color palette looks great! Let's proceed with these changes."
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Permissions</CardTitle>
            <CardDescription>Workspace role overview.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Admin</p>
                  <p className="text-xs text-muted-foreground">Full access</p>
                </div>
              </div>
              <Badge>1</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm font-medium">Member</p>
                  <p className="text-xs text-muted-foreground">Standard access</p>
                </div>
              </div>
              <Badge variant="secondary">12</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

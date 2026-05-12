"use client";

import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  BarChart3, 
  Shield 
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navbar */}
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between border-b bg-background/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">TaskFlow AI</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="#about" className="hover:text-primary transition-colors">About</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/register">
            <Button className="shadow-lg shadow-primary/20">Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden px-6">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.05)_0,transparent_70%)]" />
          </div>
          
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 animate-bounce">
              <Zap className="h-4 w-4" />
              <span>Version 2.0 is now live</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight">
              Master Your Workflow with <span className="text-gradient">AI Intelligence</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              TaskFlow AI combines powerful project management with smart productivity insights to help your team achieve more in less time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-lg shadow-xl shadow-primary/20 rounded-full">
                  Start for Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full">
                Watch Demo
              </Button>
            </div>
            
            {/* Social Proof */}
            <div className="pt-12">
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-6">Trusted by 500+ startups</p>
              <div className="flex flex-wrap justify-center gap-8 lg:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Mock Logos */}
                <div className="font-bold text-2xl">VERTEX</div>
                <div className="font-bold text-2xl">QUBIT</div>
                <div className="font-bold text-2xl">NEXUS</div>
                <div className="font-bold text-2xl">ORBIT</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-muted/30 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything you need to scale</h2>
              <p className="text-muted-foreground">Focus on what matters. We'll handle the organization.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Smart Analytics", icon: BarChart3, desc: "Visualize progress with real-time charts and data-driven insights." },
                { title: "Project Focus", icon: CheckCircle2, desc: "Dedicated spaces for every initiative with granular task control." },
                { title: "Enterprise Security", icon: Shield, desc: "Bank-grade encryption and secure authentication for your data." },
              ].map((f, i) => (
                <div key={i} className="p-8 rounded-2xl bg-background border border-border/50 hover:shadow-2xl transition-all duration-300 group">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-bold">TaskFlow AI</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 TaskFlow AI. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

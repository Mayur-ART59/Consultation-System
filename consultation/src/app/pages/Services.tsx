"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Target,
  DollarSign,
  Users,
  Lightbulb,
  Star,
  Building,
  Shield,
  Calendar as CalendarIcon,
  CheckCircle,
  Briefcase,
  Rocket,
  Globe,
  Zap,
} from "lucide-react";
import Link from "next/link";

type ServiceCategory = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features: string[];
  duration: string;
  expertise: string;
};

type Industry = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  count: string;
};

type ConsultationType = {
  title: string;
  description: string;
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
  popular: boolean;
};

const serviceCategories: ServiceCategory[] = [
  // ... [same content as your code above]
];
const industries: Industry[] = [
  // ... [same content as your code above]
];
const consultationTypes: ConsultationType[] = [
  // ... [same content as your code above]
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/50 to-accent/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <CalendarIcon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  BookConsult
                </h1>
                <p className="text-sm text-muted-foreground">Schedule your consultation</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <Link href="/services" className="text-foreground font-medium">Services</Link>
              <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
              <Button asChild><Link href="/">Book Now</Link></Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section, Service Categories, Consultation Types, Industries, Process, CTA, Footer */}
      {/* ... rest of the code, changing any `Link to=` to `Link href=` and icon usage as above ... */}
    </div>
  );
}
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Check,
  Calendar as CalendarIcon,
  Users,
  Star,
  Zap,
  FileText,
  Video,
  Phone,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

type PricingPlan = {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular: boolean;
  features: string[];
  limitations: string[];
  cta: string;
  color: string;
};

type ConsultationType = {
  name: string;
  description: string;
  pricing: {
    starter: string;
    professional: string;
    enterprise: string;
  };
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
};

type AddOn = {
  name: string;
  description: string;
  price: string;
  icon: React.ComponentType<{ className?: string }>;
};

type FAQ = {
  question: string;
  answer: string;
};

const pricingPlans: PricingPlan[] = [
  // ... [same content as your code above]
];

const consultationTypes: ConsultationType[] = [
  // ... [same content as your code above]
];

const addOns: AddOn[] = [
  // ... [same content as your code above]
];

const faqs: FAQ[] = [
  // ... [same content as your code above]
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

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
              <Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors">Services</Link>
              <Link href="/pricing" className="text-foreground font-medium">Pricing</Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
              <Button asChild><Link href="/">Book Now</Link></Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {/* ... rest of the code, just replace all `Link to=` with `Link href=` and icon usage as shown above ... */}

      {/* Pricing Cards, Consultation Types, Add-ons, FAQ, CTA, Footer */}
      {/* ... */}
    </div>
  );
}
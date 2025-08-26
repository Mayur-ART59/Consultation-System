"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  Target,
  Award,
  TrendingUp,
  Clock,
  CheckCircle,
  Star,
  Calendar as CalendarIcon,
  Shield,
  Zap
} from "lucide-react";
import Link from "next/link";
import React from "react";

// Type definitions
type Stat = {
  label: string;
  value: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

type Feature = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

type Value = {
  title: string;
  description: string;
};

const stats: Stat[] = [
  { label: "Consultations", value: "10,000+", icon: Users },
  { label: "Expert Consultants", value: "500+", icon: Award },
  { label: "Client Satisfaction", value: "98%", icon: Star },
  { label: "Success Rate", value: "95%", icon: TrendingUp },
];

const features: Feature[] = [
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book consultations at times that work for your schedule, with easy rescheduling options."
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your conversations and data are protected with enterprise-grade security measures."
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Get immediate confirmation and calendar integration for all your consultation bookings."
  },
  {
    icon: CheckCircle,
    title: "Quality Guaranteed",
    description: "All our consultants are vetted professionals with proven track records of success."
  }
];

const values: Value[] = [
  {
    title: "Excellence",
    description: "We strive for the highest quality in every consultation, ensuring you receive actionable insights and expert guidance."
  },
  {
    title: "Accessibility",
    description: "Professional consultation should be available to everyone. We make expert advice accessible and affordable."
  },
  {
    title: "Innovation",
    description: "We continuously improve our platform with cutting-edge technology to enhance your consultation experience."
  },
  {
    title: "Trust",
    description: "Building lasting relationships through transparency, reliability, and consistently delivering on our promises."
  }
];

export default function About() {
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
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-foreground font-medium">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
              <Button asChild>
                <Link href="/">Book Now</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="secondary" className="mb-4">
              About BookConsult
            </Badge>
            <h1 className="text-5xl font-bold text-foreground mb-6">
              Connecting You with
              <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent block">
                Expert Consultants
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're revolutionizing professional consultation by making expert advice accessible,
              affordable, and available when you need it most. Our platform connects businesses
              and individuals with industry-leading consultants for personalized guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center bg-gradient-to-br from-white to-secondary/50 border-border/50">
                    <CardContent className="p-6">
                      <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                      <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                      <div className="text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Badge variant="secondary" className="mb-4">
                Our Story
              </Badge>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Built by Experts, for Growth
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in 2024, BookConsult was born from the frustration of finding quality
                consultation services. Our founders, having worked in consulting for over a decade,
                recognized the gap between those who need expert advice and those who can provide it.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Today, we've built a platform that eliminates the traditional barriers to
                professional consultation, making it easier than ever to get the expert guidance
                you need to accelerate your business growth and personal development.
              </p>
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary/90">
                <Link href="/">Start Your Journey</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid grid-cols-2 gap-4"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <Card className="p-4 bg-gradient-to-br from-white to-secondary/30 border-border/50">
                      <Icon className="w-8 h-8 text-primary mb-3" />
                      <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">
              Our Values
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              What Drives Us Forward
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values shape everything we do, from the consultants we work with
              to the technology we build.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-white/80 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="p-12">
                <h2 className="text-4xl font-bold text-foreground mb-6">
                  Ready to Get Expert Guidance?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join thousands of satisfied clients who have accelerated their growth
                  with our expert consultation services.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary/90">
                    <Link href="/">Book Consultation</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/contact">Get in Touch</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 BookConsult. Professional consultation scheduling made simple.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
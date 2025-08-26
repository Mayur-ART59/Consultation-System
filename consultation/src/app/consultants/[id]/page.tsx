import { notFound } from "next/navigation";
import Navbar from "../../pages/Navbar";
import ConsultantProfile from "../ConsultantProfile";

// Mock data - in a real app, this would come from an API or database
const CONSULTANTS_DATA = [
  { id: "1", name: "Dr. Sarah Johnson", title: "Business Strategy", rating: 4.9, reviews: 127, city: "New York", state: "NY", hourly: 150, status: "Available", initials: "DSJ", blurb: "Expert in business strategy and digital transformation with Fortune 500 companies." },
  { id: "2", name: "David Kim", title: "Financial Planning", rating: 4.9, reviews: 203, city: "Chicago", state: "IL", hourly: 200, status: "Available", avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop", blurb: "Certified financial planner with extensive experience in investment strategies, retirement planning, and risk management." },
  { id: "3", name: "Maria García", title: "Product Management", rating: 4.9, reviews: 118, city: "Seattle", state: "WA", hourly: 160, status: "Available", avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop", blurb: "Senior product manager with experience at leading tech companies. Expert in product strategy and growth." },
  { id: "4", name: "Michael Chen", title: "Technology Consulting", rating: 4.8, reviews: 89, city: "San Francisco", state: "CA", hourly: 180, status: "Available", avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=256&auto=format&fit=crop", blurb: "Senior technology consultant with expertise in cloud architecture, AI implementation, and digital platforms." },
  { id: "5", name: "Lisa Thompson", title: "HR & Leadership", rating: 4.8, reviews: 94, city: "Austin", state: "TX", hourly: 130, status: "Available", initials: "LT", blurb: "Human resources expert focused on leadership development, organizational culture, and change management." },
  { id: "6", name: "Dr. Emily Rodriguez", title: "Marketing Strategy", rating: 4.7, reviews: 156, city: "Los Angeles", state: "CA", hourly: 120, status: "Busy", avatarUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop", blurb: "Digital marketing strategist specializing in brand development, growth marketing, and customer acquisition." },
  { id: "7", name: "Robert Taylor", title: "Sales & Growth", rating: 4.7, reviews: 145, city: "Miami", state: "FL", hourly: 140, status: "Busy", avatarUrl: "https://images.unsplash.com/photo-1546525848-3ce03ca516f6?q=80&w=256&auto=format&fit=crop", blurb: "Sales optimization expert specializing in revenue growth, customer retention strategies, and pipeline design." },
  { id: "8", name: "Dr. James Wilson", title: "Legal Consulting", rating: 4.6, reviews: 71, city: "Boston", state: "MA", hourly: 250, status: "Offline", avatarUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop", blurb: "Corporate lawyer specializing in business law, intellectual property, and compliance." },
] ; // optional: helps TS validate shape

export default async function ConsultantProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // Next.js 15 “sync dynamic APIs”
  const consultant = CONSULTANTS_DATA.find((c) => c.id === id);
  if (!consultant) notFound();

  return (
    <>
      <Navbar />
      <ConsultantProfile />
    </>
  );
}

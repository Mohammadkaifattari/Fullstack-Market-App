"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Megaphone,
  BarChart3,
  Users,
  CalendarDays,
  Mail,
  Sparkles,
  Settings,
  CreditCard,
  ShoppingBag
} from "lucide-react";

const sidebarLinks = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/dashboard/products", icon: ShoppingBag },
  { name: "Campaigns", href: "/dashboard/campaigns", icon: Megaphone },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Leads/CRM", href: "/dashboard/leads", icon: Users },
  { name: "Social Scheduler", href: "/dashboard/scheduler", icon: CalendarDays },
  { name: "Email Marketing", href: "/dashboard/email", icon: Mail },
  { name: "AI Insights", href: "/dashboard/insights", icon: Sparkles },
];

const bottomLinks = [
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
  { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-col w-64 bg-card border-r h-full fixed left-0 top-0 pt-16">
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Menu
        </p>
        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          const isActive = link.href === '/dashboard' 
            ? pathname === '/dashboard' 
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t space-y-1">
        {bottomLinks.map((link) => {
          const Icon = link.icon;
          const isActive = link.href === '/dashboard' 
            ? pathname === '/dashboard' 
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

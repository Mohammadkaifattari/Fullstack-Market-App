import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Zap, Globe, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px] pointer-events-none" />
      
      <div className="z-10 text-center max-w-4xl px-4 space-y-8 animate-in slide-in-from-bottom-8 duration-700">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/80 border border-border backdrop-blur-sm text-sm font-medium mb-4">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
          Introducing MarketAI 2.0
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/70">
          Supercharge your <br className="hidden md:block" /> marketing campaigns.
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          The all-in-one AI-powered dashboard for modern marketers. Track, analyze, and optimize your entire funnel in one beautiful workspace.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/dashboard">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 h-12 px-8">
              Go to Dashboard
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <Link href="/register">
            <Button size="lg" variant="outline" className="rounded-full h-12 px-8 glass hover:bg-accent">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </div>

      <div className="z-10 mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl px-4 w-full animate-in fade-in duration-1000 delay-300">
        <div className="glass-card p-6 rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500">
            <BarChart3 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Real-time Analytics</h3>
          <p className="text-muted-foreground text-sm">Monitor your campaign performance with beautiful, responsive charts and live data.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">AI Insights</h3>
          <p className="text-muted-foreground text-sm">Get automated recommendations to improve CTR, reduce CPC, and boost conversions.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4 text-orange-500">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Multi-channel</h3>
          <p className="text-muted-foreground text-sm">Manage SEO, social media, and paid ads all from a single, unified interface.</p>
        </div>
      </div>
    </div>
  );
}

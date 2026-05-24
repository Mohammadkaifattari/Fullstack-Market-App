"use client";

import { useEffect, useState } from "react";
import { fetchAiInsights } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, TrendingUp, Clock, Search, AlertCircle } from "lucide-react";

export default function InsightsPage() {
  const [insights, setInsights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchAiInsights();
        setInsights(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'optimization': return <TrendingUp className="w-5 h-5 text-blue-500" />;
      case 'audience': return <Search className="w-5 h-5 text-purple-500" />;
      case 'timing': return <Clock className="w-5 h-5 text-orange-500" />;
      case 'seo': return <AlertCircle className="w-5 h-5 text-green-500" />;
      default: return <Sparkles className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-primary/10 rounded-xl">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Insights</h1>
          <p className="text-muted-foreground mt-1">Smart recommendations to improve your marketing performance.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {loading ? (
          Array.from({length: 4}).map((_, i) => (
            <Card key={i} className="glass-card animate-pulse h-32"></Card>
          ))
        ) : (
          insights.map((insight) => (
            <Card key={insight.id} className="glass-card overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
              <CardHeader className="pb-2 flex flex-row items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  insight.type === 'optimization' ? 'bg-blue-500/10' :
                  insight.type === 'audience' ? 'bg-purple-500/10' :
                  insight.type === 'timing' ? 'bg-orange-500/10' :
                  'bg-green-500/10'
                }`}>
                  {getIcon(insight.type)}
                </div>
                <div>
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                  <span className={`text-[10px] uppercase font-bold tracking-wider ${
                    insight.impact === 'high' ? 'text-red-500' :
                    insight.impact === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                  }`}>
                    {insight.impact} impact
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{insight.description}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

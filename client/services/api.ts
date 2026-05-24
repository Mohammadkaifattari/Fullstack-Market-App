// Using mock data directly so you don't need to run the backend server

export async function fetchAnalytics() {
  return {
    overview: {
      revenue: 125000,
      activeCampaigns: 12,
      conversionRate: 3.4,
      traffic: 450000,
      revenueGrowth: 14.5,
      trafficGrowth: 8.2
    },
    traffic: [
      { name: "Jan", visitors: 30000 },
      { name: "Feb", visitors: 35000 },
      { name: "Mar", visitors: 40000 },
      { name: "Apr", visitors: 48000 },
      { name: "May", visitors: 55000 },
      { name: "Jun", visitors: 62000 }
    ],
    revenue: [
      { name: "Jan", amount: 10000 },
      { name: "Feb", amount: 12000 },
      { name: "Mar", amount: 18000 },
      { name: "Apr", amount: 22000 },
      { name: "May", amount: 28000 },
      { name: "Jun", amount: 35000 }
    ],
    ctr: [
      { name: "Jan", rate: 2.1 },
      { name: "Feb", rate: 2.3 },
      { name: "Mar", rate: 2.8 },
      { name: "Apr", rate: 3.0 },
      { name: "May", rate: 3.5 },
      { name: "Jun", rate: 4.1 }
    ]
  };
}

export async function fetchCampaigns() {
  return [
    {
      id: "c1",
      name: "Summer Sale 2026",
      status: "active",
      budget: 5000,
      spent: 2400,
      conversions: 150,
      startDate: "2026-05-01",
      endDate: "2026-06-30"
    },
    {
      id: "c2",
      name: "Retargeting Q2",
      status: "paused",
      budget: 2000,
      spent: 1800,
      conversions: 85,
      startDate: "2026-04-01",
      endDate: "2026-06-30"
    },
    {
      id: "c3",
      name: "New Product Launch",
      status: "draft",
      budget: 10000,
      spent: 0,
      conversions: 0,
      startDate: "2026-07-01",
      endDate: "2026-08-31"
    },
    {
      id: "c4",
      name: "Black Friday Pre-sale",
      status: "active",
      budget: 15000,
      spent: 8500,
      conversions: 420,
      startDate: "2026-10-15",
      endDate: "2026-11-20"
    }
  ];
}

export async function fetchLeads() {
  return [
    {
      id: "l1",
      name: "Sarah Jenkins",
      email: "sarah.j@example.com",
      company: "TechFlow Inc.",
      status: "Hot",
      source: "Organic Search",
      lastContact: "2026-05-20"
    },
    {
      id: "l2",
      name: "Michael Chen",
      email: "m.chen@startup.io",
      company: "Startup.io",
      status: "Warm",
      source: "Social Media",
      lastContact: "2026-05-18"
    },
    {
      id: "l3",
      name: "Emma Watson",
      email: "emma@designco.com",
      company: "Design Co.",
      status: "Cold",
      source: "Referral",
      lastContact: "2026-05-10"
    },
    {
      id: "l4",
      name: "David Miller",
      email: "david.m@enterprise.net",
      company: "Enterprise Net",
      status: "Customer",
      source: "Direct",
      lastContact: "2026-05-21"
    }
  ];
}

export async function fetchAiInsights() {
  return [
    {
      id: "ai1",
      type: "optimization",
      title: "Campaign Optimization",
      description: "Increase budget for 'Summer Sale 2026' as it has a high conversion rate compared to others.",
      impact: "high"
    },
    {
      id: "ai2",
      type: "audience",
      title: "Audience Suggestion",
      description: "Target more users in the 25-34 age demographic for the 'New Product Launch'.",
      impact: "medium"
    },
    {
      id: "ai3",
      type: "timing",
      title: "Best Posting Time",
      description: "Schedule social posts between 10 AM and 12 PM EST for maximum engagement.",
      impact: "high"
    },
    {
      id: "ai4",
      type: "seo",
      title: "SEO Recommendation",
      description: "Add meta descriptions to 5 recently created blog posts to improve click-through rates.",
      impact: "low"
    }
  ];
}

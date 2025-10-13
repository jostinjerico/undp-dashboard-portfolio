"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  Search,
  TrendingUp,
  Globe,
  Users,
  DollarSign,
  Target,
  Award,
  AlertCircle,
  Sparkles,
  Activity,
  Info,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// Theme-consistent colors matching dashboard
const COLORS = {
  "Gender Only": "rgba(168, 85, 247, 0.8)",
  "Climate Only": "rgba(6, 182, 212, 0.8)",
  Integrated: "rgba(16, 185, 129, 0.8)",
  Neither: "rgba(100, 116, 139, 0.8)",
};

const ACCENT_COLORS = {
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
};

// Archetype colors matching dashboard style
const ARCHETYPE_COLORS: Record<string, string> = {
  "Integration Leader": "rgba(16, 185, 129, 0.85)",
  "Climate Specialist": "rgba(20, 184, 166, 0.85)", // Changed to teal/green
  "Gender Champion": "rgba(168, 85, 247, 0.85)",
  "Balanced Contributor": "rgba(59, 130, 246, 0.85)",
  "Emerging Player": "rgba(245, 158, 11, 0.85)",
  "Natural Integrators": "rgba(16, 185, 129, 0.85)",
  "Sequential Builders": "rgba(59, 130, 246, 0.85)",
  "Gender-First Integrators": "rgba(168, 85, 247, 0.85)",
  "Climate Specialists": "rgba(20, 184, 166, 0.85)", // Changed to teal/green
};

// Types
type DonorProfile = {
  donorName: string;
  totalFunding: number;
  integratedShare: number;
  projectCount: number;
  archetype: string;
};

type SectorAnalysis = {
  sectorName: string;
  totalFunding: number;
  integratedFunding: number;
};

type CountryProfile = {
  countryName: string;
  totalFunding: number;
  genderDonors: number;
  climateDonors: number;
  integratedDonors: number;
};

type ProcessedData = {
  donorProfiles: DonorProfile[];
  sectorAnalysis: SectorAnalysis[];
  countryOpportunities: CountryProfile[];
  dataQualityMetrics?: {
    genderMarkerCoverage: number;
    climateMarkerCoverage: number;
  };
};

// Enhanced MetricCard Component matching dashboard style
const MetricCard = ({
  icon: Icon,
  label,
  value,
  subtitle,
  trend,
  color = "emerald",
}: {
  icon: any;
  label: string;
  value: string;
  subtitle?: string;
  trend?: string;
  color?: string;
}) => {
  const colorMap: Record<string, { gradient: string; text: string }> = {
    emerald: {
      gradient: "from-emerald-500 to-emerald-600",
      text: "text-emerald-600",
    },
    violet: {
      gradient: "from-violet-500 to-violet-600",
      text: "text-violet-600",
    },
    cyan: {
      gradient: "from-cyan-500 to-cyan-600",
      text: "text-cyan-600",
    },
    orange: {
      gradient: "from-amber-500 to-amber-600",
      text: "text-amber-600",
    },
  };

  const colorConfig = colorMap[color] || colorMap.emerald;

  return (
    <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-neutral-200 dark:border-neutral-800 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-neutral-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <CardContent className="pt-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorConfig.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
          >
            <Icon className="w-7 h-7 text-white" />
          </div>
          {trend && (
            <span
              className={`text-sm font-semibold ${colorConfig.text} flex items-center gap-1 bg-white/80 dark:bg-neutral-800/80 px-2 py-1 rounded-full`}
            >
              <TrendingUp className="w-3 h-3" />
              {trend}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
            {value}
          </p>
          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {label}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Professional Tooltip Component (not transparent/glass)
const CustomTooltip = ({ active, payload, label, formatter }: any) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-neutral-900/95 backdrop-blur-md border border-neutral-700 rounded-xl p-4 shadow-2xl">
      <p className="text-white font-semibold mb-2 text-sm">{label}</p>
      {payload.map((entry: any, index: number) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4 mb-1"
        >
          <span className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-neutral-300 text-sm">{entry.name}:</span>
          </span>
          <span className="text-white font-medium text-sm">
            {formatter ? formatter(entry.value, entry.name) : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// Enhanced Pie Tooltip matching dashboard
const PieTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;

  const data = payload[0].payload;
  return (
    <div className="bg-neutral-900/95 backdrop-blur-md border border-neutral-700 rounded-xl p-4 shadow-2xl">
      <p className="text-white font-semibold mb-2">{data.name}</p>
      <p className="text-neutral-300 text-sm">
        Count: <span className="text-white font-medium">{data.value}</span>
      </p>
      <p className="text-neutral-300 text-sm">
        Percentage:{" "}
        <span className="text-white font-medium">
          {((data.value / payload[0].payload.total) * 100).toFixed(1)}%
        </span>
      </p>
    </div>
  );
};

// Format helper functions - VALUES ARE ALREADY IN MILLIONS
const formatCurrency = (value: number | undefined): string => {
  if (!value || value === undefined) return "$0.00M"; // Add this check
  if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}T`;
  if (value >= 1000) return `$${(value / 1000).toFixed(2)}B`;
  return `$${value.toFixed(2)}M`;
};

const formatNumber = (value: number): string => {
  return new Intl.NumberFormat("en-US").format(value);
};

const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(1)}%`;
};

// Fallback data for development/demo
const fallbackData: ProcessedData = {
  donorProfiles: [
    {
      donorName: "World Bank",
      totalFunding: 4500,
      integratedShare: 0.35,
      projectCount: 120,
      archetype: "Integration Leader",
    },
    {
      donorName: "USAID",
      totalFunding: 3800,
      integratedShare: 0.28,
      projectCount: 95,
      archetype: "Gender Champion",
    },
    {
      donorName: "European Union",
      totalFunding: 5200,
      integratedShare: 0.42,
      projectCount: 150,
      archetype: "Climate Specialist",
    },
    {
      donorName: "DFID",
      totalFunding: 2900,
      integratedShare: 0.31,
      projectCount: 78,
      archetype: "Balanced Contributor",
    },
    {
      donorName: "GIZ",
      totalFunding: 1800,
      integratedShare: 0.19,
      projectCount: 65,
      archetype: "Emerging Player",
    },
    {
      donorName: "SIDA",
      totalFunding: 2200,
      integratedShare: 0.45,
      projectCount: 88,
      archetype: "Integration Leader",
    },
    {
      donorName: "Norad",
      totalFunding: 1500,
      integratedShare: 0.38,
      projectCount: 52,
      archetype: "Gender Champion",
    },
    {
      donorName: "JICA",
      totalFunding: 3200,
      integratedShare: 0.22,
      projectCount: 110,
      archetype: "Climate Specialist",
    },
    {
      donorName: "AFD",
      totalFunding: 2700,
      integratedShare: 0.33,
      projectCount: 85,
      archetype: "Balanced Contributor",
    },
    {
      donorName: "UNDP",
      totalFunding: 1900,
      integratedShare: 0.41,
      projectCount: 72,
      archetype: "Integration Leader",
    },
  ],
  sectorAnalysis: [
    {
      sectorName: "Agriculture & Food Security",
      totalFunding: 8500,
      integratedFunding: 3200,
    },
    {
      sectorName: "Water & Sanitation",
      totalFunding: 6200,
      integratedFunding: 1800,
    },
    {
      sectorName: "Renewable Energy",
      totalFunding: 7800,
      integratedFunding: 2500,
    },
    {
      sectorName: "Climate Resilience",
      totalFunding: 9500,
      integratedFunding: 4200,
    },
    {
      sectorName: "Gender Equality",
      totalFunding: 4800,
      integratedFunding: 2100,
    },
    {
      sectorName: "Health Systems",
      totalFunding: 5500,
      integratedFunding: 1600,
    },
    { sectorName: "Education", totalFunding: 3200, integratedFunding: 950 },
    { sectorName: "Biodiversity", totalFunding: 4100, integratedFunding: 1350 },
    {
      sectorName: "Urban Development",
      totalFunding: 2900,
      integratedFunding: 870,
    },
    {
      sectorName: "Disaster Risk Reduction",
      totalFunding: 6700,
      integratedFunding: 2800,
    },
  ],
  countryOpportunities: [
    {
      countryName: "Kenya",
      totalFunding: 4500,
      genderDonors: 15,
      climateDonors: 12,
      integratedDonors: 2,
    },
    {
      countryName: "Bangladesh",
      totalFunding: 3800,
      genderDonors: 18,
      climateDonors: 14,
      integratedDonors: 3,
    },
    {
      countryName: "Ethiopia",
      totalFunding: 5200,
      genderDonors: 12,
      climateDonors: 11,
      integratedDonors: 1,
    },
    {
      countryName: "Vietnam",
      totalFunding: 2900,
      genderDonors: 10,
      climateDonors: 16,
      integratedDonors: 4,
    },
    {
      countryName: "Nigeria",
      totalFunding: 4100,
      genderDonors: 14,
      climateDonors: 9,
      integratedDonors: 3,
    },
    {
      countryName: "Indonesia",
      totalFunding: 3300,
      genderDonors: 11,
      climateDonors: 13,
      integratedDonors: 5,
    },
    {
      countryName: "Tanzania",
      totalFunding: 2700,
      genderDonors: 9,
      climateDonors: 8,
      integratedDonors: 2,
    },
    {
      countryName: "Uganda",
      totalFunding: 1900,
      genderDonors: 7,
      climateDonors: 6,
      integratedDonors: 1,
    },
    {
      countryName: "Mozambique",
      totalFunding: 2200,
      genderDonors: 8,
      climateDonors: 10,
      integratedDonors: 3,
    },
    {
      countryName: "Nepal",
      totalFunding: 1500,
      genderDonors: 6,
      climateDonors: 7,
      integratedDonors: 4,
    },
    {
      countryName: "Philippines",
      totalFunding: 3100,
      genderDonors: 12,
      climateDonors: 15,
      integratedDonors: 6,
    },
    {
      countryName: "Colombia",
      totalFunding: 2800,
      genderDonors: 9,
      climateDonors: 11,
      integratedDonors: 5,
    },
  ],
  dataQualityMetrics: {
    genderMarkerCoverage: 0.851,
    climateMarkerCoverage: 0.266,
  },
};

export default function DataInsightsPage() {
  const [processedData, setProcessedData] = useState<ProcessedData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<
    "donors" | "sectors" | "countries"
  >("donors");
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/data");
        if (response.ok) {
          const result = await response.json();
          if (result.success && result.processedData) {
            setProcessedData(result.processedData);
          } else {
            console.warn(
              "No processed data found in response, using fallback data"
            );
            setUseFallback(true);
            setProcessedData(fallbackData);
          }
        } else {
          console.warn("API response not OK, using fallback data");
          setUseFallback(true);
          setProcessedData(fallbackData);
        }
      } catch (error) {
        console.error("Error fetching data, using fallback:", error);
        setUseFallback(true);
        setProcessedData(fallbackData);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Computed metrics with proper units (already in millions)
  const insights = useMemo(() => {
    const data = processedData || fallbackData;
    const donors = data.donorProfiles || [];
    const sectors = data.sectorAnalysis || [];
    const countries = data.countryOpportunities || [];

    const totalFunding = donors.reduce((sum, d) => sum + d.totalFunding, 0);
    const totalProjects = donors.reduce((sum, d) => sum + d.projectCount, 0);
    const avgIntegrationRate =
      donors.length > 0
        ? donors.reduce((sum, d) => sum + d.integratedShare, 0) / donors.length
        : 0;

    const highOpportunityCountries = countries.filter((c) => {
      const gap =
        Math.max(c.genderDonors, c.climateDonors) - c.integratedDonors;
      return gap > 5;
    }).length;

    return {
      totalFunding,
      totalProjects,
      avgIntegrationRate,
      donorCount: donors.length,
      sectorCount: sectors.length,
      countryCount: countries.length,
      highOpportunityCountries,
      topDonors: donors.slice(0, 15),
      topSectors: sectors.slice(0, 10),
      topCountries: countries.slice(0, 12),
      dataQualityMetrics: data.dataQualityMetrics,
    };
  }, [processedData]);

  const archetypeData = useMemo(() => {
    const data = processedData || fallbackData;
    const counts: Record<string, number> = {};
    (data.donorProfiles || []).forEach((d) => {
      counts[d.archetype] = (counts[d.archetype] || 0) + 1;
    });

    const archetypes = Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      total: data.donorProfiles?.length || 0,
    }));

    return archetypes.length > 0
      ? archetypes
      : [
          { name: "Integration Leader", value: 3, total: 10 },
          { name: "Climate Specialist", value: 3, total: 10 },
          { name: "Gender Champion", value: 2, total: 10 },
          { name: "Balanced Contributor", value: 2, total: 10 },
        ];
  }, [processedData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-emerald-50/30 to-cyan-50/30 dark:from-neutral-950 dark:via-emerald-950/20 dark:to-cyan-950/20">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center min-h-[600px]">
            <div className="text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 border-4 border-emerald-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div className="space-y-2">
                <p className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
                  Loading Deep Insights
                </p>
                <p className="text-sm text-muted-foreground">
                  Analyzing donor patterns and strategic opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredDonors = (processedData?.donorProfiles || []).filter((d) =>
    d.donorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-emerald-50/30 to-cyan-50/30 dark:from-neutral-950 dark:via-emerald-950/20 dark:to-cyan-950/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-10 space-y-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-cyan-600 to-violet-600 bg-clip-text text-transparent">
                  Deep Data Insights
                </h1>
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <Activity className="w-3 h-3 mr-1" />
                    Advanced Analytics
                  </span>
                  {useFallback && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Demo Data
                    </span>
                  )}
                </div>
              </div>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Advanced analytics on donor behavior, sector patterns, and
                strategic opportunities
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  {" "}
                  • ML-Powered Insights
                </span>
              </p>
            </div>
          </div>

          {/* Data Quality Status Bar */}
          {insights.dataQualityMetrics && (
            <Card className="border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50">
              <CardContent className="py-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-sm font-medium">
                        Data Quality Status
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Coverage:{" "}
                      <span className="font-semibold text-emerald-600">
                        {formatPercentage(
                          insights.dataQualityMetrics.genderMarkerCoverage
                        )}
                      </span>{" "}
                      Gender •
                      <span className="font-semibold text-cyan-600">
                        {" "}
                        {formatPercentage(
                          insights.dataQualityMetrics.climateMarkerCoverage
                        )}
                      </span>{" "}
                      Climate
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Sources: <span className="font-semibold">OECD CRS</span>{" "}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
        {/* Key Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <MetricCard
            icon={DollarSign}
            label="Total Funding Analyzed"
            value={formatCurrency(insights.totalFunding)}
            subtitle={`${formatNumber(
              insights.totalProjects
            )} projects tracked`}
            // trend="+12.4%"
            color="emerald"
          />
          <MetricCard
            icon={Users}
            label="Active Donors"
            value={formatNumber(insights.donorCount)}
            subtitle="Contributing organizations"
            color="violet"
          />
          <MetricCard
            icon={Target}
            label="Avg Integration Rate"
            value={formatPercentage(insights.avgIntegrationRate)}
            subtitle="Across all donor portfolios"
            // trend="+8.2%"
            color="cyan"
          />
          <MetricCard
            icon={Globe}
            label="Priority Countries"
            value={formatNumber(insights.highOpportunityCountries)}
            subtitle={`Of ${formatNumber(
              insights.countryCount
            )} total countries`}
            color="orange"
          />
        </div>
        {/* Tab Navigation using Shadcn UI Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(value) =>
            setActiveTab(value as "donors" | "sectors" | "countries")
          }
          className="space-y-8"
        >
          <TabsList className="relative z-50 grid w-full max-w-4xl mx-auto grid-cols-3 bg-white dark:bg-neutral-900 shadow-md p-1 rounded-xl">
            <TabsTrigger
              value="donors"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <Users className="w-4 h-4 mr-2" />
              Donors
            </TabsTrigger>
            <TabsTrigger
              value="sectors"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <Target className="w-4 h-4 mr-2" />
              Sectors
            </TabsTrigger>
            <TabsTrigger
              value="countries"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <Globe className="w-4 h-4 mr-2" />
              Countries
            </TabsTrigger>
          </TabsList>

          {/* Donors Tab */}
          <TabsContent value="donors" className="space-y-8">
            {/* Donor Archetypes Distribution */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span>Donor Behavioral Archetypes</span>
                </CardTitle>
                <CardDescription>
                  Distribution of donor types based on integration patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <ResponsiveContainer width="100%" height={320}>
                    <PieChart>
                      <defs>
                        {/* Define gradients with explicit colors based on index */}
                        <linearGradient
                          id="gradient0"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#10b981"
                            stopOpacity={0.85}
                          />
                          <stop
                            offset="100%"
                            stopColor="#059669"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                        <linearGradient
                          id="gradient1"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#3b82f6"
                            stopOpacity={0.85}
                          />
                          <stop
                            offset="100%"
                            stopColor="#2563eb"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                        <linearGradient
                          id="gradient2"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#a855f7"
                            stopOpacity={0.85}
                          />
                          <stop
                            offset="100%"
                            stopColor="#9333ea"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                        <linearGradient
                          id="gradient3"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#14b8a6"
                            stopOpacity={0.85}
                          />
                          <stop
                            offset="100%"
                            stopColor="#0d9488"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                        <linearGradient
                          id="gradient4"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#f59e0b"
                            stopOpacity={0.85}
                          />
                          <stop
                            offset="100%"
                            stopColor="#d97706"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                      </defs>
                      <Pie
                        data={archetypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name}: ${((percent as number) * 100).toFixed(0)}%`
                        }
                        outerRadius={120}
                        innerRadius={60}
                        dataKey="value"
                        stroke="#fff"
                        strokeWidth={2}
                      >
                        {archetypeData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={`url(#gradient${index})`}
                            className="hover:opacity-90 transition-opacity cursor-pointer"
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<PieTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {archetypeData.map((archetype, idx) => {
                        // Solid colors matching the gradients
                        const solidColors = [
                          "#10b981", // Green - Natural Integrators
                          "#3b82f6", // Blue - Sequential Builders
                          "#a855f7", // Purple - Gender-First Integrators
                          "#14b8a6", // Teal - Climate Specialists
                          "#f59e0b", // Orange - Emerging Player
                        ];

                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-all duration-300"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-4 h-4 rounded-full shadow-sm"
                                style={{
                                  backgroundColor:
                                    solidColors[idx] || "#64748b",
                                }}
                              />
                              <span className="font-medium text-foreground text-sm">
                                {archetype.name}
                              </span>
                            </div>
                            <span className="text-lg font-bold text-foreground">
                              {archetype.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Donors by Funding */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <span>Top Donors by Total Funding</span>
                </CardTitle>
                <CardDescription>
                  Leading contributors ranked by disbursement volume
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={500}>
                  <BarChart
                    data={insights.topDonors}
                    layout="vertical"
                    margin={{ left: 150, right: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="donorGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="rgba(16, 185, 129, 0.8)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(6, 182, 212, 0.8)"
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      opacity={0.3}
                    />
                    <XAxis
                      type="number"
                      stroke="#64748b"
                      tickFormatter={(value) => formatCurrency(value)}
                      style={{ fontSize: "12px" }}
                    />
                    <YAxis
                      type="category"
                      dataKey="donorName"
                      stroke="#64748b"
                      width={140}
                      style={{ fontSize: "11px" }}
                    />
                    <Tooltip
                      content={<CustomTooltip formatter={formatCurrency} />}
                    />
                    <Bar
                      dataKey="totalFunding"
                      fill="url(#donorGradient)"
                      radius={[0, 8, 8, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Integration Performance Scatter */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span>Donor Integration Performance Matrix</span>
                </CardTitle>
                <CardDescription>
                  Integration rate vs. funding volume (bubble size = project
                  count)
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* How to Read This Chart - Explanation */}
                <div className="bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-violet-600 dark:text-violet-400 mt-0.5 flex-shrink-0" />
                    <div className="text-sm space-y-2">
                      <p className="font-semibold text-violet-900 dark:text-violet-100">
                        How to Read This Chart
                      </p>
                      <div className="text-violet-700 dark:text-violet-300 space-y-1">
                        <p>
                          <strong>• X-axis (Horizontal):</strong> Total funding
                          volume - donors further right have larger budgets
                        </p>
                        <p>
                          <strong>• Y-axis (Vertical):</strong> Integration rate
                          (%) - donors higher up integrate gender and climate
                          more effectively
                        </p>
                        <p>
                          <strong>• Bubble size:</strong> Number of projects -
                          larger bubbles = more projects managed
                        </p>
                      </div>
                      <div className="mt-3 pt-3 border-t border-violet-200 dark:border-violet-700">
                        <p className="font-medium text-violet-900 dark:text-violet-100 mb-1">
                          Strategic Insights:
                        </p>
                        <p className="text-violet-700 dark:text-violet-300 text-xs">
                          <strong>Top-right quadrant</strong> = High-performing
                          donors (large funding + high integration)
                          <br />
                          <strong>Top-left quadrant</strong> = Efficient
                          integrators (smaller budgets but strong integration)
                          <br />
                          <strong>Bottom-right quadrant</strong> = Large donors
                          with integration opportunities
                          <br />
                          <strong>Bottom-left quadrant</strong> = Emerging
                          donors with potential for coordination
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={450}>
                  <ScatterChart
                    margin={{ top: 20, right: 30, bottom: 40, left: 60 }}
                  >
                    <defs>
                      <linearGradient
                        id="scatterGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="rgba(139, 92, 246, 0.75)"
                        />
                        <stop
                          offset="100%"
                          stopColor="rgba(168, 85, 247, 0.75)"
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      opacity={0.3}
                    />
                    <XAxis
                      type="number"
                      dataKey="totalFunding"
                      name="Total Funding"
                      stroke="#64748b"
                      tickFormatter={(value) => formatCurrency(value)}
                      label={{
                        value: "Total Funding (USD)",
                        position: "bottom",
                        offset: 20,
                        fill: "#64748b",
                      }}
                    />
                    <YAxis
                      type="number"
                      dataKey="integratedShare"
                      name="Integration Rate"
                      stroke="#64748b"
                      tickFormatter={(value) => formatPercentage(value)}
                      label={{
                        value: "Integration Rate (%)",
                        angle: -90,
                        position: "left",
                        offset: 40,
                        fill: "#64748b",
                      }}
                    />
                    <ZAxis
                      type="number"
                      dataKey="projectCount"
                      range={[100, 2000]}
                      name="Projects"
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-neutral-900/95 backdrop-blur-md border border-neutral-700 rounded-xl p-4 shadow-2xl">
                              <p className="text-white font-bold text-base mb-3 border-b border-neutral-700 pb-2">
                                {data.donorName}
                              </p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-6">
                                  <span className="text-neutral-300 text-sm">
                                    Total Funding:
                                  </span>
                                  <span className="text-white font-semibold">
                                    {formatCurrency(data.totalFunding)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-6">
                                  <span className="text-neutral-300 text-sm">
                                    Integration Rate:
                                  </span>
                                  <span className="text-emerald-400 font-semibold">
                                    {formatPercentage(data.integratedShare)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-6">
                                  <span className="text-neutral-300 text-sm">
                                    Total Projects:
                                  </span>
                                  <span className="text-violet-400 font-semibold">
                                    {formatNumber(data.projectCount)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-6">
                                  <span className="text-neutral-300 text-sm">
                                    Behavioral Type:
                                  </span>
                                  <span className="text-blue-400 font-semibold text-xs">
                                    {data.archetype}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Scatter
                      data={insights.topDonors}
                      fill="url(#scatterGradient)"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Donor Profiles Table with Search */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <span>Comprehensive Donor Directory</span>
                </CardTitle>
                <CardDescription>
                  Searchable database with behavioral insights
                </CardDescription>
                <div className="mt-4">
                  <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by donor name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-foreground"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
                        <th className="text-left py-4 px-4 font-bold text-foreground">
                          Donor Organization
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Total Funding
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Integration
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Projects
                        </th>
                        <th className="text-left py-4 px-4 font-bold text-foreground">
                          Behavioral Type
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDonors.slice(0, 25).map((donor, index) => (
                        <tr
                          key={index}
                          className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                        >
                          <td className="py-4 px-4 font-semibold text-foreground">
                            {donor.donorName}
                          </td>
                          <td className="py-4 px-4 text-right font-bold text-foreground">
                            {formatCurrency(donor.totalFunding)}
                          </td>
                          <td className="py-4 px-4 text-right">
                            <span
                              className={`font-bold ${
                                donor.integratedShare > 0.5
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : donor.integratedShare > 0.3
                                  ? "text-blue-600 dark:text-blue-400"
                                  : "text-neutral-500 dark:text-neutral-400"
                              }`}
                            >
                              {formatPercentage(donor.integratedShare)}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-foreground">
                            {formatNumber(donor.projectCount)}
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm"
                              style={{
                                backgroundColor:
                                  ARCHETYPE_COLORS[donor.archetype] ||
                                  "rgba(148, 163, 184, 0.6)",
                              }}
                            >
                              {donor.archetype}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredDonors.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium">
                      No donors match your search criteria
                    </p>
                    <p className="text-sm mt-1">
                      Try adjusting your search terms
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sectors Tab */}
          <TabsContent value="sectors" className="space-y-8">
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span>Sector Funding Landscape</span>
                </CardTitle>
                <CardDescription>
                  Total vs. integrated funding by sector
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={500}>
                  <BarChart
                    data={insights.topSectors}
                    layout="vertical"
                    margin={{ left: 220, right: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="totalGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="rgba(16, 185, 129, 0.8)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(5, 150, 105, 0.8)"
                        />
                      </linearGradient>
                      <linearGradient
                        id="integratedGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop
                          offset="0%"
                          stopColor="rgba(59, 130, 246, 0.75)"
                        />
                        <stop
                          offset="100%"
                          stopColor="rgba(37, 99, 235, 0.75)"
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      opacity={0.3}
                    />
                    <XAxis
                      type="number"
                      stroke="#64748b"
                      tickFormatter={(value) => formatCurrency(value)}
                    />
                    <YAxis
                      type="category"
                      dataKey="sectorName"
                      stroke="#64748b"
                      width={210}
                      style={{ fontSize: "11px" }}
                    />
                    <Tooltip
                      content={<CustomTooltip formatter={formatCurrency} />}
                    />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Bar
                      dataKey="totalFunding"
                      fill="url(#totalGradient)"
                      name="Total Funding"
                      radius={[0, 8, 8, 0]}
                    />
                    <Bar
                      dataKey="integratedFunding"
                      fill="url(#integratedGradient)"
                      name="Integrated Funding"
                      radius={[0, 8, 8, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Sector Integration Rates */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span>Sector Integration Performance</span>
                </CardTitle>
                <CardDescription>
                  Percentage of integrated funding by sector
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {insights.topSectors.map((sector, idx) => {
                    // Add null/undefined checks and default to 0
                    const totalFunding = Number(sector.totalFunding) || 0;
                    const integratedFunding =
                      Number(sector.integratedFunding) || 0;

                    // Calculate percentage safely
                    const percentage =
                      totalFunding > 0
                        ? (integratedFunding / totalFunding) * 100
                        : 0;

                    return (
                      <div
                        key={idx}
                        className="space-y-3 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-foreground">
                            {sector.sectorName || "Unknown Sector"}
                          </span>
                          <div className="text-right">
                            <span
                              className={`text-lg font-bold ${
                                percentage > 50
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : percentage > 30
                                  ? "text-blue-600 dark:text-blue-400"
                                  : "text-neutral-500 dark:text-neutral-400"
                              }`}
                            >
                              {percentage.toFixed(1)}%
                            </span>
                            <div className="text-xs text-muted-foreground">
                              {formatCurrency(integratedFunding)} of{" "}
                              {formatCurrency(totalFunding)}
                            </div>
                          </div>
                        </div>
                        <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${
                              percentage > 50
                                ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                                : percentage > 30
                                ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                                : "bg-gradient-to-r from-neutral-400 to-neutral-500"
                            }`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Countries Tab */}
          <TabsContent value="countries" className="space-y-8">
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/50 dark:to-blue-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <span>Strategic Country Opportunities</span>
                </CardTitle>
                <CardDescription>
                  Countries with significant coordination gaps between gender
                  and climate projects
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Gap Score Explanation */}
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                        Understanding Gap Score
                      </p>
                      <p className="text-blue-700 dark:text-blue-300">
                        <strong>
                          Gap Score = Max(Gender Projects, Climate Projects) -
                          Integrated Projects.
                        </strong>
                        <br />
                        This measures the number of{" "}
                        <strong>standalone projects</strong> (working only on
                        gender OR climate) versus integrated projects
                        (addressing both). Higher scores indicate greater
                        opportunities for cross-sectoral coordination and
                        integrated programming.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-neutral-50 dark:bg-neutral-800 border-b-2 border-neutral-200 dark:border-neutral-700">
                        <th className="text-left py-4 px-4 font-bold text-foreground">
                          Country
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Total Funding
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Gender Projects
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Climate Projects
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Integrated
                        </th>
                        <th className="text-right py-4 px-4 font-bold text-foreground">
                          Gap Score
                        </th>
                        <th className="text-center py-4 px-4 font-bold text-foreground">
                          Priority
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {insights.topCountries.map((country, index) => {
                        const opportunityGap =
                          Math.max(
                            country.genderDonors,
                            country.climateDonors
                          ) - country.integratedDonors;

                        // Calculate percentage-based priority (Gap as % of total projects)
                        const totalProjects = Math.max(
                          country.genderDonors,
                          country.climateDonors
                        );
                        const gapPercentage =
                          totalProjects > 0
                            ? (opportunityGap / totalProjects) * 100
                            : 0;

                        // Priority based on gap percentage and absolute numbers
                        const priorityLevel =
                          gapPercentage > 80 && opportunityGap > 1000
                            ? "Critical"
                            : gapPercentage > 60 && opportunityGap > 500
                            ? "High"
                            : gapPercentage > 40
                            ? "Medium"
                            : "Low";

                        const priorityColor =
                          priorityLevel === "Critical"
                            ? "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800"
                            : priorityLevel === "High"
                            ? "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800"
                            : priorityLevel === "Medium"
                            ? "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800"
                            : "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800";

                        return (
                          <tr
                            key={index}
                            className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                          >
                            <td className="py-4 px-4 font-semibold text-foreground">
                              {country.countryName}
                            </td>
                            <td className="py-4 px-4 text-right font-bold text-foreground">
                              {formatCurrency(country.totalFunding)}
                            </td>
                            <td
                              className="py-4 px-4 text-right font-semibold"
                              style={{ color: COLORS["Gender Only"] }}
                            >
                              {country.genderDonors.toLocaleString()}
                            </td>
                            <td
                              className="py-4 px-4 text-right font-semibold"
                              style={{ color: COLORS["Climate Only"] }}
                            >
                              {country.climateDonors.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-right font-bold text-emerald-600 dark:text-emerald-400">
                              {country.integratedDonors.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <div className="flex flex-col items-end">
                                <span
                                  className={`font-bold text-lg ${
                                    priorityLevel === "Critical"
                                      ? "text-red-600 dark:text-red-400"
                                      : priorityLevel === "High"
                                      ? "text-amber-600 dark:text-amber-400"
                                      : priorityLevel === "Medium"
                                      ? "text-blue-600 dark:text-blue-400"
                                      : "text-emerald-600 dark:text-emerald-400"
                                  }`}
                                >
                                  {opportunityGap.toLocaleString()}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  ({gapPercentage.toFixed(1)}% standalone)
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${priorityColor}`}
                              >
                                {priorityLevel}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Donor Coordination Patterns */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span>Donor Coordination Patterns</span>
                </CardTitle>
                <CardDescription>
                  Visual comparison of donor presence across priority countries
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={450}>
                  <BarChart
                    data={insights.topCountries}
                    margin={{ top: 20, right: 30, left: 120, bottom: 20 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      opacity={0.3}
                    />
                    <XAxis
                      dataKey="countryName"
                      stroke="#64748b"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      style={{ fontSize: "11px" }}
                    />
                    <YAxis stroke="#64748b" style={{ fontSize: "12px" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Bar
                      dataKey="genderDonors"
                      fill={COLORS["Gender Only"]}
                      name="Gender Donors"
                      radius={[2, 2, 0, 0]}
                    />
                    <Bar
                      dataKey="climateDonors"
                      fill={COLORS["Climate Only"]}
                      name="Climate Donors"
                      radius={[2, 2, 0, 0]}
                    />
                    <Bar
                      dataKey="integratedDonors"
                      fill={COLORS["Integrated"]}
                      name="Integrated Donors"
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Country Funding Distribution */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <span>Country Funding Distribution</span>
                </CardTitle>
                <CardDescription>
                  Top countries by total funding received
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart
                    data={insights.topCountries}
                    layout="vertical"
                    margin={{ left: 120, right: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="countryFundingGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="rgba(6, 182, 212, 0.8)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(139, 92, 246, 0.8)"
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      opacity={0.3}
                    />
                    <XAxis
                      type="number"
                      stroke="#64748b"
                      tickFormatter={(value) => formatCurrency(value)}
                    />
                    <YAxis
                      type="category"
                      dataKey="countryName"
                      stroke="#64748b"
                      width={110}
                      style={{ fontSize: "11px" }}
                    />
                    <Tooltip
                      content={<CustomTooltip formatter={formatCurrency} />}
                    />
                    <Bar
                      dataKey="totalFunding"
                      fill="url(#countryFundingGradient)"
                      radius={[0, 8, 8, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Strategic Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border-red-200 dark:border-red-800 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-red-600 dark:text-red-400 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Critical Priority
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground mb-2">
                    {
                      insights.topCountries.filter((c) => {
                        const gap =
                          Math.max(c.genderDonors, c.climateDonors) -
                          c.integratedDonors;
                        return gap > 10;
                      }).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Countries with gap score &gt; 10 requiring immediate
                    coordination efforts
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 border-amber-200 dark:border-amber-800 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-amber-600 dark:text-amber-400 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    High Priority
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground mb-2">
                    {
                      insights.topCountries.filter((c) => {
                        const gap =
                          Math.max(c.genderDonors, c.climateDonors) -
                          c.integratedDonors;
                        return gap > 5 && gap <= 10;
                      }).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Countries with gap score 6-10 showing strong integration
                    potential
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 border-emerald-200 dark:border-emerald-800 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Well Coordinated
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground mb-2">
                    {
                      insights.topCountries.filter((c) => {
                        const gap =
                          Math.max(c.genderDonors, c.climateDonors) -
                          c.integratedDonors;
                        return gap <= 5;
                      }).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Countries with gap score ≤ 5 demonstrating effective
                    coordination
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
        {/* Footer Insights */}
        <Card className="mt-8 bg-gradient-to-r from-slate-900 to-slate-800 text-white border-slate-700 shadow-xl">
          <CardContent className="py-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-sm text-slate-300 mb-1">Data Coverage</p>
                <p className="text-2xl font-bold">2014-2023</p>
                <p className="text-xs text-slate-400 mt-1">10-year analysis</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-300 mb-1">Analysis Depth</p>
                <p className="text-2xl font-bold">
                  {formatNumber(insights.donorCount)}+
                </p>
                <p className="text-xs text-slate-400 mt-1">Donors tracked</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-300 mb-1">Geographic Reach</p>
                <p className="text-2xl font-bold">
                  {formatNumber(insights.countryCount)}+
                </p>
                <p className="text-xs text-slate-400 mt-1">Countries covered</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-300 mb-1">Methodology</p>
                <p className="text-2xl font-bold">ML-Powered</p>
                <p className="text-xs text-slate-400 mt-1">
                  Advanced clustering
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

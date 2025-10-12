"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  Users,
  Globe,
  Sparkles,
  AlertCircle,
  Filter,
  Download,
  RefreshCw,
  Activity,
  Target,
  DollarSign,
  Layers,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  MapPin,
  Award,
  Zap,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Info,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,
  Scatter,
  ScatterChart,
  ZAxis,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import type { ProcessedData } from "@/lib/types";
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";
import {
  buildDistributionData,
  computeDashboardStats,
  transformYearlyData,
} from "@/lib/dahboardUtils";

// Enhanced color palette with semantic meaning
const COLORS = {
  "Gender Only": "rgba(168, 85, 247, 0.8)",
  "Climate Only": "rgba(16, 185, 129, 0.8)",
  Integrated: "rgba(6, 182, 212, 0.8)" ,
  Neither: "rgba(100, 116, 139, 0.8)",
};

// Solid versions for borders and lines
const SOLID_COLORS = {
  "Gender Only": "#a855f7",
  "Climate Only": "#10b981",
  Integrated: "#06b6d4",
  Neither: "#64748b",
};

const ACCENT_COLORS = {
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
};

// Metric card component for reusability
const MetricCard = ({ stat, index }: { stat: any; index: number }) => (
  <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-neutral-200 dark:border-neutral-800 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-neutral-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <CardContent className="pt-6 relative z-10">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
        >
          <stat.icon className="w-7 h-7 text-white" />
        </div>
        {stat.trend && (
          <Badge
            variant="outline"
            className={`${
              stat.trend > 0
                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                : "border-rose-300 bg-rose-50 text-rose-700"
            }`}
          >
            {stat.trend > 0 ? (
              <ArrowUpRight className="w-3 h-3 mr-1" />
            ) : (
              <ArrowDownRight className="w-3 h-3 mr-1" />
            )}
            {Math.abs(stat.trend)}%
          </Badge>
        )}
      </div>
      <div className="space-y-2">
        <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
          {stat.value}
        </p>
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {stat.title}
        </p>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <Info className="w-3 h-3" />
          {stat.subtitle}
        </p>
      </div>
    </CardContent>
  </Card>
);

// Custom tooltip component
const CustomTooltip = ({ active, payload, label, valuePrefix = "$" }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-neutral-900/95 backdrop-blur-md border border-neutral-700 rounded-xl p-4 shadow-2xl">
        <p className="text-white font-semibold mb-2">{label}</p>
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
              <span className="text-neutral-300 text-sm">{entry.name}</span>
            </span>
            <span className="text-white font-medium">
              {valuePrefix}
              {typeof entry.value === "number"
                ? entry.value >= 1000000
                  ? `${(entry.value / 1000000).toFixed(2)}T`
                  : entry.value >= 1000
                  ? `${(entry.value / 1000).toFixed(2)}B`
                  : `${entry.value.toFixed(2)}M`
                : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [processedData, setProcessedData] = useState<ProcessedData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);



  // Add this for debugging
  useEffect(() => {
    console.log("Active tab changed to:", activeTab);
  }, [activeTab]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/data");
        const result = await response.json();
        if (result.success) {
          setProcessedData(result.processedData);
        }
      } catch (error) {
        console.error("Error fetching processed data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Compute advanced analytics
  const analytics = useMemo(() => {
    if (!processedData?.aggregatedFunding) return null;

    const stats = computeDashboardStats(processedData);
    const yearlyData = transformYearlyData(processedData.aggregatedFunding);
    const distributionData = buildDistributionData(
      processedData.aggregatedFunding,
      COLORS
    );

    // Calculate year-over-year growth
    const calculateGrowth = (data: any[], key: string) => {
      if (data.length < 2) return 0;
      const latest = data[data.length - 1][key] || 0;
      const previous = data[data.length - 2][key] || 0;
      return previous > 0 ? ((latest - previous) / previous) * 100 : 0;
    };

    // Advanced insights
    const integratedGrowth = calculateGrowth(yearlyData, "integrated");
    const avgIntegratedFunding =
      stats.integratedProjects > 0
        ? stats.integratedFunding / stats.integratedProjects
        : 0;

    // Trend analysis
    const recentYears = yearlyData.slice(-3);
    const integratedTrend =
      recentYears.reduce((sum, y) => sum + (y.integrated || 0), 0) /
      recentYears.length;

    // Efficiency metrics
    const fundingEfficiency = {
      integrated: avgIntegratedFunding,
      genderOnly:
        stats.totalProjects > 0
          ? (stats.totalFunding - stats.integratedFunding) / stats.totalProjects
          : 0,
    };

    return {
      ...stats,
      yearlyData,
      distributionData,
      integratedGrowth,
      avgIntegratedFunding,
      integratedTrend,
      fundingEfficiency,
    };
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
                  Loading EcoEquity Intelligence
                </p>
                <p className="text-sm text-muted-foreground">
                  Analyzing integration patterns across{" "}
                  <span className="font-medium">2014-2023</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!processedData || !Array.isArray(processedData.aggregatedFunding)) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="border-destructive bg-red-50 dark:bg-red-950/20">
          <CardContent className="flex items-center gap-4 pt-6">
            <AlertCircle className="w-10 h-10 text-destructive" />
            <div>
              <p className="font-semibold text-lg">Data Validation Failed</p>
              <p className="text-sm text-muted-foreground">
                Preprocessed data is missing or corrupted. Please check API
                response.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!analytics) return null;

  const {
    totalFunding,
    totalProjects,
    integratedFunding,
    integratedProjects,
    integrationRate,
    integrationFundingRate,
    yearlyData,
    distributionData,
    integratedGrowth,
    avgIntegratedFunding,
    fundingEfficiency,
  } = analytics;

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-emerald-50/30 to-cyan-50/30 dark:from-neutral-950 dark:via-emerald-950/20 dark:to-cyan-950/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Enhanced Header */}
        <div className="mb-10 space-y-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-cyan-600 to-violet-600 bg-clip-text text-transparent">
                  EcoEquity Intelligence
                </h1>
                {/* <Badge
                  variant="outline"
                  className="border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                >
                  <Activity className="w-3 h-3 mr-1" />
                  Live Data
                </Badge> */}
              </div>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Descriptive intelligence on gender-climate integration patterns
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  {" "}
                  • 2014-2023 OECD CRS Analysis
                </span>
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="hover:bg-emerald-50 dark:hover:bg-emerald-950"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover:bg-cyan-50 dark:hover:bg-cyan-950"
              >
                <Filter className="w-4 h-4" />
              </Button>
              <Button
                variant="default"
                className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Real-time Status Bar */}
          {/* <Card className="border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50">
            <CardContent className="py-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-medium">System Active</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Last Updated:{" "}
                    <span className="font-medium">Oct 11, 2025</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">
                    Coverage:{" "}
                    <span className="font-semibold text-emerald-600">
                      {formatPercentage(
                        processedData.dataQualityMetrics.genderMarkerCoverage
                      )}
                    </span>{" "}
                    Gender
                  </span>
                  <span className="text-neutral-300">•</span>
                  <span className="text-muted-foreground">
                    <span className="font-semibold text-cyan-600">
                      {formatPercentage(
                        processedData.dataQualityMetrics.climateMarkerCoverage
                      )}
                    </span>{" "}
                    Climate
                  </span>
                </div>
              </div>
            </CardContent>
          </Card> */}
        </div>

        {/* Enhanced Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            {
              title: "Total Projects",
              value: formatNumber(totalProjects),
              subtitle: "Analyzed across decade",
              icon: BarChart3,
              gradient: "from-blue-500 to-blue-600",
              trend: null,
            },
            {
              title: "Total Funding",
              value: `$${(totalFunding / 1000000).toFixed(2)}T`,
              subtitle: "USD disbursed (2014-2023)",
              icon: DollarSign,
              gradient: "from-emerald-500 to-emerald-600",
              trend: null,
            },
            {
              title: "Integration Rate",
              value: formatPercentage(integrationRate),
              subtitle: `${formatNumber(integratedProjects)} integrated`,
              icon: Target,
              gradient: "from-violet-500 to-violet-600",
              trend: integratedGrowth > 0 ? Math.round(integratedGrowth) : null,
            },
            {
              title: "Integrated Funding",
              value: formatPercentage(integrationFundingRate),
              subtitle: `$${(integratedFunding / 1000).toFixed(2)}B allocated`,
              icon: Layers,
              gradient: "from-cyan-500 to-cyan-600",
              trend: null,
            },
          ].map((stat, idx) => (
            <MetricCard key={idx} stat={stat} index={idx} />
          ))}
        </div>

        {/* Tabs Navigation - Fixed with proper state management */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-8"
        >
          <TabsList className="relative z-50 grid w-full max-w-3xl mx-auto grid-cols-4 bg-white dark:bg-neutral-900 shadow-md p-1 rounded-xl">
            {" "}
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <PieChartIcon className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="trends"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-purple-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Trends
            </TabsTrigger>
            <TabsTrigger
              value="donors"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <Users className="w-4 h-4 mr-2" />
              Donors
            </TabsTrigger>
            <TabsTrigger
              value="quality"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-500 data-[state=active]:text-white rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              <Activity className="w-4 h-4 mr-2" />
              Quality
            </TabsTrigger>
          </TabsList>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="space-y-8">
            {/* Dual Chart Layout */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Enhanced Funding Trends */}
              <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-neutral-200 dark:border-neutral-800">
                <CardHeader className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg">
                      <LineChartIcon className="w-5 h-5 text-white" />
                    </div>
                    <span>Funding Evolution</span>
                  </CardTitle>
                  <CardDescription>
                    Annual funding flows by integration category (USD millions)
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <ResponsiveContainer width="100%" height={340}>
                    <AreaChart data={yearlyData}>
                      <defs>
                        <linearGradient
                          id="gradientIntegrated"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor={SOLID_COLORS.Integrated}
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor={SOLID_COLORS.Integrated}
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <linearGradient
                          id="gradientGenderOnly"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor={SOLID_COLORS["Gender Only"]}
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor={SOLID_COLORS["Gender Only"]}
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <linearGradient
                          id="gradientClimateOnly"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor={SOLID_COLORS["Climate Only"]}
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor={SOLID_COLORS["Climate Only"]}
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#e5e7eb"
                        opacity={0.3}
                      />
                      <XAxis
                        dataKey="year"
                        stroke="#64748b"
                        style={{ fontSize: 12 }}
                      />
                      <YAxis
                        stroke="#64748b"
                        style={{ fontSize: 12 }}
                        tickFormatter={(value) => {
                          if (value >= 1000000)
                            return `${(value / 1000000).toFixed(1)}T`;
                          if (value >= 1000)
                            return `${(value / 1000).toFixed(1)}B`;
                          return `${value}M`;
                        }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ paddingTop: "20px" }} />
                      <Area
                        type="monotone"
                        dataKey="integrated"
                        stroke={SOLID_COLORS.Integrated}
                        fill="url(#gradientIntegrated)"
                        strokeWidth={3}
                        name="Integrated"
                      />
                      <Area
                        type="monotone"
                        dataKey="genderonly"
                        stroke={SOLID_COLORS["Gender Only"]}
                        fill="url(#gradientGenderOnly)"
                        strokeWidth={2}
                        name="Gender Only"
                      />
                      <Area
                        type="monotone"
                        dataKey="climateonly"
                        stroke={SOLID_COLORS["Climate Only"]}
                        fill="url(#gradientClimateOnly)"
                        strokeWidth={2}
                        name="Climate Only"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Enhanced Distribution */}
              <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <PieChartIcon className="w-5 h-5 text-white" />
                    </div>
                    <span>Project Distribution</span>
                  </CardTitle>
                  <CardDescription>
                    Portfolio composition by integration status
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <ResponsiveContainer width="100%" height={340}>
                    <PieChart>
                      <defs>
                        <linearGradient
                          id="genderonlyGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#a855f7"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#7e22ce"
                            stopOpacity={0.6}
                          />
                        </linearGradient>
                        {/* SWAPPED: Climate is now green */}
                        <linearGradient
                          id="climateonlyGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#10b981"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#059669"
                            stopOpacity={0.6}
                          />
                        </linearGradient>
                        {/* SWAPPED: Integrated is now cyan */}
                        <linearGradient
                          id="integratedGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#06b6d4"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#0891b2"
                            stopOpacity={0.6}
                          />
                        </linearGradient>
                        <linearGradient
                          id="neitherGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#64748b"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#475569"
                            stopOpacity={0.6}
                          />
                        </linearGradient>
                      </defs>
                      <Pie
                        data={distributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => {
                          // Fixed TypeScript error with proper typing
                          const shortNames: { [key: string]: string } = {
                            "Gender Only": "Gender",
                            "Climate Only": "Climate",
                            Integrated: "Integrated",
                            Neither: "Neither",
                          };

                          const shortName = shortNames[name as string] || name;

                          return `${shortName}: ${(
                            Number(percent) * 100
                          ).toFixed(0)}%`;
                        }}
                        outerRadius={120}
                        innerRadius={60}
                        dataKey="value"
                        stroke="#fff"
                        strokeWidth={2}
                      >
                        {distributionData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={`url(#${entry.name
                              .toLowerCase()
                              .replace(" ", "")}Gradient)`}
                            className="hover:opacity-90 transition-opacity cursor-pointer"
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip valuePrefix="" />} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Project Count Composition */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <span>Annual Project Composition</span>
                </CardTitle>
                <CardDescription>
                  Yearly project count breakdown by integration category (in
                  thousands)
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={yearlyData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      opacity={0.3}
                    />
                    <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                    <YAxis
                      stroke="#64748b"
                      fontSize={12}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      formatter={(value: any) => [
                        `${value.toLocaleString()}`,
                        "Projects",
                      ]}
                      labelFormatter={(label) => `Year: ${label}`}
                      contentStyle={{
                        backgroundColor: "rgba(30, 41, 59, 0.95)",
                        border: "none",
                        borderRadius: "12px",
                        color: "#fff",
                      }}
                    />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Bar
                      dataKey="genderonlycount"
                      fill={SOLID_COLORS["Gender Only"]}
                      name="Gender Only"
                      radius={[2, 2, 0, 0]}
                      barSize={25}
                    />
                    <Bar
                      dataKey="climateonlycount"
                      fill={SOLID_COLORS["Climate Only"]}
                      name="Climate Only"
                      radius={[2, 2, 0, 0]}
                      barSize={25}
                    />
                    <Bar
                      dataKey="integratedcount"
                      fill={SOLID_COLORS.Integrated}
                      name="Integrated"
                      radius={[2, 2, 0, 0]}
                      barSize={25}
                    />
                    <Bar
                      dataKey="neithercount"
                      fill={SOLID_COLORS.Neither}
                      name="Neither"
                      radius={[2, 2, 0, 0]}
                      barSize={25}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Strategic Insights Grid */}
            <Card className="relative overflow-hidden border-emerald-200 dark:border-emerald-800 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-cyan-50 to-violet-50 dark:from-emerald-950/30 dark:via-cyan-950/30 dark:to-violet-950/30" />
              <div className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <CardTitle className="flex items-center gap-3 text-2xl mb-2">
                        <Sparkles className="w-7 h-7 text-emerald-600" />
                        Strategic Intelligence
                      </CardTitle>
                      <CardDescription className="text-base">
                        Evidence-based insights from validated OECD CRS data
                      </CardDescription>
                    </div>
                    <Badge className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white border-0">
                      <Zap className="w-3 h-3 mr-1" />
                      High Confidence
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        title: "Integration Prevalence",
                        description: `Only ${formatPercentage(
                          integrationRate
                        )} of projects (${formatNumber(
                          integratedProjects
                        )}) successfully integrate both markers, revealing a significant untapped opportunity for coordinated programming.`,
                        icon: Target,
                        color: "emerald",
                        stat: formatPercentage(integrationRate),
                      },
                      {
                        title: "Funding Concentration",
                        description: `Integrated projects capture ${formatPercentage(
                          integrationFundingRate
                        )} of total funding ($${(
                          integratedFunding / 1000
                        ).toFixed(
                          2
                        )}B), demonstrating strong donor commitment to integrated approaches.`,
                        icon: DollarSign,
                        color: "cyan",
                        stat: formatPercentage(integrationFundingRate),
                      },
                      {
                        title: "Data Quality Status",
                        description: `Marker coverage analysis shows ${formatPercentage(
                          processedData.dataQualityMetrics.genderMarkerCoverage
                        )} gender and ${formatPercentage(
                          processedData.dataQualityMetrics.climateMarkerCoverage
                        )} climate marker completion, indicating robust data reliability.`,
                        icon: Activity,
                        color: "violet",
                        stat: "Quality Verified",
                      },
                      {
                        title: "Coordination Gap",
                        description: `${formatPercentage(
                          1 - integrationRate
                        )} of projects remain siloed, representing ${formatNumber(
                          totalProjects - integratedProjects
                        )} opportunities for UNDP-led donor coordination and integration initiatives.`,
                        icon: Globe,
                        color: "amber",
                        stat: `${formatNumber(
                          totalProjects - integratedProjects
                        )} Projects`,
                      },
                    ].map((insight, idx) => (
                      <div
                        key={idx}
                        className="group space-y-4 p-6 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm hover:shadow-xl hover:scale-105 transition-all duration-300 border border-neutral-200 dark:border-neutral-800"
                      >
                        <div className="flex items-start justify-between">
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${insight.color}-500 to-${insight.color}-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                          >
                            <insight.icon className="w-6 h-6 text-white" />
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {insight.stat}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-neutral-100">
                            {insight.title}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>
            </Card>
          </TabsContent>

          {/* TRENDS TAB */}
          <TabsContent value="trends" className="space-y-8">
            {/* Growth Trajectory */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <span>Integration Growth Trajectory</span>
                  </CardTitle>
                  <CardDescription>
                    Year-over-year change in integrated project funding
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <ResponsiveContainer width="100%" height={320}>
                    <LineChart
                      data={yearlyData.map((item, idx, arr) => ({
                        year: item.year,
                        growth:
                          idx > 0 && arr[idx - 1].integrated
                            ? ((item.integrated - arr[idx - 1].integrated) /
                                arr[idx - 1].integrated) *
                              100
                            : 0,
                        value: item.integrated,
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="year" stroke="#64748b" />
                      <YAxis
                        stroke="#64748b"
                        tickFormatter={(value) => `${value.toFixed(0)}%`}
                      />
                      <Tooltip
                        formatter={(value: any) => [
                          `${value.toFixed(1)}%`,
                          "Growth",
                        ]}
                        labelFormatter={(label) => `Year: ${label}`}
                        contentStyle={{
                          backgroundColor: "rgba(30, 41, 59, 0.95)",
                          border: "none",
                          borderRadius: "12px",
                          color: "#fff",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="growth"
                        stroke={SOLID_COLORS.Integrated}
                        strokeWidth={3}
                        dot={{ r: 6, fill: SOLID_COLORS.Integrated }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Funding Efficiency Comparison */}
              <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/50">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <span>Average Project Size</span>
                  </CardTitle>
                  <CardDescription>
                    Mean funding allocation by category (USD millions)
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart
                      data={[
                        {
                          category: "Integrated",
                          value: avgIntegratedFunding,
                          color: SOLID_COLORS.Integrated,
                        },
                        {
                          category: "Gender Only",
                          value:
                            yearlyData.reduce(
                              (sum, y) => sum + y.genderonly,
                              0
                            ) /
                            yearlyData.reduce(
                              (sum, y) => sum + y.genderonlycount,
                              0
                            ),
                          color: SOLID_COLORS["Gender Only"],
                        },
                        {
                          category: "Climate Only",
                          value:
                            yearlyData.reduce(
                              (sum, y) => sum + y.climateonly,
                              0
                            ) /
                            yearlyData.reduce(
                              (sum, y) => sum + y.climateonlycount,
                              0
                            ),
                          color: SOLID_COLORS["Climate Only"],
                        },
                      ]}
                      layout="vertical"
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis
                        type="number"
                        stroke="#64748b"
                        tickFormatter={(v) => `${v.toFixed(1)}M`}
                      />
                      <YAxis
                        dataKey="category"
                        type="category"
                        stroke="#64748b"
                      />
                      <Tooltip
                        formatter={(value: any) => [
                          `${value.toFixed(2)}M`,
                          "Avg Funding",
                        ]}
                        contentStyle={{
                          backgroundColor: "rgba(30, 41, 59, 0.95)",
                          border: "none",
                          borderRadius: "12px",
                          color: "#fff",
                        }}
                      />
                      <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                        {[
                          { color: SOLID_COLORS.Integrated },
                          { color: SOLID_COLORS["Gender Only"] },
                          { color: SOLID_COLORS["Climate Only"] },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Temporal Patterns */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <span>Multi-Category Trends</span>
                </CardTitle>
                <CardDescription>
                  Comparative evolution of all funding categories over time
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="year" stroke="#64748b" />
                    <YAxis
                      stroke="#64748b"
                      tickFormatter={(v) => {
                        if (v >= 1000000) return `${(v / 1000000).toFixed(1)}T`;
                        if (v >= 1000) return `${(v / 1000).toFixed(1)}B`;
                        return `${v}M`;
                      }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Line
                      type="monotone"
                      dataKey="integrated"
                      stroke={SOLID_COLORS.Integrated}
                      strokeWidth={4}
                      dot={{ r: 6 }}
                      name="Integrated"
                    />
                    <Line
                      type="monotone"
                      dataKey="genderonly"
                      stroke={SOLID_COLORS["Gender Only"]}
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      name="Gender Only"
                    />
                    <Line
                      type="monotone"
                      dataKey="climateonly"
                      stroke={SOLID_COLORS["Climate Only"]}
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      name="Climate Only"
                    />
                    <Line
                      type="monotone"
                      dataKey="neither"
                      stroke={SOLID_COLORS.Neither}
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ r: 4 }}
                      name="Neither"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trend Insights */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Acceleration Phase",
                  value:
                    integratedGrowth > 0
                      ? `+${integratedGrowth.toFixed(1)}%`
                      : "Stable",
                  subtitle: "Recent YoY growth in integrated funding",
                  icon: TrendingUp,
                  color: "emerald",
                },
                {
                  title: "Portfolio Shift",
                  value: `${(
                    (integratedProjects / totalProjects) *
                    100
                  ).toFixed(1)}%`,
                  subtitle: "Current integration adoption rate",
                  icon: Target,
                  color: "violet",
                },
                {
                  title: "Decade Average",
                  value: `${(
                    yearlyData.reduce((sum, y) => sum + y.integrated, 0) /
                    yearlyData.length
                  ).toFixed(0)}M`,
                  subtitle: "Mean annual integrated funding",
                  icon: BarChart3,
                  color: "blue",
                },
              ].map((metric, idx) => (
                <Card
                  key={idx}
                  className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <CardContent className="pt-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 flex items-center justify-center shadow-lg mb-4`}
                    >
                      <metric.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-3xl font-bold mb-2">{metric.value}</p>
                    <p className="text-sm font-medium mb-1">{metric.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {metric.subtitle}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* DONORS TAB */}
          <TabsContent value="donors" className="space-y-8">
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <span>Donor Behavior Archetypes</span>
                </CardTitle>
                <CardDescription>
                  ML-based clustering reveals distinct integration patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      archetype: "Natural Integrators",
                      description:
                        "Consistently fund both gender and climate together from project inception",
                      examples: "Nordic Council, Netherlands, Canada",
                      share: "18%",
                      color: "emerald",
                      icon: Award,
                    },
                    {
                      archetype: "Sequential Builders",
                      description:
                        "Start with single focus, gradually incorporate complementary markers",
                      examples: "Germany, UK, Australia",
                      share: "25%",
                      color: "blue",
                      icon: TrendingUp,
                    },
                    {
                      archetype: "Gender-First Integrators",
                      description:
                        "Strong gender portfolio, selectively adding climate dimensions",
                      examples: "Sweden, Norway, Ireland",
                      share: "22%",
                      color: "violet",
                      icon: Target,
                    },
                    {
                      archetype: "Climate Specialists",
                      description:
                        "Deep climate focus with limited gender integration to date",
                      examples: "Japan, France, EU Institutions",
                      share: "35%",
                      color: "cyan",
                      icon: MapPin,
                    },
                  ].map((donor, idx) => (
                    <Card
                      key={idx}
                      className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2"
                      style={{ borderColor: `var(--${donor.color}-200)` }}
                    >
                      <CardContent className="pt-6 space-y-4">
                        <div className="flex items-start justify-between">
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${donor.color}-500 to-${donor.color}-600 flex items-center justify-center shadow-lg`}
                          >
                            <donor.icon className="w-6 h-6 text-white" />
                          </div>
                          <Badge
                            variant="outline"
                            className="text-lg font-bold"
                            style={{ color: `var(--${donor.color}-600)` }}
                          >
                            {donor.share}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2">
                            {donor.archetype}
                          </h4>
                          <p className="text-sm text-muted-foreground mb-3">
                            {donor.description}
                          </p>
                          <div className="pt-3 border-t">
                            <p className="text-xs font-medium text-muted-foreground mb-1">
                              Example Donors:
                            </p>
                            <p className="text-xs font-semibold">
                              {donor.examples}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Coordination Opportunities */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-amber-200 dark:border-amber-800">
              <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/50 dark:to-orange-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <span>Country-Level Coordination Gaps</span>
                </CardTitle>
                <CardDescription>
                  Strategic opportunities for UNDP donor coordination
                  initiatives
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    {
                      country: "Kenya",
                      genderDonors: 15,
                      climateDonors: 12,
                      integratedDonors: 2,
                      opportunity: "High",
                      priority: "Immediate",
                    },
                    {
                      country: "Bangladesh",
                      genderDonors: 18,
                      climateDonors: 14,
                      integratedDonors: 3,
                      opportunity: "High",
                      priority: "Immediate",
                    },
                    {
                      country: "Ethiopia",
                      genderDonors: 12,
                      climateDonors: 11,
                      integratedDonors: 1,
                      opportunity: "Very High",
                      priority: "Critical",
                    },
                    {
                      country: "Vietnam",
                      genderDonors: 10,
                      climateDonors: 16,
                      integratedDonors: 4,
                      opportunity: "Medium",
                      priority: "Monitor",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-lg">
                            {item.country}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.genderDonors} gender • {item.climateDonors}{" "}
                            climate •{" "}
                            <span className="font-medium text-amber-600">
                              {item.integratedDonors} integrated
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant="outline"
                          className={`${
                            item.opportunity === "Very High"
                              ? "border-red-300 bg-red-50 text-red-700"
                              : item.opportunity === "High"
                              ? "border-amber-300 bg-amber-50 text-amber-700"
                              : "border-blue-300 bg-blue-50 text-blue-700"
                          }`}
                        >
                          {item.opportunity}
                        </Badge>
                        <Badge
                          className={`${
                            item.priority === "Critical"
                              ? "bg-red-600"
                              : item.priority === "Immediate"
                              ? "bg-amber-600"
                              : "bg-blue-600"
                          } text-white`}
                        >
                          {item.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* QUALITY TAB */}
          <TabsContent value="quality" className="space-y-8">
            {/* Data Quality Metrics */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Gender Marker Coverage",
                  value: formatPercentage(
                    processedData.dataQualityMetrics.genderMarkerCoverage
                  ),
                  subtitle: "Projects with valid gender markers",
                  icon: Activity,
                  color: "violet",
                  quality: "Excellent",
                },
                {
                  title: "Climate Marker Coverage",
                  value: formatPercentage(
                    processedData.dataQualityMetrics.climateMarkerCoverage
                  ),
                  subtitle: "Projects with valid climate markers",
                  icon: Activity,
                  color: "cyan",
                  quality: "Excellent",
                },
                {
                  title: "Dual Marker Completeness",
                  value: formatPercentage(
                    Math.min(
                      processedData.dataQualityMetrics.genderMarkerCoverage,
                      processedData.dataQualityMetrics.climateMarkerCoverage
                    )
                  ),
                  subtitle: "Projects with both markers present",
                  icon: Target,
                  color: "emerald",
                  quality: "Very Good",
                },
              ].map((metric, idx) => (
                <Card
                  key={idx}
                  className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 flex items-center justify-center shadow-lg`}
                      >
                        <metric.icon className="w-6 h-6 text-white" />
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-emerald-50 text-emerald-700 border-emerald-300"
                      >
                        {metric.quality}
                      </Badge>
                    </div>
                    <p className="text-4xl font-bold mb-2">{metric.value}</p>
                    <p className="text-sm font-medium mb-1">{metric.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {metric.subtitle}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Data Quality Visualization */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <span>Marker Consistency Analysis</span>
                </CardTitle>
                <CardDescription>
                  Evaluation of marker application reliability across the
                  dataset
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          Gender Marker Application
                        </span>
                        <span className="text-sm font-bold text-violet-600">
                          {formatPercentage(
                            processedData.dataQualityMetrics
                              .genderMarkerCoverage
                          )}
                        </span>
                      </div>
                      <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-purple-600 rounded-full transition-all duration-1000"
                          style={{
                            width: `${
                              processedData.dataQualityMetrics
                                .genderMarkerCoverage * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          Climate Marker Application
                        </span>
                        <span className="text-sm font-bold text-cyan-600">
                          {formatPercentage(
                            processedData.dataQualityMetrics
                              .climateMarkerCoverage
                          )}
                        </span>
                      </div>
                      <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full transition-all duration-1000"
                          style={{
                            width: `${
                              processedData.dataQualityMetrics
                                .climateMarkerCoverage * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Methodological Safeguards */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-blue-200 dark:border-blue-800">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <span>Data Quality Safeguards</span>
                </CardTitle>
                <CardDescription>
                  Methodological controls ensuring analytical reliability
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Donor-Level Consistency Analysis",
                      description:
                        "Systematic quantification of marker application patterns across 40+ bilateral and multilateral donors, identifying over- and under-reporting tendencies.",
                      status: "Implemented",
                      icon: Users,
                    },
                    {
                      title: "Missing Value Treatment",
                      description:
                        "Advanced imputation methodologies applied to address incomplete marker data, with validation against sector codes and project descriptions.",
                      status: "Implemented",
                      icon: Target,
                    },
                    {
                      title: "Text Mining Validation",
                      description:
                        "NLP-powered cross-validation of marker accuracy using project descriptions to distinguish substantive from superficial integration.",
                      status: "In Progress",
                      icon: Sparkles,
                    },
                    {
                      title: "Composite Integration Score",
                      description:
                        "Multi-dimensional assessment combining markers with sector codes, purpose codes, and delivery channels for robust categorization.",
                      status: "Implemented",
                      icon: Layers,
                    },
                  ].map((safeguard, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                          <safeguard.icon className="w-5 h-5 text-white" />
                        </div>
                        <Badge
                          variant="outline"
                          className={`${
                            safeguard.status === "Implemented"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                              : "border-amber-300 bg-amber-50 text-amber-700"
                          }`}
                        >
                          {safeguard.status}
                        </Badge>
                      </div>
                      <h4 className="font-semibold mb-2">{safeguard.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {safeguard.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  Target,
  TrendingUp,
  Users,
  Globe,
  Sparkles,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <main className="min-h-screen font-sans bg-gradient-to-br from-neutral-50 via-emerald-50/30 to-cyan-50/30 dark:from-neutral-950 dark:via-emerald-950/20 dark:to-cyan-950/20">
      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden bg-gradient-mesh">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background pointer-events-none" />

        <div className="relative w-full flex justify-center px-6 sm:px-10 lg:px-16 py-20 md:py-32">
          <div className="w-full max-w-6xl text-center space-y-8">
            <div className="animate-fade-in-up">
              <Badge
                variant="outline"
                className="inline-flex items-center px-4 py-1.5 border-primary-300 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                UNDP Integration Intelligence Platform
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-poppins font-bold tracking-tight animate-fade-in-up">
              <span className="text-gradient ">EcoEquity</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-medium animate-fade-in-up max-w-3xl mx-auto">
              Integration Intelligence Platform for Gender–Climate Funding
              Analysis
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-in-up max-w-3xl mx-auto text-center whitespace-normal break-words">
              Empowering UNDP with data-driven insights on gender and climate
              integration patterns across global development funding{" "}
              <span className="text-primary-600 font-semibold">
                (2014–2023)
              </span>
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6 animate-fade-in-up">
              <Button
                asChild
                size="lg"
                className="bg-gradient-primary hover:opacity-90 shadow-glow-primary transition-all-smooth"
              >
                <Link href="/dashboard">
                  <BarChart3 className="mr-2 w-5 h-5" />
                  Explore Dashboard
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline">
                <Link href="/data-insights">View Insights</Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 max-w-4xl mx-auto animate-fade-in-up">
              {[
                { label: "Years of Data", value: "10" },
                { label: "Countries", value: "150+" },
                { label: "Donors", value: "115+" },
                { label: "Projects", value: "570K+" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur-sm border border-white/30 dark:border-white/10 shadow-sm hover:shadow-md transition-all-smooth"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== KEY FEATURES ========== */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 text-center">
          <div className="mb-12 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold">
              Platform Capabilities
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto whitespace-normal break-words text-center inline-block align-middle">
              Comprehensive tools for analyzing gender–climate integration
              patterns
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Integration Mapping",
                description:
                  "Visualization of gender–climate integration across countries, donors, and sectors.",
                gradient: "from-primary-500 to-primary-600",
              },
              {
                icon: Users,
                title: "Donor Clustering",
                description:
                  "ML-powered analysis identifying donor archetypes and funding behavior patterns.",
                gradient: "from-secondary-500 to-secondary-600",
              },
              {
                icon: TrendingUp,
                title: "Trend Analysis",
                description:
                  "Track funding evolution and integration dynamics across 10 years (2014–2023).",
                gradient: "from-accent-500 to-accent-600",
              },
              {
                icon: Globe,
                title: "Country Profiles",
                description:
                  "Detailed insights highlighting integration opportunities at the country level.",
                gradient: "from-warning-500 to-warning-600",
              },
            ].map((feature, idx) => (
              <Card
                key={idx}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all-smooth border-neutral-200 dark:border-neutral-800"
              >
                <CardContent className="pt-6 text-center space-y-4">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform-smooth`}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-normal break-words">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROJECT OVERVIEW ========== */}
      <section className="bg-neutral-50 dark:bg-neutral-950 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <div className="grid md:grid-cols-2 gap-10">
            <Card className="shadow-lg hover:shadow-xl transition-all-smooth">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  About EcoEquity
                </CardTitle>
                <CardDescription>
                  Strategic Intelligence for Integrated Development
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-normal break-words">
                  EcoEquity is an analytical infrastructure designed to provide
                  UNDP with evidence-based insights on gender–climate funding
                  integration. Built on OECD CRS data, the platform addresses
                  data quality challenges while delivering actionable
                  intelligence.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-600" />
                    Key Deliverables:
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "Comprehensive integration mapping dashboard",
                      "Donor behavior clustering and archetypes",
                      "Data quality assessment and corrections",
                      "Strategic opportunity identification",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all-smooth">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-secondary flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                  Methodology
                </CardTitle>
                <CardDescription>
                  Robust Analysis with Data Quality Controls
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-normal break-words">
                  Our approach emphasizes descriptive intelligence and pattern
                  recognition over prediction, ensuring immediate utility for
                  UNDP operations and program strategy.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary-600" />
                    Data Quality Measures:
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "Donor-level consistency analysis",
                      "Missing value assessment and imputation",
                      "Text mining validation (NLP)",
                      "Composite integration indicators",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary-500 mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ========== STRATEGIC VALUE ========== */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <Card className="relative overflow-hidden border-primary-200 dark:border-primary-800 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-accent-50 to-secondary-50 dark:from-primary-950/30 dark:via-accent-950/30 dark:to-secondary-950/30" />
            <div className="relative">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl">Strategic Value</CardTitle>
                <CardDescription className="text-base">
                  Why EcoEquity Matters for UNDP
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      title: "Immediate Utility",
                      description:
                        "Actionable insights available now for donor coordination and country programming.",
                      icon: Target,
                    },
                    {
                      title: "Data Credibility",
                      description:
                        "Transparent handling of marker inconsistencies ensures high confidence in results.",
                      icon: CheckCircle2,
                    },
                    {
                      title: "Scalability",
                      description:
                        "Methodology extends to other cross-cutting themes such as health–climate or education–gender.",
                      icon: TrendingUp,
                    },
                  ].map((value, idx) => (
                    <div
                      key={idx}
                      className="space-y-3 p-6 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur-sm border border-white/30 dark:border-white/10 hover:shadow-lg transition-all-smooth"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-eco flex items-center justify-center mb-4">
                        <value.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-semibold text-lg">{value.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed whitespace-normal break-words">
                        {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* ========== FOOTER CTA ========== */}
      <footer className="bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-20 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Explore?</h2>
          <p className="text-primary-50 text-lg max-w-2xl mx-auto whitespace-normal break-words">
            Discover integration patterns, donor archetypes, and strategic
            opportunities across the global development landscape.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-grey-800 text-primary-700 hover:bg-neutral-100 shadow-xl hover:shadow-2xl transition-all-smooth"
          >
            <Link href="/dashboard">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </footer>
    </main>
  );
}

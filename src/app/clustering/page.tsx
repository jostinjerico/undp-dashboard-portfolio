'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import type { CRSRecord, DonorProfile, } from '@/lib/types';
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/utils';
import { Users, TrendingUp, Target, Zap } from 'lucide-react';

const ARCHETYPE_COLORS: Record<string, string> = {
  'Natural Integrator': '#10b981',
  'Gender-First Integrator': '#8b5cf6',
  'Climate-Only Specialist': '#3b82f6',
  'Sequential Builder': '#f59e0b',
  'Emerging Integrator': '#6b7280',
};

const ARCHETYPE_ICONS: Record<string, any> = {
  'Natural Integrator': Target,
  'Gender-First Integrator': Users,
  'Climate-Only Specialist': Zap,
  'Sequential Builder': TrendingUp,
  'Emerging Integrator': Users,
};

export default function ClusteringPage() {
  const [data, setData] = useState<CRSRecord[]>([]);
  const [donors, setDonors] = useState<DonorProfile[]>([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   async function fetchData() {
  //     try {
  //       const response = await fetch('/api/data');
  //       const result = await response.json();
        
  //       if (result.success) {
  //         setData(result.data);
  //         const donorProfiles = assignDonorArchetypes(calculateDonorProfiles(result.data));
  //         setDonors(donorProfiles);
  //       }
  //     } catch (error) {
  //       console.error('Error fetching data:', error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }

  //   fetchData();
  // }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-muted-foreground">Loading clustering analysis...</p>
          </div>
        </div>
      </div>
    );
  }

  // Group donors by archetype
  const archetypeGroups = donors.reduce((acc, donor) => {
    const archetype = donor.archetype || 'Unknown';
    if (!acc[archetype]) {
      acc[archetype] = [];
    }
    acc[archetype].push(donor);
    return acc;
  }, {} as Record<string, DonorProfile[]>);

  // Calculate archetype statistics
  // const archetypeStats = Object.entries(archetypeGroups).map(([archetype, donorList]) => {
  //   const totalFunding = donorList.reduce((sum, d) => sum + d.totalFunding, 0);
  //   const avgIntegration = donorList.reduce((sum, d) => sum + d.integratedShare, 0) / donorList.length;
  //   const avgGender = donorList.reduce((sum, d) => sum + d.genderShare, 0) / donorList.length;
  //   const avgClimate = donorList.reduce((sum, d) => sum + d.climateShare, 0) / donorList.length;

  //   return {
  //     archetype,
  //     count: donorList.length,
  //     totalFunding,
  //     avgIntegration,
  //     avgGender,
  //     avgClimate,
  //     donors: donorList.slice(0, 5).map(d => d.donorName),
  //   };
  // }).sort((a, b) => b.count - a.count);

  // Prepare radar chart data
  // const radarData = archetypeStats.map(stat => ({
  //   archetype: stat.archetype.split(' ')[0], // Shortened for display
  //   integration: stat.avgIntegration * 100,
  //   gender: stat.avgGender * 100,
  //   climate: stat.avgClimate * 100,
  // }));

  // Prepare scatter plot data
  const scatterData = donors.slice(0, 50).map(donor => ({
    ...donor,
    integratedPercent: donor.integratedShare * 100,
    fundingMillion: donor.totalFunding / 1000000,
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Donor Clustering Analysis</h1>
        <p className="text-muted-foreground">
          ML-powered donor archetypes and behavioral patterns
        </p>
      </div>

      {/* Archetype Overview Cards */}
      {/* <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {archetypeStats.map((stat) => {
          const Icon = ARCHETYPE_ICONS[stat.archetype] || Users;
          const color = ARCHETYPE_COLORS[stat.archetype] || '#6b7280';

          return (
            <Card key={stat.archetype} hover className="border-l-4" style={{ borderLeftColor: color }}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <span className="text-2xl font-bold">{stat.count}</span>
                </div>
                <h3 className="font-semibold text-sm mb-1">{stat.archetype}</h3>
                <p className="text-xs text-muted-foreground">
                  {formatPercentage(stat.avgIntegration)} avg integration
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div> */}

      {/* Archetype Characteristics Radar */}
      {/* <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Archetype Characteristics</CardTitle>
            <CardDescription>Average focus areas by donor archetype (%)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="archetype" stroke="#6b7280" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
                <Radar name="Integration" dataKey="integration" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Gender" dataKey="gender" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                <Radar name="Climate" dataKey="climate" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Legend />
                <Tooltip
                  formatter={(value: number) => `${value.toFixed(1)}%`}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Donor Distribution by Archetype</CardTitle>
            <CardDescription>Integration rate vs. funding volume (bubble size = projects)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  type="number"
                  dataKey="fundingMillion"
                  name="Funding"
                  stroke="#6b7280"
                  label={{ value: 'Funding (Million USD)', position: 'insideBottom', offset: -10 }}
                />
                <YAxis
                  type="number"
                  dataKey="integratedPercent"
                  name="Integration Rate"
                  stroke="#6b7280"
                  label={{ value: 'Integration Rate (%)', angle: -90, position: 'insideLeft' }}
                />
                <ZAxis type="number" dataKey="projectCount" range={[50, 500]} name="Projects" />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  formatter={(value: any, name: string) => {
                    if (name === 'Funding') return `$${value.toFixed(1)}M`;
                    if (name === 'Integration Rate') return `${value.toFixed(1)}%`;
                    return formatNumber(value);
                  }}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Scatter data={scatterData}>
                  {scatterData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={ARCHETYPE_COLORS[entry.archetype || 'Unknown'] || '#6b7280'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div> */}

      {/* Archetype Details */}
      {/* <div className="grid lg:grid-cols-1 gap-6 mb-8">
        {archetypeStats.map((stat) => {
          const color = ARCHETYPE_COLORS[stat.archetype] || '#6b7280';
          const Icon = ARCHETYPE_ICONS[stat.archetype] || Users;

          return (
            <Card key={stat.archetype} className="border-l-4" style={{ borderLeftColor: color }}>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <div>
                    <CardTitle>{stat.archetype}</CardTitle>
                    <CardDescription>{stat.count} donors | {formatCurrency(stat.totalFunding / 1000000)}M total funding</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Avg Integration Rate</p>
                    <p className="text-2xl font-bold">{formatPercentage(stat.avgIntegration)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Avg Gender Focus</p>
                    <p className="text-2xl font-bold">{formatPercentage(stat.avgGender)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Avg Climate Focus</p>
                    <p className="text-2xl font-bold">{formatPercentage(stat.avgClimate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Avg Funding per Donor</p>
                    <p className="text-2xl font-bold">{formatCurrency(stat.totalFunding / stat.count / 1000000)}M</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Key Donors:</p>
                  <div className="flex flex-wrap gap-2">
                    {stat.donors.map((donor, idx) => (
                      <span key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                        {donor}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div> */}

      {/* Strategic Insights */}
      {/* <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
        <CardHeader>
          <CardTitle>Strategic Insights from Clustering</CardTitle>
          <CardDescription>Actionable recommendations based on donor archetypes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">🎯 Natural Integrators</h4>
              <p className="text-sm text-muted-foreground">
                These donors consistently fund integrated projects and can serve as champions for cross-cutting approaches. 
                UNDP should leverage their expertise to mentor emerging integrators.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🔄 Sequential Builders</h4>
              <p className="text-sm text-muted-foreground">
                Donors alternating between gender and climate themes show readiness for integration. 
                Targeted pilot initiatives could accelerate their transition to integrated programming.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">⚡ Climate-Only Specialists</h4>
              <p className="text-sm text-muted-foreground">
                These donors resist integration but represent significant funding. 
                Evidence-based advocacy showing co-benefits of gender-climate integration could unlock new resources.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🌱 Emerging Integrators</h4>
              <p className="text-sm text-muted-foreground">
                Donors with low but growing integration rates are prime candidates for capacity building and technical assistance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}

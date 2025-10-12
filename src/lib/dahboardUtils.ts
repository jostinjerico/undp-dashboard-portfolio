import type { ProcessedData } from '@/lib/types';

export function computeDashboardStats(processedData: ProcessedData) {
  // Total funding and projects across all buckets and years
  let totalFunding = 0;
  let totalProjects = 0;
  let integratedFunding = 0;
  let integratedProjects = 0;

  processedData.aggregatedFunding.forEach(item => {
    totalFunding += item.totalFunding;
    totalProjects += item.projectCount;
    if (item.bucket === 'Integrated') {
      integratedFunding += item.totalFunding;
      integratedProjects += item.projectCount;
    }
  });

  const integrationRate = totalProjects > 0 ? integratedProjects / totalProjects : 0;
  const integrationFundingRate = totalFunding > 0 ? integratedFunding / totalFunding : 0;

  return {
    totalFunding,
    totalProjects,
    integratedFunding,
    integratedProjects,
    integrationRate,
    integrationFundingRate,
  };
}

export function transformYearlyData(aggregatedFunding: ProcessedData['aggregatedFunding']) {
  const yearlyMap = new Map<number, any>();

  aggregatedFunding.forEach(item => {
    if (!yearlyMap.has(item.year)) {
      yearlyMap.set(item.year, { year: item.year });
    }
    // ✅ FIX: Use exact bucket names → convert to lowercase + no spaces
    const key = item.bucket
      .toLowerCase()
      .replace(/\s+/g, ''); // "Gender Only" → "genderonly"
    
    yearlyMap.get(item.year)[key] = (yearlyMap.get(item.year)[key] || 0) + item.totalFunding;
    yearlyMap.get(item.year)[`${key}count`] = (yearlyMap.get(item.year)[`${key}count`] || 0) + item.projectCount;
  });

  return Array.from(yearlyMap.values()).sort((a, b) => a.year - b.year);

}

export function buildDistributionData(
  aggregatedFunding: ProcessedData['aggregatedFunding'],
  COLORS: Record<string, string>
) {
  const buckets = ['Integrated', 'Gender Only', 'Climate Only', ]; // 'Neither' was deleted since it was 0%
  const bucketTotals = buckets.reduce((acc, bucket) => {
    acc[bucket] = { projects: 0, funding: 0 };
    return acc;
  }, {} as Record<string, { projects: number; funding: number }>);

  aggregatedFunding.forEach(item => {
    if (buckets.includes(item.bucket)) {
      bucketTotals[item.bucket].projects += item.projectCount;
      bucketTotals[item.bucket].funding += item.totalFunding;
    }
  });

  // 🪄 FIX: attach color + return final formatted array
  return buckets.map(bucket => ({
    name: bucket,
    value: bucketTotals[bucket].projects,
    color: COLORS[bucket] || "#ccc",
  }));
}

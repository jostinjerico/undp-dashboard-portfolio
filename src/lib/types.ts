export interface CRSData {
  Year: number;
  DonorCode: string;
  DEDonorcode: string;
  DonorName: string;
  AgencyCode: number;
  AgencyName: string;
  CrsID: string;
  ProjectNumber: string;
  InitialReport: number;
  RecipientCode: number;
  DERecipientcode: string;
  RecipientName: string;
  RegionCode: number;
  DERegioncode: string;
  RegionName: string;
  IncomegroupCode: number;
  DEIncomegroupCode: string;
  IncomegroupName: string;
  FlowCode: number;
  FlowName: string;
  Bi_Multi: number;
  Category: number;
  Finance_T: number;
  Aid_T: string;
  USD_Commitment: number;
  USD_Disbursement: number;
  USD_Received: number;
  USD_AmountUntied: number;
  USD_AmountPartialTied: number;
  USD_AmountTied: number;
  CurrencyCode: number;
  Commitment_National: number;
  Disbursement_National: number;
  GrantEquiv: number;
  ShortDescription: string;
  ProjectTitle: string;
  PurposeCode: number;
  PurposeName: string;
  SectorCode: number;
  SectorName: string;
  ChannelCode: number;
  ChannelName: string;
  ChannelReportedName: string;
  ExpectedStartDate: string;
  CompletionDate: string;
  LongDescription: string;
  SDGfocus: string;
  Gender: number;
  Environment: number;
  DIG: number;
  RMNCH: number;
  Biodiversity: number;
  ClimateMitigation: number;
  ClimateAdaptation: number;
  Desertification: number;
  CommitmentDate: string;
  Bucket: string;
}

export interface ProjectYearDonorData {
  ProjectNumber: string;
  Year: number;
  DonorName: string;
  SectorName: string;
  RecipientName: string;
  Gender: number;
  ClimateMitigation: number;
  ClimateAdaptation: number;
  Bucket: 'Both' | 'Gender only' | 'Climate only' | 'Neither';
}


export type DonorProfile = {
  donorName: string;
  totalFunding: number;
  integratedShare: number;
  projectCount: number;
  archetype: string;
};

export type SectorAnalysis = {
  sectorName: string;
  totalFunding: number;
  integratedFunding: number;
};

export type CountryProfile = {
  countryName: string;
  totalFunding: number;
  genderDonors: number;
  climateDonors: number;
  integratedDonors: number;
};

export interface AggregatedFundingData {
  year: number;
  totalCommitment: number;
  totalDisbursement: number;
  genderOnlyCommitment: number;
  climateOnlyCommitment: number;
  bothCommitment: number;
  neitherCommitment: number;
  genderOnlyDisbursement: number;
  climateOnlyDisbursement: number;
  bothDisbursement: number;
  neitherDisbursement: number;
}

export interface DonorBucketShare {
  DonorName: string;
  'Both': number;
  'Gender only': number;
  'Climate only': number;
  'Neither': number;
  totalProjects: number;
  exclusiveGroup: 'Mixed' | 'Gender only exclusive' | 'Climate only exclusive' | 'Both exclusive';
}

export interface SectorBucketShare {
  SectorName: string;
  'Both': number;
  'Gender only': number;
  'Climate only': number;
  'Neither': number;
  totalProjects: number;
}

export interface RecipientBucketShare {
  RecipientName: string;
  'Both': number;
  'Gender only': number;
  'Climate only': number;
  'Neither': number;
  totalProjects: number;
}

export interface DonorImbalance {
  DonorName: string;
  imbalanceIndex: number;
}

export interface GranularityReport {
  rows: number;
  primary_id: string;
  alternate_id: string | null;
  id_uniqueness: { [key: string]: [number, number, number] };
  composite_uniqueness: { [key: string]: [number, number, number] };
  multi_rows_per_id: {
    id_col: string;
    projects_with_multiple_rows: number;
    max_rows_per_id: number;
    median_rows_per_id: number;
    mean_rows_per_id: number;
  };
  splits_per_id: { [key: string]: { [key: string]: number } };
  id_mapping_integrity: {
    CrsID_to_ProjectNumber: { [key: string]: number };
    ProjectNumber_to_CrsID: { [key: string]: number };
  };
  date_precision: { [key: string]: { non_null_share: number; looks_daily_or_monthly: boolean } };
  likely_row_meaning: string;
  recommendation: string;
  warnings: string[];
}

export interface DonorCluster {
  DonorName: string;
  cluster: number;
  'Both': number;
  'Gender only': number;
  'Climate only': number;
  'Neither': number;
}

export interface ClusterSummary {
  cluster: number;
  count: number;
  meanBoth: number;
  meanGenderOnly: number;
  meanClimateOnly: number;
  meanNeither: number;
  dominantBucket: string;
}

export interface DataQualityMetrics {
  totalRows: number;
  missingValues: { [key: string]: number };
  markerConsistency: { [key: string]: number };
  genderClimateOverlap: number;
}

export interface ProjectYearBucketChange {
  ProjectNumber: string;
  Year: number;
  Bucket: 'Both' | 'Gender only' | 'Climate only' | 'Neither';
}

export interface ProjectChangeSummary {
  ProjectNumber: string;
  years_observed: number;
  n_changes: number;
  first_year: number;
  last_year: number;
  first_bucket: string;
  last_bucket: string;
  first_to_last: string;
  is_stable: number;
  transitions_list: string;
}

export interface ChangeTransition {
  transition: string;
  n: number;
}

export interface NeitherShareAnalysis {
  group: string;
  neitherShare: number;
  totalProjects: number;
}

export interface GlobalNeitherShare {
  totalProjects: number;
  neitherShare: number;
}

export interface DonorExclusivity {
  all_donors: DonorBucketShare[];
  gender_exclusive: DonorBucketShare[];
  climate_exclusive: DonorBucketShare[];
  both_exclusive: DonorBucketShare[];
}

export interface DonorBucketEntropy {
  DonorName: string;
  entropy: number;
}

export interface ProcessedData {
  aggregatedFunding: AggregatedFundingData[];
  donorBucketShares: DonorBucketShare[];
  sectorBucketShares: SectorBucketShare[];
  recipientBucketShares: RecipientBucketShare[];
  donorImbalance: DonorImbalance[];
  granularityReport: GranularityReport;
  donorClusters: DonorCluster[];
  clusterSummaries: ClusterSummary[];
  dataQualityMetrics: DataQualityMetrics;
  projectYearBucketChanges: ProjectYearBucketChange[];
  projectChangeSummary: ProjectChangeSummary[];
  changeTransitions: ChangeTransition[];
  sectorNeitherShare: NeitherShareAnalysis[];
  globalSectorNeitherShare: GlobalNeitherShare;
  donorExclusivity: DonorExclusivity;
  donorBucketEntropy: DonorBucketEntropy[];

   // New fields
  donorProfiles: DonorProfile[];
  sectorAnalysis: SectorAnalysis[];
  countryOpportunities: CountryProfile[];
}

export interface CRSRecord {
  projectNumber: string;
  year: number;
  donorName: string;
  recipientName: string;
  sectorName: string;
  regionName: string;
  usdCommitment: number;
  usdDisbursement: number;
  projectTitle: string;
  longDescription: string;
  genderMarker: number; // 0, 1, or 2
  climateMitigation: number; // 0, 1, or 2
  climateAdaptation: number; // 0, 1, or 2
  sdgFocus: string;
}

export type BucketType = 'Integrated' | 'Gender Only' | 'Climate Only' | 'Neither';

export interface AggregatedFundingData {
  year: number;
  bucket: BucketType;
  totalFunding: number;
  projectCount: number;
  avgFunding: number;
}

export interface DonorBucketShare {
  donorName: string;
  totalProjects: number;
  totalFunding: number;
  integrated: number;
  genderOnly: number;
  climateOnly: number;
  neither: number;
  integratedShare: number;
  integratedFunding: number;
}

export interface SectorBucketShare {
  sectorName: string;
  totalProjects: number;
  totalFunding: number;
  integrated: number;
  genderOnly: number;
  climateOnly: number;
  neither: number;
  integratedShare: number;
}

export interface RecipientBucketShare {
  recipientName: string;
  totalProjects: number;
  totalFunding: number;
  integrated: number;
  genderOnly: number;
  climateOnly: number;
  neither: number;
  integratedShare: number;
}

export interface DataQualityMetrics {
  totalRecords: number;
  genderMarkerCoverage: number;
  climateMarkerCoverage: number;
  missingDonorName: number;
  missingRecipientName: number;
  missingSectorName: number;
  missingFundingData: number;
  completenessScore: number;
}

export interface GranularityReport {
  totalProjects: number;
  uniqueDonors: number;
  uniqueRecipients: number;
  uniqueSectors: number;
}

export interface DonorImbalance {
  donorName: string;
  imbalanceScore: number;
}

export interface DonorCluster {
  clusterId: number;
  donors: string[];
  characteristics: string;
}

export interface ClusterSummary {
  clusterId: number;
  clusterName: string;
  donorCount: number;
  avgIntegrationRate: number;
  totalFunding: number;
}

export interface ProjectYearBucketChange {
  projectNumber: string;
  year: number;
  previousBucket: BucketType | null;
  currentBucket: BucketType;
}

export interface ProjectChangeSummary {
  projectNumber: string;
  changes: number;
  transitions: string[];
}

export interface ChangeTransition {
  from: BucketType;
  to: BucketType;
  n: number;
}

export interface NeitherShareAnalysis {
  sectorName: string;
  neitherShare: number;
  totalProjects: number;
}

export interface GlobalNeitherShare {
  overallNeitherShare: number;
  sectorCount: number;
}

export interface DonorExclusivity {
  donors: Array<{
    donorName: string;
    exclusivityScore: number;
    primaryBucket: BucketType;
  }>;
}

export interface DonorBucketEntropy {
  donorName: string;
  entropy: number;
  diversity: 'Low' | 'Medium' | 'High';
}

export interface ProcessedData {
  aggregatedFunding: AggregatedFundingData[];
  donorBucketShares: DonorBucketShare[];
  sectorBucketShares: SectorBucketShare[];
  recipientBucketShares: RecipientBucketShare[];
  donorImbalance: DonorImbalance[];
  granularityReport: GranularityReport;
  donorClusters: DonorCluster[];
  clusterSummaries: ClusterSummary[];
  dataQualityMetrics: DataQualityMetrics;
  projectYearBucketChanges: ProjectYearBucketChange[];
  projectChangeSummary: ProjectChangeSummary[];
  changeTransitions: ChangeTransition[];
  sectorNeitherShare: NeitherShareAnalysis[];
  globalSectorNeitherShare: GlobalNeitherShare;
  donorExclusivity: DonorExclusivity;
  donorBucketEntropy: DonorBucketEntropy[];
}
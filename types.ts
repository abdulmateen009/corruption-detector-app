
export enum IncidentType {
  Bribery = 'Bribery',
  Embezzlement = 'Embezzlement',
  Nepotism = 'Nepotism',
  MisusePublicFunds = 'Misuse of Public Funds',
  ConflictOfInterest = 'Conflict of Interest',
  Other = 'Other'
}

export enum EvidenceType {
  PhotoVideo = 'Photo/Video',
  Document = 'Document',
  WitnessStatement = 'Witness Statement',
  None = 'None'
}

export interface CorruptionReport {
  id: string;
  title: string;
  incident_type: IncidentType[];
  location: string;
  timeframe: string;
  narrative: string;
  supporting_evidence_metadata: EvidenceType[];
  involved_parties_description: string;
  status: 'Draft' | 'Pending' | 'Under Review' | 'Closed';
  created_at: string;
  clerk_user_id?: string | null;
}

export interface AIAnalysisResult {
  confidence_score: 'Low' | 'Medium' | 'High';
  entities: { entity: string; role: string }[];
  risk_score: number; // 1-10
  actionable_summary: string;
  sql_query: string;
}

export interface User {
  id: string;
  role: 'Reporter' | 'Investigator';
  email: string;
  isAuthenticated: boolean;
}

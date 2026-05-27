export type PipelineStatus =
  | "new"
  | "validate"
  | "outreach"
  | "contacted"
  | "discovery"
  | "nurture"
  | "not_fit";

export type Organization = {
  id?: string;
  company: string;
  website: string;
  industry: string;
  sector: string;
  hq: string;
  gta: boolean;
  employees: number;
  employee_min: number;
  ownership: string;
  founder_led: boolean;
  pe_backed: boolean;
  acquisition: boolean;
  score: number;
  contact: string;
  first_name: string;
  role: string;
  confidence: string;
  contact_source: string;
  evidence_source: string;
  subject: string;
  signal_types: string[];
  signals: string[];
  why_company: string;
  why_person: string;
  client_resemblance: string;
  outreach_angle: string;
  icp_match: number;
  pipeline_status: PipelineStatus;
  notes: string;
  created_at?: string;
};

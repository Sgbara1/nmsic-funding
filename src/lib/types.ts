// Types for the canonical JSON in /data. Field names mirror the files exactly.
// Optional fields exist on some rows only (see DATA_DICTIONARY.md).

export interface Fund {
  fund: string;
  firm: string;
  sic_commitment_usd: number | null;
  commitment_date: string | null;
  commitment_year: number | null;
  program: string | null;
  program_note: string | null;
  domain_focus: string | null;
  stage: string | null;
  hq_nm_or_national: 'NM' | 'National' | string | null;
  source_url: string | null;
  caveats: string | null;
  dedupe_key: string;
}

export interface Round {
  startup: string;
  hq_nm_presence: string | null;
  sector: string | null;
  round_date: string | null;
  round_type: string | null;
  round_amount_usd: number | null;
  lead_investors: string[];
  other_investors: string[];
  sic_backed_funds: string[];
  sic_direct_amount_usd: null;
  sic_direct_note: string | null;
  press_release_url: string | null;
  source_type: string | null;
  origin: 'nov6_tracker' | 'dec14_press_expansion' | string;
  is_new_mexico: boolean | null;
  dedupe_key: string;
  // Nov 6 tracker rows only
  sector_note?: string | null;
  round_amount_raw?: string | null;
  other_investors_note?: string | null;
  investor_attribution_raw?: string | null;
  source_type_note?: string | null;
  caveats?: string | null;
  // Dec 14 press-expansion rows only
  hq?: string | null;
  nm_presence?: string | null;
  source_date?: string | null;
}

export interface LineItemRef {
  fund: string;
  amount_usd: number | null;
  action: string;
  source_url: string | null;
}

export interface MeetingEntry {
  date: string;
  body: string;
  title: string;
  url: string | null;
  materials_urls: string[];
  type: string;
  relevant: boolean;
  relevant_extracts: string | null;
  fund_commitments: LineItemRef[];
  dedupe_key: string;
}

export interface LineItem {
  date: string;
  body: string;
  meeting_type: string;
  fund: string;
  amount_usd: number | null;
  action: string;
  source_url: string | null;
  reconciliation?: string;
}

export interface AngelRow {
  company: string;
  qualified_business_name_as_published: string;
  year_approved: number;
  certification_year: number | null;
  certification_date: string | null;
  address_as_published: string | null;
  phone_number_as_published: string | null;
  city_location: string | null;
  sector: string | null;
  amounts_as_published: null;
  amount_notes: string | null;
  investors: null;
  source_url: string;
  source_title: string;
  source_type: string;
  record_status: string;
  as_of: string;
  retrieved: string;
  columns_as_published: string[];
  notes: string | null;
  dedupe_key: string;
  sic_overlap: boolean;
  sic_overlap_note: string | null;
}

export interface PressRelease {
  title: string;
  date: string | null;
  url: string;
  summary: string;
  funds_amounts_mentioned: string[];
}

export interface SourceRow {
  source: string;
  url_or_reference: string;
  what_it_covers: string;
  row_type: 'source' | 'verification_or_gap_note' | string;
}

export interface InventoryDoc {
  body: string;
  folder_type: string;
  year: number;
  folder_order: number;
  title: string;
  pdf_url: string | null;
  pdf_url_note: string | null;
  dedupe_key: string;
}

export interface DocumentInventory {
  source: string;
  inventoried_live_browser: string;
  scope: string;
  documents_total: number;
  folder_counts: Record<string, number>;
  notes: string[];
  documents: InventoryDoc[];
}

export interface ArchiveInventory {
  source: string;
  inventoried_live_browser: string;
  api_attempt_2026_12_14: unknown;
  folders_total_incl_root: number;
  folder_tree: Record<string, unknown>;
  verified_document_counts: Record<string, number>;
  minutes_2026_dates: string[];
  gaps: string[];
  opened_primary_documents: unknown;
  document_inventory_2024_2026: unknown;
}

export interface Watermark {
  last_checked: string;
  funds: { commitments: number; quantified: number; sic_commitment_total_usd: number };
  rounds: { total: number; existing_nov6: number; new_dec14: number; census: boolean };
  meetings: {
    entries: number;
    relevant: number;
    commitment_line_items: number;
    commitment_null_amounts: number;
    folders_incl_root: number;
    gap: string;
    verified_counts: Record<string, number>;
  };
  angel_tax_credit: {
    official_rows: number;
    distinct_businesses: number;
    as_of: string;
    source_url: string;
    source_page: string;
    not_published: string[];
  };
}

export interface NmGroup {
  startup: string;
  dedupe_keys: string[];
  reason?: string;
  note?: string;
}

export interface NmClassification {
  basis: string;
  reviewed: string;
  nm_based: NmGroup[];
  nm_connected: NmGroup[];
}

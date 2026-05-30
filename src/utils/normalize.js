import { parseDurationMonths } from './parseDuration';

const INTERNSHALA_LOGO_BASE = 'https://internshala-uploads.internshala.com/logo/';

function logoUrl(raw) {
  if (!raw) return null;
  if (/^https?:\/\//.test(raw)) return raw;
  return `${INTERNSHALA_LOGO_BASE}${raw}`;
}

/**
 * Map a raw Internshala internship object to the app's normalized shape.
 */
function normalizeOne(raw) {
  const stipend = raw.stipend || {};
  return {
    id: raw.id,
    title: raw.title,
    profileName: raw.profile_name || raw.title,
    companyName: raw.company_name,
    companyLogoUrl: logoUrl(raw.company_logo),
    detailUrl: raw.url
      ? `https://internshala.com/internship/detail/${raw.url}`
      : null,
    locations: Array.isArray(raw.location_names) ? raw.location_names : [],
    workFromHome: Boolean(raw.work_from_home),
    partTime: Boolean(raw.part_time),
    durationMonths: parseDurationMonths(raw.duration),
    durationRaw: raw.duration,
    stipendMin: stipend.salaryValue1 ?? 0,
    stipendMax: stipend.salaryValue2 ?? null,
    stipendDisplay: stipend.salary || 'Unpaid',
    startDate: raw.start_date,
    postedOn: raw.posted_on,
    postedLabel: raw.posted_by_label,
    postedLabelType: raw.posted_by_label_type,
    expiringIn: raw.expiring_in,
    isPremium: Boolean(raw.is_premium),
    isInternational: Boolean(raw.is_international_job),
    isForWomen: raw.segment === 'internship_for_women',
    tags: Array.isArray(raw.labels_app_in_card) ? raw.labels_app_in_card : [],
  };
}

/**
 * Convert raw API payload (`{internships_meta, internship_ids}`) to an
 * ordered list of normalized internships.
 */
export function normalizeInternships(payload) {
  if (!payload || !payload.internships_meta) return [];
  const meta = payload.internships_meta;
  const ids =
    Array.isArray(payload.internship_ids) && payload.internship_ids.length > 0
      ? payload.internship_ids
      : Object.keys(meta);
  return ids
    .map((id) => meta[id] ?? meta[String(id)])
    .filter(Boolean)
    .map(normalizeOne);
}

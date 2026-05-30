import { Building2, Calendar, Clock, IndianRupee, MapPin } from 'lucide-react';

function PostedPill({ label, type }) {
  if (!label) return null;
  const color =
    type === 'success'
      ? 'text-success bg-green-50 border-green-100'
      : 'text-ink-muted bg-gray-50 border-gray-200';
  return (
    <span className={`inline-flex items-center text-[11px] px-2 py-0.5 rounded-full border ${color}`}>
      {label}
    </span>
  );
}

function Tag({ children, tone = 'neutral' }) {
  const tones = {
    neutral: 'bg-gray-100 text-ink-muted',
    blue: 'bg-brand-light text-brand-dark',
    pink: 'bg-pink-50 text-pink-700',
    amber: 'bg-amber-50 text-amber-700',
  };
  return (
    <span className={`text-[11px] px-2 py-0.5 rounded ${tones[tone]}`}>{children}</span>
  );
}

function CompanyLogo({ src, name }) {
  if (src) {
    return (
      <img
        src={src}
        alt={`${name} logo`}
        loading="lazy"
        className="w-12 h-12 rounded object-contain bg-white border border-gray-100"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }
  const initial = (name || '?').charAt(0).toUpperCase();
  return (
    <div className="w-12 h-12 rounded bg-brand-light text-brand-dark grid place-items-center font-semibold border border-brand-light">
      {initial}
    </div>
  );
}

export default function InternshipCard({ item }) {
  const locationText = item.workFromHome
    ? 'Work from home'
    : item.locations.length > 0
      ? item.locations.join(', ')
      : 'Location flexible';

  return (
    <article className="bg-white rounded-lg border border-gray-200 shadow-card hover:shadow-cardHover transition p-4 sm:p-5 space-y-3">
      <PostedPill label={item.postedLabel} type={item.postedLabelType} />

      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-ink-muted flex items-center gap-1.5 mt-0.5">
            <Building2 size={14} className="shrink-0" />
            <span className="truncate">{item.companyName}</span>
          </p>
        </div>
        <CompanyLogo src={item.companyLogoUrl} name={item.companyName} />
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-ink-muted">
        <li className="flex items-center gap-1.5">
          <MapPin size={14} className="shrink-0" />
          <span className="truncate">{locationText}</span>
        </li>
        <li className="flex items-center gap-1.5">
          <Clock size={14} className="shrink-0" />
          <span>{item.durationRaw || `${item.durationMonths} Months`}</span>
        </li>
        <li className="flex items-center gap-1.5">
          <IndianRupee size={14} className="shrink-0" />
          <span className="truncate">{item.stipendDisplay}</span>
        </li>
      </ul>

      <div className="flex flex-wrap items-center gap-1.5">
        {item.startDate && (
          <Tag tone="neutral">
            <span className="inline-flex items-center gap-1">
              <Calendar size={11} /> {item.startDate}
            </span>
          </Tag>
        )}
        {item.isPremium && <Tag tone="amber">Actively hiring</Tag>}
        {item.workFromHome && <Tag tone="blue">Work from home</Tag>}
        {item.partTime && <Tag tone="blue">Part-time</Tag>}
        {item.isForWomen && <Tag tone="pink">Internship for women</Tag>}
        {item.isInternational && <Tag tone="amber">International</Tag>}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className="text-xs text-ink-subtle">{item.expiringIn}</span>
        {item.detailUrl ? (
          <a
            href={item.detailUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-brand hover:text-brand-dark"
          >
            View details
          </a>
        ) : (
          <span className="text-sm text-ink-subtle">No link</span>
        )}
      </div>
    </article>
  );
}

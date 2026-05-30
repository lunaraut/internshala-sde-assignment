import { Briefcase, Menu, User } from 'lucide-react';

export default function Navbar({ onOpenMobileFilters }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="lg:hidden p-2 -ml-2 text-ink-muted"
            aria-label="Open filters"
            onClick={onOpenMobileFilters}
          >
            <Menu size={22} />
          </button>
          <a href="/" className="flex items-center gap-2 text-brand font-bold text-xl tracking-tight">
            <span className="inline-block w-7 h-7 rounded bg-brand text-white grid place-items-center text-xs font-bold">
              i
            </span>
            internshala
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-ink">
          <a className="hover:text-brand" href="#">Internships</a>
          <a className="hover:text-brand" href="#">Jobs</a>
          <a className="hover:text-brand" href="#">Courses</a>
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <button className="hidden sm:inline-flex items-center gap-1 text-ink-muted hover:text-brand">
            <Briefcase size={16} /> Hire talent
          </button>
          <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-brand text-brand hover:bg-brand-light">
            <User size={16} /> Login
          </button>
        </div>
      </div>
    </header>
  );
}

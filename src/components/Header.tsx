import { APP_INFO } from '../data/policyData';

interface HeaderProps {
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#data-collected', label: 'Data Use' },
  { href: '#payouts', label: 'Payouts' },
  { href: '#deletion', label: 'Deletion' },
  { href: '#rights', label: 'Rights' },
];

export function Header({ scrollProgress }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-[#9A3412] transition-colors duration-150"
        >
          {APP_INFO.shortName}
        </a>

        <nav
          aria-label="Primary policy navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-stone-900 hover:border-stone-400 transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={`mailto:${APP_INFO.contactEmail}`}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#FAFAF8] bg-[#9A3412] hover:bg-[#7C2D12] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact Support
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-[#9A3412] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}

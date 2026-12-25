import { useState } from 'react';
import { ChevronDown, Printer } from 'lucide-react';
import { POLICY_SECTIONS } from '../data/policyData';

interface TableOfContentsProps {
  activeSection: string;
}

export function TableOfContents({ activeSection }: TableOfContentsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeItem =
    POLICY_SECTIONS.find((s) => s.id === activeSection) ?? POLICY_SECTIONS[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Mobile collapsible section index */}
      <div className="lg:hidden mb-8 border border-stone-200 rounded-lg bg-white toc-rail">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-stone-900 cursor-pointer"
        >
          <span className="truncate">
            <span className="font-mono text-xs text-stone-400 mr-2 tabular-nums">
              {activeItem.number}
            </span>
            {activeItem.title}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-stone-500 shrink-0 ml-3 transition-transform duration-150 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Policy sections"
            className="border-t border-stone-200 px-3 py-2 grid grid-cols-1 sm:grid-cols-2 gap-0.5"
          >
            {POLICY_SECTIONS.map((section) => {
              const isActive = section.id === activeSection;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-baseline gap-2.5 px-2.5 py-2 text-sm rounded transition-colors duration-150 ${
                    isActive
                      ? 'bg-stone-100 text-[#9A3412] font-medium'
                      : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                  }`}
                >
                  <span className="font-mono text-xs tabular-nums text-stone-400 shrink-0">
                    {section.number}
                  </span>
                  <span className="truncate">{section.title}</span>
                </a>
              );
            })}
          </nav>
        )}
      </div>

      {/* Desktop sticky section rail */}
      <aside className="hidden lg:block toc-rail">
        <div className="sticky top-24">
          <p className="text-xs font-medium text-stone-500 mb-3">Contents</p>
          <nav aria-label="Policy sections" className="space-y-0.5">
            {POLICY_SECTIONS.map((section) => {
              const isActive = section.id === activeSection;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`group flex items-baseline gap-2.5 py-1.5 text-[13.5px] leading-snug transition-colors duration-150 ${
                    isActive
                      ? 'text-[#9A3412] font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'text-[#9A3412]'
                        : 'text-stone-400 group-hover:text-stone-600'
                    }`}
                  >
                    {section.number}
                  </span>
                  <span>{section.title}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-stone-200 space-y-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors duration-150 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Print or Save PDF
            </button>
            <div>
              <a
                href="/app-ads.txt"
                className="text-xs font-mono text-stone-500 hover:text-[#9A3412] transition-colors duration-150"
              >
                /app-ads.txt
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

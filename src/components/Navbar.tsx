import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useDialogA11y(
    mobileMenuOpen,
    mobileDrawerRef,
    () => setMobileMenuOpen(false),
    closeButtonRef
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#1C1917]/10 bg-[#F7F4EE]/95 py-3.5 backdrop-blur-sm'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-12">
          {/* Mobile menu trigger (44x44 touch target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-start text-xs uppercase tracking-[0.2em] text-[#1C1917] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46] md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-5 w-5 stroke-[1.25]" />
          </button>

          {/* Desktop left nav */}
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-xs uppercase tracking-[0.22em] text-[#292524] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#8C6D46] after:transition-transform after:duration-300 hover:text-[#8C6D46] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Center Wordmark */}
          <a
            href="#home"
            className="font-editorial text-xl font-normal tracking-[0.22em] text-[#1C1917] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46] sm:text-2xl md:text-[28px]"
          >
            {BRAND_CONFIG.name}
          </a>

          {/* Desktop right nav + Bag */}
          <div className="flex items-center gap-6 md:gap-8">
            <nav aria-label="Secondary" className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.slice(2).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative py-1 text-xs uppercase tracking-[0.22em] text-[#292524] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#8C6D46] after:transition-transform after:duration-300 hover:text-[#8C6D46] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${bagCount} ${bagCount === 1 ? 'item' : 'items'})`}
              className="group relative inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 text-xs uppercase tracking-[0.2em] text-[#1C1917] transition-colors hover:text-[#8C6D46] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.25] transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center border border-[#1C1917]/25 px-1.5 text-[10px] font-medium tracking-normal text-[#1C1917] transition-colors group-hover:border-[#8C6D46] group-hover:text-[#8C6D46]">
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          ref={mobileDrawerRef}
          className="animate-backdrop-in fixed inset-0 z-50 flex flex-col justify-between bg-[#F7F4EE] px-6 py-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-5">
            <span className="font-editorial text-xl tracking-[0.22em] text-[#1C1917]">
              {BRAND_CONFIG.name}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1C1917] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
            >
              <X className="h-6 w-6 stroke-[1.25]" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 py-8">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[48px] items-baseline gap-4 font-editorial text-4xl font-light text-[#1C1917] transition-colors hover:text-[#8C6D46]"
              >
                <span className="font-sans text-xs tracking-[0.2em] text-[#8C6D46]">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#1C1917]/10 pt-6 text-xs text-[#6B635B]">
            <p className="font-editorial text-base italic text-[#1C1917]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-2 tracking-wide">{BRAND_CONFIG.location}</p>
          </div>
        </div>
      )}
    </>
  );
}

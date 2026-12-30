import { BookOpen, Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { BrandMoonIcon } from './BrandIcon';

interface HeaderProps {
  brandName: string;
  announcementEnabled: boolean;
  announcementText: string;
  isReaderOpen: boolean;
  isAdmin: boolean;
  isAdminOpen: boolean;
  onOpenAdmin: () => void;
  onNavigateSection: (sectionId: string) => void;
  onReadTonightsStory: () => void;
  onGoHome: () => void;
}

export function Header({
  brandName,
  announcementEnabled,
  announcementText,
  isReaderOpen,
  isAdmin,
  isAdminOpen,
  onOpenAdmin,
  onNavigateSection,
  onReadTonightsStory,
  onGoHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Stories', id: 'stories' },
    { label: 'Morals', id: 'morals' },
    { label: 'Characters', id: 'characters' },
    { label: 'For Parents', id: 'for-parents' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      onGoHome();
      return;
    }
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1E2A5A]/95 backdrop-blur-md text-white shadow-md">
      {announcementEnabled && announcementText.trim() && (
        <div className="bg-[#FFC94D] px-4 py-1.5 text-center text-xs font-extrabold text-[#232946] sm:text-sm">
          {announcementText}
        </div>
      )}

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8 lg:py-3.5">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display flex items-center gap-2 text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 sm:text-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC94D] rounded-lg"
        >
          <BrandMoonIcon className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
          <span>{brandName}</span>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-[15px] font-semibold text-white/90 md:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="relative py-1 transition-colors hover:text-[#FFC94D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC94D] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Admin Studio + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdmin();
            }}
            className={`hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 sm:inline-flex cursor-pointer ${
              isAdminOpen
                ? 'bg-[#7ED6B2] text-[#16593F]'
                : isAdmin
                ? 'bg-white/18 text-[#FFC94D] hover:bg-white/25'
                : 'bg-white/12 text-white/90 hover:bg-white/20'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onReadTonightsStory();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC94D] px-4 py-2 text-xs font-extrabold text-[#232946] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#ffd268] active:translate-y-0 whitespace-nowrap shrink-0 sm:px-5 sm:py-2.5 sm:text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isReaderOpen ? "Tonight's Story" : "Read Tonight's Story"}</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFC94D]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#1E2A5A] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-base font-semibold text-white/95 transition-colors hover:bg-white/10 hover:text-[#FFC94D] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="mt-1 flex min-h-[44px] w-full items-center gap-2 rounded-xl bg-white/10 px-3 text-left text-base font-bold text-[#7ED6B2] cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Admin Studio</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

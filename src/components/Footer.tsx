import { ShieldCheck } from 'lucide-react';
import { MORALS_LIST, MoralCategory } from '../data/stories';
import { BrandMoonIcon } from './BrandIcon';

interface FooterProps {
  brandName: string;
  footerTagline: string;
  footerCopyright: string;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectMoralFromFooter: (moral: MoralCategory) => void;
  onGoHome: () => void;
}

export function Footer({
  brandName,
  footerTagline,
  footerCopyright,
  isAdmin,
  onOpenAdmin,
  onNavigateSection,
  onSelectMoralFromFooter,
  onGoHome,
}: FooterProps) {
  return (
    <footer className="bg-[#1E2A5A] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={onGoHome}
              className="font-display flex items-center gap-2 text-xl font-extrabold text-white hover:text-[#FFC94D] cursor-pointer"
            >
              <BrandMoonIcon className="h-7 w-7 shrink-0" />
              <span>{brandName}</span>
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">{footerTagline}</p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-base font-extrabold text-[#FFC94D]">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-white/80">
              <li>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="hover:text-[#FFC94D] cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('stories')}
                  className="hover:text-[#FFC94D] cursor-pointer"
                >
                  Story Library
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('characters')}
                  className="hover:text-[#FFC94D] cursor-pointer"
                >
                  Meet Bobo &amp; Friends
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('for-parents')}
                  className="hover:text-[#FFC94D] cursor-pointer"
                >
                  For Parents &amp; Teachers
                </button>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white/60 transition-colors hover:text-[#FFC94D] cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAdmin ? 'Open Admin Studio' : 'Admin Studio'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Morals List */}
          <div className="md:col-span-5">
            <h3 className="font-display text-base font-extrabold text-[#FFC94D]">
              Morals We Teach
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-semibold text-white/80 sm:grid-cols-3">
              {MORALS_LIST.map((moral) => (
                <button
                  key={moral.name}
                  type="button"
                  onClick={() => onSelectMoralFromFooter(moral.name)}
                  className="text-left transition-colors hover:text-[#FFC94D] cursor-pointer"
                >
                  {moral.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/12 pt-6 text-xs text-white/65 sm:flex-row">
          <p>{footerCopyright}</p>
          <p>5-Minute Moral Stories for Kids Ages 3–7</p>
        </div>
      </div>
    </footer>
  );
}

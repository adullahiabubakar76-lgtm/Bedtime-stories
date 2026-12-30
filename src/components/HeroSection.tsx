import { BookOpen, Compass, Sparkles } from 'lucide-react';
import { Character } from '../data/characters';
import { SiteConfig } from '../data/siteConfig';

interface HeroSectionProps {
  config: SiteConfig;
  characters: Character[];
  onStartReading: () => void;
  onBrowseByMoral: () => void;
}

const STARS = [
  { top: '10%', left: '7%', size: 16, delay: '0s', slow: false },
  { top: '18%', left: '22%', size: 11, delay: '0.8s', slow: true },
  { top: '12%', left: '48%', size: 14, delay: '1.4s', slow: false },
  { top: '26%', left: '37%', size: 9, delay: '0.4s', slow: true },
  { top: '14%', right: '20%', size: 13, delay: '1.1s', slow: false },
  { top: '34%', left: '12%', size: 10, delay: '1.9s', slow: true },
  { top: '42%', right: '8%', size: 15, delay: '0.6s', slow: false },
  { bottom: '18%', left: '5%', size: 12, delay: '1.6s', slow: true },
];

export function HeroSection({
  config,
  characters,
  onStartReading,
  onBrowseByMoral,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#1E2A5A] via-[#1B2652] to-[#151E44] text-white"
    >
      {/* Twinkling Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STARS.map((star, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            fill="#FFC94D"
            style={{
              top: star.top,
              left: star.left,
              right: star.right,
              bottom: star.bottom,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
            className={`absolute ${star.slow ? 'animate-twinkle-slow' : 'animate-twinkle'}`}
          >
            <path d="M12 2L14.6 8.8L21.8 9.3L16.2 13.9L18 21L12 17.1L6 21L7.8 13.9L2.2 9.3L9.4 8.8L12 2Z" />
          </svg>
        ))}

        {/* Smiling Crescent Moon */}
        <div className="animate-float absolute right-6 top-6 hidden opacity-95 sm:right-12 sm:top-8 md:block">
          <svg width="78" height="78" viewBox="0 0 96 96" fill="none">
            <circle cx="48" cy="48" r="44" fill="#FFC94D" fillOpacity="0.14" />
            <path
              d="M58 14C40.5 16.5 27 31.4 27 49.5C27 69.1 42.9 85 62.5 85C70.6 85 78.1 82.2 84 77.6C70.4 79.4 57.5 70.1 54.4 56.4C51.3 42.8 58.6 28.9 71.2 23.6C67 17.8 62.8 15 58 14Z"
              fill="#FFC94D"
            />
            <circle cx="44" cy="47" r="2.6" fill="#1E2A5A" />
            <path
              d="M42 56C44.5 59 49.5 59.5 52.5 56.8"
              stroke="#1E2A5A"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Gentle Drifting Soft Cloud Bottom Left */}
        <svg
          width="240"
          height="90"
          viewBox="0 0 240 90"
          fill="none"
          className="animate-cloud absolute -bottom-2 -left-10 opacity-15"
        >
          <path
            d="M25 85H215C228 85 236 75 234 62C232 49 218 42 206 45C201 25 182 12 160 15C146 3 122 3 107 17C92 12 73 20 67 36C49 34 32 44 28 60C16 62 12 77 25 85Z"
            fill="#B8A9E8"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Column: Copy & CTAs */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold tracking-wide text-[#FFC94D]">
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{config.heroEyebrow}</span>
          </p>

          <h1
            className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[52px]"
            style={{ textWrap: 'balance' }}
          >
            {config.heroTitle}
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg lg:mx-0">
            {config.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={onStartReading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF7B8A] px-7 py-3.5 text-base font-extrabold text-white shadow-lg shadow-[#FF7B8A]/25 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#ff6678] active:translate-y-0 whitespace-nowrap shrink-0 sm:w-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC94D]"
            >
              <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{config.heroPrimaryCta}</span>
            </button>
            <button
              type="button"
              onClick={onBrowseByMoral}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#FFC94D]/80 bg-white/10 px-7 py-3.5 text-base font-bold text-[#FFC94D] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFC94D] hover:text-[#232946] active:translate-y-0 whitespace-nowrap shrink-0 sm:w-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Compass className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{config.heroSecondaryCta}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Cute 5-Character Group Illustration Area */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] bg-[#263570] p-2.5 shadow-2xl ring-1 ring-white/15">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#151E44]">
                <img
                  src={config.heroImage}
                  alt="Bobo the baby monkey, Pinky the bunny, Freddy the frog, Tuki the toucan, and Benny the sloth sitting together beneath a starry night sky"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#151E44]/85 via-[#151E44]/30 to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold text-white/95 sm:text-sm">
                  {characters.map((char, index) => (
                    <span key={char.id} className="inline-flex items-center gap-1 whitespace-nowrap">
                      <span aria-hidden="true">{char.emoji}</span>
                      <span>{char.name}</span>
                      {index < characters.length - 1 && (
                        <span aria-hidden="true" className="ml-2 text-white/40">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Soft Curved Bottom Transition into Warm Cream */}
      <div aria-hidden="true" className="relative h-8 w-full overflow-hidden sm:h-12">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-full w-full"
        >
          <path
            d="M0,24 C360,64 1080,-8 1440,32 L1440,60 L0,60 Z"
            fill="#FFF7E8"
          />
        </svg>
      </div>
    </section>
  );
}

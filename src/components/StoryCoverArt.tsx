import { CHARACTERS } from '../data/characters';
import { Story } from '../data/stories';

interface StoryCoverArtProps {
  story: Story;
}

function SceneMotifSvg({ motif }: { motif: Story['sceneMotif'] }) {
  switch (motif) {
    case 'bananas':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M16 42C24 48 40 44 48 22C42 28 30 34 16 42Z" fill="#FFC94D" stroke="#232946" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M22 48C32 52 46 46 52 28" stroke="#FFC94D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'teacup':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M18 28H44V39C44 45 38 49 31 49C24 49 18 45 18 39V28Z" fill="#FFF7E8" stroke="#232946" strokeWidth="2.5" />
          <path d="M44 31H48C51 31 52 34 52 36C52 39 50 41 44 41" stroke="#232946" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'pond':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <ellipse cx="32" cy="42" rx="22" ry="10" fill="#7EC8F7" stroke="#232946" strokeWidth="2.5" />
          <path d="M22 40C25 36 39 36 42 40" stroke="#7ED6B2" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'hill':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M8 50C18 30 30 28 56 50H8Z" fill="#7ED6B2" stroke="#232946" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="44" cy="20" r="4" fill="#FFC94D" />
          <circle cx="24" cy="18" r="2.5" fill="#FFC94D" />
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M32 14L36 25L48 26L38 34L41 46L32 39L23 46L26 34L16 26L28 25L32 14Z" fill="#FFC94D" stroke="#232946" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <circle cx="32" cy="20" r="7" fill="#FFF7E8" />
          <circle cx="43" cy="29" r="7" fill="#FFF7E8" />
          <circle cx="38" cy="42" r="7" fill="#FFF7E8" />
          <circle cx="26" cy="42" r="7" fill="#FFF7E8" />
          <circle cx="21" cy="29" r="7" fill="#FFF7E8" />
          <circle cx="32" cy="32" r="7" fill="#FFC94D" stroke="#232946" strokeWidth="2" />
        </svg>
      );
    case 'berry':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <circle cx="26" cy="38" r="9" fill="#FF7B8A" stroke="#232946" strokeWidth="2.3" />
          <circle cx="39" cy="36" r="9" fill="#B8A9E8" stroke="#232946" strokeWidth="2.3" />
          <path d="M27 28C30 22 36 22 38 27" stroke="#232946" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <rect x="22" y="22" width="20" height="24" rx="5" fill="#FFC94D" stroke="#232946" strokeWidth="2.4" />
          <path d="M26 22C26 16 38 16 38 22" stroke="#FFC94D" strokeWidth="2.4" />
          <circle cx="32" cy="34" r="4" fill="#FFF7E8" />
        </svg>
      );
    case 'feather':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M18 46C22 28 34 18 48 16C44 30 34 42 18 46Z" fill="#7EC8F7" stroke="#232946" strokeWidth="2.3" />
          <path d="M16 48L44 20" stroke="#232946" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'toybox':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <rect x="16" y="28" width="32" height="20" rx="4" fill="#FFC94D" stroke="#232946" strokeWidth="2.4" />
          <rect x="22" y="18" width="10" height="10" rx="2" fill="#FF7B8A" stroke="#232946" strokeWidth="2" />
          <rect x="33" y="20" width="9" height="8" rx="2" fill="#7EC8F7" stroke="#232946" strokeWidth="2" />
        </svg>
      );
    case 'sunshine':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <circle cx="32" cy="32" r="12" fill="#FFC94D" stroke="#232946" strokeWidth="2.4" />
          <path d="M32 10V15M32 49V54M10 32H15M49 32H54M16.5 16.5L20 20M44 44L47.5 47.5M47.5 16.5L44 20M20 44L16.5 47.5" stroke="#232946" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'sprout':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M32 50V28" stroke="#232946" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32 30C20 30 16 20 18 14C26 14 32 20 32 30Z" fill="#7ED6B2" stroke="#232946" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M32 36C44 36 48 26 46 20C38 20 32 26 32 36Z" fill="#FFC94D" stroke="#232946" strokeWidth="2.3" strokeLinejoin="round" />
        </svg>
      );
    case 'tambourine':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <circle cx="32" cy="32" r="16" fill="#FFC94D" stroke="#232946" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="10" fill="#FFF7E8" stroke="#232946" strokeWidth="2" />
          <circle cx="32" cy="14" r="3" fill="#FF7B8A" />
          <circle cx="50" cy="32" r="3" fill="#FF7B8A" />
          <circle cx="32" cy="50" r="3" fill="#FF7B8A" />
          <circle cx="14" cy="32" r="3" fill="#FF7B8A" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <circle cx="32" cy="32" r="17" fill="#FFF7E8" stroke="#232946" strokeWidth="2.5" />
          <path d="M38 22L34 34L22 38L26 26L38 22Z" fill="#FF7B8A" stroke="#232946" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'scooter':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <circle cx="18" cy="46" r="6" fill="#FFC94D" stroke="#232946" strokeWidth="2.4" />
          <circle cx="46" cy="46" r="6" fill="#FFC94D" stroke="#232946" strokeWidth="2.4" />
          <path d="M22 44H42L38 20H44" stroke="#232946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'leafFort':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm" fill="none">
          <path d="M12 48L32 16L52 48H12Z" fill="#7ED6B2" stroke="#232946" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 48V34C26 30 38 30 38 34V48" fill="#FFC94D" stroke="#232946" strokeWidth="2.2" />
        </svg>
      );
  }
}

export function StoryCoverArt({ story }: StoryCoverArtProps) {
  const character = CHARACTERS.find((c) => c.id === story.characterId) ?? CHARACTERS[0];

  return (
    <div
      className="relative h-48 w-full overflow-hidden rounded-t-[1.5rem] p-4"
      style={{ backgroundColor: story.coverBg }}
    >
      {/* Soft Glow Circle */}
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/25"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-white/20"
      />

      <div className="relative flex h-full items-center justify-between gap-3">
        {/* Character Storybook Portrait */}
        <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl bg-white/90 shadow-md ring-4 ring-white/75">
          <img
            src={story.coverImage ?? character.image}
            alt={story.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Right Side Story Number & Motif */}
        <div className="flex h-full flex-1 flex-col items-end justify-between py-1">
          <div className="flex flex-col items-end gap-1.5">
            <span className="font-display text-xs font-extrabold tracking-wide rounded-full px-2.5 py-1 bg-white/85 text-[#232946] shadow-xs tabular-nums">
              Story #{story.number}
            </span>
            {story.activePlay && (
              <span className="text-[11px] font-extrabold rounded-full px-2.5 py-0.5 bg-[#1E2A5A] text-[#FFC94D] shadow-xs whitespace-nowrap">
                Active Play
              </span>
            )}
          </div>

          <div className="rounded-2xl bg-white/75 p-2 shadow-sm backdrop-blur-xs">
            <SceneMotifSvg motif={story.sceneMotif} />
          </div>
        </div>
      </div>
    </div>
  );
}

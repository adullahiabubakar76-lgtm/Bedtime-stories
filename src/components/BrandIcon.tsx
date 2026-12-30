import {
  CheckCircle2,
  Compass,
  Ear,
  Flame,
  HandHeart,
  HandHelping,
  Heart,
  Hourglass,
  MessageCircleHeart,
  ShieldCheck,
  Smile,
  Sun,
} from 'lucide-react';
import type { MoralCategory } from '../data/stories';

export function BrandMoonIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#263570" />
      <path
        d="M35 12C24 13.6 15.5 23 15.5 34.4C15.5 46.8 25.5 56.8 37.9 56.8C43 56.8 47.7 55.1 51.4 52.2C42.9 53.3 34.8 47.5 32.8 38.9C30.8 30.3 35.4 21.5 43.3 18.1C40.7 14.5 38 12.6 35 12Z"
        fill="#FFC94D"
      />
      <path
        d="M31 29.5C34.2 28.1 38.2 28.5 41 30.4C43.8 28.5 47.8 28.1 51 29.5V42.5C47.8 41.2 43.8 41.6 41 43.4C38.2 41.6 34.2 41.2 31 42.5V29.5Z"
        fill="#FFF7E8"
        stroke="#1E2A5A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M41 30.4V43.4" stroke="#7EC8F7" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M44 13L45.3 16.5L49 17.3L45.9 19.6L46.7 23.2L44 21.2L41.3 23.2L42.1 19.6L39 17.3L42.7 16.5L44 13Z"
        fill="#FF7B8A"
      />
      <circle cx="51" cy="22" r="2" fill="#FFC94D" />
    </svg>
  );
}

export function MoralIcon({
  moral,
  className = 'h-4 w-4 shrink-0',
}: {
  moral: MoralCategory;
  className?: string;
}) {
  switch (moral) {
    case 'Sharing':
      return <HandHeart className={className} aria-hidden="true" />;
    case 'Kindness':
      return <Heart className={className} aria-hidden="true" />;
    case 'Honesty':
      return <Compass className={className} aria-hidden="true" />;
    case 'Saying Sorry':
      return <MessageCircleHeart className={className} aria-hidden="true" />;
    case 'Listening':
      return <Ear className={className} aria-hidden="true" />;
    case 'Patience':
      return <Hourglass className={className} aria-hidden="true" />;
    case 'Courage':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Gratitude':
      return <Sun className={className} aria-hidden="true" />;
    case 'Never Give Up':
      return <Flame className={className} aria-hidden="true" />;
    case 'Helping Others':
      return <HandHelping className={className} aria-hidden="true" />;
    case 'Forgiveness':
      return <Smile className={className} aria-hidden="true" />;
    case 'Good Habits':
      return <CheckCircle2 className={className} aria-hidden="true" />;
  }
}

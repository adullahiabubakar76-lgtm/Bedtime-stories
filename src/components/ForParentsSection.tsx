import { BookHeart, CheckCircle2, FileDown, MessageCircleHeart, MoonStar } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SiteConfig } from '../data/siteConfig';

const BENEFITS = [
  {
    title: 'One Moral Per Story',
    description:
      'Each 5-minute tale focuses on a single clear lesson—like sharing, saying sorry, or honesty—so little minds stay calm and never feel overwhelmed.',
    icon: BookHeart,
    iconBg: 'bg-[#FF7B8A]/20 text-[#D94F62]',
  },
  {
    title: 'Calm Ending Built for Sleep',
    description:
      'No scary monsters or noisy cliffhangers. Every story slows down softly with a gentle moonlit goodnight paragraph ready for lights-out.',
    icon: MoonStar,
    iconBg: 'bg-[#B8A9E8]/30 text-[#4F3B99]',
  },
  {
    title: 'Parent Bedtime Question',
    description:
      'Every story includes a warm "Ask Your Child" prompt to spark a 60-second heart-to-heart chat before cuddles and sleep.',
    icon: MessageCircleHeart,
    iconBg: 'bg-[#FFC94D]/30 text-[#996800]',
  },
  {
    title: 'Free Printable PDF View',
    description:
      'Read on your phone at bedtime or click Print / Save PDF inside any story to save a clean, ad-free storybook page for home or classroom.',
    icon: FileDown,
    iconBg: 'bg-[#7ED6B2]/35 text-[#1F7A56]',
  },
];

const STORAGE_KEY = 'bobo_bedtime_signup';

interface ForParentsSectionProps {
  config: SiteConfig;
}

export function ForParentsSection({ config }: ForParentsSectionProps) {
  const [channel, setChannel] = useState<'email' | 'whatsapp'>('email');
  const [contactValue, setContactValue] = useState('');
  const [error, setError] = useState('');
  const [savedContact, setSavedContact] = useState<{
    channel: 'email' | 'whatsapp';
    value: string;
  } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.value && (parsed.channel === 'email' || parsed.channel === 'whatsapp')) {
          setSavedContact(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = contactValue.trim();

    if (channel === 'email') {
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
      if (!validEmail) {
        setError('Please enter a valid email address.');
        return;
      }
    } else {
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        setError('Please enter a valid WhatsApp phone number.');
        return;
      }
    }

    setError('');
    const payload = { channel, value: trimmed };
    setSavedContact(payload);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleReset = () => {
    setSavedContact(null);
    setContactValue('');
    setError('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="for-parents" className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Why Parents & Teachers Recommend It */}
          <div className="lg:col-span-7">
            <p className="text-sm font-extrabold text-[#FF7B8A]">{config.parentsEyebrow}</p>
            <h2 className="font-display mt-1 text-3xl font-extrabold text-[#232946] sm:text-4xl">
              {config.parentsHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#232946]/80">
              {config.parentsBody}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-3xl bg-[#FFFDF9] p-5 shadow-sm ring-1 ring-[#232946]/8"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-3.5 text-lg font-extrabold text-[#232946]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#232946]/80">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Nightly Story Signup Box */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] bg-[#1E2A5A] p-6 text-white shadow-xl sm:p-8">
              <p className="text-sm font-extrabold text-[#FFC94D]">Free Nightly Reminder</p>
              <h3 className="font-display mt-1 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                {config.signupHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {config.signupSubheading}
              </p>

              {savedContact ? (
                <div className="mt-6 rounded-2xl bg-[#7ED6B2]/20 p-5 ring-1 ring-[#7ED6B2]/50">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#7ED6B2]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        You&apos;re all set for bedtime!
                      </p>
                      <p className="mt-1 text-sm text-white/85">
                        Tonight&apos;s stories will arrive via{' '}
                        <span className="font-bold capitalize">{savedContact.channel}</span> at{' '}
                        <span className="font-bold text-[#FFC94D]">{savedContact.value}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-3 text-xs font-bold text-white/75 underline hover:text-white cursor-pointer"
                      >
                        Change delivery preference
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {/* Channel Switcher */}
                  <div
                    role="tablist"
                    aria-label="Choose delivery method"
                    className="grid grid-cols-2 gap-1.5 rounded-full bg-white/10 p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={channel === 'email'}
                      onClick={() => {
                        setChannel('email');
                        setError('');
                      }}
                      className={`rounded-full py-2 text-sm font-extrabold transition-colors cursor-pointer ${
                        channel === 'email'
                          ? 'bg-[#FFC94D] text-[#232946]'
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      Email
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={channel === 'whatsapp'}
                      onClick={() => {
                        setChannel('whatsapp');
                        setError('');
                      }}
                      className={`rounded-full py-2 text-sm font-extrabold transition-colors cursor-pointer ${
                        channel === 'whatsapp'
                          ? 'bg-[#FFC94D] text-[#232946]'
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      WhatsApp
                    </button>
                  </div>

                  <div>
                    <label htmlFor="parent-contact-input" className="sr-only">
                      {channel === 'email' ? 'Parent email address' : 'WhatsApp phone number'}
                    </label>
                    <input
                      id="parent-contact-input"
                      type={channel === 'email' ? 'email' : 'tel'}
                      value={contactValue}
                      onChange={(e) => {
                        setContactValue(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={
                        channel === 'email'
                          ? 'parent@example.com'
                          : '+1 555 234 5678'
                      }
                      className="w-full rounded-full bg-white px-5 py-3.5 text-sm font-bold text-[#232946] placeholder:text-[#232946]/45 focus:outline-none focus:ring-2 focus:ring-[#FFC94D]"
                    />
                    {error && (
                      <p role="alert" className="mt-2 px-2 text-xs font-bold text-[#FF7B8A]">
                        {error}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#FF7B8A] py-3.5 text-base font-extrabold text-white shadow-lg shadow-[#FF7B8A]/25 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#ff6678] active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC94D]"
                  >
                    Send Me Tonight&apos;s Story Free
                  </button>

                  <p className="text-center text-xs text-white/65">
                    Always 100% free for families and preschool teachers.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

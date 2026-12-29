import { BookOpen, Clock, Sparkles } from 'lucide-react';
import { CHARACTERS, Character } from '../data/characters';
import { Story } from '../data/stories';

interface TonightsStoryProps {
  story: Story;
  characters: Character[];
  eyebrow: string;
  heading: string;
  onReadStory: (story: Story) => void;
}

export function TonightsStory({
  story,
  characters,
  eyebrow,
  heading,
  onReadStory,
}: TonightsStoryProps) {
  const character =
    characters.find((c) => c.id === story.characterId) ??
    CHARACTERS.find((c) => c.id === story.characterId) ??
    characters[0] ??
    CHARACTERS[0];

  return (
    <section className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-extrabold text-[#FF7B8A]">{eyebrow}</p>
            <h2 className="font-display text-2xl font-extrabold text-[#232946] sm:text-3xl">
              {heading}
            </h2>
          </div>
        </div>

        <article className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFFDF9] via-[#FFF6DE] to-[#F7EEFF] p-5 shadow-lg shadow-[#1E2A5A]/8 ring-1 ring-[#232946]/8 transition-transform duration-200 hover:-translate-y-1 sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
            {/* Left Image Frame */}
            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#FFC94D]/20 shadow-md ring-4 ring-white md:aspect-square">
                <img
                  src={story.coverImage ?? character.image}
                  alt={`${story.title} illustration featuring ${character.name}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right Story Preview */}
            <div className="flex flex-col justify-center md:col-span-7">
              {/* Age, Time & Moral Metadata */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC94D] px-3.5 py-1 text-xs font-extrabold text-[#232946] whitespace-nowrap">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Moral: {story.moral}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#7EC8F7]/30 px-3.5 py-1 text-xs font-extrabold text-[#1E2A5A] whitespace-nowrap">
                  {story.ageRange}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#7ED6B2]/35 px-3.5 py-1 text-xs font-extrabold text-[#1E2A5A] whitespace-nowrap">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {story.readTime} read
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-extrabold leading-tight text-[#232946] sm:text-3xl">
                {story.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#232946]/85">
                {story.summary}
              </p>

              <p className="mt-3 text-sm font-bold text-[#1E2A5A]/80">
                Good for: <span className="font-semibold text-[#232946]">{story.goodFor}</span>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onReadStory(story)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF7B8A] px-7 py-3.5 text-base font-extrabold text-white shadow-md shadow-[#FF7B8A]/30 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#ff6678] active:translate-y-0 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A5A]"
                >
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                  <span>Read Now</span>
                </button>
                <span className="text-sm font-semibold text-[#232946]/70">
                  Includes parent question &amp; calm goodnight ending
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

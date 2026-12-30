import { BookOpen } from 'lucide-react';
import { Character, CharacterId } from '../data/characters';

interface CharactersSectionProps {
  characters: Character[];
  heading: string;
  subheading: string;
  onFilterByCharacter: (characterId: CharacterId) => void;
}

export function CharactersSection({
  characters,
  heading,
  subheading,
  onFilterByCharacter,
}: CharactersSectionProps) {
  return (
    <section
      id="characters"
      className="scroll-mt-20 bg-[#B8A9E8]/22 px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-extrabold text-[#1E2A5A]">Friendly Bedtime Guides</p>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-[#232946] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-base text-[#232946]/80">{subheading}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {characters.map((char) => (
            <article
              key={char.id}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-[#FFFDF9] p-4 shadow-md shadow-[#1E2A5A]/6 ring-1 ring-[#232946]/8 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div
                className={`relative aspect-square overflow-hidden rounded-[1.25rem] ${char.accentBg} ring-2 ${char.accentRing}`}
              >
                <img
                  src={char.image}
                  alt={`${char.name} — ${char.species}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-extrabold text-[#232946]">
                    {char.name}
                  </h3>
                  <span aria-hidden="true" className="text-lg">
                    {char.emoji}
                  </span>
                </div>

                <p className="text-xs font-extrabold text-[#FF7B8A]">
                  {char.species} · {char.role}
                </p>

                <p className="mt-2 text-xs font-bold text-[#1E2A5A]/80">
                  {char.outfit}
                </p>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#232946]/80">
                  {char.bio}
                </p>

                <button
                  type="button"
                  onClick={() => onFilterByCharacter(char.id)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FFF7E8] py-2 text-xs font-extrabold text-[#1E2A5A] ring-1 ring-[#1E2A5A]/15 transition-colors hover:bg-[#FFC94D] hover:ring-[#FFC94D] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E2A5A]"
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Read {char.name}&apos;s Stories</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

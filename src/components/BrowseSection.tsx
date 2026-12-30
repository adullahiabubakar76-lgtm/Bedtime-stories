import {
  BookOpen,
  Check,
  Footprints,
  Heart,
  MessageCircle,
  RotateCcw,
  Search,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Character, CharacterId } from '../data/characters';
import { AgeFilter, MORALS_LIST, MoralCategory, Story } from '../data/stories';
import { StoryStatsData } from '../lib/storyCommunity';
import { MoralIcon } from './BrandIcon';
import { StoryCoverArt } from './StoryCoverArt';

interface BrowseSectionProps {
  stories: Story[];
  characters: Character[];
  totalCatalogCount: number;
  selectedMoral: MoralCategory | 'All';
  onSelectMoral: (moral: MoralCategory | 'All') => void;
  selectedAge: AgeFilter;
  onSelectAge: (age: AgeFilter) => void;
  selectedCharacter: CharacterId | 'All';
  onSelectCharacter: (characterId: CharacterId | 'All') => void;
  activePlayOnly: boolean;
  onToggleActivePlayOnly: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenStory: (story: Story) => void;
  statsByStoryId: Record<string, StoryStatsData>;
  likedStoryIds: Set<string>;
  onToggleLike: (storyId: string) => void;
  onShareStory: (story: Story) => Promise<boolean>;
  showBrowseFilters: boolean;
  enableLikes: boolean;
  enableShareButton: boolean;
}

const AGE_OPTIONS: { value: AgeFilter; label: string }[] = [
  { value: 'All', label: 'All Ages (3–7)' },
  { value: '3-5', label: 'Ages 3–5' },
  { value: '4-6', label: 'Ages 4–6' },
  { value: '6-7', label: 'Ages 6–7' },
];

export function BrowseSection({
  stories,
  characters,
  totalCatalogCount,
  selectedMoral,
  onSelectMoral,
  selectedAge,
  onSelectAge,
  selectedCharacter,
  onSelectCharacter,
  activePlayOnly,
  onToggleActivePlayOnly,
  searchQuery,
  onSearchChange,
  onOpenStory,
  statsByStoryId,
  likedStoryIds,
  onToggleLike,
  onShareStory,
  showBrowseFilters,
  enableLikes,
  enableShareButton,
}: BrowseSectionProps) {
  const [copiedStoryId, setCopiedStoryId] = useState<string | null>(null);

  const activeCharacter =
    selectedCharacter !== 'All'
      ? characters.find((c) => c.id === selectedCharacter)
      : undefined;

  const hasActiveFilters =
    selectedMoral !== 'All' ||
    selectedAge !== 'All' ||
    selectedCharacter !== 'All' ||
    activePlayOnly ||
    searchQuery.trim().length > 0;

  const clearAllFilters = () => {
    onSelectMoral('All');
    onSelectAge('All');
    onSelectCharacter('All');
    if (activePlayOnly) onToggleActivePlayOnly();
    onSearchChange('');
  };

  const handleShareClick = async (story: Story) => {
    const shared = await onShareStory(story);
    if (shared) {
      setCopiedStoryId(story.id);
      setTimeout(() => {
        setCopiedStoryId((curr) => (curr === story.id ? null : curr));
      }, 2200);
    }
  };

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Browse by Moral, Friend, Age & Search */}
        {showBrowseFilters && (
          <div
            id="morals"
            className="scroll-mt-24 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-sm ring-1 ring-[#232946]/8 sm:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-extrabold text-[#FF7B8A]">Choose Tonight&apos;s Lesson</p>
                <h2 className="font-display text-2xl font-extrabold text-[#232946] sm:text-3xl">
                  Browse by Moral
                </h2>
              </div>
              {selectedMoral !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectMoral('All')}
                  className="self-start text-sm font-bold text-[#1E2A5A] underline decoration-[#FF7B8A] decoration-2 underline-offset-4 hover:text-[#FF7B8A] cursor-pointer"
                >
                  Show all morals
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onSelectMoral('All')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E2A5A] ${
                  selectedMoral === 'All'
                    ? 'bg-[#1E2A5A] text-white shadow-md'
                    : 'bg-[#232946]/8 text-[#232946] hover:bg-[#232946]/15'
                }`}
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>All Morals</span>
              </button>

              {MORALS_LIST.map((moralItem) => {
                const isSelected = selectedMoral === moralItem.name;
                return (
                  <button
                    key={moralItem.name}
                    type="button"
                    onClick={() => onSelectMoral(isSelected ? 'All' : moralItem.name)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E2A5A] ${
                      isSelected ? moralItem.activeBgClass : moralItem.bgClass
                    }`}
                  >
                    <MoralIcon moral={moralItem.name} className="h-4 w-4 shrink-0" />
                    <span>{moralItem.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Filter by Character Friend */}
            <div className="mt-7 border-t border-[#232946]/10 pt-6">
              <p className="mb-2.5 text-sm font-extrabold text-[#232946]/80">
                Find by Friend &amp; Play Style
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectCharacter('All')}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCharacter === 'All'
                      ? 'bg-[#1E2A5A] text-white shadow-sm'
                      : 'bg-[#FFF7E8] text-[#232946] ring-1 ring-[#232946]/12 hover:bg-[#B8A9E8]/25'
                  }`}
                >
                  All Friends
                </button>

                {characters.map((char) => {
                  const isActive = selectedCharacter === char.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => onSelectCharacter(isActive ? 'All' : char.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#B8A9E8] text-[#232946] shadow-sm'
                          : 'bg-[#FFF7E8] text-[#232946] ring-1 ring-[#232946]/12 hover:bg-[#B8A9E8]/25'
                      }`}
                    >
                      <span aria-hidden="true">{char.emoji}</span>
                      <span>{char.name}</span>
                    </button>
                  );
                })}

              <button
                type="button"
                onClick={onToggleActivePlayOnly}
                aria-pressed={activePlayOnly}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activePlayOnly
                    ? 'bg-[#7ED6B2] text-[#232946] shadow-sm'
                    : 'bg-[#7ED6B2]/20 text-[#1E2A5A] ring-1 ring-[#7ED6B2]/45 hover:bg-[#7ED6B2]/40'
                }`}
              >
                <Footprints className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Active Play Stories</span>
              </button>
            </div>
          </div>

          {/* Browse by Age + Search Bar */}
          <div className="mt-6 grid items-center gap-5 border-t border-[#232946]/10 pt-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2.5 text-sm font-extrabold text-[#232946]/80">Browse by Age</p>
              <div className="flex flex-wrap gap-2.5">
                {AGE_OPTIONS.map((ageOpt) => {
                  const isActive = selectedAge === ageOpt.value;
                  return (
                    <button
                      key={ageOpt.value}
                      type="button"
                      onClick={() => onSelectAge(ageOpt.value)}
                      className={`min-h-[42px] rounded-full px-4 py-2 text-sm font-extrabold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E2A5A] ${
                        isActive
                          ? 'bg-[#FF7B8A] text-white shadow-sm'
                          : 'bg-[#FFF7E8] text-[#232946] ring-1 ring-[#232946]/12 hover:bg-[#FFC94D]/25'
                      }`}
                    >
                      {ageOpt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <label
                htmlFor="story-search"
                className="mb-2.5 block text-sm font-extrabold text-[#232946]/80"
              >
                Search Stories for Kids &amp; Friends
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#232946]/50"
                  aria-hidden="true"
                />
                <input
                  id="story-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search friend, dance, garden, sharing..."
                  className="w-full rounded-full bg-[#FFF7E8] py-3 pl-11 pr-10 text-sm font-semibold text-[#232946] placeholder:text-[#232946]/45 ring-1 ring-[#232946]/15 transition-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7B8A]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#232946]/60 hover:bg-[#232946]/10 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
          </div>
        )}

        {/* Story Library Grid */}
        <div id="stories" className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#232946] sm:text-3xl">
                Story Library
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#232946]/70">
                Showing {stories.length} of {totalCatalogCount} stories
                {selectedMoral !== 'All' ? ` for ${selectedMoral}` : ''}
                {selectedAge !== 'All' ? ` · Ages ${selectedAge}` : ''}
                {activeCharacter ? ` · Starring ${activeCharacter.name}` : ''}
                {activePlayOnly ? ' · Active Play' : ''}
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B8A9E8]/25 px-4 py-2 text-sm font-extrabold text-[#1E2A5A] transition-colors hover:bg-[#B8A9E8]/45 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {stories.length === 0 ? (
            <div className="rounded-[2rem] bg-[#FFFDF9] px-6 py-14 text-center shadow-sm ring-1 ring-[#232946]/10">
              <p className="font-display text-2xl font-bold text-[#232946]">
                No stories match that filter yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-[#232946]/75">
                Try clearing your search or choosing &ldquo;All Ages&rdquo; to see all{' '}
                {totalCatalogCount} bedtime &amp; active play stories.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 rounded-full bg-[#FF7B8A] px-6 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#ff6678] cursor-pointer"
              >
                Show All {totalCatalogCount} Stories
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => {
                const stats = statsByStoryId[story.id];
                const likesCount = stats?.likesCount ?? 0;
                const commentsCount = stats?.commentsCount ?? 0;
                const isLiked = likedStoryIds.has(story.id);
                const isCopied = copiedStoryId === story.id;

                return (
                  <article
                    key={story.id}
                    onClick={() => onOpenStory(story)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] bg-[#FFFDF9] shadow-md shadow-[#1E2A5A]/6 ring-1 ring-[#232946]/8 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#1E2A5A]/12"
                  >
                    <StoryCoverArt story={story} />

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {/* Clean unboxed metadata row */}
                      <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#1E2A5A]/75">
                        <span className="text-[#FF7B8A]">{story.moral}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.ageRange}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.readTime}</span>
                      </div>

                      <h3 className="font-display mt-2 text-xl font-extrabold leading-snug text-[#232946] group-hover:text-[#1E2A5A]">
                        {story.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#232946]/80">
                        {story.summary}
                      </p>

                      <div className="mt-auto pt-4">
                        <p className="mb-3 rounded-xl bg-[#FFF7E8] px-3 py-2 text-xs font-bold text-[#232946]/85">
                          Good for: <span className="font-semibold">{story.goodFor}</span>
                        </p>

                        {/* Like, Comment Count & Share with Friends Row */}
                        {(enableLikes || enableShareButton) && (
                          <div className="mb-3 flex items-center justify-between gap-2 text-xs font-extrabold text-[#232946]/75">
                            <div className="flex items-center gap-2">
                              {enableLikes && (
                                <button
                                  type="button"
                                  aria-label={isLiked ? `Unlike ${story.title}` : `Like ${story.title}`}
                                  aria-pressed={isLiked}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleLike(story.id);
                                  }}
                                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 transition-colors cursor-pointer ${
                                    isLiked
                                      ? 'bg-[#FF7B8A]/18 text-[#D94F62]'
                                      : 'bg-[#232946]/6 text-[#232946]/75 hover:bg-[#FF7B8A]/15 hover:text-[#D94F62]'
                                  }`}
                                >
                                  <Heart
                                    className={`h-3.5 w-3.5 ${isLiked ? 'fill-[#FF7B8A] text-[#FF7B8A]' : ''}`}
                                    aria-hidden="true"
                                  />
                                  <span className="tabular-nums">{likesCount}</span>
                                </button>
                              )}

                              <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#232946]/6 px-3 py-1 text-[#232946]/75">
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span className="tabular-nums">{commentsCount}</span>
                              </span>
                            </div>

                            {enableShareButton && (
                              <button
                                type="button"
                                aria-label={`Share ${story.title} with friends`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleShareClick(story);
                                }}
                                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                                  isCopied
                                    ? 'bg-[#7ED6B2]/35 text-[#16593F]'
                                    : 'bg-[#7EC8F7]/25 text-[#1E2A5A] hover:bg-[#7EC8F7]/45'
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Share</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenStory(story);
                          }}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E2A5A] py-2.5 text-sm font-extrabold text-white transition-colors group-hover:bg-[#FF7B8A] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFC94D]"
                        >
                          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Read Story</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

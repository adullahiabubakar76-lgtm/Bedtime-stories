import { User } from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  LogOut,
  MessageCircle,
  Printer,
  Send,
  Share2,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CHARACTERS, Character } from '../data/characters';
import { Story } from '../data/stories';
import {
  StoryCommentItem,
  StoryStatsData,
  addStoryComment,
  deleteStoryComment,
  subscribeStoryComments,
} from '../lib/storyCommunity';
import { StoryExercisesSection } from './StoryExercisesSection';

interface StoryReaderProps {
  story: Story;
  characters: Character[];
  totalStories: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onBack: () => void;
  onPrevious: () => void;
  onNext: () => void;
  user: User | null;
  authReady: boolean;
  onSignIn: () => Promise<User | null>;
  onSignOut: () => Promise<void>;
  storyStats?: StoryStatsData;
  isLiked: boolean;
  onToggleLike: (storyId: string) => void;
  onShareStory: (story: Story) => Promise<boolean>;
  enableLikes: boolean;
  enableComments: boolean;
  enableExercises: boolean;
  enableShareButton: boolean;
}

export function StoryReader({
  story,
  characters,
  totalStories,
  hasPrevious,
  hasNext,
  onBack,
  onPrevious,
  onNext,
  user,
  authReady,
  onSignIn,
  onSignOut,
  storyStats,
  isLiked,
  onToggleLike,
  onShareStory,
  enableLikes,
  enableComments,
  enableExercises,
  enableShareButton,
}: StoryReaderProps) {
  const [largeText, setLargeText] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [comments, setComments] = useState<StoryCommentItem[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState('');

  const character =
    characters.find((c) => c.id === story.characterId) ??
    CHARACTERS.find((c) => c.id === story.characterId) ??
    characters[0] ??
    CHARACTERS[0];
  const likesCount = storyStats?.likesCount ?? 0;
  const hasExistingStatsDoc = Boolean(storyStats);

  useEffect(() => {
    if (user?.displayName && !authorName) {
      setAuthorName(user.displayName);
    }
  }, [user, authorName]);

  useEffect(() => {
    if (!enableComments) {
      setComments([]);
      return;
    }
    const unsubscribe = subscribeStoryComments(story.id, (items) => {
      setComments(items);
    });
    return () => unsubscribe();
  }, [story.id, enableComments]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleShareClick = async () => {
    const shared = await onShareStory(story);
    if (shared) {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleCommentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCommentError('');

    if (!user) {
      const signedInUser = await onSignIn();
      if (!signedInUser) return;
    }

    const trimmed = commentText.trim();
    if (!trimmed) {
      setCommentError('Please write a short note or question before posting.');
      return;
    }

    setSubmittingComment(true);
    try {
      await addStoryComment(
        story.id,
        authorName.trim() || user?.displayName || 'Kind Parent',
        trimmed,
        hasExistingStatsDoc
      );
      setCommentText('');
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : 'Could not post comment.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await deleteStoryComment(story.id, commentId, hasExistingStatsDoc);
    } catch {
      setCommentError('Could not delete comment. Please try again.');
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF7E8] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        {/* Top Reader Toolbar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFFDF9] px-5 py-2 text-sm font-extrabold text-[#1E2A5A] shadow-sm ring-1 ring-[#232946]/10 transition-colors hover:bg-[#FFC94D]/25 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Stories</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {enableShareButton && (
              <button
                type="button"
                onClick={handleShareClick}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                  copiedShare
                    ? 'bg-[#7ED6B2] text-[#16593F]'
                    : 'bg-[#7EC8F7]/30 text-[#1E2A5A] hover:bg-[#7EC8F7]/50'
                }`}
              >
                {copiedShare ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Link Copied for Friends!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>Share with Friends</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setLargeText((prev) => !prev)}
              aria-pressed={largeText}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                largeText
                  ? 'bg-[#1E2A5A] text-white'
                  : 'bg-[#FFFDF9] text-[#232946] ring-1 ring-[#232946]/10 hover:bg-[#B8A9E8]/20'
              }`}
            >
              <Type className="h-4 w-4" aria-hidden="true" />
              <span>{largeText ? 'Extra Large Text' : 'Larger Text'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FFFDF9] px-4 py-2 text-xs font-extrabold text-[#1E2A5A] ring-1 ring-[#232946]/10 transition-colors hover:bg-[#7ED6B2]/25 cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Storybook Sheet */}
        <article className="overflow-hidden rounded-[2.25rem] bg-[#FFFDF9] shadow-xl shadow-[#1E2A5A]/8 ring-1 ring-[#232946]/8">
          {/* Reader Header Banner */}
          <div className="bg-gradient-to-br from-[#1E2A5A] to-[#293975] p-6 text-white sm:p-10">
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-3xl bg-white/15 shadow-lg ring-4 ring-white/25 sm:h-32 sm:w-32">
                <img
                  src={story.coverImage ?? character.image}
                  alt={story.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold text-[#FFC94D] sm:justify-start">
                  <span>
                    Story {story.number} of {totalStories}
                  </span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span>{story.moral}</span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span>{story.ageRange}</span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span>{story.readTime} read</span>
                </div>

                <h1
                  className="font-display mt-2.5 text-3xl font-extrabold leading-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {story.title}
                </h1>

                <p className="mt-2 text-sm font-semibold text-white/80">
                  Starring {character.name} ({character.species}) · Good for: {story.goodFor}
                </p>
              </div>
            </div>
          </div>

          {/* Story Body Paragraphs + Picture Book Scenes */}
          <div className="space-y-6 px-6 py-8 sm:px-12 sm:py-10">
            {(story.scenes ?? [])
              .filter((s) => s.afterParagraph < 0)
              .map((scene, sIdx) => (
                <figure
                  key={`intro-${sIdx}`}
                  className="overflow-hidden rounded-3xl bg-[#FFF7E8] p-2.5 shadow-sm ring-1 ring-[#232946]/10"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#1E2A5A]/5">
                    <img
                      src={scene.image}
                      alt={scene.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {scene.caption && (
                    <figcaption className="px-3 pt-2.5 pb-1 text-center text-sm font-bold text-[#1E2A5A]/80">
                      {scene.caption}
                    </figcaption>
                  )}
                </figure>
              ))}

            {story.paragraphs.map((paragraph, index) => {
              const scenesAfter = (story.scenes ?? []).filter((s) => s.afterParagraph === index);
              return (
                <div key={index} className="space-y-6">
                  <p
                    className={`leading-[1.8] text-[#232946] ${
                      largeText ? 'text-xl sm:text-[22px]' : 'text-lg sm:text-[19px]'
                    }`}
                  >
                    {paragraph}
                  </p>

                  {scenesAfter.map((sceneAfter, sIdx) => (
                    <figure
                      key={`${index}-${sIdx}`}
                      className="overflow-hidden rounded-3xl bg-[#FFF7E8] p-2.5 shadow-sm ring-1 ring-[#232946]/10"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#1E2A5A]/5">
                        <img
                          src={sceneAfter.image}
                          alt={sceneAfter.caption}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {sceneAfter.caption && (
                        <figcaption className="px-3 pt-2.5 pb-1 text-center text-sm font-bold text-[#1E2A5A]/80">
                          {sceneAfter.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              );
            })}

            {(story.scenes ?? [])
              .filter((s) => s.afterParagraph >= story.paragraphs.length)
              .map((scene, sIdx) => (
                <figure
                  key={`end-${sIdx}`}
                  className="overflow-hidden rounded-3xl bg-[#FFF7E8] p-2.5 shadow-sm ring-1 ring-[#232946]/10"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#1E2A5A]/5">
                    <img
                      src={scene.image}
                      alt={scene.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {scene.caption && (
                    <figcaption className="px-3 pt-2.5 pb-1 text-center text-sm font-bold text-[#1E2A5A]/80">
                      {scene.caption}
                    </figcaption>
                  )}
                </figure>
              ))}

            {/* Chant-Together Repeat Phrase */}
            <div className="my-8 rounded-3xl bg-[#B8A9E8]/22 p-6 text-center ring-1 ring-[#B8A9E8]/40">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#4F3B99]">
                Chant Together With Your Child
              </p>
              <p className="font-display mt-2 text-xl font-extrabold text-[#232946] sm:text-2xl">
                &ldquo;{story.repeatPhrase}&rdquo;
              </p>
            </div>

            {/* Mint Green Today's Moral Box */}
            <section
              aria-label="Today's Moral"
              className="rounded-3xl bg-[#7ED6B2]/30 p-6 ring-1 ring-[#7ED6B2]/60 sm:p-7"
            >
              <div className="flex items-center gap-2 text-[#16593F]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-extrabold">Today&apos;s Moral</h2>
              </div>
              <p className="mt-2 text-base font-bold leading-relaxed text-[#232946] sm:text-lg">
                {story.moralBox}
              </p>
            </section>

            {/* Sunny Yellow Ask Your Child Parent Question Box */}
            <section
              aria-label="Ask Your Child"
              className="rounded-3xl bg-[#FFC94D]/30 p-6 ring-1 ring-[#FFC94D]/70 sm:p-7"
            >
              <h2 className="font-display text-xl font-extrabold text-[#232946]">
                Ask Your Child
              </h2>
              <p className="mt-2 text-base font-bold leading-relaxed text-[#232946] sm:text-lg">
                &ldquo;{story.parentQuestion}&rdquo;
              </p>
            </section>

            {/* Calm Goodnight Ending */}
            <section
              aria-label="Goodnight Ending"
              className="rounded-3xl bg-gradient-to-br from-[#1E2A5A] to-[#151E44] p-7 text-center text-white sm:p-9"
            >
              <div aria-hidden="true" className="mb-2 text-3xl">
                🌙
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#FFC94D]">Goodnight</h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                {story.goodnightEnding}
              </p>
            </section>
          </div>
        </article>

        {/* Interactive End-of-Story Exercises */}
        {enableExercises && <StoryExercisesSection story={story} />}

        {/* Like Button, Share with Friends & Comment Box */}
        {(enableLikes || enableComments || enableShareButton) && (
          <section
            aria-label="Story Likes and Comments"
            className="no-print mt-8 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md shadow-[#1E2A5A]/6 ring-1 ring-[#232946]/8 sm:p-8"
          >
            {/* Like & Share Row */}
            {(enableLikes || enableShareButton) && (
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232946]/10 pb-6">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                    Did Your Child Enjoy This Story?
                  </h2>
                  <p className="text-sm font-semibold text-[#232946]/70">
                    {enableComments
                      ? 'Leave a heart, share with parent friends, or post a bedtime note below.'
                      : 'Leave a heart or share this bedtime story with parent friends.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {enableLikes && (
                    <button
                      type="button"
                      aria-pressed={isLiked}
                      onClick={() => onToggleLike(story.id)}
                      className={`inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold transition-all duration-150 hover:-translate-y-0.5 cursor-pointer ${
                        isLiked
                          ? 'bg-[#FF7B8A] text-white shadow-md shadow-[#FF7B8A]/25'
                          : 'bg-[#FF7B8A]/15 text-[#D94F62] hover:bg-[#FF7B8A]/25'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isLiked ? 'fill-white text-white' : 'text-[#D94F62]'}`}
                        aria-hidden="true"
                      />
                      <span>{isLiked ? 'Liked' : 'Like Story'}</span>
                      <span className="rounded-full bg-white/30 px-2 py-0.5 text-xs tabular-nums">
                        {likesCount}
                      </span>
                    </button>
                  )}

                  {enableShareButton && (
                    <button
                      type="button"
                      onClick={handleShareClick}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FFC94D] px-5 py-2.5 text-sm font-extrabold text-[#232946] shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      {copiedShare ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied Link!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-4 w-4" aria-hidden="true" />
                          <span>Share with Friends</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Comment Form */}
            {enableComments && (
              <div className={enableLikes || enableShareButton ? 'mt-6' : ''}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display flex items-center gap-2 text-xl font-extrabold text-[#232946]">
                    <MessageCircle className="h-5 w-5 text-[#1E2A5A]" aria-hidden="true" />
                    <span>Parent &amp; Friend Comments ({comments.length})</span>
                  </h3>

              {authReady && user && (
                <div className="flex items-center gap-3 text-xs font-bold text-[#232946]/70">
                  <span>Signed in as {user.displayName || 'Friend'}</span>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="inline-flex items-center gap-1 text-[#1E2A5A] underline hover:text-[#FF7B8A] cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>

            {!authReady ? (
              <p className="text-sm font-semibold text-[#232946]/65">Loading comments...</p>
            ) : !user ? (
              <div className="rounded-3xl bg-[#FFF7E8] p-5 ring-1 ring-[#232946]/10 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <div>
                  <p className="font-display text-lg font-extrabold text-[#232946]">
                    Join the Story Circle
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#232946]/75">
                    Sign in once with Google to like stories and leave kind comments for other
                    families.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="mt-4 shrink-0 rounded-full bg-[#1E2A5A] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#FF7B8A] sm:mt-0 cursor-pointer"
                >
                  Sign in with Google
                </button>
              </div>
            ) : (
              <form onSubmit={handleCommentSubmit} className="space-y-3 rounded-3xl bg-[#FFF7E8] p-5 ring-1 ring-[#232946]/10">
                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="comment-author-name"
                      className="mb-1 block text-xs font-extrabold text-[#232946]/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="comment-author-name"
                      type="text"
                      maxLength={60}
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g., Sarah (Leo's Mom)"
                      className="w-full rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15 focus:outline-none focus:ring-2 focus:ring-[#FF7B8A]"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <label
                      htmlFor="comment-text-input"
                      className="mb-1 block text-xs font-extrabold text-[#232946]/75"
                    >
                      Share what your child loved ({400 - commentText.length} left)
                    </label>
                    <textarea
                      id="comment-text-input"
                      rows={2}
                      maxLength={400}
                      value={commentText}
                      onChange={(e) => {
                        setCommentText(e.target.value);
                        if (commentError) setCommentError('');
                      }}
                      placeholder="My kids chanted the rhyme all the way to sleep!"
                      className="w-full resize-none rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15 focus:outline-none focus:ring-2 focus:ring-[#FF7B8A]"
                    />
                  </div>
                </div>

                {commentError && (
                  <p role="alert" className="text-xs font-bold text-[#D94F62]">
                    {commentError}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingComment}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF7B8A] px-6 py-2 text-sm font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#ff6678] disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submittingComment ? 'Posting...' : 'Post Comment'}</span>
                  </button>
                </div>
              </form>
            )}

            {/* Comment List */}
            <div className="mt-5 space-y-3">
              {comments.length === 0 ? (
                <p className="rounded-2xl bg-[#FFF7E8]/70 px-4 py-5 text-center text-sm font-semibold text-[#232946]/65">
                  No comments yet—be the first family or friend to share a bedtime note!
                </p>
              ) : (
                comments.map((comment) => {
                  const isOwner = user?.uid === comment.authorId;
                  return (
                    <div
                      key={comment.id}
                      className="flex items-start justify-between gap-3 rounded-2xl bg-[#FFF7E8] px-4 py-3.5 ring-1 ring-[#232946]/8"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#1E2A5A]">
                          <span>{comment.authorName}</span>
                          <span aria-hidden="true" className="text-[#232946]/35">
                            ·
                          </span>
                          <span className="font-semibold text-[#232946]/60">
                            {new Date(comment.createdAtMs).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#232946]">
                          {comment.text}
                        </p>
                      </div>

                      {isOwner && (
                        <button
                          type="button"
                          aria-label="Delete your comment"
                          onClick={() => handleDeleteComment(comment.id)}
                          className="shrink-0 rounded-full p-2 text-[#232946]/45 transition-colors hover:bg-[#FF7B8A]/15 hover:text-[#D94F62] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
          </section>
        )}

        {/* Bottom Previous / Next Story Buttons */}
        <div className="no-print mt-8 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            disabled={!hasPrevious}
            onClick={onPrevious}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFFDF9] px-6 py-3 text-sm font-extrabold text-[#1E2A5A] shadow-sm ring-1 ring-[#232946]/12 transition-all hover:-translate-y-0.5 hover:bg-[#FFC94D] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-[#FFFDF9] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous Story</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-transparent px-5 py-3 text-sm font-extrabold text-[#232946]/75 hover:text-[#1E2A5A] cursor-pointer"
          >
            Browse All Stories
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FF7B8A] px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-[#FF7B8A]/25 transition-all hover:-translate-y-0.5 hover:bg-[#ff6678] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 cursor-pointer"
          >
            <span>Next Story</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}

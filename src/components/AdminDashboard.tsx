import { User } from 'firebase/auth';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Heart,
  Image as ImageIcon,
  LayoutDashboard,
  MessageCircle,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { Character } from '../data/characters';
import { DEFAULT_SITE_CONFIG, STORY_ART_GALLERY, SiteConfig } from '../data/siteConfig';
import { MORALS_LIST, MoralCategory, STORIES, Story } from '../data/stories';
import { StoryExercises, StoryQuizQuestion, getStoryExercises } from '../data/storyExercises';
import {
  AdminMember,
  BOOTSTRAPPED_ADMIN_EMAIL,
  ManagedStoryRecord,
  addAdminMember,
  deleteManagedStory,
  fetchAdminMembers,
  fetchRecentCommentsForAdmin,
  isValidSafeImageUrl,
  removeAdminMember,
  saveManagedCharacter,
  saveManagedStory,
  saveSiteConfig,
  slugifyStoryTitle,
  syncStarterStoriesToFirestore,
} from '../lib/adminService';
import { compressDeviceImage, formatImageLabel } from '../lib/imageUpload';
import { StoryCommentItem, StoryStatsData, deleteStoryComment } from '../lib/storyCommunity';

type AdminTab = 'stories' | 'frontend' | 'characters' | 'community';

interface AdminDashboardProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  checkingAdmin: boolean;
  signingIn?: boolean;
  authError?: string | null;
  onSignIn: () => Promise<User | null>;
  onSignOut: () => Promise<void>;
  onBackToSite: () => void;
  allStories: ManagedStoryRecord[];
  cloudStoryIds: Set<string>;
  siteConfig: SiteConfig;
  characters: Character[];
  statsByStoryId: Record<string, StoryStatsData>;
  onPreviewStory: (story: Story) => void;
}

const COVER_BG_PRESETS = [
  { label: 'Sunny Yellow', bg: '#FFC94D', accent: '#1E2A5A' },
  { label: 'Coral Pink', bg: '#FF7B8A', accent: '#FFF7E8' },
  { label: 'Mint Green', bg: '#7ED6B2', accent: '#1E2A5A' },
  { label: 'Soft Lavender', bg: '#B8A9E8', accent: '#1E2A5A' },
  { label: 'Sky Blue', bg: '#7EC8F7', accent: '#1E2A5A' },
  { label: 'Night Navy', bg: '#1E2A5A', accent: '#FFC94D' },
];

const MOTIF_OPTIONS: Story['sceneMotif'][] = [
  'bananas',
  'teacup',
  'pond',
  'hill',
  'stars',
  'flower',
  'berry',
  'lantern',
  'feather',
  'toybox',
  'sunshine',
  'sprout',
  'tambourine',
  'compass',
  'scooter',
  'leafFort',
];

interface StoryFormState {
  isNew: boolean;
  id: string;
  number: number;
  status: 'published' | 'draft';
  title: string;
  moral: MoralCategory;
  secondaryMorals: MoralCategory[];
  minAge: number;
  maxAge: number;
  readTime: string;
  goodFor: string;
  characterId: Character['id'];
  coverBg: string;
  coverAccent: string;
  sceneMotif: Story['sceneMotif'];
  activePlay: boolean;
  coverImage: string;
  scenes: { afterParagraph: number; image: string; caption: string }[];
  summary: string;
  paragraphsText: string;
  repeatPhrase: string;
  moralBox: string;
  parentQuestion: string;
  goodnightEnding: string;
  activeMoveTitle: string;
  activeMovePrompt: string;
  kindnessMissionText: string;
  quiz: StoryQuizQuestion[];
}

function createEmptyStoryForm(nextNumber: number): StoryFormState {
  return {
    isNew: true,
    id: '',
    number: nextNumber,
    status: 'published',
    title: '',
    moral: 'Kindness',
    secondaryMorals: [],
    minAge: 3,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Peaceful bedtime & gentle habits',
    characterId: 'bobo',
    coverBg: '#FFC94D',
    coverAccent: '#1E2A5A',
    sceneMotif: 'stars',
    activePlay: false,
    coverImage: STORY_ART_GALLERY[0].path,
    scenes: [],
    summary: '',
    paragraphsText: '',
    repeatPhrase: '',
    moralBox: '',
    parentQuestion: '',
    goodnightEnding: '',
    activeMoveTitle: 'Story Stretch & Smile',
    activeMovePrompt: '',
    kindnessMissionText: '',
    quiz: [
      {
        question: '',
        options: ['', '', ''],
        correctIndex: 0,
        encouragement: 'Great listening!',
      },
    ],
  };
}

function storyToFormState(story: ManagedStoryRecord): StoryFormState {
  const ex = getStoryExercises(story);
  return {
    isNew: false,
    id: story.id,
    number: story.number,
    status: story.status,
    title: story.title,
    moral: story.moral,
    secondaryMorals: story.secondaryMorals ?? [],
    minAge: story.minAge,
    maxAge: story.maxAge,
    readTime: story.readTime,
    goodFor: story.goodFor,
    characterId: story.characterId,
    coverBg: story.coverBg,
    coverAccent: story.coverAccent,
    sceneMotif: story.sceneMotif,
    activePlay: Boolean(story.activePlay),
    coverImage: story.coverImage ?? '',
    scenes: story.scenes ? [...story.scenes] : [],
    summary: story.summary,
    paragraphsText: story.paragraphs.join('\n\n'),
    repeatPhrase: story.repeatPhrase,
    moralBox: story.moralBox,
    parentQuestion: story.parentQuestion,
    goodnightEnding: story.goodnightEnding,
    activeMoveTitle: ex.activeMoveTitle,
    activeMovePrompt: ex.activeMovePrompt,
    kindnessMissionText: ex.kindnessMission.join('\n'),
    quiz:
      ex.quiz.length > 0
        ? ex.quiz.map((q) => ({
            ...q,
            options: [...q.options, '', '', ''].slice(0, 3),
          }))
        : [
            {
              question: '',
              options: ['', '', ''],
              correctIndex: 0,
              encouragement: 'Great job!',
            },
          ],
  };
}

function GalleryPickerModal({
  currentUrl,
  onSelect,
  onClose,
}: {
  currentUrl: string;
  onSelect: (path: string) => void;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose Storybook Illustration"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2A5A]/75 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-[#FFFDF9] shadow-2xl ring-1 ring-[#232946]/15">
        <div className="flex items-center justify-between border-b border-[#232946]/10 bg-[#1E2A5A] px-6 py-4 text-white">
          <div>
            <h3 className="font-display text-xl font-extrabold">Choose Storybook Artwork</h3>
            <p className="text-xs text-white/75">
              Select any illustrated Pixar-style scene or character portrait below.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-extrabold hover:bg-white/25 cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-3 md:grid-cols-4">
          {STORY_ART_GALLERY.map((item) => {
            const active = currentUrl === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  onSelect(item.path);
                  onClose();
                }}
                className={`group overflow-hidden rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#FF7B8A] bg-[#FF7B8A]/10 shadow-md'
                    : 'border-transparent bg-[#FFF7E8] hover:border-[#FFC94D]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1E2A5A]/10">
                  <img
                    src={item.path}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <p className="p-2 text-[11px] font-extrabold leading-tight text-[#232946]">
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard({
  user,
  authReady,
  isAdmin,
  checkingAdmin,
  signingIn = false,
  authError = null,
  onSignIn,
  onSignOut,
  onBackToSite,
  allStories,
  cloudStoryIds,
  siteConfig,
  characters,
  statsByStoryId,
  onPreviewStory,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('stories');
  const [storySearch, setStorySearch] = useState('');
  const [editingStory, setEditingStory] = useState<StoryFormState | null>(null);
  const [galleryTarget, setGalleryTarget] = useState<
    | { type: 'storyCover' }
    | { type: 'storyScene'; index: number }
    | { type: 'newStoryScene' }
    | { type: 'heroImage' }
    | { type: 'character'; index: number }
    | null
  >(null);

  const [savingStory, setSavingStory] = useState(false);
  const [syncingAll, setSyncingAll] = useState(false);
  const [confirmDeleteStoryId, setConfirmDeleteStoryId] = useState<string | null>(null);

  const [configDraft, setConfigDraft] = useState<SiteConfig>(siteConfig);
  const [savingConfig, setSavingConfig] = useState(false);

  const [charactersDraft, setCharactersDraft] = useState<Character[]>(characters);
  const [savingCharId, setSavingCharId] = useState<string | null>(null);

  const [adminComments, setAdminComments] = useState<StoryCommentItem[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [confirmDeleteCommentId, setConfirmDeleteCommentId] = useState<string | null>(null);

  const [adminMembers, setAdminMembers] = useState<AdminMember[]>([]);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminLabel, setNewAdminLabel] = useState('');

  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  useEffect(() => {
    setCharactersDraft(characters);
  }, [characters]);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.text === text ? null : prev));
    }, 3600);
  };

  useEffect(() => {
    if (!isAdmin || activeTab !== 'community') return;
    setLoadingComments(true);
    Promise.all([fetchRecentCommentsForAdmin(), fetchAdminMembers()])
      .then(([commentsList, membersList]) => {
        setAdminComments(commentsList);
        setAdminMembers(membersList);
      })
      .catch((err) => {
        showToast('error', err instanceof Error ? err.message : 'Could not load community data.');
      })
      .finally(() => setLoadingComments(false));
  }, [isAdmin, activeTab]);

  const publishedStories = useMemo(
    () => allStories.filter((s) => s.status === 'published'),
    [allStories]
  );
  const draftCount = allStories.length - publishedStories.length;
  const totalLikes = useMemo(
    () => Object.values(statsByStoryId).reduce((acc, s) => acc + (s.likesCount || 0), 0),
    [statsByStoryId]
  );
  const totalComments = useMemo(
    () => Object.values(statsByStoryId).reduce((acc, s) => acc + (s.commentsCount || 0), 0),
    [statsByStoryId]
  );

  const filteredAdminStories = useMemo(() => {
    const q = storySearch.trim().toLowerCase();
    if (!q) return allStories;
    return allStories.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.moral.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
    );
  }, [allStories, storySearch]);

  if (!authReady || checkingAdmin) {
    return (
      <main className="min-h-screen bg-[#FFF7E8] px-4 py-16 text-center">
        <div className="mx-auto max-w-md rounded-[2rem] bg-[#FFFDF9] p-8 shadow-md ring-1 ring-[#232946]/10">
          <p className="font-display text-xl font-extrabold text-[#1E2A5A]">
            Checking Admin Access...
          </p>
          <p className="mt-2 text-sm text-[#232946]/70">Preparing Bobo Admin Studio</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#FFF7E8] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-lg rounded-[2rem] bg-[#FFFDF9] p-8 text-center shadow-xl ring-1 ring-[#232946]/10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1E2A5A] text-[#FFC94D] shadow-md">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="font-display mt-5 text-3xl font-extrabold text-[#232946]">
            Admin Studio Sign In
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#232946]/75">
            Sign in with your Google admin account (
            <span className="font-bold text-[#1E2A5A]">{BOOTSTRAPPED_ADMIN_EMAIL}</span>) to publish
            bedtime stories, feature Tonight&apos;s Pick, toggle front-page sections, and moderate
            family comments.
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-5 rounded-2xl bg-[#FF7B8A]/15 p-4 text-left text-xs font-bold leading-relaxed text-[#9C2535] ring-1 ring-[#FF7B8A]/40"
            >
              <p>{authError}</p>
              <a
                href="#admin"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block underline hover:text-[#1E2A5A]"
              >
                Open Admin Studio in a New Tab
              </a>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              disabled={signingIn}
              onClick={onSignIn}
              className="rounded-full bg-[#1E2A5A] px-7 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#FF7B8A] disabled:opacity-60 cursor-pointer"
            >
              {signingIn ? 'Opening Google Sign-In...' : 'Sign in with Google'}
            </button>
            <button
              type="button"
              onClick={onBackToSite}
              className="rounded-full bg-[#FFF7E8] px-6 py-3 text-sm font-extrabold text-[#232946] ring-1 ring-[#232946]/15 hover:bg-[#FFC94D]/25 cursor-pointer"
            >
              Back to Storybook
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-[#FFF7E8] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-lg rounded-[2rem] bg-[#FFFDF9] p-8 text-center shadow-xl ring-1 ring-[#232946]/10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF7B8A]/18 text-[#D94F62]">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="font-display mt-5 text-2xl font-extrabold text-[#232946]">
            Admin Permission Required
          </h1>
          <p className="mt-2 text-sm text-[#232946]/75">
            Signed in as <span className="font-extrabold text-[#1E2A5A]">{user.email}</span>. Only
            verified administrators ({BOOTSTRAPPED_ADMIN_EMAIL} or added co-admins) can access the
            Admin Studio.
          </p>
          <div className="mt-4 rounded-2xl bg-[#FFF7E8] p-3 text-xs text-[#232946]/75">
            Your User UID for co-admin invite:{' '}
            <code className="font-mono font-bold text-[#1E2A5A] select-all">{user.uid}</code>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="rounded-full bg-[#1E2A5A] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#FF7B8A] cursor-pointer"
            >
              Back to Storybook
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-full bg-[#FFF7E8] px-5 py-2.5 text-sm font-extrabold text-[#232946] ring-1 ring-[#232946]/15 hover:bg-[#FF7B8A]/15 cursor-pointer"
            >
              Switch Account
            </button>
          </div>
        </div>
      </main>
    );
  }

  const handleDeviceImageChange = async (
    e: ChangeEvent<HTMLInputElement>,
    onApply: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await compressDeviceImage(file);
      onApply(compressed);
      showToast('success', 'Photo loaded from your device!');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not load selected photo.');
    }
  };

  const handleSaveStory = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingStory) return;

    let cleanId = slugifyStoryTitle(
      editingStory.isNew ? editingStory.title : editingStory.id || editingStory.title
    );
    if (editingStory.isNew && allStories.some((s) => s.id === cleanId)) {
      cleanId = `${cleanId.slice(0, 90)}-${Date.now().toString(36).slice(-4)}`;
    }
    const paragraphs = editingStory.paragraphsText
      .split(/\n\s*\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (!editingStory.title.trim()) {
      showToast('error', 'Please enter a story title.');
      return;
    }
    if (paragraphs.length === 0) {
      showToast('error', 'Please write at least one paragraph for the story.');
      return;
    }
    if (!isValidSafeImageUrl(editingStory.coverImage)) {
      showToast('error', 'Cover image must be uploaded from your device, picked from Gallery, or an https:// URL.');
      return;
    }

    const exercises: StoryExercises = {
      activeMoveTitle: editingStory.activeMoveTitle.trim() || 'Story Stretch & Smile',
      activeMovePrompt:
        editingStory.activeMovePrompt.trim() ||
        `Stand tall, take a slow deep breath, and chant together: "${editingStory.repeatPhrase || 'Kindness makes hearts happy!'}"`,
      kindnessMission: editingStory.kindnessMissionText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      quiz: editingStory.quiz
        .filter((q) => q.question.trim() && q.options.filter((o) => o.trim()).length >= 2)
        .map((q) => ({
          question: q.question.trim(),
          options: q.options.map((o) => o.trim()).filter(Boolean),
          correctIndex: Math.min(q.correctIndex, q.options.filter((o) => o.trim()).length - 1),
          encouragement: q.encouragement.trim() || 'Great job!',
        })),
    };

    const storyPayload: Story = {
      id: cleanId,
      number: Number(editingStory.number) || 1,
      title: editingStory.title.trim(),
      moral: editingStory.moral,
      secondaryMorals: editingStory.secondaryMorals,
      ageRange: `Ages ${editingStory.minAge}-${editingStory.maxAge}`,
      minAge: Number(editingStory.minAge) || 3,
      maxAge: Number(editingStory.maxAge) || 6,
      readTime: editingStory.readTime.trim() || '5 min',
      goodFor: editingStory.goodFor.trim() || 'Kids learning gentle lessons',
      characterId: editingStory.characterId,
      coverBg: editingStory.coverBg,
      coverAccent: editingStory.coverAccent,
      sceneMotif: editingStory.sceneMotif,
      activePlay: editingStory.activePlay,
      coverImage: editingStory.coverImage.trim() || undefined,
      scenes: editingStory.scenes
        .filter((s) => s.image.trim() && isValidSafeImageUrl(s.image))
        .map((s) => ({
          afterParagraph: Math.min(Math.max(-1, Number(s.afterParagraph) || 0), paragraphs.length - 1),
          image: s.image.trim(),
          caption: s.caption.trim() || editingStory.title.trim(),
        })),
      summary: editingStory.summary.trim() || paragraphs[0].slice(0, 220),
      paragraphs,
      repeatPhrase: editingStory.repeatPhrase.trim() || 'Kindness makes hearts happy!',
      moralBox: editingStory.moralBox.trim() || `Practice ${editingStory.moral.toLowerCase()} every day.`,
      parentQuestion:
        editingStory.parentQuestion.trim() ||
        `What did ${editingStory.title} teach us about ${editingStory.moral.toLowerCase()} today?`,
      goodnightEnding:
        editingStory.goodnightEnding.trim() ||
        'Under a calm crescent moon, every friend drifted peacefully to sleep. Goodnight, little one. The End.',
    };

    setSavingStory(true);
    try {
      await saveManagedStory(storyPayload, editingStory.status, exercises);
      showToast(
        'success',
        editingStory.status === 'published'
          ? `Published "${storyPayload.title}" live to the storefront!`
          : `Saved "${storyPayload.title}" as a hidden draft.`
      );
      setEditingStory(null);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save story.');
    } finally {
      setSavingStory(false);
    }
  };

  const handleToggleStoryPublish = async (story: ManagedStoryRecord) => {
    const nextStatus = story.status === 'published' ? 'draft' : 'published';
    try {
      await saveManagedStory(story, nextStatus, getStoryExercises(story));
      showToast(
        'success',
        nextStatus === 'published'
          ? `"${story.title}" is now visible on the front!`
          : `"${story.title}" is hidden from visitors (saved as draft).`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not update story status.');
    }
  };

  const handleFeatureStory = async (storyId: string, title: string) => {
    const nextConfig = { ...configDraft, featuredStoryId: storyId };
    setConfigDraft(nextConfig);
    try {
      await saveSiteConfig(nextConfig);
      showToast('success', `"${title}" is now Tonight's Featured Bedtime Story!`);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not set featured story.');
    }
  };

  const handleSyncStarterStories = async () => {
    setSyncingAll(true);
    try {
      const unsynced = STORIES.filter((s) => !cloudStoryIds.has(s.id));
      const targetList = unsynced.length > 0 ? unsynced : STORIES;
      const count = await syncStarterStoriesToFirestore(targetList, getStoryExercises);
      showToast('success', `Synced ${count} stories to Firestore cloud database!`);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not sync stories.');
    } finally {
      setSyncingAll(false);
    }
  };

  const handleDeleteCloudStory = async (storyId: string) => {
    try {
      await deleteManagedStory(storyId);
      setConfirmDeleteStoryId(null);
      showToast('success', 'Removed story from Firestore.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not delete story.');
    }
  };

  const handleSaveSiteConfig = async (e: FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);
    try {
      await saveSiteConfig(configDraft);
      showToast('success', 'All front-page controls saved & live!');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save frontend settings.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleResetSiteConfig = async () => {
    setConfigDraft(DEFAULT_SITE_CONFIG);
    setSavingConfig(true);
    try {
      await saveSiteConfig(DEFAULT_SITE_CONFIG);
      showToast('success', 'Frontend restored to default Bobo Bedtime Stories settings.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not reset settings.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleSaveCharacter = async (char: Character, idx: number) => {
    setSavingCharId(char.id);
    try {
      await saveManagedCharacter(char, idx + 1);
      showToast('success', `Updated ${char.name}'s card on the front!`);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save character.');
    } finally {
      setSavingCharId(null);
    }
  };

  const handleDeleteCommentAdmin = async (comment: StoryCommentItem) => {
    try {
      await deleteStoryComment(comment.storyId, comment.id, true);
      setAdminComments((prev) => prev.filter((c) => c.id !== comment.id));
      setConfirmDeleteCommentId(null);
      showToast('success', 'Comment removed from public story.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not remove comment.');
    }
  };

  const handleAddAdminMember = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await addAdminMember(newAdminUid, newAdminLabel);
      const updated = await fetchAdminMembers();
      setAdminMembers(updated);
      setNewAdminUid('');
      setNewAdminLabel('');
      showToast('success', 'Co-admin added successfully!');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not add co-admin.');
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF7E8] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Admin Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-[#1E2A5A] p-6 text-white shadow-lg">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC94D] text-[#1E2A5A] shadow-sm">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFC94D]">
                Bobo Admin Backend
              </p>
              <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                Story Publisher &amp; Frontpage Control
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-white/25 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>View Live Site</span>
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex min-h-[42px] items-center rounded-full bg-[#FF7B8A] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#ff6678] whitespace-nowrap cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            className={`flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-extrabold shadow-md ${
              toastMessage.type === 'success'
                ? 'bg-[#7ED6B2] text-[#144732]'
                : 'bg-[#FF7B8A] text-white'
            }`}
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>{toastMessage.text}</span>
          </div>
        )}

        {/* Live Metrics Summary */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-3xl bg-[#FFFDF9] p-4 shadow-sm ring-1 ring-[#232946]/8">
            <p className="text-xs font-extrabold text-[#232946]/60">Published Stories</p>
            <p className="font-display mt-1 text-3xl font-extrabold text-[#1E2A5A] tabular-nums">
              {publishedStories.length}
            </p>
            <p className="text-xs font-bold text-[#3BA97E]">{draftCount} hidden draft(s)</p>
          </div>
          <div className="rounded-3xl bg-[#FFFDF9] p-4 shadow-sm ring-1 ring-[#232946]/8">
            <p className="text-xs font-extrabold text-[#232946]/60">Cloud Synced</p>
            <p className="font-display mt-1 text-3xl font-extrabold text-[#1E2A5A] tabular-nums">
              {cloudStoryIds.size}
            </p>
            <p className="text-xs font-bold text-[#232946]/65">Saved in Firestore</p>
          </div>
          <div className="rounded-3xl bg-[#FFFDF9] p-4 shadow-sm ring-1 ring-[#232946]/8">
            <p className="text-xs font-extrabold text-[#232946]/60">Family Likes</p>
            <p className="font-display mt-1 text-3xl font-extrabold text-[#FF7B8A] tabular-nums">
              {totalLikes}
            </p>
            <p className="text-xs font-bold text-[#232946]/65">Across all stories</p>
          </div>
          <div className="rounded-3xl bg-[#FFFDF9] p-4 shadow-sm ring-1 ring-[#232946]/8">
            <p className="text-xs font-extrabold text-[#232946]/60">Comments</p>
            <p className="font-display mt-1 text-3xl font-extrabold text-[#4F3B99] tabular-nums">
              {totalComments}
            </p>
            <p className="text-xs font-bold text-[#232946]/65">Community notes</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap gap-2 rounded-3xl bg-[#FFFDF9] p-2 shadow-sm ring-1 ring-[#232946]/8"
        >
          {(
            [
              { id: 'stories', label: 'Stories & Publisher', icon: BookOpen },
              { id: 'frontend', label: 'Frontpage Control', icon: Globe },
              { id: 'characters', label: 'Characters', icon: Sparkles },
              { id: 'community', label: 'Comments & Team', icon: Users },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setEditingStory(null);
                }}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#1E2A5A] text-white shadow-sm'
                    : 'text-[#232946]/75 hover:bg-[#FFF7E8] hover:text-[#1E2A5A]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: STORIES & PUBLISHER */}
        {activeTab === 'stories' && !editingStory && (
          <section className="space-y-5 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md ring-1 ring-[#232946]/8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                  Story Library Manager ({allStories.length} / 110 Goal)
                </h2>
                <p className="text-sm text-[#232946]/70">
                  Publish new stories, edit text or scenes, hide drafts, or pin Tonight&apos;s
                  Featured Story.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={syncingAll}
                  onClick={handleSyncStarterStories}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B8A9E8]/30 px-4 py-2 text-xs font-extrabold text-[#1E2A5A] hover:bg-[#B8A9E8]/50 disabled:opacity-50 whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw className={`h-4 w-4 ${syncingAll ? 'animate-spin' : ''}`} />
                  <span>{syncingAll ? 'Syncing...' : 'Sync Starter Stories to Cloud'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const maxNum = allStories.reduce((m, s) => Math.max(m, s.number), 0);
                    setEditingStory(createEmptyStoryForm(maxNum + 1));
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF7B8A] px-5 py-2 text-sm font-extrabold text-white shadow-md hover:bg-[#ff6678] whitespace-nowrap cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Publish New Story</span>
                </button>
              </div>
            </div>

            <input
              type="search"
              value={storySearch}
              onChange={(e) => setStorySearch(e.target.value)}
              placeholder="Filter stories by title, moral, or slug..."
              className="w-full rounded-full bg-[#FFF7E8] px-5 py-3 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15 focus:outline-none focus:ring-2 focus:ring-[#FF7B8A]"
            />

            <div className="space-y-3">
              {filteredAdminStories.map((story) => {
                const isFeatured = configDraft.featuredStoryId === story.id;
                const isCloud = cloudStoryIds.has(story.id);
                const stats = statsByStoryId[story.id];

                return (
                  <div
                    key={story.id}
                    className="flex flex-col justify-between gap-4 rounded-3xl bg-[#FFF7E8] p-4 ring-1 ring-[#232946]/8 md:flex-row md:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="h-16 w-20 shrink-0 overflow-hidden rounded-2xl ring-2 ring-white shadow-xs"
                        style={{ backgroundColor: story.coverBg }}
                      >
                        {story.coverImage ? (
                          <img
                            src={story.coverImage}
                            alt={story.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center font-display text-lg font-extrabold text-[#1E2A5A]">
                            #{story.number}
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                          <span className="text-[#1E2A5A]">#{story.number}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 ${
                              story.status === 'published'
                                ? 'bg-[#7ED6B2]/45 text-[#144732]'
                                : 'bg-[#FFC94D]/45 text-[#664600]'
                            }`}
                          >
                            {story.status === 'published' ? 'Published' : 'Hidden Draft'}
                          </span>
                          {isCloud && (
                            <span className="rounded-full bg-[#7EC8F7]/35 px-2.5 py-0.5 text-[#1E2A5A]">
                              Cloud
                            </span>
                          )}
                          {isFeatured && (
                            <span className="rounded-full bg-[#FFC94D] px-2.5 py-0.5 text-[#232946]">
                              ★ Featured Tonight
                            </span>
                          )}
                        </div>
                        <h3 className="font-display mt-1 text-lg font-extrabold text-[#232946]">
                          {story.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#232946]/70">
                          {story.moral} · {story.ageRange} · {story.paragraphs.length} paragraphs ·{' '}
                          <Heart className="inline h-3 w-3 text-[#FF7B8A]" /> {stats?.likesCount ?? 0} ·{' '}
                          <MessageCircle className="inline h-3 w-3 text-[#1E2A5A]" />{' '}
                          {stats?.commentsCount ?? 0}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!isFeatured && story.status === 'published' && (
                        <button
                          type="button"
                          onClick={() => handleFeatureStory(story.id, story.title)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#FFC94D]/35 px-3 py-1.5 text-xs font-extrabold text-[#232946] hover:bg-[#FFC94D] whitespace-nowrap cursor-pointer"
                        >
                          <Star className="h-3.5 w-3.5" />
                          <span>Feature Tonight</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleToggleStoryPublish(story)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#1E2A5A] ring-1 ring-[#232946]/12 hover:bg-[#B8A9E8]/25 whitespace-nowrap cursor-pointer"
                      >
                        {story.status === 'published' ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hide</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Publish</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onPreviewStory(story)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#1E2A5A] ring-1 ring-[#232946]/12 hover:bg-[#7EC8F7]/25 whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingStory(storyToFormState(story))}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#1E2A5A] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#FF7B8A] whitespace-nowrap cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>

                      {isCloud &&
                        (confirmDeleteStoryId === story.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteCloudStory(story.id)}
                              className="rounded-full bg-[#D94F62] px-3 py-1.5 text-xs font-extrabold text-white cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteStoryId(null)}
                              className="rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-[#232946] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Delete ${story.title}`}
                            onClick={() => setConfirmDeleteStoryId(story.id)}
                            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white text-[#D94F62] ring-1 ring-[#232946]/10 hover:bg-[#FF7B8A]/15 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* STORY EDITOR / PUBLISHER FORM */}
        {activeTab === 'stories' && editingStory && (
          <form
            onSubmit={handleSaveStory}
            className="space-y-6 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md ring-1 ring-[#232946]/8 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232946]/10 pb-4">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                  {editingStory.isNew ? 'Publish a New Bedtime Story' : `Edit: ${editingStory.title}`}
                </h2>
                <p className="text-xs font-semibold text-[#232946]/65">
                  Published stories appear immediately on the storefront for parents and kids.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingStory(null)}
                className="rounded-full bg-[#FFF7E8] px-4 py-2 text-xs font-extrabold text-[#232946] ring-1 ring-[#232946]/15 hover:bg-[#FFC94D]/25 cursor-pointer"
              >
                Cancel &amp; Back
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Story Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={editingStory.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditingStory((prev) => (prev ? { ...prev, title } : null));
                  }}
                  placeholder="e.g., Bobo Shares His Umbrella"
                  className="w-full rounded-2xl bg-[#FFF7E8] px-4 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15 focus:outline-none focus:ring-2 focus:ring-[#FF7B8A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">Story #</label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={editingStory.number}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, number: Number(e.target.value) || 1 } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">Status</label>
                <select
                  value={editingStory.status}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, status: e.target.value as 'published' | 'draft' } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                >
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft (Hidden)</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-6">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Primary Moral
                </label>
                <select
                  value={editingStory.moral}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, moral: e.target.value as MoralCategory } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                >
                  {MORALS_LIST.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Starring Friend
                </label>
                <select
                  value={editingStory.characterId}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, characterId: e.target.value as Character['id'] } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                >
                  {characters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">Min Age</label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={editingStory.minAge}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, minAge: Number(e.target.value) || 3 } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">Max Age</label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={editingStory.maxAge}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, maxAge: Number(e.target.value) || 6 } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Good For (Parent Tag)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={editingStory.goodFor}
                  onChange={(e) =>
                    setEditingStory((prev) => (prev ? { ...prev, goodFor: e.target.value } : null))
                  }
                  placeholder="e.g., Kids learning to share"
                  className="w-full rounded-2xl bg-[#FFF7E8] px-4 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Read Time
                </label>
                <input
                  type="text"
                  maxLength={20}
                  value={editingStory.readTime}
                  onChange={(e) =>
                    setEditingStory((prev) => (prev ? { ...prev, readTime: e.target.value } : null))
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-4 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Card Motif
                </label>
                <select
                  value={editingStory.sceneMotif}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, sceneMotif: e.target.value as Story['sceneMotif'] } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] px-3 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15"
                >
                  {MOTIF_OPTIONS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end pb-2 sm:col-span-2">
                <label className="flex items-center gap-2 text-xs font-extrabold text-[#232946] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingStory.activePlay}
                    onChange={(e) =>
                      setEditingStory((prev) =>
                        prev ? { ...prev, activePlay: e.target.checked } : null
                      )
                    }
                    className="h-4 w-4 accent-[#7ED6B2]"
                  />
                  <span>Active Play</span>
                </label>
              </div>
            </div>

            {/* Cover Color + Artwork Picker (Device Upload + Gallery + URL) */}
            <div className="grid gap-4 rounded-3xl bg-[#FFF7E8] p-4 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <p className="mb-2 text-xs font-extrabold text-[#232946]/80">Card Color Theme</p>
                <div className="flex flex-wrap gap-2">
                  {COVER_BG_PRESETS.map((preset) => (
                    <button
                      key={preset.bg}
                      type="button"
                      onClick={() =>
                        setEditingStory((prev) =>
                          prev
                            ? { ...prev, coverBg: preset.bg, coverAccent: preset.accent }
                            : null
                        )
                      }
                      className={`h-8 w-8 rounded-full border-2 transition-transform cursor-pointer ${
                        editingStory.coverBg === preset.bg
                          ? 'scale-110 border-[#232946]'
                          : 'border-white'
                      }`}
                      style={{ backgroundColor: preset.bg }}
                      title={preset.label}
                    />
                  ))}
                </div>
              </div>

              <div className="sm:col-span-8">
                <label className="mb-1.5 block text-xs font-extrabold text-[#232946]/80">
                  Cover Image (Select from Your Device, Gallery, or URL)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {editingStory.coverImage && (
                    <img
                      src={editingStory.coverImage}
                      alt="Story cover preview"
                      referrerPolicy="no-referrer"
                      className="h-14 w-20 shrink-0 rounded-2xl object-cover ring-2 ring-white shadow-xs"
                    />
                  )}

                  <div className="flex flex-1 flex-wrap items-center gap-2">
                    <label className="inline-flex min-h-[38px] items-center gap-1.5 rounded-2xl bg-[#FF7B8A] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#ff6678] whitespace-nowrap cursor-pointer">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Choose from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleDeviceImageChange(e, (dataUrl) =>
                            setEditingStory((prev) =>
                              prev ? { ...prev, coverImage: dataUrl } : null
                            )
                          )
                        }
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => setGalleryTarget({ type: 'storyCover' })}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-2xl bg-[#1E2A5A] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#2a3b7d] whitespace-nowrap cursor-pointer"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>Gallery</span>
                    </button>

                    {editingStory.coverImage.startsWith('data:image/') ? (
                      <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-1.5 text-xs font-bold text-[#144732] ring-1 ring-[#7ED6B2]">
                        <span>{formatImageLabel(editingStory.coverImage)}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingStory((prev) => (prev ? { ...prev, coverImage: '' } : null))
                          }
                          className="text-[#D94F62] underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={editingStory.coverImage}
                        onChange={(e) =>
                          setEditingStory((prev) =>
                            prev ? { ...prev, coverImage: e.target.value } : null
                          )
                        }
                        placeholder="Or paste https:// image URL"
                        className="min-w-[180px] flex-1 rounded-2xl bg-white px-3.5 py-2 text-xs font-semibold text-[#232946] ring-1 ring-[#232946]/15"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Summary & Story Paragraphs */}
            <div>
              <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                Short Story Card Summary
              </label>
              <input
                type="text"
                maxLength={400}
                value={editingStory.summary}
                onChange={(e) =>
                  setEditingStory((prev) => (prev ? { ...prev, summary: e.target.value } : null))
                }
                placeholder="1–2 warm sentences summarizing tonight's lesson..."
                className="w-full rounded-2xl bg-[#FFF7E8] px-4 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15"
              />
            </div>

            {/* Story Body + Inline Images Inside Story Body */}
            <div className="space-y-4 rounded-3xl bg-[#FFF7E8] p-4 sm:p-5 ring-1 ring-[#232946]/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="block text-xs font-extrabold text-[#232946]">
                    Story Body * (Separate each paragraph with an empty line)
                  </label>
                  <p className="text-[11px] font-semibold text-[#232946]/65">
                    Add pictures anywhere inside your story body from your device or gallery below.
                  </p>
                </div>

                {editingStory.scenes.length < 10 && (
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7B8A] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs hover:bg-[#ff6678] cursor-pointer">
                      <Upload className="h-3.5 w-3.5" />
                      <span>+ Image from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleDeviceImageChange(e, (dataUrl) => {
                            const paraCount = editingStory.paragraphsText
                              .split(/\n\s*\n+/)
                              .filter((p) => p.trim()).length;
                            const defaultAfter = Math.max(0, Math.min(paraCount - 1, editingStory.scenes.length));
                            setEditingStory((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    scenes: [
                                      ...prev.scenes,
                                      { afterParagraph: defaultAfter, image: dataUrl, caption: '' },
                                    ],
                                  }
                                : null
                            );
                          })
                        }
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setGalleryTarget({ type: 'newStoryScene' })}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1E2A5A] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#2a3b7d] cursor-pointer"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>+ Image from Gallery</span>
                    </button>
                  </div>
                )}
              </div>

              <textarea
                rows={10}
                required
                value={editingStory.paragraphsText}
                onChange={(e) =>
                  setEditingStory((prev) =>
                    prev ? { ...prev, paragraphsText: e.target.value } : null
                  )
                }
                placeholder="Paste your story here with a blank line between each paragraph..."
                className="w-full rounded-3xl bg-white p-4 text-sm leading-relaxed text-[#232946] ring-1 ring-[#232946]/15 focus:outline-none focus:ring-2 focus:ring-[#FF7B8A]"
              />

              {/* Visual List of Images Inside Story Body */}
              {(() => {
                const parsedParas = editingStory.paragraphsText
                  .split(/\n\s*\n+/)
                  .map((p) => p.trim())
                  .filter(Boolean);

                return (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-xs font-extrabold text-[#1E2A5A]">
                      Images Inside Story Body ({editingStory.scenes.length}/10)
                    </p>

                    {editingStory.scenes.length === 0 ? (
                      <p className="rounded-2xl bg-white/75 px-4 py-3 text-xs font-semibold text-[#232946]/65 ring-1 ring-[#232946]/8">
                        No body images added yet. Click &ldquo;+ Image from Device&rdquo; or
                        &ldquo;+ Image from Gallery&rdquo; above to place illustrations inside the
                        story!
                      </p>
                    ) : (
                      editingStory.scenes.map((scene, idx) => (
                        <div
                          key={idx}
                          className="grid items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#232946]/10 sm:grid-cols-12"
                        >
                          <div className="flex items-center gap-2.5 sm:col-span-4">
                            <img
                              src={scene.image}
                              alt={scene.caption || `Story scene ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="h-14 w-16 shrink-0 rounded-xl bg-[#FFF7E8] object-cover ring-1 ring-[#232946]/10"
                            />
                            <div className="min-w-0 flex-1">
                              <label className="mb-1 block text-[10px] font-extrabold text-[#232946]/65">
                                Place Image
                              </label>
                              <select
                                value={scene.afterParagraph}
                                onChange={(e) => {
                                  const val = Number(e.target.value);
                                  setEditingStory((prev) => {
                                    if (!prev) return null;
                                    const next = [...prev.scenes];
                                    next[idx] = { ...next[idx], afterParagraph: val };
                                    return { ...prev, scenes: next };
                                  });
                                }}
                                className="w-full rounded-xl bg-[#FFF7E8] px-2.5 py-1.5 text-xs font-bold text-[#1E2A5A]"
                              >
                                <option value={-1}>At the Top (Before Paragraph 1)</option>
                                {parsedParas.length === 0 ? (
                                  <option value={0}>After Paragraph 1</option>
                                ) : (
                                  parsedParas.map((pText, pIdx) => (
                                    <option key={pIdx} value={pIdx}>
                                      After Para {pIdx + 1}: &ldquo;
                                      {pText.slice(0, 26)}
                                      {pText.length > 26 ? '...' : ''}&rdquo;
                                    </option>
                                  ))
                                )}
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1.5 sm:col-span-4">
                            <label className="block text-[10px] font-extrabold text-[#232946]/65">
                              Change Image
                            </label>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <label className="inline-flex items-center gap-1 rounded-xl bg-[#FF7B8A]/15 px-2.5 py-1 text-[11px] font-extrabold text-[#D94F62] hover:bg-[#FF7B8A]/25 cursor-pointer">
                                <Upload className="h-3 w-3" />
                                <span>Device</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) =>
                                    handleDeviceImageChange(e, (dataUrl) =>
                                      setEditingStory((prev) => {
                                        if (!prev) return null;
                                        const next = [...prev.scenes];
                                        next[idx] = { ...next[idx], image: dataUrl };
                                        return { ...prev, scenes: next };
                                      })
                                    )
                                  }
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() => setGalleryTarget({ type: 'storyScene', index: idx })}
                                className="rounded-xl bg-[#B8A9E8]/35 px-2.5 py-1 text-[11px] font-extrabold text-[#1E2A5A] cursor-pointer"
                              >
                                Gallery
                              </button>
                              {scene.image.startsWith('data:image/') ? (
                                <span className="text-[11px] font-bold text-[#144732]">
                                  {formatImageLabel(scene.image)}
                                </span>
                              ) : (
                                <input
                                  type="text"
                                  value={scene.image}
                                  placeholder="https://..."
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditingStory((prev) => {
                                      if (!prev) return null;
                                      const next = [...prev.scenes];
                                      next[idx] = { ...next[idx], image: val };
                                      return { ...prev, scenes: next };
                                    });
                                  }}
                                  className="min-w-[110px] flex-1 rounded-xl bg-[#FFF7E8] px-2.5 py-1 text-xs"
                                />
                              )}
                            </div>
                          </div>

                          <div className="sm:col-span-3">
                            <label className="mb-1 block text-[10px] font-extrabold text-[#232946]/65">
                              Caption (optional)
                            </label>
                            <input
                              type="text"
                              maxLength={220}
                              placeholder="What's happening in this picture?"
                              value={scene.caption}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEditingStory((prev) => {
                                  if (!prev) return null;
                                  const next = [...prev.scenes];
                                  next[idx] = { ...next[idx], caption: val };
                                  return { ...prev, scenes: next };
                                });
                              }}
                              className="w-full rounded-xl bg-[#FFF7E8] px-2.5 py-1.5 text-xs"
                            />
                          </div>

                          <div className="flex justify-end sm:col-span-1">
                            <button
                              type="button"
                              aria-label="Remove image from story body"
                              onClick={() =>
                                setEditingStory((prev) =>
                                  prev
                                    ? { ...prev, scenes: prev.scenes.filter((_, sIdx) => sIdx !== idx) }
                                    : null
                                )
                              }
                              className="rounded-full p-2 text-[#D94F62] hover:bg-[#FF7B8A]/15 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Moral, Repeat Phrase, Parent Question & Goodnight Ending */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Chant-Together Repeat Phrase
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={editingStory.repeatPhrase}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, repeatPhrase: e.target.value } : null
                    )
                  }
                  placeholder="e.g., Sharing makes hearts happy!"
                  className="w-full rounded-2xl bg-[#FFF7E8] px-4 py-2.5 text-sm font-bold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Ask Your Child (Parent Prompt)
                </label>
                <input
                  type="text"
                  maxLength={300}
                  value={editingStory.parentQuestion}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, parentQuestion: e.target.value } : null
                    )
                  }
                  placeholder="Warm conversation starter before sleep..."
                  className="w-full rounded-2xl bg-[#FFF7E8] px-4 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Today&apos;s Moral Box
                </label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={editingStory.moralBox}
                  onChange={(e) =>
                    setEditingStory((prev) => (prev ? { ...prev, moralBox: e.target.value } : null))
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] p-3 text-sm text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                  Calm Goodnight Ending
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editingStory.goodnightEnding}
                  onChange={(e) =>
                    setEditingStory((prev) =>
                      prev ? { ...prev, goodnightEnding: e.target.value } : null
                    )
                  }
                  className="w-full rounded-2xl bg-[#FFF7E8] p-3 text-sm text-[#232946] ring-1 ring-[#232946]/15"
                />
              </div>
            </div>

            {/* Interactive End-of-Story Exercises Builder */}
            <div className="space-y-4 rounded-3xl bg-[#B8A9E8]/18 p-5 ring-1 ring-[#B8A9E8]/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-extrabold text-[#232946]">
                  End-of-Story Interactive Exercises
                </h3>
                {editingStory.quiz.length < 3 && (
                  <button
                    type="button"
                    onClick={() =>
                      setEditingStory((prev) =>
                        prev
                          ? {
                              ...prev,
                              quiz: [
                                ...prev.quiz,
                                {
                                  question: '',
                                  options: ['', '', ''],
                                  correctIndex: 0,
                                  encouragement: 'Great job!',
                                },
                              ],
                            }
                          : null
                      )
                    }
                    className="rounded-full bg-[#1E2A5A] px-3 py-1 text-xs font-extrabold text-white cursor-pointer"
                  >
                    + Add Quiz Question
                  </button>
                )}
              </div>

              {editingStory.quiz.map((q, qIdx) => (
                <div key={qIdx} className="space-y-2 rounded-2xl bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#4F3B99]">
                      Quiz Question #{qIdx + 1}
                    </span>
                    {editingStory.quiz.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditingStory((prev) =>
                            prev
                              ? { ...prev, quiz: prev.quiz.filter((_, i) => i !== qIdx) }
                              : null
                          )
                        }
                        className="text-xs font-bold text-[#D94F62] cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Question for child..."
                    value={q.question}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditingStory((prev) => {
                        if (!prev) return null;
                        const quiz = [...prev.quiz];
                        quiz[qIdx] = { ...quiz[qIdx], question: val };
                        return { ...prev, quiz };
                      });
                    }}
                    className="w-full rounded-xl bg-[#FFF7E8] px-3 py-2 text-xs font-bold"
                  />
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[0, 1, 2].map((optIdx) => (
                      <div key={optIdx} className="flex items-center gap-1.5">
                        <input
                          type="radio"
                          name={`correct-q-${qIdx}`}
                          checked={q.correctIndex === optIdx}
                          onChange={() =>
                            setEditingStory((prev) => {
                              if (!prev) return null;
                              const quiz = [...prev.quiz];
                              quiz[qIdx] = { ...quiz[qIdx], correctIndex: optIdx };
                              return { ...prev, quiz };
                            })
                          }
                          title="Mark as correct option"
                        />
                        <input
                          type="text"
                          placeholder={`Option ${optIdx + 1}`}
                          value={q.options[optIdx] ?? ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEditingStory((prev) => {
                              if (!prev) return null;
                              const quiz = [...prev.quiz];
                              const opts = [...quiz[qIdx].options];
                              opts[optIdx] = val;
                              quiz[qIdx] = { ...quiz[qIdx], options: opts };
                              return { ...prev, quiz };
                            });
                          }}
                          className="w-full rounded-xl bg-[#FFF7E8] px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Encouragement message when answered..."
                    value={q.encouragement}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditingStory((prev) => {
                        if (!prev) return null;
                        const quiz = [...prev.quiz];
                        quiz[qIdx] = { ...quiz[qIdx], encouragement: val };
                        return { ...prev, quiz };
                      });
                    }}
                    className="w-full rounded-xl bg-[#FFF7E8] px-3 py-1.5 text-xs"
                  />
                </div>
              ))}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                    Active Move Challenge Title
                  </label>
                  <input
                    type="text"
                    value={editingStory.activeMoveTitle}
                    onChange={(e) =>
                      setEditingStory((prev) =>
                        prev ? { ...prev, activeMoveTitle: e.target.value } : null
                      )
                    }
                    className="w-full rounded-xl bg-white px-3 py-2 text-xs font-bold"
                  />
                  <label className="mt-2 mb-1 block text-xs font-extrabold text-[#232946]/80">
                    Active Move Prompt
                  </label>
                  <textarea
                    rows={2}
                    value={editingStory.activeMovePrompt}
                    onChange={(e) =>
                      setEditingStory((prev) =>
                        prev ? { ...prev, activeMovePrompt: e.target.value } : null
                      )
                    }
                    className="w-full rounded-xl bg-white p-2.5 text-xs"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-extrabold text-[#232946]/80">
                    Kindness Mission Checklist (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingStory.kindnessMissionText}
                    onChange={(e) =>
                      setEditingStory((prev) =>
                        prev ? { ...prev, kindnessMissionText: e.target.value } : null
                      )
                    }
                    placeholder={'Share a toy tomorrow\nSay "Thank you!" before dinner'}
                    className="w-full rounded-xl bg-white p-2.5 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingStory(null)}
                className="rounded-full bg-[#FFF7E8] px-6 py-3 text-sm font-extrabold text-[#232946] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingStory}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7B8A] px-7 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#ff6678] disabled:opacity-50 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>
                  {savingStory
                    ? 'Saving...'
                    : editingStory.status === 'published'
                    ? 'Save & Publish Live'
                    : 'Save Draft'}
                </span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: FRONTPAGE CONTROL */}
        {activeTab === 'frontend' && (
          <form
            onSubmit={handleSaveSiteConfig}
            className="space-y-6 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md ring-1 ring-[#232946]/8 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232946]/10 pb-4">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                  Frontpage Control Center
                </h2>
                <p className="text-sm text-[#232946]/70">
                  Control every headline, featured story, banner, section toggle, and interaction on
                  the public website.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetSiteConfig}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7E8] px-4 py-2 text-xs font-extrabold text-[#232946] ring-1 ring-[#232946]/15 hover:bg-[#FFC94D]/25 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>

            {/* Section & Feature Toggles */}
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#1E2A5A]">
                1. Frontpage Sections &amp; Interactive Features
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(
                  [
                    { key: 'showHero', label: 'Hero Night Sky Section' },
                    { key: 'showTrustBar', label: 'Highlights Trust Bar' },
                    { key: 'showTonightsPick', label: "Tonight's Story Spotlight" },
                    { key: 'showBrowseFilters', label: 'Morals, Friends & Search Filters' },
                    { key: 'showCharactersSection', label: 'Meet Bobo & Friends Section' },
                    { key: 'showParentsSection', label: 'For Parents & Newsletter Box' },
                    { key: 'enableLikes', label: 'Story Like Hearts' },
                    { key: 'enableComments', label: 'Parent & Friend Comments' },
                    { key: 'enableExercises', label: 'End-of-Story Kid Exercises' },
                    { key: 'enableShareButton', label: 'Share with Friends Buttons' },
                  ] as const
                ).map((item) => {
                  const enabled = Boolean(configDraft[item.key]);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() =>
                        setConfigDraft((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                      }
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-xs font-extrabold transition-all cursor-pointer ${
                        enabled
                          ? 'bg-[#7ED6B2]/25 text-[#144732] ring-1 ring-[#7ED6B2]'
                          : 'bg-[#FFF7E8] text-[#232946]/60 ring-1 ring-[#232946]/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] ${
                          enabled ? 'bg-[#1E2A5A] text-[#FFC94D]' : 'bg-[#232946]/15 text-[#232946]'
                        }`}
                      >
                        {enabled ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Announcement Ribbon */}
            <div className="rounded-3xl bg-[#FFF7E8] p-5 ring-1 ring-[#232946]/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-extrabold text-[#1E2A5A]">
                  2. Top Announcement Ribbon
                </h3>
                <label className="flex items-center gap-2 text-xs font-extrabold text-[#232946] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={configDraft.announcementEnabled}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({
                        ...prev,
                        announcementEnabled: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#FF7B8A]"
                  />
                  <span>Show Top Announcement Banner</span>
                </label>
              </div>
              <input
                type="text"
                maxLength={200}
                value={configDraft.announcementText}
                onChange={(e) =>
                  setConfigDraft((prev) => ({ ...prev, announcementText: e.target.value }))
                }
                className="mt-3 w-full rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-[#232946] ring-1 ring-[#232946]/15"
              />
            </div>

            {/* Featured Tonight's Story + Hero Content */}
            <div className="grid gap-4 rounded-3xl bg-[#FFF7E8] p-5 ring-1 ring-[#232946]/10 sm:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-display text-lg font-extrabold text-[#1E2A5A]">
                  3. Hero &amp; Brand Header
                </h3>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={configDraft.brandName}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, brandName: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Hero Eyebrow
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={configDraft.heroEyebrow}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, heroEyebrow: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Hero Main Headline
                  </label>
                  <input
                    type="text"
                    maxLength={140}
                    value={configDraft.heroTitle}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, heroTitle: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Hero Description
                  </label>
                  <textarea
                    rows={3}
                    maxLength={320}
                    value={configDraft.heroSubtitle}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, heroSubtitle: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white p-3 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                      Primary CTA
                    </label>
                    <input
                      type="text"
                      maxLength={50}
                      value={configDraft.heroPrimaryCta}
                      onChange={(e) =>
                        setConfigDraft((prev) => ({ ...prev, heroPrimaryCta: e.target.value }))
                      }
                      className="w-full rounded-2xl bg-white px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                      Secondary CTA
                    </label>
                    <input
                      type="text"
                      maxLength={50}
                      value={configDraft.heroSecondaryCta}
                      onChange={(e) =>
                        setConfigDraft((prev) => ({ ...prev, heroSecondaryCta: e.target.value }))
                      }
                      className="w-full rounded-2xl bg-white px-3 py-2 text-xs font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Hero Illustration
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1 rounded-2xl bg-[#FF7B8A] px-3 py-2 text-xs font-extrabold text-white cursor-pointer">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleDeviceImageChange(e, (dataUrl) =>
                            setConfigDraft((prev) => ({ ...prev, heroImage: dataUrl }))
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setGalleryTarget({ type: 'heroImage' })}
                      className="rounded-2xl bg-[#1E2A5A] px-3 py-2 text-xs font-extrabold text-white cursor-pointer"
                    >
                      Gallery
                    </button>
                    {configDraft.heroImage.startsWith('data:image/') ? (
                      <span className="rounded-2xl bg-white px-3 py-2 text-xs font-bold text-[#144732] ring-1 ring-[#7ED6B2]">
                        {formatImageLabel(configDraft.heroImage)}
                      </span>
                    ) : (
                      <input
                        type="text"
                        value={configDraft.heroImage}
                        onChange={(e) =>
                          setConfigDraft((prev) => ({ ...prev, heroImage: e.target.value }))
                        }
                        className="min-w-[140px] flex-1 rounded-2xl bg-white px-3 py-2 text-xs"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-lg font-extrabold text-[#1E2A5A]">
                  4. Tonight&apos;s Pick, Parents &amp; Footer
                </h3>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Featured Story (&ldquo;Tonight&apos;s Story&rdquo;)
                  </label>
                  <select
                    value={configDraft.featuredStoryId}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, featuredStoryId: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2.5 text-sm font-bold"
                  >
                    {publishedStories.map((s) => (
                      <option key={s.id} value={s.id}>
                        #{s.number} — {s.title} ({s.moral})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                      Featured Eyebrow
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={configDraft.featuredEyebrow}
                      onChange={(e) =>
                        setConfigDraft((prev) => ({ ...prev, featuredEyebrow: e.target.value }))
                      }
                      className="w-full rounded-2xl bg-white px-3 py-2 text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                      Featured Heading
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      value={configDraft.featuredHeading}
                      onChange={(e) =>
                        setConfigDraft((prev) => ({ ...prev, featuredHeading: e.target.value }))
                      }
                      className="w-full rounded-2xl bg-white px-3 py-2 text-xs font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Trust Highlights (Comma-separated, up to 6)
                  </label>
                  <input
                    type="text"
                    value={configDraft.trustItems.join(', ')}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({
                        ...prev,
                        trustItems: e.target.value
                          .split(',')
                          .map((x) => x.trim())
                          .filter(Boolean)
                          .slice(0, 6),
                      }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Parents Section Heading
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={configDraft.parentsHeading}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, parentsHeading: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Nightly Signup Heading
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={configDraft.signupHeading}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, signupHeading: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Footer Tagline
                  </label>
                  <input
                    type="text"
                    maxLength={240}
                    value={configDraft.footerTagline}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, footerTagline: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#232946]/75">
                    Footer Copyright
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={configDraft.footerCopyright}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, footerCopyright: e.target.value }))
                    }
                    className="w-full rounded-2xl bg-white px-3.5 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingConfig}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7B8A] px-7 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#ff6678] disabled:opacity-50 cursor-pointer"
              >
                <Check className="h-4 w-4" />
                <span>{savingConfig ? 'Saving Frontpage...' : 'Publish Frontpage Changes'}</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: CHARACTERS EDITOR */}
        {activeTab === 'characters' && (
          <section className="space-y-4 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md ring-1 ring-[#232946]/8 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                Meet Bobo &amp; Friends Editor
              </h2>
              <p className="text-sm text-[#232946]/70">
                Customize character names, species, outfits, bios, and portraits shown on the front
                page.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {charactersDraft.map((char, idx) => (
                <div
                  key={char.id}
                  className="space-y-3 rounded-3xl bg-[#FFF7E8] p-5 ring-1 ring-[#232946]/10"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={char.image}
                      alt={char.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-2xl object-cover ring-2 ring-white shadow-xs"
                    />
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-extrabold text-[#232946]">
                        {char.emoji} {char.name}
                      </h3>
                      <p className="text-xs font-bold text-[#FF7B8A]">{char.species}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <label className="inline-flex items-center gap-1 rounded-full bg-[#FF7B8A]/15 px-3 py-1.5 text-xs font-extrabold text-[#D94F62] hover:bg-[#FF7B8A]/25 cursor-pointer">
                        <Upload className="h-3 w-3" />
                        <span>Device</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handleDeviceImageChange(e, (dataUrl) =>
                              setCharactersDraft((prev) =>
                                prev.map((c, i) => (i === idx ? { ...c, image: dataUrl } : c))
                              )
                            )
                          }
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setGalleryTarget({ type: 'character', index: idx })}
                        className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#1E2A5A] ring-1 ring-[#232946]/12 cursor-pointer"
                      >
                        Gallery
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={char.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCharactersDraft((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, name: val } : c))
                        );
                      }}
                      placeholder="Name"
                      className="rounded-xl bg-white px-3 py-2 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={char.role}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCharactersDraft((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, role: val } : c))
                        );
                      }}
                      placeholder="Role"
                      className="rounded-xl bg-white px-3 py-2 text-xs font-semibold"
                    />
                  </div>
                  <input
                    type="text"
                    value={char.outfit}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCharactersDraft((prev) =>
                        prev.map((c, i) => (i === idx ? { ...c, outfit: val } : c))
                      );
                    }}
                    placeholder="Outfit"
                    className="w-full rounded-xl bg-white px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={char.bio}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCharactersDraft((prev) =>
                        prev.map((c, i) => (i === idx ? { ...c, bio: val } : c))
                      );
                    }}
                    className="w-full rounded-xl bg-white p-2.5 text-xs"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={savingCharId === char.id}
                      onClick={() => handleSaveCharacter(char, idx)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1E2A5A] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#FF7B8A] disabled:opacity-50 cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{savingCharId === char.id ? 'Saving...' : `Save ${char.name}`}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 4: COMMENTS MODERATION & TEAM */}
        {activeTab === 'community' && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Comments Moderation */}
            <section className="space-y-4 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md ring-1 ring-[#232946]/8 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                  Comment Moderation ({adminComments.length})
                </h2>
                <p className="text-sm text-[#232946]/70">
                  Review recent parent and friend comments across all stories and remove any unwanted
                  posts.
                </p>
              </div>

              {loadingComments ? (
                <p className="text-sm font-semibold text-[#232946]/65">Loading recent comments...</p>
              ) : adminComments.length === 0 ? (
                <p className="rounded-2xl bg-[#FFF7E8] p-5 text-center text-sm font-semibold text-[#232946]/65">
                  No comments posted yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {adminComments.map((comment) => {
                    const storyObj = allStories.find((s) => s.id === comment.storyId);
                    return (
                      <div
                        key={comment.id}
                        className="flex items-start justify-between gap-3 rounded-2xl bg-[#FFF7E8] p-4 ring-1 ring-[#232946]/8"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                            <span className="text-[#1E2A5A]">{comment.authorName}</span>
                            <span className="text-[#FF7B8A]">
                              on {storyObj?.title ?? comment.storyId}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#232946]">{comment.text}</p>
                        </div>

                        {confirmDeleteCommentId === comment.id ? (
                          <div className="flex shrink-0 gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteCommentAdmin(comment)}
                              className="rounded-full bg-[#D94F62] px-3 py-1 text-xs font-extrabold text-white cursor-pointer"
                            >
                              Remove
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteCommentId(null)}
                              className="rounded-full bg-white px-2.5 py-1 text-xs font-bold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCommentId(comment.id)}
                            className="rounded-full p-2 text-[#D94F62] hover:bg-[#FF7B8A]/15 cursor-pointer"
                            title="Delete comment"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Admin Team RBAC */}
            <section className="space-y-4 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md ring-1 ring-[#232946]/8 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#232946]">
                  Admin Access &amp; Team
                </h2>
                <p className="text-sm text-[#232946]/70">
                  Only verified admins can edit frontpage settings or publish stories.
                </p>
              </div>

              <div className="rounded-2xl bg-[#1E2A5A] p-4 text-white">
                <p className="text-xs font-extrabold text-[#FFC94D]">Owner Admin</p>
                <p className="mt-0.5 text-sm font-bold">{BOOTSTRAPPED_ADMIN_EMAIL}</p>
                <p className="mt-2 text-[11px] text-white/75">
                  Your UID: <code className="font-mono select-all">{user.uid}</code>
                </p>
              </div>

              <form onSubmit={handleAddAdminMember} className="space-y-2.5 rounded-2xl bg-[#FFF7E8] p-4">
                <p className="text-xs font-extrabold text-[#1E2A5A]">Add Co-Admin by User UID</p>
                <input
                  type="text"
                  required
                  value={newAdminUid}
                  onChange={(e) => setNewAdminUid(e.target.value)}
                  placeholder="Firebase User UID"
                  className="w-full rounded-xl bg-white px-3 py-2 text-xs font-mono"
                />
                <input
                  type="text"
                  required
                  value={newAdminLabel}
                  onChange={(e) => setNewAdminLabel(e.target.value)}
                  placeholder="Label (e.g., Teacher Sara)"
                  className="w-full rounded-xl bg-white px-3 py-2 text-xs font-semibold"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1E2A5A] py-2 text-xs font-extrabold text-white hover:bg-[#FF7B8A] cursor-pointer"
                >
                  Grant Admin Access
                </button>
              </form>

              <div className="space-y-2">
                {adminMembers.map((member) => (
                  <div
                    key={member.uid}
                    className="flex items-center justify-between rounded-2xl bg-[#FFF7E8] px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-extrabold text-[#232946]">{member.label}</p>
                      <p className="font-mono text-[11px] text-[#232946]/65">{member.uid}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await removeAdminMember(member.uid);
                        setAdminMembers((prev) => prev.filter((m) => m.uid !== member.uid));
                        showToast('success', 'Co-admin removed.');
                      }}
                      className="rounded-full p-1.5 text-[#D94F62] hover:bg-[#FF7B8A]/15 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Art Gallery Picker Modal */}
      {galleryTarget && (
        <GalleryPickerModal
          currentUrl={
            galleryTarget.type === 'storyCover'
              ? editingStory?.coverImage ?? ''
              : galleryTarget.type === 'storyScene'
              ? editingStory?.scenes[galleryTarget.index]?.image ?? ''
              : galleryTarget.type === 'newStoryScene'
              ? ''
              : galleryTarget.type === 'heroImage'
              ? configDraft.heroImage
              : charactersDraft[galleryTarget.index]?.image ?? ''
          }
          onSelect={(path) => {
            if (galleryTarget.type === 'storyCover') {
              setEditingStory((prev) => (prev ? { ...prev, coverImage: path } : null));
            } else if (galleryTarget.type === 'storyScene') {
              const idx = galleryTarget.index;
              setEditingStory((prev) => {
                if (!prev) return null;
                const scenes = [...prev.scenes];
                scenes[idx] = { ...scenes[idx], image: path };
                return { ...prev, scenes };
              });
            } else if (galleryTarget.type === 'newStoryScene') {
              setEditingStory((prev) => {
                if (!prev) return null;
                const paraCount = prev.paragraphsText
                  .split(/\n\s*\n+/)
                  .filter((p) => p.trim()).length;
                const defaultAfter = Math.max(0, Math.min(paraCount - 1, prev.scenes.length));
                return {
                  ...prev,
                  scenes: [...prev.scenes, { afterParagraph: defaultAfter, image: path, caption: '' }],
                };
              });
            } else if (galleryTarget.type === 'heroImage') {
              setConfigDraft((prev) => ({ ...prev, heroImage: path }));
            } else if (galleryTarget.type === 'character') {
              const idx = galleryTarget.index;
              setCharactersDraft((prev) =>
                prev.map((c, i) => (i === idx ? { ...c, image: path } : c))
              );
            }
          }}
          onClose={() => setGalleryTarget(null)}
        />
      )}
    </main>
  );
}

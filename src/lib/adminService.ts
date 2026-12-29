import { User } from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { CHARACTERS, Character, CharacterId } from '../data/characters';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '../data/siteConfig';
import { MoralCategory, Story } from '../data/stories';
import { StoryExercises } from '../data/storyExercises';
import { OperationType, auth, db, handleFirestoreError } from './firebase';
import { StoryCommentItem } from './storyCommunity';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'adullahiabubakar76@gmail.com';

export interface ManagedStoryRecord extends Story {
  status: 'published' | 'draft';
  exercises?: StoryExercises;
  updatedAtMs?: number;
}

export interface AdminMember {
  uid: string;
  label: string;
  addedBy: string;
  createdAtMs: number;
}

export function isValidSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.length <= 1500 && (trimmed.startsWith('/src/assets/') || trimmed.startsWith('https://'))) {
    return true;
  }
  if (
    trimmed.length <= 220000 &&
    /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)
  ) {
    return true;
  }
  return false;
}

export function slugifyStoryTitle(input: string): string {
  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  return slug || `story-${Date.now()}`;
}

export async function checkIsUserAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeSiteConfig(onData: (config: SiteConfig) => void) {
  const ref = doc(db, 'siteConfig', 'frontend');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_SITE_CONFIG);
        return;
      }
      const d = snap.data();
      onData({
        brandName: typeof d.brandName === 'string' && d.brandName ? d.brandName : DEFAULT_SITE_CONFIG.brandName,
        announcementEnabled: Boolean(d.announcementEnabled),
        announcementText:
          typeof d.announcementText === 'string' ? d.announcementText : DEFAULT_SITE_CONFIG.announcementText,
        heroEyebrow: typeof d.heroEyebrow === 'string' && d.heroEyebrow ? d.heroEyebrow : DEFAULT_SITE_CONFIG.heroEyebrow,
        heroTitle: typeof d.heroTitle === 'string' && d.heroTitle ? d.heroTitle : DEFAULT_SITE_CONFIG.heroTitle,
        heroSubtitle:
          typeof d.heroSubtitle === 'string' && d.heroSubtitle ? d.heroSubtitle : DEFAULT_SITE_CONFIG.heroSubtitle,
        heroPrimaryCta:
          typeof d.heroPrimaryCta === 'string' && d.heroPrimaryCta ? d.heroPrimaryCta : DEFAULT_SITE_CONFIG.heroPrimaryCta,
        heroSecondaryCta:
          typeof d.heroSecondaryCta === 'string' && d.heroSecondaryCta
            ? d.heroSecondaryCta
            : DEFAULT_SITE_CONFIG.heroSecondaryCta,
        heroImage:
          typeof d.heroImage === 'string' && isValidSafeImageUrl(d.heroImage) && d.heroImage
            ? d.heroImage
            : DEFAULT_SITE_CONFIG.heroImage,
        featuredStoryId:
          typeof d.featuredStoryId === 'string' && d.featuredStoryId
            ? d.featuredStoryId
            : DEFAULT_SITE_CONFIG.featuredStoryId,
        featuredEyebrow:
          typeof d.featuredEyebrow === 'string' && d.featuredEyebrow
            ? d.featuredEyebrow
            : DEFAULT_SITE_CONFIG.featuredEyebrow,
        featuredHeading:
          typeof d.featuredHeading === 'string' && d.featuredHeading
            ? d.featuredHeading
            : DEFAULT_SITE_CONFIG.featuredHeading,
        trustItems:
          Array.isArray(d.trustItems) && d.trustItems.length > 0
            ? d.trustItems.map((x) => String(x)).slice(0, 6)
            : DEFAULT_SITE_CONFIG.trustItems,
        charactersHeading:
          typeof d.charactersHeading === 'string' && d.charactersHeading
            ? d.charactersHeading
            : DEFAULT_SITE_CONFIG.charactersHeading,
        charactersSubheading:
          typeof d.charactersSubheading === 'string' && d.charactersSubheading
            ? d.charactersSubheading
            : DEFAULT_SITE_CONFIG.charactersSubheading,
        parentsEyebrow:
          typeof d.parentsEyebrow === 'string' && d.parentsEyebrow
            ? d.parentsEyebrow
            : DEFAULT_SITE_CONFIG.parentsEyebrow,
        parentsHeading:
          typeof d.parentsHeading === 'string' && d.parentsHeading
            ? d.parentsHeading
            : DEFAULT_SITE_CONFIG.parentsHeading,
        parentsBody:
          typeof d.parentsBody === 'string' && d.parentsBody ? d.parentsBody : DEFAULT_SITE_CONFIG.parentsBody,
        signupHeading:
          typeof d.signupHeading === 'string' && d.signupHeading ? d.signupHeading : DEFAULT_SITE_CONFIG.signupHeading,
        signupSubheading:
          typeof d.signupSubheading === 'string' && d.signupSubheading
            ? d.signupSubheading
            : DEFAULT_SITE_CONFIG.signupSubheading,
        footerTagline:
          typeof d.footerTagline === 'string' && d.footerTagline ? d.footerTagline : DEFAULT_SITE_CONFIG.footerTagline,
        footerCopyright:
          typeof d.footerCopyright === 'string' && d.footerCopyright
            ? d.footerCopyright
            : DEFAULT_SITE_CONFIG.footerCopyright,
        showHero: d.showHero !== undefined ? Boolean(d.showHero) : DEFAULT_SITE_CONFIG.showHero,
        showTrustBar: d.showTrustBar !== undefined ? Boolean(d.showTrustBar) : DEFAULT_SITE_CONFIG.showTrustBar,
        showTonightsPick: d.showTonightsPick !== undefined ? Boolean(d.showTonightsPick) : DEFAULT_SITE_CONFIG.showTonightsPick,
        showBrowseFilters:
          d.showBrowseFilters !== undefined ? Boolean(d.showBrowseFilters) : DEFAULT_SITE_CONFIG.showBrowseFilters,
        showCharactersSection:
          d.showCharactersSection !== undefined
            ? Boolean(d.showCharactersSection)
            : DEFAULT_SITE_CONFIG.showCharactersSection,
        showParentsSection:
          d.showParentsSection !== undefined ? Boolean(d.showParentsSection) : DEFAULT_SITE_CONFIG.showParentsSection,
        enableLikes: d.enableLikes !== undefined ? Boolean(d.enableLikes) : DEFAULT_SITE_CONFIG.enableLikes,
        enableComments: d.enableComments !== undefined ? Boolean(d.enableComments) : DEFAULT_SITE_CONFIG.enableComments,
        enableExercises: d.enableExercises !== undefined ? Boolean(d.enableExercises) : DEFAULT_SITE_CONFIG.enableExercises,
        enableShareButton:
          d.enableShareButton !== undefined ? Boolean(d.enableShareButton) : DEFAULT_SITE_CONFIG.enableShareButton,
      });
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'siteConfig/frontend');
    }
  );
}

export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in as admin to save frontend settings.');

  const heroImage = config.heroImage.trim();
  if (!isValidSafeImageUrl(heroImage) || !heroImage) {
    throw new Error('Hero image must be uploaded from your device, picked from Gallery, or an https:// URL.');
  }

  const featuredSlug = slugifyStoryTitle(config.featuredStoryId);
  const payload = {
    brandName: config.brandName.trim().slice(0, 80) || DEFAULT_SITE_CONFIG.brandName,
    announcementEnabled: Boolean(config.announcementEnabled),
    announcementText: config.announcementText.trim().slice(0, 200),
    heroEyebrow: config.heroEyebrow.trim().slice(0, 100) || DEFAULT_SITE_CONFIG.heroEyebrow,
    heroTitle: config.heroTitle.trim().slice(0, 140) || DEFAULT_SITE_CONFIG.heroTitle,
    heroSubtitle: config.heroSubtitle.trim().slice(0, 320) || DEFAULT_SITE_CONFIG.heroSubtitle,
    heroPrimaryCta: config.heroPrimaryCta.trim().slice(0, 50) || DEFAULT_SITE_CONFIG.heroPrimaryCta,
    heroSecondaryCta: config.heroSecondaryCta.trim().slice(0, 50) || DEFAULT_SITE_CONFIG.heroSecondaryCta,
    heroImage,
    featuredStoryId: featuredSlug,
    featuredEyebrow: config.featuredEyebrow.trim().slice(0, 80) || DEFAULT_SITE_CONFIG.featuredEyebrow,
    featuredHeading: config.featuredHeading.trim().slice(0, 100) || DEFAULT_SITE_CONFIG.featuredHeading,
    trustItems: config.trustItems
      .map((s) => s.trim().slice(0, 50))
      .filter(Boolean)
      .slice(0, 6),
    charactersHeading: config.charactersHeading.trim().slice(0, 80) || DEFAULT_SITE_CONFIG.charactersHeading,
    charactersSubheading: config.charactersSubheading.trim().slice(0, 240) || DEFAULT_SITE_CONFIG.charactersSubheading,
    parentsEyebrow: config.parentsEyebrow.trim().slice(0, 80) || DEFAULT_SITE_CONFIG.parentsEyebrow,
    parentsHeading: config.parentsHeading.trim().slice(0, 100) || DEFAULT_SITE_CONFIG.parentsHeading,
    parentsBody: config.parentsBody.trim().slice(0, 350) || DEFAULT_SITE_CONFIG.parentsBody,
    signupHeading: config.signupHeading.trim().slice(0, 100) || DEFAULT_SITE_CONFIG.signupHeading,
    signupSubheading: config.signupSubheading.trim().slice(0, 240) || DEFAULT_SITE_CONFIG.signupSubheading,
    footerTagline: config.footerTagline.trim().slice(0, 240) || DEFAULT_SITE_CONFIG.footerTagline,
    footerCopyright: config.footerCopyright.trim().slice(0, 160) || DEFAULT_SITE_CONFIG.footerCopyright,
    showHero: Boolean(config.showHero),
    showTrustBar: Boolean(config.showTrustBar),
    showTonightsPick: Boolean(config.showTonightsPick),
    showBrowseFilters: Boolean(config.showBrowseFilters),
    showCharactersSection: Boolean(config.showCharactersSection),
    showParentsSection: Boolean(config.showParentsSection),
    enableLikes: Boolean(config.enableLikes),
    enableComments: Boolean(config.enableComments),
    enableExercises: Boolean(config.enableExercises),
    enableShareButton: Boolean(config.enableShareButton),
    updatedBy: user.uid,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteConfig', 'frontend'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteConfig/frontend');
  }
}

function mapDocToManagedStory(id: string, d: Record<string, unknown>): ManagedStoryRecord {
  const ts = d.updatedAt as Timestamp | undefined;
  const scenesRaw = Array.isArray(d.scenes) ? d.scenes : [];
  const paragraphsRaw = Array.isArray(d.paragraphs) ? d.paragraphs : [];
  const exercisesRaw =
    d.exercises && typeof d.exercises === 'object'
      ? (d.exercises as Record<string, unknown>)
      : undefined;

  return {
    id,
    number: typeof d.number === 'number' ? d.number : 1,
    status: d.status === 'draft' ? 'draft' : 'published',
    title: String(d.title ?? 'Untitled Story'),
    moral: (String(d.moral ?? 'Kindness') as MoralCategory),
    secondaryMorals: Array.isArray(d.secondaryMorals)
      ? (d.secondaryMorals.map((m) => String(m)) as MoralCategory[])
      : [],
    ageRange: String(d.ageRange ?? 'Ages 3-6'),
    minAge: typeof d.minAge === 'number' ? d.minAge : 3,
    maxAge: typeof d.maxAge === 'number' ? d.maxAge : 6,
    readTime: String(d.readTime ?? '5 min'),
    goodFor: String(d.goodFor ?? 'Peaceful bedtime'),
    characterId: (String(d.characterId ?? 'bobo') as CharacterId),
    coverBg: typeof d.coverBg === 'string' ? d.coverBg : '#FFC94D',
    coverAccent: typeof d.coverAccent === 'string' ? d.coverAccent : '#1E2A5A',
    sceneMotif: (String(d.sceneMotif ?? 'stars') as Story['sceneMotif']),
    activePlay: Boolean(d.activePlay),
    coverImage:
      typeof d.coverImage === 'string' && d.coverImage && isValidSafeImageUrl(d.coverImage)
        ? d.coverImage
        : undefined,
    scenes: scenesRaw
      .map((s) => {
        const obj = s as Record<string, unknown>;
        const image = typeof obj.image === 'string' ? obj.image : '';
        return {
          afterParagraph: typeof obj.afterParagraph === 'number' ? obj.afterParagraph : 0,
          image,
          caption: typeof obj.caption === 'string' ? obj.caption : '',
        };
      })
      .filter((s) => s.image && isValidSafeImageUrl(s.image)),
    summary: String(d.summary ?? ''),
    paragraphs: paragraphsRaw.map((p) => String(p)).filter(Boolean),
    repeatPhrase: String(d.repeatPhrase ?? ''),
    moralBox: String(d.moralBox ?? ''),
    parentQuestion: String(d.parentQuestion ?? ''),
    goodnightEnding: String(d.goodnightEnding ?? ''),
    exercises: exercisesRaw
      ? {
          activeMoveTitle: String(exercisesRaw.activeMoveTitle ?? 'Story Stretch & Chant'),
          activeMovePrompt: String(exercisesRaw.activeMovePrompt ?? ''),
          kindnessMission: Array.isArray(exercisesRaw.kindnessMission)
            ? exercisesRaw.kindnessMission.map((m) => String(m))
            : [],
          quiz: Array.isArray(exercisesRaw.quiz)
            ? exercisesRaw.quiz.map((q) => {
                const qObj = q as Record<string, unknown>;
                return {
                  question: String(qObj.question ?? ''),
                  options: Array.isArray(qObj.options) ? qObj.options.map((o) => String(o)) : [],
                  correctIndex: typeof qObj.correctIndex === 'number' ? qObj.correctIndex : 0,
                  encouragement: String(qObj.encouragement ?? 'Great job!'),
                };
              })
            : [],
        }
      : undefined,
    updatedAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : undefined,
  };
}

export function subscribeManagedStories(
  isAdmin: boolean,
  onData: (storiesById: Record<string, ManagedStoryRecord>) => void
) {
  const path = 'stories';
  const q = isAdmin
    ? query(collection(db, path), limit(100))
    : query(collection(db, path), where('status', '==', 'published'), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, ManagedStoryRecord> = {};
      snapshot.forEach((docSnap) => {
        next[docSnap.id] = mapDocToManagedStory(docSnap.id, docSnap.data());
      });
      onData(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

function buildStoryFirestorePayload(
  story: Story,
  status: 'published' | 'draft',
  uid: string,
  exercises?: StoryExercises
) {
  const cleanId = slugifyStoryTitle(story.id || story.title);
  const minAge = Math.max(1, Math.min(12, Math.round(story.minAge || 3)));
  const maxAge = Math.max(minAge, Math.min(12, Math.round(story.maxAge || 6)));
  const coverImage = story.coverImage?.trim() ?? '';
  if (!isValidSafeImageUrl(coverImage)) {
    throw new Error('Cover image must be uploaded from your device, picked from Gallery, or an https:// URL.');
  }

  const scenes = (story.scenes ?? [])
    .filter((s) => s.image.trim() && isValidSafeImageUrl(s.image.trim()))
    .slice(0, 10)
    .map((s) => ({
      afterParagraph: Math.max(-1, Math.min(39, Math.round(s.afterParagraph))),
      image: s.image.trim(),
      caption: s.caption.trim().slice(0, 220),
    }));

  const totalImageChars =
    coverImage.length + scenes.reduce((sum, sc) => sum + sc.image.length, 0);
  if (totalImageChars > 760_000) {
    throw new Error(
      'Total uploaded images in this story exceed the storage limit. Remove or replace an image with a Gallery illustration.'
    );
  }

  const cleanTitle = story.title.trim().slice(0, 140);
  if (!cleanTitle) {
    throw new Error('Please enter a story title before saving.');
  }

  const paragraphs = story.paragraphs
    .map((p) => p.trim().slice(0, 2000))
    .filter(Boolean)
    .slice(0, 40);
  if (paragraphs.length === 0) {
    throw new Error('Please add at least one story paragraph before saving.');
  }

  const basePayload: Record<string, unknown> = {
    id: cleanId,
    number: Math.max(1, Math.min(500, Math.round(story.number || 1))),
    status,
    title: cleanTitle,
    moral: story.moral.trim().slice(0, 40) || 'Kindness',
    secondaryMorals: story.secondaryMorals.slice(0, 5),
    ageRange: story.ageRange.trim().slice(0, 30) || `Ages ${minAge}-${maxAge}`,
    minAge,
    maxAge,
    readTime: story.readTime.trim().slice(0, 20) || '5 min',
    goodFor: story.goodFor.trim().slice(0, 120) || 'Peaceful bedtime reading',
    characterId: story.characterId,
    coverBg: /^#[0-9A-Fa-f]{6}$/.test(story.coverBg) ? story.coverBg : '#FFC94D',
    coverAccent: /^#[0-9A-Fa-f]{6}$/.test(story.coverAccent) ? story.coverAccent : '#1E2A5A',
    sceneMotif: story.sceneMotif || 'stars',
    activePlay: Boolean(story.activePlay),
    coverImage,
    scenes,
    summary: story.summary.trim().slice(0, 400) || paragraphs[0].slice(0, 380),
    paragraphs,
    repeatPhrase: story.repeatPhrase.trim().slice(0, 200) || 'Kindness makes hearts happy!',
    moralBox:
      story.moralBox.trim().slice(0, 400) ||
      `Small acts of ${story.moral.toLowerCase()} make our whole world brighter.`,
    parentQuestion:
      story.parentQuestion.trim().slice(0, 300) ||
      'What was your favorite part of this story tonight?',
    goodnightEnding:
      story.goodnightEnding.trim().slice(0, 500) ||
      'Under the quiet stars, our friends closed their eyes and drifted gently to sleep. Goodnight!',
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };

  if (exercises) {
    basePayload.exercises = {
      activeMoveTitle: exercises.activeMoveTitle.trim().slice(0, 120) || 'Story Stretch & Chant',
      activeMovePrompt: exercises.activeMovePrompt.trim().slice(0, 500),
      kindnessMission: exercises.kindnessMission
        .map((k) => k.trim().slice(0, 200))
        .filter(Boolean)
        .slice(0, 4),
      quiz: exercises.quiz
        .filter((q) => q.question.trim() && q.options.some((o) => o.trim()))
        .slice(0, 4)
        .map((q) => ({
          question: q.question.trim().slice(0, 200),
          options: q.options.map((o) => o.trim().slice(0, 120)).filter(Boolean).slice(0, 4),
          correctIndex: Math.max(0, Math.min(3, q.correctIndex)),
          encouragement: q.encouragement.trim().slice(0, 240) || 'Great job!',
        })),
    };
  }

  return { cleanId, payload: basePayload };
}

export async function saveManagedStory(
  story: Story,
  status: 'published' | 'draft',
  exercises?: StoryExercises
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in as admin to publish or save stories.');

  const { cleanId, payload } = buildStoryFirestorePayload(story, status, user.uid, exercises);
  try {
    await setDoc(doc(db, 'stories', cleanId), payload);
    return cleanId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `stories/${cleanId}`);
  }
}

export async function syncStarterStoriesToFirestore(
  stories: Story[],
  getExercises: (s: Story) => StoryExercises
): Promise<number> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in as admin first.');

  let count = 0;
  try {
    for (let i = 0; i < stories.length; i += 20) {
      const chunk = stories.slice(i, i + 20);
      const batch = writeBatch(db);
      for (const s of chunk) {
        const { cleanId, payload } = buildStoryFirestorePayload(
          s,
          'published',
          user.uid,
          getExercises(s)
        );
        batch.set(doc(db, 'stories', cleanId), payload);
        count++;
      }
      await batch.commit();
    }
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'stories');
  }
}

export async function deleteManagedStory(storyId: string): Promise<void> {
  const cleanId = slugifyStoryTitle(storyId);
  try {
    await deleteDoc(doc(db, 'stories', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `stories/${cleanId}`);
  }
}

export function subscribeManagedCharacters(
  onData: (charsById: Record<string, Character>) => void
) {
  const path = 'characters';
  const q = query(collection(db, path), where('order', '>=', 1), limit(10));

  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, Character> = {};
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const base = CHARACTERS.find((c) => c.id === docSnap.id) ?? CHARACTERS[0];
        next[docSnap.id] = {
          ...base,
          id: docSnap.id as CharacterId,
          name: typeof d.name === 'string' && d.name ? d.name : base.name,
          species: typeof d.species === 'string' && d.species ? d.species : base.species,
          role: typeof d.role === 'string' && d.role ? d.role : base.role,
          traits: typeof d.traits === 'string' && d.traits ? d.traits : base.traits,
          outfit: typeof d.outfit === 'string' && d.outfit ? d.outfit : base.outfit,
          bio: typeof d.bio === 'string' && d.bio ? d.bio : base.bio,
          image:
            typeof d.image === 'string' && d.image && isValidSafeImageUrl(d.image)
              ? d.image
              : base.image,
          emoji: typeof d.emoji === 'string' && d.emoji ? d.emoji : base.emoji,
        };
      });
      onData(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function saveManagedCharacter(char: Character, order: number): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in as admin to update characters.');
  if (!isValidSafeImageUrl(char.image) || !char.image.trim()) {
    throw new Error('Character image must be an /src/assets/ path or an https:// URL.');
  }

  try {
    await setDoc(doc(db, 'characters', char.id), {
      id: char.id,
      order: Math.max(1, Math.min(20, Math.round(order))),
      name: char.name.trim().slice(0, 40),
      species: char.species.trim().slice(0, 50),
      role: char.role.trim().slice(0, 60),
      traits: char.traits.trim().slice(0, 140),
      outfit: char.outfit.trim().slice(0, 120),
      bio: char.bio.trim().slice(0, 320),
      image: char.image.trim(),
      emoji: char.emoji.trim().slice(0, 12) || '⭐',
      updatedBy: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `characters/${char.id}`);
  }
}

export async function fetchRecentCommentsForAdmin(): Promise<StoryCommentItem[]> {
  const path = 'storyComments';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    const items: StoryCommentItem[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      const ts = data.createdAt as Timestamp | undefined;
      items.push({
        id: docSnap.id,
        storyId: String(data.storyId ?? ''),
        authorId: String(data.authorId ?? ''),
        authorName: String(data.authorName ?? 'Friend'),
        text: String(data.text ?? ''),
        createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
      });
    });
    items.sort((a, b) => b.createdAtMs - a.createdAtMs);
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminMembers(): Promise<AdminMember[]> {
  const path = 'admins';
  try {
    const snap = await getDocs(query(collection(db, path), limit(25)));
    const members: AdminMember[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const ts = d.createdAt as Timestamp | undefined;
      members.push({
        uid: docSnap.id,
        label: String(d.label ?? 'Co-Admin'),
        addedBy: String(d.addedBy ?? ''),
        createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
      });
    });
    return members;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAdminMember(uid: string, label: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in as admin first.');
  const cleanUid = uid.trim();
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(cleanUid)) {
    throw new Error('Please enter a valid Firebase User UID (letters, numbers, _ or -).');
  }

  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      label: label.trim().slice(0, 80) || 'Co-Admin',
      addedBy: user.uid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `admins/${cleanUid}`);
  }
}

export async function removeAdminMember(uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
  }
}

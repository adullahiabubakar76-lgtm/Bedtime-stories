import { User } from 'firebase/auth';
import { useEffect, useMemo, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { BrowseSection } from './components/BrowseSection';
import { CharactersSection } from './components/CharactersSection';
import { Footer } from './components/Footer';
import { ForParentsSection } from './components/ForParentsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StoryReader } from './components/StoryReader';
import { TonightsStory } from './components/TonightsStory';
import { TrustBar } from './components/TrustBar';
import { CHARACTERS, Character, CharacterId } from './data/characters';
import { DEFAULT_SITE_CONFIG, SiteConfig } from './data/siteConfig';
import { AgeFilter, MoralCategory, STORIES, Story } from './data/stories';
import {
  ManagedStoryRecord,
  checkIsUserAdmin,
  subscribeManagedCharacters,
  subscribeManagedStories,
  subscribeSiteConfig,
} from './lib/adminService';
import { signInWithGoogle, signOutUser, subscribeToAuth } from './lib/firebase';
import {
  StoryStatsData,
  fetchUserLikedStoryIds,
  subscribeAllStoryStats,
  toggleStoryLike,
} from './lib/storyCommunity';

function matchesAgeFilter(story: Story, ageFilter: AgeFilter): boolean {
  if (ageFilter === 'All') return true;
  if (ageFilter === '3-5') return story.minAge <= 3;
  if (ageFilter === '4-6') return story.minAge <= 4 && story.maxAge >= 6;
  if (ageFilter === '6-7') return story.maxAge >= 6;
  return true;
}

function getInitialStoryId(): string | null {
  const params = new URLSearchParams(window.location.search);
  const queryStory = params.get('story');
  if (queryStory) return queryStory;

  const hash = window.location.hash;
  if (hash.startsWith('#story=')) {
    return hash.replace('#story=', '');
  }
  return null;
}

function isAdminLocation(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  return (
    window.location.hash === '#admin' ||
    window.location.hash.startsWith('#admin/') ||
    path === '/admin' ||
    params.has('admin')
  );
}

function getInitialAdminRoute(): boolean {
  return isAdminLocation();
}

export default function App() {
  const [activeStoryId, setActiveStoryId] = useState<string | null>(getInitialStoryId);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(getInitialAdminRoute);

  const [selectedMoral, setSelectedMoral] = useState<MoralCategory | 'All'>('All');
  const [selectedAge, setSelectedAge] = useState<AgeFilter>('All');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId | 'All'>('All');
  const [activePlayOnly, setActivePlayOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(true);

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [managedStoriesById, setManagedStoriesById] = useState<Record<string, ManagedStoryRecord>>({});
  const [managedCharsById, setManagedCharsById] = useState<Record<string, Character>>({});
  const [statsByStoryId, setStatsByStoryId] = useState<Record<string, StoryStatsData>>({});
  const [likedStoryIds, setLikedStoryIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const unsubscribeAuth = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    const unsubscribeStats = subscribeAllStoryStats((stats) => {
      setStatsByStoryId(stats);
    });
    const unsubscribeConfig = subscribeSiteConfig((cfg) => {
      setSiteConfig(cfg);
    });
    const unsubscribeChars = subscribeManagedCharacters((chars) => {
      setManagedCharsById(chars);
    });
    return () => {
      unsubscribeAuth();
      unsubscribeStats();
      unsubscribeConfig();
      unsubscribeChars();
    };
  }, []);

  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;
    setCheckingAdmin(true);
    checkIsUserAdmin(user)
      .then((adminStatus) => {
        if (!cancelled) {
          setIsAdmin(adminStatus);
          setCheckingAdmin(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsAdmin(false);
          setCheckingAdmin(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  useEffect(() => {
    if (!authReady || checkingAdmin) return;
    const unsubscribeStories = subscribeManagedStories(isAdmin, (storiesMap) => {
      setManagedStoriesById(storiesMap);
    });
    return () => unsubscribeStories();
  }, [authReady, checkingAdmin, isAdmin]);

  useEffect(() => {
    if (!authReady || !user) {
      setLikedStoryIds(new Set());
      return;
    }
    let cancelled = false;
    fetchUserLikedStoryIds(user.uid).then((liked) => {
      if (!cancelled) {
        setLikedStoryIds(liked);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const mergedCharacters = useMemo(
    () => CHARACTERS.map((char) => managedCharsById[char.id] ?? char),
    [managedCharsById]
  );

  const cloudStoryIds = useMemo(
    () => new Set(Object.keys(managedStoriesById)),
    [managedStoriesById]
  );

  const allMergedStories: ManagedStoryRecord[] = useMemo(() => {
    const starterMerged: ManagedStoryRecord[] = STORIES.map((starter) => {
      const cloud = managedStoriesById[starter.id];
      return cloud ? cloud : { ...starter, status: 'published' };
    });
    const starterIds = new Set(STORIES.map((s) => s.id));
    const extraCloud = Object.values(managedStoriesById).filter((s) => !starterIds.has(s.id));
    return [...starterMerged, ...extraCloud].sort((a, b) => a.number - b.number);
  }, [managedStoriesById]);

  const publishedStories = useMemo(
    () => allMergedStories.filter((s) => s.status === 'published'),
    [allMergedStories]
  );

  const readablePool = isAdmin ? allMergedStories : publishedStories;
  const activeStoryIndex = useMemo(
    () => readablePool.findIndex((s) => s.id === activeStoryId),
    [readablePool, activeStoryId]
  );
  const activeStory = activeStoryIndex >= 0 ? readablePool[activeStoryIndex] : null;

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const hash = window.location.hash;
      if (isAdminLocation()) {
        setIsAdminRoute(true);
        setActiveStoryId(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setIsAdminRoute(false);
      if (hash.startsWith('#story=')) {
        const id = hash.replace('#story=', '');
        setActiveStoryId(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setActiveStoryId(null);
    };

    window.addEventListener('hashchange', syncRouteFromLocation);
    window.addEventListener('popstate', syncRouteFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncRouteFromLocation);
      window.removeEventListener('popstate', syncRouteFromLocation);
    };
  }, []);

  const openStory = (story: Story) => {
    setIsAdminRoute(false);
    setActiveStoryId(story.id);
    window.history.pushState(null, '', `/#story=${story.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeReader = () => {
    setActiveStoryId(null);
    if (window.location.hash.startsWith('#story=') || window.location.search.includes('story=')) {
      window.history.pushState(null, '', '/');
    }
  };

  const openAdminStudio = () => {
    setActiveStoryId(null);
    setIsAdminRoute(true);
    setAuthError(null);
    window.history.pushState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAdminStudio = () => {
    setIsAdminRoute(false);
    if (isAdminLocation()) {
      window.history.pushState(null, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId: string) => {
    const wasAwayFromHome = activeStoryId !== null || isAdminRoute;
    if (activeStoryId !== null) closeReader();
    if (isAdminRoute) closeAdminStudio();

    setTimeout(
      () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      },
      wasAwayFromHome ? 60 : 0
    );
  };

  const handleGoHome = () => {
    if (activeStoryId !== null) closeReader();
    if (isAdminRoute) closeAdminStudio();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterByCharacter = (characterId: CharacterId) => {
    setSelectedMoral('All');
    setSelectedAge('All');
    setActivePlayOnly(false);
    setSearchQuery('');
    setSelectedCharacter(characterId);
    navigateToSection('stories');
  };

  const handleSelectMoralFromFooter = (moral: MoralCategory) => {
    setSelectedMoral(moral);
    setSelectedCharacter('All');
    navigateToSection('stories');
  };

  const handleSignIn = async (): Promise<User | null> => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const signedInUser = await signInWithGoogle();
      return signedInUser;
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err);
      if (rawMsg.includes('popup-blocked')) {
        setAuthError(
          'Your browser blocked the Google sign-in popup. Please allow popups for this site or open the app in a new tab below.'
        );
      } else if (rawMsg.includes('popup-closed-by-user') || rawMsg.includes('cancelled-popup-request')) {
        setAuthError('Sign-in popup was closed before finishing. Click "Sign in with Google" to try again.');
      } else if (rawMsg.includes('unauthorized-domain')) {
        setAuthError(
          'This domain is not yet authorized in Firebase Auth. Open the preview URL or authorize the domain in Firebase Authentication settings.'
        );
      } else {
        setAuthError(rawMsg || 'Could not complete Google Sign-In. Please try again.');
      }
      return null;
    } finally {
      setSigningIn(false);
    }
  };

  const handleToggleLike = async (storyId: string) => {
    let activeUser = user;
    if (!activeUser) {
      activeUser = await handleSignIn();
      if (!activeUser) return;
    }

    const currentlyLiked = likedStoryIds.has(storyId);
    const hasExistingStatsDoc = Boolean(statsByStoryId[storyId]);

    setLikedStoryIds((prev) => {
      const next = new Set(prev);
      if (currentlyLiked) {
        next.delete(storyId);
      } else {
        next.add(storyId);
      }
      return next;
    });

    try {
      await toggleStoryLike(storyId, currentlyLiked, hasExistingStatsDoc);
    } catch {
      setLikedStoryIds((prev) => {
        const rollback = new Set(prev);
        if (currentlyLiked) {
          rollback.add(storyId);
        } else {
          rollback.delete(storyId);
        }
        return rollback;
      });
    }
  };

  const handleShareStory = async (story: Story): Promise<boolean> => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#story=${story.id}`;
    const shareData = {
      title: `${story.title} — ${siteConfig.brandName}`,
      text: `Read "${story.title}" (${story.moral}, ${story.ageRange}) with your kids!`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return true;
      }
    } catch {
      // User dismissed native share or unsupported; fall back to clipboard
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      return true;
    } catch {
      return false;
    }
  };

  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return publishedStories.filter((story) => {
      if (
        selectedMoral !== 'All' &&
        story.moral !== selectedMoral &&
        !story.secondaryMorals.includes(selectedMoral)
      ) {
        return false;
      }

      if (!matchesAgeFilter(story, selectedAge)) {
        return false;
      }

      if (selectedCharacter !== 'All' && story.characterId !== selectedCharacter) {
        return false;
      }

      if (activePlayOnly && !story.activePlay) {
        return false;
      }

      if (query) {
        const char = mergedCharacters.find((c) => c.id === story.characterId);
        const haystack = [
          story.title,
          story.moral,
          story.secondaryMorals.join(' '),
          story.goodFor,
          story.summary,
          story.ageRange,
          story.activePlay ? 'active play movement outdoor' : 'bedtime calm',
          char?.name ?? '',
          char?.species ?? '',
          story.paragraphs.join(' '),
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [
    publishedStories,
    mergedCharacters,
    selectedMoral,
    selectedAge,
    selectedCharacter,
    activePlayOnly,
    searchQuery,
  ]);

  const tonightsFeaturedStory =
    publishedStories.find((s) => s.id === siteConfig.featuredStoryId) ??
    publishedStories[0] ??
    STORIES[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7E8] text-[#232946]">
      <Header
        brandName={siteConfig.brandName}
        announcementEnabled={siteConfig.announcementEnabled}
        announcementText={siteConfig.announcementText}
        isReaderOpen={activeStory !== null}
        isAdmin={isAdmin}
        isAdminOpen={isAdminRoute}
        onOpenAdmin={openAdminStudio}
        onNavigateSection={navigateToSection}
        onReadTonightsStory={() => openStory(tonightsFeaturedStory)}
        onGoHome={handleGoHome}
      />

      {isAdminRoute ? (
        <AdminDashboard
          user={user}
          authReady={authReady}
          isAdmin={isAdmin}
          checkingAdmin={checkingAdmin}
          signingIn={signingIn}
          authError={authError}
          onSignIn={handleSignIn}
          onSignOut={signOutUser}
          onBackToSite={closeAdminStudio}
          allStories={allMergedStories}
          cloudStoryIds={cloudStoryIds}
          siteConfig={siteConfig}
          characters={mergedCharacters}
          statsByStoryId={statsByStoryId}
          onPreviewStory={openStory}
        />
      ) : activeStory ? (
        <StoryReader
          story={activeStory}
          characters={mergedCharacters}
          totalStories={readablePool.length}
          hasPrevious={activeStoryIndex > 0}
          hasNext={activeStoryIndex < readablePool.length - 1}
          onBack={() => {
            closeReader();
            setTimeout(() => {
              document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' });
            }, 60);
          }}
          onPrevious={() => {
            if (activeStoryIndex > 0) {
              openStory(readablePool[activeStoryIndex - 1]);
            }
          }}
          onNext={() => {
            if (activeStoryIndex < readablePool.length - 1) {
              openStory(readablePool[activeStoryIndex + 1]);
            }
          }}
          user={user}
          authReady={authReady}
          onSignIn={handleSignIn}
          onSignOut={signOutUser}
          storyStats={statsByStoryId[activeStory.id]}
          isLiked={likedStoryIds.has(activeStory.id)}
          onToggleLike={handleToggleLike}
          onShareStory={handleShareStory}
          enableLikes={siteConfig.enableLikes}
          enableComments={siteConfig.enableComments}
          enableExercises={siteConfig.enableExercises}
          enableShareButton={siteConfig.enableShareButton}
        />
      ) : (
        <main className="flex-1">
          {siteConfig.showHero && (
            <HeroSection
              config={siteConfig}
              characters={mergedCharacters}
              onStartReading={() => openStory(tonightsFeaturedStory)}
              onBrowseByMoral={() => navigateToSection('morals')}
            />
          )}

          {siteConfig.showTrustBar && <TrustBar items={siteConfig.trustItems} />}

          {siteConfig.showTonightsPick && tonightsFeaturedStory && (
            <TonightsStory
              story={tonightsFeaturedStory}
              characters={mergedCharacters}
              eyebrow={siteConfig.featuredEyebrow}
              heading={siteConfig.featuredHeading}
              onReadStory={openStory}
            />
          )}

          <BrowseSection
            stories={filteredStories}
            characters={mergedCharacters}
            totalCatalogCount={publishedStories.length}
            selectedMoral={selectedMoral}
            onSelectMoral={(moral) => {
              setSelectedMoral(moral);
            }}
            selectedAge={selectedAge}
            onSelectAge={setSelectedAge}
            selectedCharacter={selectedCharacter}
            onSelectCharacter={setSelectedCharacter}
            activePlayOnly={activePlayOnly}
            onToggleActivePlayOnly={() => setActivePlayOnly((prev) => !prev)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenStory={openStory}
            statsByStoryId={statsByStoryId}
            likedStoryIds={likedStoryIds}
            onToggleLike={handleToggleLike}
            onShareStory={handleShareStory}
            showBrowseFilters={siteConfig.showBrowseFilters}
            enableLikes={siteConfig.enableLikes}
            enableShareButton={siteConfig.enableShareButton}
          />

          {siteConfig.showCharactersSection && (
            <CharactersSection
              characters={mergedCharacters}
              heading={siteConfig.charactersHeading}
              subheading={siteConfig.charactersSubheading}
              onFilterByCharacter={handleFilterByCharacter}
            />
          )}

          {siteConfig.showParentsSection && <ForParentsSection config={siteConfig} />}
        </main>
      )}

      <Footer
        brandName={siteConfig.brandName}
        footerTagline={siteConfig.footerTagline}
        footerCopyright={siteConfig.footerCopyright}
        isAdmin={isAdmin}
        onOpenAdmin={openAdminStudio}
        onNavigateSection={navigateToSection}
        onSelectMoralFromFooter={handleSelectMoralFromFooter}
        onGoHome={handleGoHome}
      />
    </div>
  );
}

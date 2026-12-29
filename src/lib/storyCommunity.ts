import {
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { OperationType, auth, db, handleFirestoreError } from './firebase';

export interface StoryStatsData {
  storyId: string;
  likesCount: number;
  commentsCount: number;
}

export interface StoryCommentItem {
  id: string;
  storyId: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAtMs: number;
}

export function subscribeAllStoryStats(
  onData: (statsByStoryId: Record<string, StoryStatsData>) => void
) {
  const path = 'storyStats';
  const q = query(
    collection(db, path),
    where('likesCount', '>=', 0),
    limit(100)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, StoryStatsData> = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        next[docSnap.id] = {
          storyId: docSnap.id,
          likesCount: typeof data.likesCount === 'number' ? data.likesCount : 0,
          commentsCount: typeof data.commentsCount === 'number' ? data.commentsCount : 0,
        };
      });
      onData(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function fetchUserLikedStoryIds(userId: string): Promise<Set<string>> {
  const path = 'storyLikes';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', userId),
      limit(50)
    );
    const snap = await getDocs(q);
    const liked = new Set<string>();
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (typeof data.storyId === 'string') {
        liked.add(data.storyId);
      }
    });
    return liked;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function subscribeStoryComments(
  storyId: string,
  onData: (comments: StoryCommentItem[]) => void
) {
  const path = 'storyComments';
  const q = query(
    collection(db, path),
    where('storyId', '==', storyId),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: StoryCommentItem[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const ts = data.createdAt as Timestamp | null | undefined;
        list.push({
          id: docSnap.id,
          storyId: String(data.storyId ?? storyId),
          authorId: String(data.authorId ?? ''),
          authorName: String(data.authorName ?? 'Friend'),
          text: String(data.text ?? ''),
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        });
      });
      list.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function toggleStoryLike(
  storyId: string,
  currentlyLiked: boolean,
  _hasExistingStatsDoc: boolean
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Sign in with Google to like stories.');
  }

  const likeId = `${storyId}__${user.uid}`;
  const likeRef = doc(db, 'storyLikes', likeId);
  const statsRef = doc(db, 'storyStats', storyId);

  try {
    const statsSnap = await getDoc(statsRef);
    const batch = writeBatch(db);

    if (currentlyLiked) {
      batch.delete(likeRef);
      if (statsSnap.exists()) {
        batch.update(statsRef, {
          likesCount: increment(-1),
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      batch.set(likeRef, {
        storyId,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });

      if (statsSnap.exists()) {
        batch.update(statsRef, {
          likesCount: increment(1),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(statsRef, {
          storyId,
          likesCount: 1,
          commentsCount: 0,
          updatedAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
    return !currentlyLiked;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `storyLikes/${likeId}`);
  }
}

export async function addStoryComment(
  storyId: string,
  authorName: string,
  text: string,
  _hasExistingStatsDoc: boolean
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Sign in with Google to post a comment.');
  }

  const cleanName = authorName.trim().slice(0, 60) || 'Kind Parent';
  const cleanText = text.trim().slice(0, 400);
  if (!cleanText) {
    throw new Error('Please write a short comment first.');
  }

  const commentRef = doc(collection(db, 'storyComments'));
  const statsRef = doc(db, 'storyStats', storyId);

  try {
    const statsSnap = await getDoc(statsRef);
    const batch = writeBatch(db);

    batch.set(commentRef, {
      storyId,
      authorId: user.uid,
      authorName: cleanName,
      text: cleanText,
      createdAt: serverTimestamp(),
    });

    if (statsSnap.exists()) {
      batch.update(statsRef, {
        commentsCount: increment(1),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(statsRef, {
        storyId,
        likesCount: 0,
        commentsCount: 1,
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `storyComments/${commentRef.id}`);
  }
}

export async function deleteStoryComment(
  storyId: string,
  commentId: string,
  _hasExistingStatsDoc: boolean
): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;

  const commentRef = doc(db, 'storyComments', commentId);
  const statsRef = doc(db, 'storyStats', storyId);

  try {
    const statsSnap = await getDoc(statsRef);
    const batch = writeBatch(db);
    batch.delete(commentRef);
    if (statsSnap.exists()) {
      batch.update(statsRef, {
        commentsCount: increment(-1),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `storyComments/${commentId}`);
  }
}

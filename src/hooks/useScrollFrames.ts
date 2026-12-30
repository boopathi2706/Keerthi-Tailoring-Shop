import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadImageElement, naturalCompare } from '../utils/imageLoader';

const rawScrollModules = import.meta.glob<string>('/scroll/*.jpg', {
  eager: true,
  import: 'default',
});

const INITIAL_PRELOAD_COUNT = 6;
const BATCH_SIZE = 4;

export interface UseScrollFramesResult {
  frameUrls: string[];
  totalFrames: number;
  loadedCount: number;
  firstFrameUrl: string;
  getFrameImage: (index: number) => HTMLImageElement | null;
  prioritizeFrame: (index: number) => void;
}

export function useScrollFrames(shouldLoadRemaining: boolean): UseScrollFramesResult {
  const frameUrls = useMemo(
    () =>
      Object.keys(rawScrollModules)
        .sort(naturalCompare)
        .map((key) => rawScrollModules[key]),
    []
  );

  const totalFrames = frameUrls.length;
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(totalFrames).fill(null)
  );
  const loadingSetRef = useRef<Set<number>>(new Set());
  const cancelledRef = useRef(false);
  const [loadedCount, setLoadedCount] = useState(0);

  const loadSingleFrame = useCallback(
    async (index: number) => {
      if (
        cancelledRef.current ||
        index < 0 ||
        index >= totalFrames ||
        imagesRef.current[index] ||
        loadingSetRef.current.has(index)
      ) {
        return;
      }

      loadingSetRef.current.add(index);
      try {
        const img = await loadImageElement(frameUrls[index]);
        if (!cancelledRef.current) {
          imagesRef.current[index] = img;
          setLoadedCount((prev) => prev + 1);
        }
      } catch {
        // Ignore individual frame load errors so remaining frames continue
      } finally {
        loadingSetRef.current.delete(index);
      }
    },
    [frameUrls, totalFrames]
  );

  // Preload first few frames immediately
  useEffect(() => {
    cancelledRef.current = false;
    const count = Math.min(INITIAL_PRELOAD_COUNT, totalFrames);
    for (let i = 0; i < count; i++) {
      void loadSingleFrame(i);
    }

    return () => {
      cancelledRef.current = true;
      imagesRef.current.fill(null);
      loadingSetRef.current.clear();
    };
  }, [loadSingleFrame, totalFrames]);

  // Progressively load remaining frames when section is in/near view
  useEffect(() => {
    if (!shouldLoadRemaining || totalFrames <= INITIAL_PRELOAD_COUNT) return;

    let active = true;
    let timerId: number | undefined;

    const loadNextBatch = async (startIdx: number) => {
      if (!active || cancelledRef.current || startIdx >= totalFrames) return;

      const batch: Promise<void>[] = [];
      for (let i = startIdx; i < Math.min(startIdx + BATCH_SIZE, totalFrames); i++) {
        batch.push(loadSingleFrame(i));
      }
      await Promise.all(batch);

      if (active && !cancelledRef.current && startIdx + BATCH_SIZE < totalFrames) {
        timerId = window.setTimeout(() => {
          void loadNextBatch(startIdx + BATCH_SIZE);
        }, 60);
      }
    };

    void loadNextBatch(INITIAL_PRELOAD_COUNT);

    return () => {
      active = false;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [shouldLoadRemaining, loadSingleFrame, totalFrames]);

  const prioritizeFrame = useCallback(
    (index: number) => {
      for (let offset = -2; offset <= 3; offset++) {
        const idx = index + offset;
        if (idx >= 0 && idx < totalFrames && !imagesRef.current[idx]) {
          void loadSingleFrame(idx);
        }
      }
    },
    [loadSingleFrame, totalFrames]
  );

  const getFrameImage = useCallback(
    (index: number): HTMLImageElement | null => {
      if (totalFrames === 0) return null;
      const clamped = Math.max(0, Math.min(totalFrames - 1, index));
      if (imagesRef.current[clamped]) {
        return imagesRef.current[clamped];
      }
      // Fallback to nearest already-loaded earlier frame for seamless playback
      for (let i = clamped - 1; i >= 0; i--) {
        if (imagesRef.current[i]) return imagesRef.current[i];
      }
      return imagesRef.current[0] ?? null;
    },
    [totalFrames]
  );

  return {
    frameUrls,
    totalFrames,
    loadedCount,
    firstFrameUrl: frameUrls[0] ?? '',
    getFrameImage,
    prioritizeFrame,
  };
}

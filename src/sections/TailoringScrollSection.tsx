import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useScrollFrames } from '../hooks/useScrollFrames';

interface TailoringStage {
  title: string;
  description: string;
  start: number;
  end: number;
}

const TAILORING_STAGES: TailoringStage[] = [
  {
    title: 'Fabric Preparation',
    description: 'Inspecting pure silk brocade and aligning the weave with care.',
    start: 0.0,
    end: 0.14,
  },
  {
    title: 'Fabric Cutting',
    description: 'Shaping each panel with calm, measured precision.',
    start: 0.14,
    end: 0.28,
  },
  {
    title: 'Pattern Marking',
    description: 'Drafting bespoke measurements with tailor’s chalk and scale.',
    start: 0.28,
    end: 0.42,
  },
  {
    title: 'Blouse Stitching',
    description: 'Joining seams seamlessly for structure, grace, and comfort.',
    start: 0.42,
    end: 0.57,
  },
  {
    title: 'Neckline & Sleeve Finishing',
    description: 'Hand-finishing delicate zari borders and sculpted necklines.',
    start: 0.57,
    end: 0.72,
  },
  {
    title: 'Pressing & Detailing',
    description: 'Refining every seam, hook, and tassel to boutique perfection.',
    start: 0.72,
    end: 0.86,
  },
  {
    title: 'Final Designer Reveal',
    description: 'A timeless, made-to-measure blouse ready to be cherished.',
    start: 0.86,
    end: 1.01,
  },
];

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
  alpha: number
) {
  const imgAspect = img.naturalWidth / img.naturalHeight;
  const canvasAspect = targetWidth / targetHeight;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (canvasAspect > imgAspect) {
    drawWidth = targetWidth;
    drawHeight = targetWidth / imgAspect;
    offsetX = 0;
    offsetY = (targetHeight - drawHeight) / 2;
  } else {
    drawHeight = targetHeight;
    drawWidth = targetHeight * imgAspect;
    offsetX = (targetWidth - drawWidth) / 2;
    offsetY = 0;
  }

  ctx.globalAlpha = alpha;
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export function TailoringScrollSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isNearViewport, setIsNearViewport] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [hasDrawnFrame, setHasDrawnFrame] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastStageRef = useRef(0);
  const lastPercentRef = useRef(0);
  const hasDrawnRef = useRef(false);

  const {
    totalFrames,
    firstFrameUrl,
    getFrameImage,
    prioritizeFrame,
    loadedCount,
  } = useScrollFrames(isNearViewport);

  // Start progressive frame loading before the section enters viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
        }
      },
      { rootMargin: '800px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Draw blended sub-frames onto canvas for silky-smooth motion
  const renderProgress = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas || totalFrames === 0) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetWidth = Math.max(1, Math.round(rect.width * dpr));
      const targetHeight = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      const exactFrame = progress * (totalFrames - 1);
      const baseIndex = Math.floor(exactFrame);
      const nextIndex = Math.min(totalFrames - 1, baseIndex + 1);
      const blend = exactFrame - baseIndex;

      const baseImg = getFrameImage(baseIndex);
      if (!baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return;

      ctx.clearRect(0, 0, targetWidth, targetHeight);
      drawCoverImage(ctx, baseImg, targetWidth, targetHeight, 1);

      if (blend > 0.02 && nextIndex !== baseIndex) {
        const nextImg = getFrameImage(nextIndex);
        if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
          drawCoverImage(ctx, nextImg, targetWidth, targetHeight, blend);
        }
      }

      ctx.globalAlpha = 1;

      if (!hasDrawnRef.current) {
        hasDrawnRef.current = true;
        setHasDrawnFrame(true);
      }
    },
    [getFrameImage, totalFrames]
  );

  // Continuous lerp animation loop + scroll listener
  useEffect(() => {
    if (totalFrames === 0) return;

    let rafId = 0;
    let isLooping = false;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const diff = target - current;

      const next = prefersReducedMotion
        ? target
        : Math.abs(diff) < 0.0004
          ? target
          : current + diff * 0.14;

      smoothProgressRef.current = next;

      const approxFrame = Math.round(next * (totalFrames - 1));
      prioritizeFrame(approxFrame);
      renderProgress(next);

      const pct = Math.round(next * 100);
      if (pct !== lastPercentRef.current) {
        lastPercentRef.current = pct;
        setProgressPercent(pct);
      }

      const stageIdx = TAILORING_STAGES.findIndex(
        (s) => next >= s.start && next < s.end
      );
      const resolvedStage =
        stageIdx === -1 ? TAILORING_STAGES.length - 1 : stageIdx;
      if (resolvedStage !== lastStageRef.current) {
        lastStageRef.current = resolvedStage;
        setActiveStageIndex(resolvedStage);
      }

      if (!prefersReducedMotion && Math.abs(target - next) >= 0.0004) {
        rafId = requestAnimationFrame(tick);
      } else {
        isLooping = false;
      }
    };

    const startLoop = () => {
      if (!isLooping) {
        isLooping = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateTargetFromScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = Math.max(
        1,
        container.offsetHeight - window.innerHeight
      );
      targetProgressRef.current = Math.min(
        1,
        Math.max(0, -rect.top / scrollableDistance)
      );
      startLoop();
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
    };
  }, [totalFrames, loadedCount, prefersReducedMotion, prioritizeFrame, renderProgress]);

  const currentStage = TAILORING_STAGES[activeStageIndex] ?? TAILORING_STAGES[0];

  return (
    <section
      id="tailoring-story"
      ref={containerRef}
      className="relative h-[320vh] md:h-[400vh] bg-charcoal text-ivory"
      aria-label="Tailoring process animation"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Fallback first frame while canvas initializes */}
        {firstFrameUrl && (
          <img
            src={firstFrameUrl}
            alt="Tailoring process preview"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              hasDrawnFrame ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />
        )}

        {/* High-FPS Blended Canvas Renderer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block"
          aria-hidden="true"
        />

        {/* Subtle dark vignette for editorial legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/15 to-charcoal/80"
          aria-hidden="true"
        />

        {/* Top Editorial Header */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 md:pt-24">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.25em] text-peach">
              The Atelier Process
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium text-white leading-tight">
              From Fabric to Forever.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ivory/85">
              Every masterpiece begins with a single stitch.
            </p>
          </div>
        </div>

        {/* Bottom Stage Card & Progress Indicator */}
        <div className="absolute bottom-20 md:bottom-10 left-0 right-0 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 rounded-2xl border border-white/15 bg-charcoal/65 p-5 sm:p-6 backdrop-blur-md">
            <div className="max-w-lg">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-peach font-medium">
                <span>
                  Stage {String(activeStageIndex + 1).padStart(2, '0')} /{' '}
                  {String(TAILORING_STAGES.length).padStart(2, '0')}
                </span>
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                <span>{progressPercent}%</span>
              </div>
              <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-white">
                {currentStage.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-ivory/85 leading-relaxed">
                {currentStage.description}
              </p>
            </div>

            {/* Stage progress bar */}
            <div className="w-full sm:w-48 shrink-0">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-peach transition-all duration-150"
                  style={{ width: `${Math.max(4, progressPercent)}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-ivory/70 text-right">
                Scroll to experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

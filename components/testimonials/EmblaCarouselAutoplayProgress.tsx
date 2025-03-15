import { useCallback, useEffect, useRef, useState } from 'react'
import { EmblaCarouselType } from 'embla-carousel'

type UseAutoplayProgressType = {
  showAutoplayProgress: boolean
}

export const useAutoplayProgress = (
  emblaApi: EmblaCarouselType | undefined,
  progressNode: React.RefObject<HTMLDivElement | null>
): UseAutoplayProgressType => {
  const [showAutoplayProgress, setShowAutoplayProgress] = useState(false)
  const animationName = useRef('')
  const timeoutId = useRef(0)
  const rafId = useRef(0)

  const startProgress = useCallback(
    (timeUntilNext: number | null) => {
      const node = progressNode.current;
  
      if (!node || timeUntilNext === null) return;
  
      if (!animationName.current) {
        const style = window.getComputedStyle(node);
        animationName.current = style.animationName;
      }
  
      node.style.animationName = "none";
      node.style.transform = "translate3d(0,0,0)";
  
      rafId.current = window.requestAnimationFrame(() => {
        timeoutId.current = window.setTimeout(() => {
          node.style.animationName = animationName.current;
          node.style.animationDuration = `${timeUntilNext}ms`;
        }, 0);
      });
  
      setShowAutoplayProgress(true);
    },
    [progressNode] // ✅ Added missing dependency
  );
  

  useEffect(() => {
    const autoplay = emblaApi?.plugins()?.autoplay;
    if (!autoplay) return;
  
    emblaApi
      .on("autoplay:timerset", () => startProgress(autoplay.timeUntilNext()))
      .on("autoplay:timerstopped", () => setShowAutoplayProgress(false));
  
  }, [emblaApi, startProgress]); // ✅ Added missing startProgress dependency
  

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafId.current)
      clearTimeout(timeoutId.current)
    }
  }, [])

  return {
    showAutoplayProgress
  }
}

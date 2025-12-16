import { useEffect, useRef } from 'react';

/**
 * Custom hook to convert vertical scroll to horizontal scroll
 * Only active on desktop (xl breakpoint and above)
 */
export const useHorizontalScroll = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    // Check if we're on desktop (xl breakpoint = 1280px)
    const isDesktop = () => window.innerWidth >= 1280;

    const handleWheel = (e: WheelEvent) => {
      // Only handle horizontal scroll on desktop
      if (!isDesktop()) return;

      // Prevent default vertical scroll
      e.preventDefault();

      // Convert vertical scroll to horizontal
      scrollContainer.scrollLeft += e.deltaY;
    };

    // Add event listener with passive: false to allow preventDefault
    scrollContainer.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      scrollContainer.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return scrollContainerRef;
};


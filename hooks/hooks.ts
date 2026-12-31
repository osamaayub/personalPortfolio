import { useActiveSectionContext } from "@/context/active-section-context";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import type { SectionName } from "@/lib/types";

/**
 * Marks a section active while it crosses a thin band at the middle of the screen.
 * A visible-area threshold can't be used: sections taller than the screen never reach it.
 */
export function useSectionInView(sectionName: SectionName) {
  const { ref, inView } = useInView({ rootMargin: "-45% 0px -54% 0px" });
  const { setActiveSection, timeOfLastClick } = useActiveSectionContext();

  useEffect(() => {
    if (inView && Date.now() - timeOfLastClick > 1000) {
      setActiveSection(sectionName);
    }
  }, [inView, setActiveSection, timeOfLastClick, sectionName]);

  return { ref };
}

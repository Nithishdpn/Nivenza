import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches bidirectional, scrub-driven alternating horizontal entrance/exit
 * animations to Home page cards. Scrolling down reveals cards sequentially
 * (even index from left, odd index from right); scrolling back up smoothly
 * reverses them back out to their hidden offset state.
 */
export function setupBidirectionalCardScroll(
  container: HTMLElement,
  cardSelector: string,
  horizontalOffset = 44
): () => void {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const cards = gsap.utils.toArray<HTMLElement>(cardSelector, container);

    cards.forEach((card, index) => {
      const fromLeft = index % 2 === 0;
      const startX = fromLeft ? -horizontalOffset : horizontalOffset;
      const staggerPercent = (index % 2) * 4;

      gsap.fromTo(
        card,
        {
          x: startX,
          y: 12,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: `top ${95 - staggerPercent}%`,
            end: `top ${64 - staggerPercent}%`,
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        }
      );
    });
  });

  return () => mm.revert();
}

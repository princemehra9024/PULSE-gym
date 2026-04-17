import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useGsapScrollAnimations = () => {
  useEffect(() => {
    // Parallax hero background
    gsap.to("[data-parallax]", {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-parallax]",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Horizontal line reveals
    gsap.utils.toArray<HTMLElement>("[data-reveal-line]").forEach((el) => {
      gsap.fromTo(el, { scaleX: 0 }, {
        scaleX: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });

    // Stagger grid children
    gsap.utils.toArray<HTMLElement>("[data-stagger-grid]").forEach((grid) => {
      const children = grid.children;
      gsap.fromTo(children, { y: 60, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });

    // Text split reveals
    gsap.utils.toArray<HTMLElement>("[data-text-reveal]").forEach((el) => {
      gsap.fromTo(el, { y: 80, opacity: 0, skewY: 3 }, {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });

    // Gallery parallax-in-view effect
    gsap.utils.toArray<HTMLElement>("[data-stagger-grid] img").forEach((img) => {
      gsap.fromTo(img, { y: 20 }, {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: img,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
};

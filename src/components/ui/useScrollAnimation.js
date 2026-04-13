// src/components/ui/useScrollAnimation.js
import { useEffect, useRef } from "react";

const useScrollAnimation = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    const el = ref.current;
    if (el) {
      const items = el.querySelectorAll(".animate-on-scroll");
      items.forEach((item) => observer.observe(item));
    }

    return () => {
      if (el) {
        const items = el.querySelectorAll(".animate-on-scroll");
        items.forEach((item) => observer.unobserve(item));
      }
    };
  }, []);

  return ref;
};

export default useScrollAnimation;

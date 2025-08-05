import { useEffect, useState } from "react";
import { useMotionValue, useTransform } from "framer-motion";

export function useParallax(speed: number = 0.5) {
  const [scrollY, setScrollY] = useState(0);
  const y = useMotionValue(0);
  const parallaxY = useTransform(y, (value) => value * speed);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      y.set(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [y]);

  return parallaxY;
}

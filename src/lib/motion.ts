export const EASE_PREMIUM: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const fadeRiseVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: EASE_PREMIUM,
      delay: i * 0.08,
    },
  }),
};

export const maskWordVariants = {
  hidden: { y: "100%", opacity: 0, filter: "blur(8px)" },
  visible: (i: number = 0) => ({
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: EASE_PREMIUM,
      delay: i * 0.06,
    },
  }),
};

export const viewportOnce = { once: true, amount: 0.3 } as const;

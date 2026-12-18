"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Réglages communs à toutes les animations motion :
// - reducedMotion "user" : respecte le réglage « réduire les animations » du système
// - transition par défaut : un ressort doux, sans rebond exagéré
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig
    reducedMotion="user"
    transition={{ type: "spring", stiffness: 380, damping: 32 }}
  >
    {children}
  </MotionConfig>
);

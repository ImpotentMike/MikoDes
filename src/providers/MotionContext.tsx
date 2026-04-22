"use client";

import { createContext, useContext } from "react";

interface MotionContextValue {
  reducedMotion: boolean;
}

export const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
});

export function useMotion() {
  return useContext(MotionContext);
}

import type { MDXComponents } from "mdx/types";
import Callout from "@/components/Callout";
import EasingCompare from "@/components/motion-lessons/EasingCompare";
import DurationLadder from "@/components/motion-lessons/DurationLadder";
import Choreography from "@/components/motion-lessons/Choreography";
import ReducedMotionDemo from "@/components/motion-lessons/ReducedMotionDemo";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-[clamp(32px,4.5vw,56px)] font-bold tracking-tight leading-[1.05] text-foreground mt-16 mb-5">
        {children}
      </h1>
    ),

    h2: ({ children }) => (
      <h2 className="text-[clamp(26px,3vw,40px)] font-bold tracking-tight leading-[1.08] text-foreground mt-14 mb-4">
        {children}
      </h2>
    ),

    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-foreground mt-10 mb-3">
        {children}
      </h3>
    ),

    p: ({ children }) => (
      <p className="text-lg text-muted-2 leading-relaxed max-w-[65ch] mb-6">
        {children}
      </p>
    ),

    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-6 my-8 italic text-muted-2 [&>p]:mb-0 [&>p]:max-w-none">
        {children}
      </blockquote>
    ),

    code: ({ children }) => (
      <code className="font-mono text-accent text-[0.875em] bg-surface-elevated px-1.5 py-0.5 rounded-sm">
        {children}
      </code>
    ),

    pre: ({ children }) => (
      <pre className="bg-card border border-border rounded-card p-6 overflow-x-auto my-8 text-sm font-mono text-muted-2">
        {children}
      </pre>
    ),

    Callout,
    EasingCompare,
    DurationLadder,
    Choreography,
    ReducedMotionDemo,

    ...components,
  };
}

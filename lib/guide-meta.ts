/**
 * Index-page metadata for the guides in GUIDES.
 *
 * Kept beside the guide list rather than inside it: GUIDES is `as const`, so a
 * field present on only some entries would widen every consumer's type.
 */

/** Cover shown on the resources index, one per guide slug. */
export const GUIDE_COVERS: Record<string, string> = {
  motion: "/blog/motion/storyboard.png",
  "what-if": "/blog/what-if/alur.png",
  "recreate-ui": "/blog/recreate-ui/alur.png",
  "photobooth-natal": "/blog/photobooth/hero.png",
  "sertifikat-ai": "/blog/sertifikat-ai/tingkat.png",
  "life-dashboard": "/blog/life-dashboard/hero.png",
  "gemini-4-argon": "/blog/gemini-4-argon/hero.png",
  "claude-watermark": "/blog/claude-watermark/hero.png",
  toolkit: "/blog/toolkit/hero.png",
  lockin: "/blog/lockin/hero.jpg",
  "fog-mirror": "/blog/fog-mirror/hero.png",
  "arena-skill": "/blog/arena-skill/hero.png",
  "dots-setup": "/blog/dots-setup/hero.png",
  "stop-upload-pdf": "/blog/stop-upload-pdf/hero.png",
  "ai-agent-itu-apa": "/blog/ai-agent/hero.png",
  "study-with-chatgpt": "/blog/study-with-chatgpt/hero.png",
  "chatgpt-7-fitur": "/blog/chatgpt-7-fitur/hero.png",
  "opus-5-5-test": "/blog/opus-5-5/hero.png",
  "chatgpt-to-claude": "/blog/chatgpt-to-claude/hero.png",
  "claude-morning-brief": "/blog/claude-morning-brief/hero.png",
  "claude-weekly-limit": "/blog/claude-weekly-limit/hero.png",
  "fable-5-guide": "/blog/fable-5-guide/01-cover.png",
  "5-day-claude-setup": "/blog/5-day-setup/hero.png",
  "claude-free-resources": "/blog/claude-resources/hero.png",
  "claude-calendar": "/blog/claude-calendar/hero.png",
  "ai-5-levels": "/blog/ai-5-levels/hero.png",
  "resume-ats-prompts": "/blog/resume-ats/harvard-template.png",
  "anti-hallucination-prompt": "/blog/anti-hallucination/hero.png",
  "claude-full-setup": "/blog/claude-setup/cowork.jpg",
  "claude-memory": "/blog/claude-memory/cover.png",
  "daily-prompts": "/blog/daily-prompts/cover.png",
  "anti-sycophancy-prompt": "/blog/anti-sycophancy/cover.png",
  "study-with-ai-tsinghua": "/blog/study-tsinghua/cover.png",
  "short-form-video-faster": "/blog/short-form-video/cover.png",
  "building-with-claude-code": "/blog/building-claude-code/cover.png",
};

/** The three guides a newcomer should read first, in order. */
export const STARTER_SLUGS = [
  "ai-agent-itu-apa",
  "5-day-claude-setup",
  "toolkit",
] as const;

/** How many of the newest guides get their own row above the full archive. */
export const LATEST_COUNT = 6;

export const ALL_CATEGORIES = "SEMUA";

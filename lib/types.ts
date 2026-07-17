export type SwitchId = "blue" | "brown" | "red" | "black" | "silent-red";

export type SkinId =
  | "hamster"
  | "cat"
  | "capybara"
  | "tulip"
  | "bear"
  | "chick"
  | "rabbit"
  | "clover"
  | "peach"
  | "cherryblossom"
  | "star"
  | "heart";

export type TabId = "play" | "stats" | "achievements" | "shop";

export interface SwitchOption {
  id: SwitchId;
  label: string;
  koreanLabel: string;
  description: string;
  glow: string;
  accent: string;
  soundSrc: string;
  /** Quiet switches play a softer, lower click. */
  quiet?: boolean;
}

export interface SkinOption {
  id: SkinId;
  label: string;
  koreanLabel: string;
  /** Path to the transparent keycap PNG in /public/keycaps. */
  image: string;
  /** Accent color used for the selection ring/glow. */
  ring: string;
}

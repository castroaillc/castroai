import type { CSSProperties, HTMLAttributes, JSX, SVGProps } from "react";

export interface CastroMarkProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Pixel size. 32 and below switches to the heavier small cut. Default 32. */
  size?: number;
  /** "tile" (default), "circle" or "none". */
  shape?: "tile" | "circle" | "none";
  /** Background the bare mark sits on. Default "light". */
  theme?: "light" | "dark";
  /** Accessible name. Pass "" to make the mark decorative. Default "Castro AI". */
  title?: string;
}
export declare function CastroMark(props: CastroMarkProps): JSX.Element;

export interface CastroWordmarkProps extends HTMLAttributes<HTMLSpanElement> {
  theme?: "light" | "dark";
  style?: CSSProperties;
}
export declare function CastroWordmark(props: CastroWordmarkProps): JSX.Element;

export interface CastroLogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Mark height in pixels. Default 32. */
  height?: number;
  theme?: "light" | "dark";
  style?: CSSProperties;
}
export declare function CastroLogo(props: CastroLogoProps): JSX.Element;

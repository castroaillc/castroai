// src/Root.tsx — Remotion example using the brand package.
import { Composition, AbsoluteFill } from "remotion";
import { loadBrandFonts, video, stages } from "@castroai/brand/remotion";

const fonts = loadBrandFonts(); // module scope, once

const TitleCard: React.FC<{ episode: number; title: string }> = ({ episode, title }) => (
  <AbsoluteFill style={{ background: video.bg, color: video.text, padding: 140, justifyContent: "center", gap: 28 }}>
    <div style={{ fontFamily: fonts.mono, fontSize: 28, letterSpacing: "0.12em", color: video.signalText }}>
      FROM PROBLEM TO PRODUCTION
    </div>
    <div style={{ fontFamily: fonts.mono, fontSize: 40, color: video.muted }}>Episode {String(episode).padStart(2, "0")}</div>
    <div style={{ fontFamily: fonts.heading, fontWeight: 600, fontSize: 168, lineHeight: 0.95, letterSpacing: "-0.045em" }}>
      {title}
    </div>
    <div style={{ fontFamily: fonts.mono, fontSize: 26, color: video.signalText }}>
      {String(episode).padStart(2, "0")} · {stages[episode - 1]}
    </div>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TitleCard"
    component={TitleCard}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{ episode: 1, title: "Defining the problem" }}
  />
);

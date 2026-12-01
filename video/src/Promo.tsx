import type { CSSProperties, ReactNode } from "react"
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion"
import { TransitionSeries, linearTiming } from "@remotion/transitions"
import { fade } from "@remotion/transitions/fade"
import { slide } from "@remotion/transitions/slide"
import { loadFont as loadHeading } from "@remotion/google-fonts/SpaceGrotesk"
import { loadFont as loadBody } from "@remotion/google-fonts/Inter"
import { AS_OF, ENTRY_LEVEL_NEW_THIS_WEEK, ENTRY_LEVEL_OPEN, OPEN_LISTINGS, REPO, SITE_URL, SOURCES_CHECKED, sectors, sourceNames } from "./data"

const { fontFamily: heading } = loadHeading("normal", { weights: ["700"], subsets: ["latin"] })
const { fontFamily: body } = loadBody("normal", { weights: ["400", "600"], subsets: ["latin"] })

// Site palette: header green, gold accent, cream surface
const GREEN = "#1d5b38"
const DARK = "#0d2a1b"
const GOLD = "#f5b70a"
const CREAM = "#fbf7ec"

// Scene lengths follow the week's trend rules: first cut before 4.6 s, then a cut about every 5 s, ~41 s total.
const TRANSITION = 12
const scenes = [135, 150, 150, 165, 150, 150, 150, 180]
export const PROMO_DURATION = scenes.reduce((sum, length) => sum + length, 0) - TRANSITION * (scenes.length - 1)

/** 0 → 1 spring that starts `delay` frames into the scene. */
function useEnter(delay = 0, damping = 14) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: frame - delay, fps, config: { damping } })
}

function Rise({ delay = 0, children, style }: { delay?: number; children: ReactNode; style?: CSSProperties }) {
  const progress = useEnter(delay)
  return <div style={{ opacity: progress, transform: `translateY(${(1 - progress) * 60}px)`, ...style }}>{children}</div>
}

function Background({ tone = "green" }: { tone?: "green" | "cream" }) {
  const frame = useCurrentFrame()
  const dots = tone === "green" ? "rgba(255,255,255,0.07)" : "rgba(29,91,56,0.08)"
  return <AbsoluteFill style={{
    backgroundColor: tone === "green" ? DARK : CREAM,
    // Dot grid on top of the gradient; one backgroundImage so neither overrides the other
    backgroundImage: `radial-gradient(${dots} 3px, transparent 3px)${tone === "green" ? `, linear-gradient(160deg, ${GREEN} 0%, ${DARK} 100%)` : ""}`,
    backgroundSize: tone === "green" ? "48px 48px, 100% 100%" : "48px 48px",
    backgroundPosition: `0 ${frame * 0.8}px`,
  }} />
}

const titleStyle: CSSProperties = { fontFamily: heading, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }
const textStyle: CSSProperties = { fontFamily: body, fontWeight: 400 }

function Scene({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "cream" }) {
  return <AbsoluteFill>
    <Background tone={tone} />
    <AbsoluteFill style={{ padding: "160px 90px", justifyContent: "center", gap: 48 }}>{children}</AbsoluteFill>
  </AbsoluteFill>
}

function Kicker({ children, color = GOLD }: { children: ReactNode; color?: string }) {
  return <div style={{ ...textStyle, fontWeight: 600, fontSize: 40, letterSpacing: 6, textTransform: "uppercase", color }}>{children}</div>
}

function Hook() {
  const frame = useCurrentFrame()
  const swap = frame > 62
  return <Scene>
    <Kicker>Computación UPEC</Kicker>
    {!swap && <Rise><div style={{ ...titleStyle, fontSize: 128, color: "white" }}>Studying IT in Ecuador?</div></Rise>}
    {swap && <Rise><div style={{ ...titleStyle, fontSize: 128, color: "white" }}>Where do you even <span style={{ color: GOLD }}>find the jobs?</span></div></Rise>}
  </Scene>
}

function Answer() {
  return <Scene>
    <Rise><Img src={staticFile("logo.jpg")} style={{ width: 200, height: 200, borderRadius: 100, border: `8px solid ${GOLD}` }} /></Rise>
    <Rise delay={8}><div style={{ ...titleStyle, fontSize: 120, color: "white" }}>One <span style={{ color: GOLD }}>open</span> job bank.</div></Rise>
    <Rise delay={18}><div style={{ ...textStyle, fontSize: 52, color: "rgba(255,255,255,0.85)", lineHeight: 1.35 }}>Free for every student and graduate. Open source. Updated every day.</div></Rise>
  </Scene>
}

function Total() {
  const frame = useCurrentFrame()
  const count = Math.round(interpolate(frame, [10, 70], [0, OPEN_LISTINGS], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  return <Scene>
    <Kicker>Open right now</Kicker>
    <Rise><div style={{ ...titleStyle, fontSize: 300, color: GOLD, letterSpacing: -10 }}>{count}</div></Rise>
    <Rise delay={12}><div style={{ ...titleStyle, fontSize: 84, color: "white" }}>job listings</div></Rise>
    <Rise delay={24}><div style={{ ...textStyle, fontSize: 46, color: "rgba(255,255,255,0.8)" }}>from {SOURCES_CHECKED} sources we check automatically</div></Rise>
  </Scene>
}

function Sectors() {
  const max = Math.max(...sectors.map((sector) => sector.count))
  return <Scene tone="cream">
    <Rise><div style={{ ...titleStyle, fontSize: 92, color: GREEN }}>Every sector in one place</div></Rise>
    <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
      {sectors.map((sector, index) => <SectorBar key={sector.label} label={sector.label} count={sector.count} share={sector.count / max} delay={10 + index * 7} />)}
    </div>
  </Scene>
}

function SectorBar({ label, count, share, delay }: { label: string; count: number; share: number; delay: number }) {
  const progress = useEnter(delay, 18)
  return <div style={{ opacity: Math.min(1, progress * 2) }}>
    <div style={{ display: "flex", justifyContent: "space-between", ...textStyle, fontWeight: 600, fontSize: 40, color: DARK, marginBottom: 10 }}>
      <span>{label}</span><span>{Math.round(count * progress)}</span>
    </div>
    <div style={{ height: 34, borderRadius: 17, background: "rgba(29,91,56,0.12)" }}>
      <div style={{ height: "100%", width: `${Math.max(4, share * 100 * progress)}%`, borderRadius: 17, background: label.startsWith("Tech") ? GOLD : GREEN }} />
    </div>
  </div>
}

/** Screenshot of the live site in a browser window, with a slow zoom. */
function Screenshot({ file, kicker, title, note }: { file: string; kicker: string; title: ReactNode; note: string }) {
  const frame = useCurrentFrame()
  const enter = useEnter(4)
  const zoom = interpolate(frame, [0, 150], [1, 1.12])
  return <Scene>
    <Kicker>{kicker}</Kicker>
    <Rise><div style={{ ...titleStyle, fontSize: 90, color: "white" }}>{title}</div></Rise>
    <div style={{ transform: `translateY(${(1 - enter) * 200}px) rotate(${(1 - enter) * 4}deg)`, opacity: enter, borderRadius: 28, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.45)", background: "white" }}>
      <div style={{ height: 54, background: "#eceae3", display: "flex", alignItems: "center", gap: 14, padding: "0 24px" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => <div key={color} style={{ width: 20, height: 20, borderRadius: 10, background: color }} />)}
        <div style={{ ...textStyle, fontSize: 24, color: "#555", marginLeft: 18 }}>{SITE_URL}</div>
      </div>
      <div style={{ height: 680, overflow: "hidden" }}>
        <Img src={staticFile(file)} style={{ width: "100%", transform: `scale(${zoom})`, transformOrigin: "top left" }} />
      </div>
    </div>
    <Rise delay={20}><div style={{ ...textStyle, fontSize: 42, color: "rgba(255,255,255,0.85)" }}>{note}</div></Rise>
  </Scene>
}

function Sources() {
  return <Scene tone="cream">
    <Rise><div style={{ ...titleStyle, fontSize: 96, color: GREEN }}>We read the boards so you don't have to</div></Rise>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 22 }}>
      {sourceNames.map((name, index) => <Chip key={name} delay={14 + index * 4}>{name}</Chip>)}
    </div>
    <Rise delay={70}><div style={{ ...textStyle, fontSize: 42, color: DARK }}>Open-source scrapers on GitHub Actions refresh the listings every day.</div></Rise>
  </Scene>
}

function Chip({ children, delay }: { children: ReactNode; delay: number }) {
  const progress = useEnter(delay, 11)
  return <div style={{ transform: `scale(${progress})`, padding: "18px 32px", borderRadius: 999, background: GREEN, color: "white", ...textStyle, fontWeight: 600, fontSize: 38 }}>{children}</div>
}

function CallToAction() {
  const frame = useCurrentFrame()
  const pulse = 1 + Math.sin(frame / 8) * 0.025
  return <Scene>
    <Rise><div style={{ ...titleStyle, fontSize: 118, color: "white" }}>Find your next IT job. <span style={{ color: GOLD }}>Free.</span></div></Rise>
    <Rise delay={10}><div style={{ transform: `scale(${pulse})`, transformOrigin: "left center", display: "inline-block", whiteSpace: "nowrap", padding: "28px 36px", borderRadius: 28, background: GOLD, color: DARK, ...textStyle, fontWeight: 600, fontSize: 40 }}>{SITE_URL}</div></Rise>
    <Rise delay={22}><div style={{ ...textStyle, fontSize: 42, color: "rgba(255,255,255,0.85)", lineHeight: 1.4 }}>Know a job board we're missing? Add it with a pull request:<br /><span style={{ color: "white", fontWeight: 600 }}>{REPO}</span></div></Rise>
    <Rise delay={34}><div style={{ ...textStyle, fontSize: 30, color: "rgba(255,255,255,0.6)" }}>Figures as of {AS_OF} · COMC & IEEE Student Branch · UPEC</div></Rise>
  </Scene>
}

export function Promo() {
  const timing = linearTiming({ durationInFrames: TRANSITION })
  const content = [
    <Hook />,
    <Answer />,
    <Total />,
    <Sectors />,
    <Screenshot file="stages.jpg" kicker="Built for your stage" title={<>From first semester <span style={{ color: GOLD }}>to graduate</span></>} note="Pick where you are in your degree and see what you can apply to now." />,
    <Screenshot file="entry-level.jpg" kicker="Just graduated?" title={<><span style={{ color: GOLD }}>{ENTRY_LEVEL_OPEN}</span> entry-level roles</>} note={`${ENTRY_LEVEL_NEW_THIS_WEEK} new this week · internships, trainee and junior jobs`} />,
    <Sources />,
    <CallToAction />,
  ]
  return <TransitionSeries>
    {content.flatMap((node, index) => {
      const sequence = <TransitionSeries.Sequence key={`scene-${index}`} durationInFrames={scenes[index]}>{node}</TransitionSeries.Sequence>
      if (index === 0) return [sequence]
      const presentation = index % 2 === 0 ? fade() : slide({ direction: "from-right" })
      return [<TransitionSeries.Transition key={`transition-${index}`} presentation={presentation} timing={timing} />, sequence]
    })}
  </TransitionSeries>
}

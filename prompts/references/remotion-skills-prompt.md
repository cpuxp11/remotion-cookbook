# Remotion Skills - Complete Prompt for AI Agents

> Source: https://github.com/remotion-dev/skills
> Extracted: 2026-02-15

---

## CRITICAL RULES

1. **All animations MUST be driven by `useCurrentFrame()` hook**
2. **CSS transitions/animations are FORBIDDEN** - they will not render correctly
3. **Tailwind `transition-*` or `animate-*` classes are FORBIDDEN**
4. **Always use `<Img>` from remotion** - never native `<img>`, Next.js `<Image>`, or CSS `background-image`
5. **Always use `staticFile()` for public/ folder assets**
6. **Use `random()` with seeds** - never `Math.random()` (must be deterministic)
7. **Always premount `<Sequence>` components** - `premountFor={1 * fps}`
8. **Use `type` instead of `interface`** for props (ensures defaultProps type safety)
9. **Three.js: `useFrame()` from @react-three/fiber is FORBIDDEN** - use `useCurrentFrame()`

---

## Project Structure

```
my-video/
├── public/           # Assets (images, videos, audio, fonts)
├── src/
│   ├── index.ts      # Entry file - registers root
│   ├── Root.tsx      # <Composition> definitions
│   └── MyComp.tsx    # Video components
├── package.json
└── remotion.config.ts
```

---

## Core Components

### Composition (Root.tsx)

```tsx
import { Composition } from 'remotion';
import { MyComp, MyCompProps } from './MyComp';

export const RemotionRoot = () => (
  <Composition
    id="MyComp"
    component={MyComp}
    durationInFrames={300}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{ title: 'Hello' } satisfies MyCompProps}
  />
);
```

### Animation Basics

```tsx
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

// Linear interpolation
const opacity = interpolate(frame, [0, 2 * fps], [0, 1], {
  extrapolateRight: 'clamp',
});

// Spring animation (natural motion)
const scale = spring({ frame, fps, config: { damping: 200 } });
```

### Spring Presets

```tsx
const smooth = { damping: 200 };           // No bounce (subtle reveals)
const snappy = { damping: 20, stiffness: 200 }; // Minimal bounce (UI)
const bouncy = { damping: 8 };             // Playful entrance
const heavy  = { damping: 15, stiffness: 80, mass: 2 }; // Slow, heavy
```

### Sequencing

```tsx
import { Sequence, Series } from 'remotion';

// Delay + duration
<Sequence from={1 * fps} durationInFrames={2 * fps} premountFor={1 * fps}>
  <Title />
</Sequence>

// Sequential playback
<Series>
  <Series.Sequence durationInFrames={60}><Intro /></Series.Sequence>
  <Series.Sequence durationInFrames={90}><Main /></Series.Sequence>
  <Series.Sequence durationInFrames={30}><Outro /></Series.Sequence>
</Series>
```

### Transitions

```bash
npx remotion add @remotion/transitions
```

```tsx
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneA />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: 15 })}
  />
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneB />
  </TransitionSeries.Sequence>
</TransitionSeries>
```

Available transitions: `fade`, `slide`, `wipe`, `flip`, `clockWipe`
Slide directions: `"from-left"`, `"from-right"`, `"from-top"`, `"from-bottom"`

---

## Media

### Video

```bash
npx remotion add @remotion/media
```

```tsx
import { Video } from '@remotion/media';
import { staticFile } from 'remotion';

<Video
  src={staticFile('video.mp4')}
  trimBefore={2 * fps}
  trimAfter={10 * fps}
  volume={0.5}
  playbackRate={2}
  loop
  muted
/>
```

### Audio

```tsx
import { Audio } from '@remotion/media';

<Audio
  src={staticFile('audio.mp3')}
  trimBefore={2 * fps}
  trimAfter={10 * fps}
  volume={(f) => interpolate(f, [0, 1 * fps], [0, 1], { extrapolateRight: 'clamp' })}
/>
```

### Images

```tsx
import { Img, staticFile } from 'remotion';

<Img src={staticFile('photo.png')} style={{ width: 500, objectFit: 'cover' }} />
```

### GIFs

```tsx
import { AnimatedImage, staticFile } from 'remotion';

<AnimatedImage src={staticFile('anim.gif')} width={500} height={500} fit="cover" />
```

---

## Fonts

### Google Fonts (recommended)

```bash
npx remotion add @remotion/google-fonts
```

```tsx
import { loadFont } from '@remotion/google-fonts/Roboto';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '700'],
  subsets: ['latin'],
});
```

### Local Fonts

```bash
npx remotion add @remotion/fonts
```

```tsx
import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

await loadFont({
  family: 'MyFont',
  url: staticFile('MyFont-Regular.woff2'),
});
```

---

## Text Animations

- **Typewriter**: Use string slicing. Never use per-character opacity.
- **Word Highlight**: Animate background/color per word using frame timing.

---

## Charts & Data Visualization

```tsx
// Bar chart with stagger
const bars = data.map((item, i) => {
  const height = spring({
    frame, fps,
    delay: i * STAGGER_DELAY,
    config: { damping: 200 },
  });
  return <div style={{ height: height * item.value }} />;
});
```

### Line Chart / Path Animation

```bash
npx remotion add @remotion/paths
```

```tsx
import { evolvePath } from '@remotion/paths';

const { strokeDasharray, strokeDashoffset } = evolvePath(progress, path);

<path d={path} fill="none" stroke="#FF3232" strokeWidth={4}
  strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
```

---

## 3D (Three.js)

```bash
npx remotion add @remotion/three
```

```tsx
import { ThreeCanvas } from '@remotion/three';

<ThreeCanvas width={width} height={height}>
  <ambientLight intensity={0.4} />
  <directionalLight position={[5, 5, 5]} intensity={0.8} />
  <mesh rotation={[0, frame * 0.02, 0]}>
    <boxGeometry args={[2, 2, 2]} />
    <meshStandardMaterial color="#4a9eff" />
  </mesh>
</ThreeCanvas>
```

- `<Sequence>` inside `<ThreeCanvas>` MUST use `layout="none"`
- `useFrame()` from @react-three/fiber is FORBIDDEN

---

## Captions & Subtitles

```bash
npx remotion add @remotion/captions
```

### TikTok-style captions

```tsx
import { createTikTokStyleCaptions } from '@remotion/captions';

const { pages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 1200,
});
```

### Word highlighting

```tsx
{page.tokens.map((token) => {
  const isActive = token.fromMs <= absoluteTimeMs && token.toMs > absoluteTimeMs;
  return <span style={{ color: isActive ? '#39E508' : 'white' }}>{token.text}</span>;
})}
```

---

## Audio Visualization

```bash
npx remotion add @remotion/media-utils
```

```tsx
import { useWindowedAudioData, visualizeAudio } from '@remotion/media-utils';

const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
  src: staticFile('music.mp3'), frame, fps, windowInSeconds: 30,
});

const frequencies = visualizeAudio({
  fps, frame, audioData, numberOfSamples: 256,
  optimizeFor: 'speed', dataOffsetInSeconds,
});
```

---

## AI Voiceover (ElevenLabs)

```ts
// generate-voiceover.ts
const response = await fetch(
  `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
  {
    method: 'POST',
    headers: {
      'xi-api-key': process.env.ELEVENLABS_API_KEY!,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: 'Welcome to the show.',
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.3 },
    }),
  },
);
```

Run: `node --env-file=.env --strip-types generate-voiceover.ts`

---

## Parameters (Zod Schema)

```bash
npm i zod@3.22.3
```

```tsx
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';

export const MySchema = z.object({
  title: z.string(),
  color: zColor(),
});
```

---

## Light Leaks

```bash
npx remotion add @remotion/light-leaks
```

```tsx
import { LightLeak } from '@remotion/light-leaks';

<TransitionSeries.Overlay durationInFrames={30}>
  <LightLeak seed={5} hueShift={240} />
</TransitionSeries.Overlay>
```

---

## Rendering

```bash
# Standard render
npx remotion render MyComp

# Still image
npx remotion still MyComp

# Transparent ProRes
npx remotion render --image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444 MyComp out.mov

# Transparent WebM
npx remotion render --image-format=png --pixel-format=yuva420p --codec=vp9 MyComp out.webm

# Map animations
npx remotion render --gl=angle --concurrency=1

# FFmpeg (built-in)
bunx remotion ffmpeg -i input.mp4 output.mp3
```

---

## TailwindCSS

- **DO** use TailwindCSS for layout and styling
- **DO NOT** use `transition-*` or `animate-*` classes
- Always animate using `useCurrentFrame()` hook

---

## Easing Reference

```tsx
import { Easing } from 'remotion';

Easing.linear
Easing.in(Easing.quad)
Easing.out(Easing.sin)
Easing.inOut(Easing.exp)
Easing.bezier(0.8, 0.22, 0.96, 0.65)
```

Curves (linear → most curved): `quad`, `sin`, `exp`, `circle`

---

## Duration Calculation with Transitions

```tsx
// Transitions SHORTEN total duration
const total = scene1 + scene2 + scene3 - transition1 - transition2;

// Overlays DO NOT affect duration
```

---

## Prompt Gallery Examples

1. Travel Route on Map with 3D landmarks
2. News article headline highlight
3. Rocket Launches Timeline
4. Launch Video on X
5. Three.js "Top 20 Games Sold" Ranking
6. Product Demo
7. Transparent Call-To-Action overlay
8. Shape to words transformation
9. Bar + Line Chart (combined)
10. Strava Run visualized
11. Spinning, glitching SVG Logo turned 3D

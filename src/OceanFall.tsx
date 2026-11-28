import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import data from './ocean-data.json';

type Framing = 'zoomIn' | 'zoomOut' | 'panLeft' | 'panRight' | 'zoomDetail';
type Shot = {start: number; end: number; image: string; framing: Framing; chapter: number};
type Caption = {start: number; end: number; text: string};
type Chapter = {label: string; start: number; end: number};

const SHOTS = data.shots as Shot[];
const CAPTIONS = data.captions as Caption[];
const CHAPTERS = data.chapters as Chapter[];

function kenBurns(framing: Framing, p: number): {scale: number; x: number; y: number} {
	switch (framing) {
		case 'zoomIn':
			return {scale: interpolate(p, [0, 1], [1.06, 1.18]), x: 0, y: 0};
		case 'zoomOut':
			return {scale: interpolate(p, [0, 1], [1.18, 1.06]), x: 0, y: 0};
		case 'panLeft':
			return {scale: 1.16, x: interpolate(p, [0, 1], [45, -45]), y: 0};
		case 'panRight':
			return {scale: 1.16, x: interpolate(p, [0, 1], [-45, 45]), y: 0};
		case 'zoomDetail':
			return {scale: interpolate(p, [0, 1], [1.24, 1.36]), x: 0, y: interpolate(p, [0, 1], [-30, 30])};
	}
}

export const OceanFall: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const t = frame / fps;

	const shot = SHOTS.find((s) => t >= s.start && t < s.end) ?? SHOTS[SHOTS.length - 1];
	const shotProgress = Math.min(1, Math.max(0, (t - shot.start) / (shot.end - shot.start)));
	const kb = kenBurns(shot.framing, shotProgress);

	const caption = CAPTIONS.find((c) => t >= c.start && t <= c.end);
	const chapter = CHAPTERS.find((c) => t >= c.start && t < c.end) ?? CHAPTERS[CHAPTERS.length - 1];

	// "KENAPA?" big label during the first 8 seconds of the Hook
	const kenapaOpacity = t < 7 ? 1 : t < 8 ? interpolate(t, [7, 8], [1, 0]) : 0;
	const kenapaScale = interpolate(Math.min(t, 0.5), [0, 0.5], [0.85, 1]);

	// Gentle fade in at the very start, fade out at the very end
	const fade = Math.min(
		interpolate(frame, [0, 12], [0, 1]),
		interpolate(frame, [durationInFrames - 18, durationInFrames - 1], [1, 0]),
	);

	return (
		<AbsoluteFill style={{backgroundColor: '#000000', opacity: fade}}>
			{/* Full-bleed image with Ken Burns motion */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					overflow: 'hidden',
				}}
			>
				<Img
					src={staticFile(`ocean/${shot.image}.png`)}
					style={{
						width: 1920,
						height: 1080,
						objectFit: 'cover',
						transform: `scale(${kb.scale}) translate(${kb.x}px, ${kb.y}px)`,
					}}
				/>
			</div>

			{/* Big KENAPA? label in the Hook */}
			{kenapaOpacity > 0 && (
				<div
					style={{
						position: 'absolute',
						top: 90,
						left: 0,
						right: 0,
						display: 'flex',
						justifyContent: 'center',
						opacity: kenapaOpacity,
						transform: `scale(${kenapaScale})`,
					}}
				>
					<span
						style={{
							fontFamily: 'Arial, Helvetica, sans-serif',
							fontWeight: 900,
							fontSize: 150,
							color: '#FFD23F',
							WebkitTextStroke: '4px #111111',
							textShadow: '0 6px 0 #111111',
							letterSpacing: 2,
						}}
					>
						KENAPA?
					</span>
				</div>
			)}

			{/* Chapter label chip, top-left */}
			<div
				style={{
					position: 'absolute',
					top: 36,
					left: 40,
					backgroundColor: '#FFD23F',
					border: '3px solid #111111',
					borderRadius: 10,
					padding: '10px 22px',
					fontFamily: 'Arial, Helvetica, sans-serif',
					fontWeight: 800,
					fontSize: 30,
					color: '#111111',
					letterSpacing: 1,
				}}
			>
				{chapter.label}
			</div>

			{/* Caption bar, synced to the SRT */}
			{caption && (
				<div
					style={{
						position: 'absolute',
						bottom: 64,
						left: 0,
						right: 0,
						display: 'flex',
						justifyContent: 'center',
					}}
				>
					<span
						style={{
							fontFamily: 'Arial, Helvetica, sans-serif',
							fontWeight: 700,
							fontSize: 34,
							lineHeight: 1.35,
							color: '#FFFFFF',
							backgroundColor: 'rgba(0, 0, 0, 0.65)',
							padding: '12px 28px',
							borderRadius: 10,
							maxWidth: 1640,
							textAlign: 'center',
						}}
					>
						{caption.text}
					</span>
				</div>
			)}

			{/* Progress bar */}
			<div
				style={{
					position: 'absolute',
					bottom: 0,
					left: 0,
					height: 10,
					width: `${(frame / durationInFrames) * 100}%`,
					backgroundColor: '#FFD23F',
				}}
			/>
		</AbsoluteFill>
	);
};

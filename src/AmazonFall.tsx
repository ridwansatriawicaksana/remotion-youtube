import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import data from './amazon-data.json';

type Shot = {start: number; end: number; image: string};
type Caption = {start: number; end: number; text: string};

const SHOTS = data.shots as Shot[];
const CAPTIONS = data.captions as Caption[];

export const AmazonFall: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const t = frame / fps;

	// Hard cut only, no zoom/pan: the active shot is the last one whose start <= t,
	// so the small pauses between SRT cues keep showing the previous image (no black frame).
	let shot = SHOTS[0];
	for (const s of SHOTS) {
		if (t >= s.start) {
			shot = s;
		}
	}

	const caption = CAPTIONS.find((c) => t >= c.start && t <= c.end);

	// Gentle fade in at the very start, fade out at the very end (whole frame only)
	const fade = Math.min(
		interpolate(frame, [0, 12], [0, 1]),
		interpolate(frame, [durationInFrames - 18, durationInFrames - 1], [1, 0]),
	);

	return (
		<AbsoluteFill style={{backgroundColor: '#000000', opacity: fade}}>
			{/* Full-bleed image, static, hard cut between shots */}
			<Img
				src={staticFile(`amazon/${shot.image}.jpg`)}
				style={{
					width: 1920,
					height: 1080,
					objectFit: 'cover',
				}}
			/>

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
		</AbsoluteFill>
	);
};

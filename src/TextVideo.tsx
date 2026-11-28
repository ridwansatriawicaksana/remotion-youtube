import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

// Reusable faceless / text-on-screen template for a first real video.
// Only the props need to change — title, subtitle and up to 3 lines.
// Default props are placeholders ("contoh") so Ridwan only has to
// supply his own topic/text to render a real video.
// 15 seconds at 30fps = 450 frames. Render cost on this CPU-only VM is
// ~11.5s per 1s of 1080p video, so a full 15s render takes ~3 minutes.
export type TextVideoProps = {
	title: string;
	subtitle: string;
	lines: string[];
};

export const TextVideo: React.FC<TextVideoProps> = ({title, subtitle, lines}) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();

	const titleScale = spring({frame, fps, config: {damping: 100, stiffness: 200}});

	// One line per ~120 frames after the title (frames 0-89).
	const lineIndex = Math.min(Math.floor((frame - 90) / 120), 2);
	const lineStart = 90 + lineIndex * 120;
	const lineOpacity = interpolate(frame, [lineStart, lineStart + 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const lineY = interpolate(frame, [lineStart, lineStart + 25], [30, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const currentLine = lines[lineIndex] ?? '';
	const showTitle = frame < 90;
	const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#0f172a',
				justifyContent: 'center',
				alignItems: 'center',
				fontFamily: 'Arial, Helvetica, sans-serif',
			}}
		>
			{showTitle ? (
				<>
					<div
						style={{
							transform: `scale(${titleScale})`,
							color: '#ffffff',
							fontSize: 120,
							fontWeight: 800,
							textAlign: 'center',
							lineHeight: 1.1,
							padding: '0 120px',
						}}
					>
						{title}
					</div>
					<div
						style={{
							color: '#38bdf8',
							fontSize: 48,
							fontWeight: 600,
							marginTop: 30,
						}}
					>
						{subtitle}
					</div>
				</>
			) : (
				<div
					style={{
						opacity: lineOpacity,
						transform: `translateY(${lineY}px)`,
						color: '#ffffff',
						fontSize: 96,
						fontWeight: 800,
						textAlign: 'center',
						lineHeight: 1.2,
						padding: '0 140px',
					}}
				>
					{currentLine}
				</div>
			)}
			<div
				style={{
					position: 'absolute',
					bottom: 120,
					left: 360,
					right: 360,
					height: 12,
					backgroundColor: 'rgba(255,255,255,0.2)',
					borderRadius: 6,
					overflow: 'hidden',
				}}
			>
				<div
					style={{
						width: `${progress}%`,
						height: '100%',
						backgroundColor: '#38bdf8',
						borderRadius: 6,
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};

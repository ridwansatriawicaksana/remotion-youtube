import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const YoutubeIntro: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleScale = spring({
		frame,
		fps,
		config: {damping: 100, stiffness: 200},
	});
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});
	const subtitleY = interpolate(frame, [20, 45], [40, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const barWidth = interpolate(frame, [0, 120], [0, 100], {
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
			<div
				style={{
					transform: `scale(${titleScale})`,
					opacity: titleOpacity,
					color: '#ffffff',
					fontSize: 140,
					fontWeight: 800,
					textAlign: 'center',
					lineHeight: 1.1,
				}}
			>
				Halo YouTube!
			</div>
			<div
				style={{
					transform: `translateY(${subtitleY}px)`,
					opacity: subtitleOpacity,
					color: '#38bdf8',
					fontSize: 56,
					fontWeight: 600,
					marginTop: 30,
				}}
			>
				Dibuat dengan Remotion di VM
			</div>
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
						width: `${barWidth}%`,
						height: '100%',
						backgroundColor: '#38bdf8',
						borderRadius: 6,
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};

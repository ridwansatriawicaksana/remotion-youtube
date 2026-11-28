import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const INK = '#1F2937';
const CREAM = '#F7F2E3';
const BG = '#EFE9D6';
const RED = '#C0392B';
const BLUE = '#2E5A88';
const GREEN = '#6B8E5A';
const ORANGE = '#E67E22';
const DARKBLUE = '#22303E';

const chipStyle: React.CSSProperties = {
	display: 'inline-block',
	backgroundColor: INK,
	color: '#FFFFFF',
	fontSize: 38,
	fontWeight: 800,
	padding: '14px 28px',
	borderRadius: 999,
	border: '4px solid #111111',
	letterSpacing: 2,
};

const headlineStyle: React.CSSProperties = {
	fontSize: 88,
	fontWeight: 900,
	lineHeight: 1.12,
	color: INK,
	maxWidth: 1650,
};

const subStyle: React.CSSProperties = {
	fontSize: 46,
	fontWeight: 600,
	lineHeight: 1.35,
	color: '#3D4A5A',
	maxWidth: 1650,
	marginTop: 28,
};

const cardStyle: React.CSSProperties = {
	backgroundColor: CREAM,
	border: '6px solid #111111',
	borderRadius: 28,
	padding: '28px 36px',
	boxShadow: '10px 10px 0 rgba(31,41,55,0.18)',
};

function Ship({color, sinking, local, delay}: {color: string; sinking: boolean; local: number; delay: number}) {
	const sink = sinking
		? interpolate(local, [delay, delay + 320], [0, 85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
		: Math.sin(local / 18) * 6;
	const tilt = sinking
		? interpolate(local, [delay, delay + 320], [0, 12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
		: 0;
	const op = sinking
		? interpolate(local, [delay + 260, delay + 340], [1, 0.45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
		: 1;
	return (
		<div style={{transform: `translateY(${sink}px) rotate(${tilt}deg)`, opacity: op, width: 300}}>
			<div style={{height: 42, backgroundColor: color, border: '5px solid #111111', borderRadius: '8px 8px 0 0', marginLeft: 40, marginRight: 40}} />
			<div style={{height: 64, backgroundColor: color, border: '5px solid #111111', borderTop: 'none', borderRadius: '0 0 40px 40px'}} />
			<div style={{height: 18, backgroundColor: '#111111', marginTop: 6, borderRadius: 9}} />
		</div>
	);
}

export const JapanFall: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	const fade = (start: number, end: number) =>
		interpolate(frame, [start, start + 12, end - 12, end], [0, 1, 1, 0], {
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		});

	const progress = interpolate(frame, [0, durationInFrames], [0, 100], {extrapolateRight: 'clamp'});

	const hookLocal = frame;
	const sunScale = interpolate(hookLocal, [0, 60, 240], [0.7, 1, 1.05], {extrapolateRight: 'clamp'});
	const sunY = interpolate(hookLocal, [0, 280], [0, -30], {extrapolateRight: 'clamp'});

	const s1Local = frame - 325;
	const s2Local = frame - 856;
	const s3Local = frame - 1262;
	const s4Local = frame - 1682;
	const endLocal = frame - 2101;

	const radioWave = (i: number) => {
		const p = ((s4Local + i * 20) % 60) / 60;
		return {opacity: interpolate(p, [0, 1], [0.9, 0], {extrapolateRight: 'clamp'}), scale: 1 + p * 0.9};
	};
	const shipPart = interpolate(s4Local, [180, 210], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const radioPart = interpolate(s4Local, [180, 210], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	const nodeOn = (at: number) => interpolate(s3Local, [at, at + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const cloudScale = interpolate(s3Local, [0, 50], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	const islandX = interpolate(s2Local, [0, 260], [80, 1150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const sunSetY = interpolate(endLocal, [0, 140], [0, 110], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{backgroundColor: BG, fontFamily: 'Arial, Helvetica, sans-serif', color: INK}}>
			{/* Hook */}
			<div style={{position: 'absolute', inset: 0, padding: '72px 100px', opacity: fade(0, 303)}}>
				<div style={chipStyle}>1942</div>
				<div style={{...headlineStyle, marginTop: 36, maxWidth: 1200}}>Jepang menguasai Asia dan Pasifik</div>
				<div style={{...subStyle, maxWidth: 1200}}>Tiga tahun kemudian, kekaisaran itu bertekuk lutut.</div>
				<div style={{...cardStyle, marginTop: 44, maxWidth: 1200, backgroundColor: RED, color: '#FFFFFF', fontSize: 54, fontWeight: 900}}>
					Bagaimana semuanya bisa runtuh?
				</div>
				<div
					style={{
						position: 'absolute',
						right: 110,
						top: 110,
						width: 260,
						height: 260,
						borderRadius: '50%',
						backgroundColor: RED,
						border: '8px solid #111111',
						transform: `scale(${sunScale}) translateY(${sunY}px)`,
					}}
				/>
				<div style={{position: 'absolute', right: 110, top: 420, width: 260, textAlign: 'center', fontSize: 40, fontWeight: 800, color: BLUE}}>Pasifik, 1942</div>
			</div>

			{/* Scene 1 Midway */}
			<div style={{position: 'absolute', inset: 0, padding: '72px 100px', opacity: fade(325, 834)}}>
				<div style={{display: 'flex', gap: 20}}>
					<div style={chipStyle}>1. TITIK BALIK MIDWAY</div>
					<div style={{...chipStyle, backgroundColor: BLUE}}>JUNI 1942</div>
				</div>
				<div style={{...headlineStyle, marginTop: 32, fontSize: 80}}>Kode Jepang terpecahkan. Amerika menyiapkan jebakan.</div>
				<div style={subStyle}>Empat kapal induk Jepang tenggelam. Amerika hanya kehilangan satu.</div>
				<div style={{position: 'absolute', left: 100, right: 100, bottom: 170, height: 190, backgroundColor: BLUE, border: '6px solid #111111', borderRadius: 24, overflow: 'hidden'}}>
					<div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', paddingTop: 18}}>
						<Ship color={RED} sinking local={s1Local} delay={30} />
						<Ship color={RED} sinking local={s1Local} delay={70} />
						<Ship color={RED} sinking local={s1Local} delay={110} />
						<Ship color={RED} sinking local={s1Local} delay={150} />
						<Ship color="#F7F2E3" sinking={false} local={s1Local} delay={0} />
					</div>
				</div>
				<div style={{position: 'absolute', left: 100, bottom: 90, fontSize: 44, fontWeight: 900}}>4 kapal Jepang tenggelam &nbsp; vs &nbsp; 1 kapal Amerika</div>
			</div>

			{/* Scene 2 Terdesak */}
			<div style={{position: 'absolute', inset: 0, padding: '72px 100px', opacity: fade(856, 1242)}}>
				<div style={{display: 'flex', gap: 20}}>
					<div style={chipStyle}>2. TERDESAK</div>
					<div style={{...chipStyle, backgroundColor: ORANGE}}>MARET 1945</div>
				</div>
				<div style={{...headlineStyle, marginTop: 32, fontSize: 80}}>Amerika merebut pulau demi pulau.</div>
				<div style={subStyle}>Semakin dekat ke daratan Jepang. Bom pembakar menghantam Tokyo dan puluhan kota lain.</div>
				<div style={{position: 'absolute', left: 100, right: 100, bottom: 190, height: 220, backgroundColor: '#B9D18F', border: '6px solid #111111', borderRadius: 24}}>
					{[0, 1, 2, 3, 4].map((i) => (
						<div key={i} style={{position: 'absolute', left: 140 + i * 280, top: 70, width: 130, height: 80, backgroundColor: GREEN, border: '5px solid #111111', borderRadius: '50%'}} />
					))}
					<div style={{position: 'absolute', left: islandX, top: 30, fontSize: 64, fontWeight: 900, color: RED}}>➜</div>
					<div style={{position: 'absolute', right: 60, top: 24, fontSize: 40, fontWeight: 900, backgroundColor: CREAM, border: '4px solid #111111', borderRadius: 16, padding: '8px 18px'}}>JEPANG</div>
				</div>
				<div style={{position: 'absolute', left: 100, bottom: 90, ...cardStyle, fontSize: 44, fontWeight: 900}}>
					Sekitar 100.000 warga sipil Tokyo tewas
				</div>
			</div>

			{/* Scene 3 Pukulan Terakhir */}
			<div style={{position: 'absolute', inset: 0, padding: '72px 100px', opacity: fade(1262, 1655)}}>
				<div style={{display: 'flex', gap: 20}}>
					<div style={chipStyle}>3. PUKULAN TERAKHIR</div>
					<div style={{...chipStyle, backgroundColor: RED}}>AGUSTUS 1945</div>
				</div>
				<div style={{...headlineStyle, marginTop: 32, fontSize: 80}}>Bom atom menghantam Hiroshima dan Nagasaki.</div>
				<div style={{display: 'flex', gap: 28, marginTop: 44}}>
					{[
						{date: '6 AGU', label: 'Hiroshima', at: 0},
						{date: '8 AGU', label: 'Soviet menyerbu Manchuria', at: 90},
						{date: '9 AGU', label: 'Nagasaki', at: 180},
					].map((n) => (
						<div key={n.date} style={{...cardStyle, flex: 1, opacity: nodeOn(n.at), transform: `scale(${0.92 + nodeOn(n.at) * 0.08})`}}>
							<div style={{fontSize: 46, fontWeight: 900, color: RED}}>{n.date}</div>
							<div style={{fontSize: 38, fontWeight: 700, marginTop: 10, lineHeight: 1.25}}>{n.label}</div>
						</div>
					))}
				</div>
				<div style={{position: 'absolute', right: 140, bottom: 130, transform: `scale(${cloudScale})`, textAlign: 'center'}}>
					<div style={{width: 260, height: 110, backgroundColor: '#8A8A8A', border: '6px solid #111111', borderRadius: '50%', margin: '0 auto'}} />
					<div style={{width: 340, height: 90, backgroundColor: '#6E6E6E', border: '6px solid #111111', borderRadius: 45, marginTop: -30}} />
					<div style={{width: 180, height: 70, backgroundColor: ORANGE, border: '5px solid #111111', borderRadius: 35, margin: '-18px auto 0'}} />
				</div>
				<div style={{position: 'absolute', left: 100, bottom: 90, fontSize: 42, fontWeight: 800, color: '#3D4A5A'}}>Uni Soviet menyatakan perang pada 8 Agustus 1945.</div>
			</div>

			{/* Scene 4 Penyerahan */}
			<div style={{position: 'absolute', inset: 0, padding: '72px 100px', opacity: fade(1682, 2077)}}>
				<div style={{display: 'flex', gap: 20}}>
					<div style={chipStyle}>4. PENYERAHAN</div>
					<div style={{...chipStyle, backgroundColor: BLUE}}>15 AGUSTUS 1945</div>
				</div>
				<div style={{...headlineStyle, marginTop: 32, fontSize: 76}}>Kaisar Hirohito mengumumkan Jepang menyerah lewat radio.</div>
				<div style={{opacity: radioPart, marginTop: 48, display: 'flex', alignItems: 'center', gap: 48}}>
					<div style={{width: 420, height: 260, backgroundColor: '#8B5A2B', border: '6px solid #111111', borderRadius: 28, position: 'relative', padding: 28}}>
						<div style={{width: 150, height: 150, backgroundColor: CREAM, border: '5px solid #111111', borderRadius: '50%', margin: '0 auto'}} />
						<div style={{textAlign: 'center', fontSize: 34, fontWeight: 900, color: '#FFFFFF', marginTop: 16}}>RADIO</div>
					</div>
					{[0, 1, 2].map((i) => (
						<div key={i} style={{width: 90, height: 90, border: '8px solid ' + BLUE, borderRadius: '50%', opacity: radioWave(i).opacity, transform: `scale(${radioWave(i).scale})`}} />
					))}
				</div>
				<div style={{opacity: shipPart, position: 'absolute', left: 100, right: 100, bottom: 150, ...cardStyle}}>
					<div style={{fontSize: 46, fontWeight: 900}}>2 September 1945, USS Missouri, Teluk Tokyo</div>
					<div style={{fontSize: 42, fontWeight: 600, marginTop: 12, color: '#3D4A5A'}}>Dokumen penyerahan resmi ditandatangani.</div>
					<div style={{marginTop: 24, height: 110, backgroundColor: BLUE, border: '5px solid #111111', borderRadius: 20, position: 'relative', overflow: 'hidden'}}>
						<div style={{position: 'absolute', left: 60, top: 28, width: 560, height: 52, backgroundColor: DARKBLUE, border: '4px solid #111111', borderRadius: '0 0 26px 26px'}} />
						<div style={{position: 'absolute', right: 60, top: 20, fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>USS MISSOURI</div>
					</div>
				</div>
			</div>

			{/* Penutup */}
			<div style={{position: 'absolute', inset: 0, padding: '72px 100px', opacity: fade(2101, 2260)}}>
				<div style={chipStyle}>PENUTUP</div>
				<div style={{...headlineStyle, marginTop: 40, fontSize: 96}}>Dalam 3 tahun, kekaisaran yang tampak tak terkalahkan itu runtuh.</div>
				<div style={{marginTop: 48, fontSize: 64, fontWeight: 900, color: RED}}>1942 &nbsp;→&nbsp; 1945</div>
				<div
					style={{
						position: 'absolute',
						right: 180,
						bottom: 180,
						width: 240,
						height: 240,
						borderRadius: '50%',
						backgroundColor: RED,
						border: '8px solid #111111',
						transform: `translateY(${sunSetY}px)`,
						opacity: interpolate(endLocal, [0, 140], [1, 0.55], {extrapolateRight: 'clamp'}),
					}}
				/>
			</div>

			{/* Progress bar */}
			<div style={{position: 'absolute', left: 100, right: 100, bottom: 48, height: 14, backgroundColor: 'rgba(31,41,55,0.18)', borderRadius: 7, overflow: 'hidden'}}>
				<div style={{width: `${progress}%`, height: '100%', backgroundColor: RED, borderRadius: 7}} />
			</div>
		</AbsoluteFill>
	);
};

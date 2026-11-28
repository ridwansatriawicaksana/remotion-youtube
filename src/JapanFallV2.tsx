import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const LABEL: React.CSSProperties = {
	backgroundColor: '#FFD93D',
	color: '#111111',
	fontSize: 36,
	fontWeight: 900,
	padding: '12px 26px',
	border: '4px solid #111111',
	borderRadius: 12,
	letterSpacing: 1,
	display: 'inline-block',
};

const CAPTIONS: {start: number; end: number; text: string}[] = [
	{start: 0, end: 143, text: 'Tahun 1942, Jepang menguasai sebagian besar Asia dan Pasifik.'},
	{start: 159, end: 303, text: 'Tiga tahun kemudian, kekaisaran itu bertekuk lutut. Bagaimana semuanya bisa runtuh?'},
	{start: 325, end: 474, text: 'Satu, Titik Balik Midway, Juni 1942, Pertempuran Midway.'},
	{start: 489, end: 593, text: 'Dengan memecahkan kode angkatan laut Jepang, Amerika menyiapkan jebakan.'},
	{start: 612, end: 726, text: 'Empat kapal induk andalan Jepang tenggelam, Amerika hanya kehilangan satu.'},
	{start: 741, end: 834, text: 'Sejak hari itu, Jepang tak lagi menyerang, hanya bertahan.'},
	{start: 856, end: 1011, text: 'Dua, terdesak. Amerika merebut pulau demi pulau, semakin dekat ke daratan Jepang.'},
	{start: 1023, end: 1151, text: 'Maret 1945, bom pembakar menghantam Tokyo dan puluhan kota lain.'},
	{start: 1164, end: 1242, text: 'Sekitar 100 ribu warga sipil Tokyo tewas.'},
	{start: 1262, end: 1449, text: 'Tiga, pukulan terakhir. Lalu, 6 Agustus 1945, bom atom dijatuhkan di Hiroshima.'},
	{start: 1464, end: 1566, text: 'Tanggal 8 Agustus, Uni Soviet menyatakan perang dan menyerbu Manchuria.'},
	{start: 1584, end: 1655, text: 'Sehari kemudian, bom kedua menghantam Nagasaki.'},
	{start: 1682, end: 1869, text: 'Empat, penyerahan. Pada 15 Agustus, Kaisar Hirohito mengumumkan Jepang menyerah lewat siaran radio.'},
	{start: 1884, end: 2077, text: 'Pada 2 September 1945, di atas kapal USS Missouri di Teluk Tokyo, dokumen penyerahan resmi ditandatangani.'},
	{start: 2101, end: 2260, text: 'Penutup, dalam 3 tahun, kekaisaran yang tampak tak terkalahkan itu runtuh.'},
];

function KenBurns({file, start, end}: {file: string; start: number; end: number}) {
	const frame = useCurrentFrame();
	const local = frame - start;
	const len = end - start;
	const scale = interpolate(local, [0, len], [1.02, 1.13], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const x = interpolate(local, [0, len], [0, -28], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const y = interpolate(local, [0, len], [0, -14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const op = interpolate(frame, [start, start + 6, end - 6, end], [0, 1, 1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: op}}>
			<div style={{width: '100%', height: '100%', transform: `scale(${scale}) translate(${x}px, ${y}px)`, transformOrigin: 'center'}}>
				<Img src={staticFile(file)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
			</div>
		</div>
	);
}

function Label({text, start, end}: {text: string; start: number; end: number}) {
	const frame = useCurrentFrame();
	const op = interpolate(frame, [start, start + 6, end - 6, end], [0, 1, 1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<div style={{position: 'absolute', top: 48, left: 64, opacity: op}}>
			<div style={LABEL}>{text}</div>
		</div>
	);
}

function HookScene() {
	const frame = useCurrentFrame();
	const local = frame;
	const scale = interpolate(local, [0, 303], [1.02, 1.12], {extrapolateRight: 'clamp'});
	const op = interpolate(frame, [0, 6, 297, 303], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: op}}>
			<div style={{width: '100%', height: '100%', transform: `scale(${scale})`, background: 'linear-gradient(180deg, #87CEEB 0%, #CDEBC0 42%, #2D9CDB 42%, #1E6FB8 100%)'}}>
				<div style={{position: 'absolute', right: 180, top: 130, width: 340, height: 340, borderRadius: '50%', backgroundColor: '#C0392B', border: '8px solid #111111'}} />
				{[220, 620, 1050, 1450].map((left, i) => (
					<div key={i} style={{position: 'absolute', left, top: 560 + (i % 2) * 90, width: 300, height: 130, backgroundColor: '#14532D', border: '6px solid #111111', borderRadius: '50%'}} />
				))}
				<div style={{position: 'absolute', left: 160, bottom: 220, fontSize: 110, fontWeight: 900, color: '#FFFFFF', textShadow: '4px 4px 0 #111111'}}>1942</div>
			</div>
		</div>
	);
}

function ClosingScene() {
	const frame = useCurrentFrame();
	const local = frame - 2101;
	const scale = interpolate(local, [0, 159], [1.02, 1.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const op = interpolate(frame, [2101, 2107, 2254, 2260], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const sunY = interpolate(local, [0, 159], [0, 60], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: op}}>
			<div style={{width: '100%', height: '100%', transform: `scale(${scale})`, background: 'linear-gradient(180deg, #F39C12 0%, #E67E22 45%, #C0392B 100%)'}}>
				<div style={{position: 'absolute', right: 220, top: 180 + sunY, width: 320, height: 320, borderRadius: '50%', backgroundColor: '#FFD93D', border: '8px solid #111111'}} />
				<div style={{position: 'absolute', left: 160, top: 420, fontSize: 100, fontWeight: 900, color: '#FFFFFF', textShadow: '4px 4px 0 #111111'}}>1942 &rarr; 1945</div>
			</div>
		</div>
	);
}

export const JapanFallV2: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	const caption = CAPTIONS.find((c) => frame >= c.start && frame < c.end);
	const captionOp = caption
		? interpolate(frame, [caption.start, caption.start + 6, caption.end - 6, caption.end], [0, 1, 1, 0], {
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
		  })
		: 0;

	const s3Local = frame - 1262;
	const nodeOp = (at: number) =>
		interpolate(s3Local, [at, at + 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

	const s4Label = frame >= 1884 ? '2 SEPTEMBER 1945 • USS MISSOURI' : '4. PENYERAHAN • 15 AGUSTUS 1945';

	return (
		<AbsoluteFill style={{backgroundColor: '#111111', fontFamily: 'Arial, Helvetica, sans-serif'}}>
			<HookScene />
			<KenBurns file="midway.png" start={325} end={834} />
			<KenBurns file="tokyo.png" start={856} end={1242} />
			<KenBurns file="atomic.png" start={1262} end={1655} />
			<KenBurns file="missouri.png" start={1682} end={2077} />
			<ClosingScene />

			<Label text="1942 • ASIA DAN PASIFIK" start={0} end={303} />
			<Label text="1. MIDWAY • JUNI 1942" start={325} end={834} />
			<Label text="2. TERDESAK • MARET 1945" start={856} end={1242} />
			<Label text="3. PUKULAN TERAKHIR • AGUSTUS 1945" start={1262} end={1655} />
			<Label text={s4Label} start={1682} end={2077} />
			<Label text="PENUTUP" start={2101} end={2260} />

			{/* Small date chips in the atomic scene, lighting up in order */}
			<div style={{position: 'absolute', top: 48, right: 64, display: 'flex', gap: 14, opacity: interpolate(frame, [1262, 1268, 1649, 1655], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
				{[
					{label: '6 AGU', at: 0},
					{label: '8 AGU', at: 90},
					{label: '9 AGU', at: 180},
				].map((n) => (
					<div key={n.label} style={{...LABEL, backgroundColor: '#FFFFFF', opacity: nodeOp(n.at)}}>
						{n.label}
					</div>
				))}
			</div>

			{/* Caption bar, like YouTube captions */}
			{caption ? (
				<div
					style={{
						position: 'absolute',
						left: '50%',
						bottom: 40,
						transform: 'translateX(-50%)',
						maxWidth: 1640,
						backgroundColor: 'rgba(0,0,0,0.68)',
						color: '#FFFFFF',
						fontSize: 44,
						fontWeight: 700,
						lineHeight: 1.35,
						textAlign: 'center',
						padding: '16px 32px',
						borderRadius: 16,
						opacity: captionOp,
					}}
				>
					{caption.text}
				</div>
			) : null}

			{/* Progress bar */}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, backgroundColor: 'rgba(255,255,255,0.25)'}}>
				<div style={{width: `${interpolate(frame, [0, durationInFrames], [0, 100], {extrapolateRight: 'clamp'})}%`, height: '100%', backgroundColor: '#FFD93D'}} />
			</div>
		</AbsoluteFill>
	);
};

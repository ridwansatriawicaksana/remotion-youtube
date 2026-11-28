import React from 'react';
import {Composition} from 'remotion';
import {YoutubeIntro} from './YoutubeIntro';
import {TextVideo} from './TextVideo';
import {JapanFall} from './JapanFall';
import {JapanFallV2} from './JapanFallV2';
import {OceanFall} from './OceanFall';
import {AmazonFall} from './AmazonFall';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="YoutubeIntro"
				component={YoutubeIntro}
				durationInFrames={120}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="JapanFall"
				component={JapanFall}
				durationInFrames={2260}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="JapanFallV2"
				component={JapanFallV2}
				durationInFrames={2260}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="OceanFall"
				component={OceanFall}
				durationInFrames={18126}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="AmazonFall"
				component={AmazonFall}
				durationInFrames={4789}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="TextVideo"
				component={TextVideo}
				durationInFrames={450}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={{
					title: 'Judul Videomu (contoh)',
					subtitle: 'Channelmu',
					lines: ['Poin pertama (contoh)', 'Poin kedua (contoh)', 'Poin ketiga (contoh)'],
				}}
			/>
		</>
	);
};

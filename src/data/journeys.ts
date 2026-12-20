// Placeholder data — swap for real content (MDX or the dashboard API) later.
// Pages only use getJourneys(), so the source can change without touching them.

const R2 = 'https://pub-b03e76cfcc0c4f799cb61ba5ee8ee4bb.r2.dev/travel';

export interface Journey {
	slug: string;
	/** Three-letter destination code shown on the boarding pass. */
	code: string;
	title: string;
	place: string;
	country: string;
	lat: number;
	lon: number;
	dates: string;
	days: number;
	kind: string;
	excerpt: string;
	image: string;
	alt: string;
	/** Side of the map pin its label sits on. */
	labelSide: 'left' | 'right' | 'top';
}

const journeys: Journey[] = [
	{
		slug: 'singapore',
		code: 'SIN',
		title: 'Five Days in Singapore',
		place: 'Singapore',
		country: 'Singapore',
		lat: 1.35,
		lon: 103.82,
		dates: 'DD MMM – DD MMM YYYY',
		days: 5,
		kind: 'City',
		excerpt:
			'Supertrees after dark, a tree tunnel at Fort Canning, temples in Chinatown and far too much seafood. Placeholder excerpt.',
		image: `${R2}/72923d91-1070-42ee-9947-40c9bb200c21.webp`,
		alt: 'Supertree Grove lit up at night',
		labelSide: 'top',
	},
	{
		slug: 'bappanadu-jatre',
		code: 'MLK',
		title: 'Bappanadu Jatre',
		place: 'Mulki',
		country: 'India',
		lat: 13.09,
		lon: 74.79,
		dates: 'DD MMM – DD MMM YYYY',
		days: 3,
		kind: 'Festival',
		excerpt:
			'Jalakada Bali, the Brahmarathotsava and the jasmine bed of Śayana — a temple festival told day by day. Placeholder excerpt.',
		image: `${R2}/4ec2d5c9-ccf3-434e-a697-c5dfd83efdf8.webp`,
		alt: 'Śayana, the jasmine bed, at Bappanadu temple',
		labelSide: 'right',
	},
	{
		slug: 'udupi-paryaya',
		code: 'UDP',
		title: 'Udupi Paryaya 2026',
		place: 'Udupi',
		country: 'India',
		lat: 13.34,
		lon: 74.75,
		dates: 'DD MMM YYYY',
		days: 1,
		kind: 'Pilgrimage',
		excerpt:
			'A night at Shri Krishna Matha as the Paryaya changes hands. Placeholder excerpt.',
		image: `${R2}/80599752-e3fd-4cca-84bc-5dae0de40ace.webp`,
		alt: 'Udupi Paryaya celebrations at Shri Krishna Matha',
		labelSide: 'left',
	},
];

export async function getJourneys(): Promise<Journey[]> {
	return journeys;
}

export const formatCoord = (lat: number, lon: number) =>
	`${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;

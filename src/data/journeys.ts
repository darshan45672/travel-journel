// Data access for the journal. Pages only use these functions, so the source
// (Markdown collections today, the dashboard API later) can change freely.
import { getCollection, type CollectionEntry } from 'astro:content';

export type TripEntry = CollectionEntry<'trips'>;
export type DayEntry = CollectionEntry<'days'>;

export interface Journey {
	slug: string;
	/** Three-letter destination code shown on the boarding pass. */
	code: string;
	title: string;
	place: string;
	country: string;
	lat: number;
	lon: number;
	/** Human-readable date range, or "Dates TBA". */
	dates: string;
	days: number;
	kind: string;
	excerpt: string;
	image: string;
	alt: string;
	/** Side of the map pin its label sits on. */
	labelSide: 'left' | 'right' | 'top';
	href: string;
}

const fmtDay = (d: Date, withYear = true) =>
	d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', ...(withYear ? { year: 'numeric' } : {}) });

export const formatRange = (start?: Date, end?: Date) => {
	if (!start) return 'Dates TBA';
	if (!end || +end === +start) return fmtDay(start);
	return `${fmtDay(start, start.getFullYear() !== end.getFullYear())} – ${fmtDay(end)}`;
};

export const formatDate = (d?: Date) =>
	d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }) : 'Date TBA';

export const tripHref = (slug: string) => `/journeys/${slug}/`;
export const dayHref = (slug: string, day: number) => `/journeys/${slug}/day-${String(day).padStart(2, '0')}/`;

export async function getTrips(): Promise<TripEntry[]> {
	const trips = await getCollection('trips', (t) => import.meta.env.DEV || !t.data.draft);
	return trips.sort((a, b) => a.data.order - b.data.order);
}

/** Days of one trip, in order. */
export async function getDays(slug: string): Promise<DayEntry[]> {
	const days = await getCollection('days', (d) => d.id.startsWith(`${slug}/`));
	return days.sort((a, b) => a.data.day - b.data.day);
}

export async function getJourneys(): Promise<Journey[]> {
	const trips = await getTrips();
	return Promise.all(
		trips.map(async (t) => {
			const days = await getDays(t.id);
			return {
				slug: t.id,
				code: t.data.code,
				title: t.data.title,
				place: t.data.place,
				country: t.data.country,
				lat: t.data.lat,
				lon: t.data.lon,
				dates: formatRange(t.data.start, t.data.end),
				days: days.length,
				kind: t.data.kind,
				excerpt: t.data.excerpt,
				image: t.data.cover.src,
				alt: t.data.cover.alt,
				labelSide: t.data.labelSide,
				href: tripHref(t.id),
			};
		}),
	);
}

/** Estimated reading time in minutes (~220 wpm), ignoring HTML tags. */
export const readingTime = (body = '') => {
	const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
};

export const formatCoord = (lat: number, lon: number) =>
	`${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;

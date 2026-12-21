// RSS feed: one item per diary day, newest first.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getTrips, getDays, dayHref } from '../data/journeys';

export async function GET(context: APIContext) {
	const trips = await getTrips();
	const items = (
		await Promise.all(
			trips.map(async (trip) =>
				(await getDays(trip.id)).map((d) => ({
					title: `Day ${String(d.data.day).padStart(2, '0')}: ${d.data.title} — ${trip.data.title}`,
					description: d.data.summary,
					link: dayHref(trip.id, d.data.day),
					// Days without a date yet fall back to the trip's start date.
					pubDate: d.data.date ?? trip.data.start,
					categories: [...new Set([trip.data.kind, trip.data.place, trip.data.country])],
					// For stable ordering when dates are missing
					order: trip.data.order * 1000 + d.data.day,
				})),
			),
		)
	).flat();

	items.sort((a, b) => {
		const ta = a.pubDate?.getTime() ?? 0;
		const tb = b.pubDate?.getTime() ?? 0;
		return tb - ta || a.order - b.order;
	});

	return rss({
		title: 'Travel Journal — Darshan Bhandary',
		description: 'Field notes from the road: detailed, day-by-day travel diaries — the stories behind the photos.',
		site: context.site!,
		items: items.map(({ order, ...item }) => item),
		customData: '<language>en-in</language>',
		trailingSlash: true,
	});
}

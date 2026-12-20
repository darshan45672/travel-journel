// Top-down airliner silhouette, nose pointing +x, centred on the origin.
// Spans roughly x −22…21 and y −18.4…18.4 (≈43 × 37 units).

/** Fuselage, swept wings and tailplane in one closed shape. */
export const AIRFRAME =
	'M21 0 C21 -1.1 20 -1.8 18 -1.9 L5 -1.9 L-4.5 -17.5 C-5 -18.2 -6.2 -18.4 -7 -18 L-4 -1.9 ' +
	'L-14.5 -1.5 L-19 -7.2 C-19.4 -7.6 -20.4 -7.6 -20.6 -7.1 L-19.6 -1.2 L-21.5 -0.5 Q-22.3 0 -21.5 0.5 ' +
	'L-19.6 1.2 L-20.6 7.1 C-20.4 7.6 -19.4 7.6 -19 7.2 L-14.5 1.5 L-4 1.9 L-7 18 ' +
	'C-6.2 18.4 -5 18.2 -4.5 17.5 L5 1.9 L18 1.9 C20 1.8 21 1.1 21 0 Z';

/** Under-wing engine nacelles. */
export const ENGINES = [
	{ x: -0.6, y: -8.9, w: 5.2, h: 2.6 },
	{ x: -0.6, y: 6.3, w: 5.2, h: 2.6 },
];

/** Cockpit window arc near the nose. */
export const COCKPIT = 'M17 -1.05 Q18.7 0 17 1.05';

/** viewBox that fits the airframe snugly. */
export const PLANE_VIEWBOX = '-23 -19.5 45 39';

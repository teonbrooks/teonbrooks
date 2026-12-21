import { sampleCards } from 'passports-cards';

/** The package's sample cards, each linked to the matching passport on Teon's profile instead of the public example. */
export const passportCards = sampleCards({
	origin: 'https://passports.social',
	base: '/profile/teonbrooks.com/passports',
	passports: ['travel', 'amtrak', 'camino', 'tickets', 'united_states'],
	primary: true
}).map((card) =>
	// The sample's date and accommodation are the package's placeholders, so this card carries the real trip.
	card.type === 'ride-card' ? { ...card, when: 'Oct 11, 2022', detail: 'Train 5 · Coach' } : card
);

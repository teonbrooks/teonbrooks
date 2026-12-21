import { sampleCards } from 'passports-cards';

/** The package's sample cards, each linked to the matching passport on Teon's profile instead of the public example. */
export const passportCards = sampleCards({
	origin: 'https://passports.social',
	base: '/profile/teonbrooks.com/passports',
	passports: ['travel', 'amtrak', 'camino', 'tickets', 'united_states'],
	primary: true
}).map((card) =>
	// The samples for these two are the package's placeholders, so each carries a real trip instead.
	card.type === 'ride-card'
		? { ...card, when: 'Oct 11, 2022', detail: 'Train 5 · Coach' }
		: card.type === 'travel-tag'
			? {
					...card,
					label: 'Travel passport sample: flying from Miami to São Paulo',
					mode: 'Flight',
					origin: 'MIA',
					city: 'São Paulo',
					code: 'GRU',
					date: '13 Jul 2010'
				}
			: card
);

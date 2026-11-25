import { sampleCards } from 'passports-cards';

/** The package's sample cards, each linked to the matching passport on Teon's profile instead of the public example. */
export const passportCards = sampleCards({
	origin: 'https://passports.social',
	base: '/profile/teonbrooks.com/passports'
});

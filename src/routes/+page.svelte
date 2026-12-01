<script>
	import { siteTitle } from '$lib/config';
	import BusinessCard from '$lib/components/BusinessCard.svelte';
	import { CardFan } from 'passports-cards';
	import { passportCards } from '$lib/content/passport-cards.js';
	import { onMount } from 'svelte';
	let { data } = $props();

	let fan = $state();

	function growShortCardTargets() {
		const items = [...fan.querySelectorAll('.fan.curved > li')];
		const heights = items.map((li) => li.offsetHeight);
		const tallest = Math.max(0, ...heights);
		items.forEach((li, i) => li.style.setProperty('--slop', `${tallest - heights[i] + 16}px`));
	}

	onMount(() => {
		const observer = new ResizeObserver(growShortCardTargets);
		fan.querySelectorAll('.fan.curved > li').forEach((li) => observer.observe(li));
		growShortCardTargets();
		return () => observer.disconnect();
	});

	let portfolio = $derived(data.portfolio);

</script>

<svelte:head>
	<!-- Can add custom head here -->
	<title>{siteTitle}</title>
</svelte:head>


<section class="passports" aria-labelledby="passports-heading" bind:this={fan}>
	<h2 id="passports-heading" class="sr-only">My passports</h2>
	<CardFan
		cards={passportCards}
		font="inherit"
		mode="curved"
		breathe
		step={9}
		radius={30}
		label="Sample cards from each of my passports"
	/>
</section>

<div id="card">
	<BusinessCard {...portfolio.id} src={portfolio.id.imageURL} />
</div>

<style>
	#card {
		position: relative;
		z-index: 1;
		display: grid;
		justify-content: center;
	}

	.passports {
		margin-bottom: calc(-1 * min(11rem, 18vw));
	}

	.passports :global(*) {
		max-width: none;
	}

	.passports :global(.fan.curved.breathe > li) {
		transition:
			scale 0.18s ease,
			translate 0.18s ease;
	}

	.passports :global(.fan.curved.breathe > li:hover),
	.passports :global(.fan.curved.breathe > li:focus-within) {
		scale: 1.07;
		translate: 0 -2.5rem;
	}

	.passports :global(.fan.curved > li::before) {
		content: '';
		position: absolute;
		inset: calc(-1 * var(--slop, 1rem)) -0.5rem 0;
	}

	.passports :global(.curved-host) {
		padding-inline: 0;
		padding-top: 0.5rem;
	}
</style>

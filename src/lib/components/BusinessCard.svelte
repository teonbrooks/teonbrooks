<script>
    import md from 'markdown-it';

    let {
        name,
        occupations,
        descriptors,
        src,
        short_bio
    } = $props();

</script>

<article>
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body items-center">
        <div>
            <h1>{name}</h1>
            <p>
                {#each descriptors as descriptor (descriptor.title)}
                    <a href={descriptor.website}>{descriptor.title}</a> |{' '}
                {/each}
                R+D
            </p>
        </div>
        <figure>
            <img {src} alt='Teon' class="u-photo" />
        </figure>
        <p>
            {#each occupations as occupation (occupation.title)}
                {occupation.title}, {#if occupation.website}<a href="{occupation.website}">{occupation.organization}</a>{:else}{occupation.organization}{/if}<br>
            {/each}
        </p>
      </div>
    </div>
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body bio">
        <!-- Content is from trusted static TOML files — no XSS risk.
             For untrusted input, use marked + DOMPurify instead:
             {@html DOMPurify.sanitize(marked.parse(content))} -->
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        <div>{@html md().render(short_bio)}</div>
      </div>
    </div>
</article>

<style>
    article {
        display: grid;
        gap: 1.5rem;
        text-align: center;
        width: min(100%, 40rem);
        justify-self: center;
    }
    .bio {
        text-align: left;
    }
    img {
        width: 300px;
    }
</style>

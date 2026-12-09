<script>
import PageHeading from '$lib/components/ui/PageHeading.svelte';
import UiArrowLeft from '@lucide/svelte/icons/arrow-left';
</script>
<svelte:head>
	<title>Logic Puzzle Contest 2 Book — Errata | Chi Fun</title>
</svelte:head>

<main class="max-w-3xl mx-auto p-6 pb-24 space-y-4">
	<a class="link" href="/shop/logiccontestbook2"><UiArrowLeft size={16} class="inline-block align-middle" aria-hidden="true" /> Logic Puzzle Contest 2 Book</a>
	<PageHeading title="Book Errata" />
	<section class="rounded-lg bg-base-200 text-base-content p-4 space-y-3" aria-labelledby="spiral-galaxy">
		<h2 id="spiral-galaxy" class="text-xl font-bold">3.6. Spiral Galaxy</h2>
		<p>A dot is missing from the puzzle, though it appears in the solution. The missing dot is marked in red below.</p>
		<img
			src="/images/product/logiccontestbook2-3-6-spiral-galaxy-errata.png"
			alt="Spiral Galaxy puzzle 3.6 with the missing dot marked in red in the rightmost column, on the boundary between rows 7 and 8."
			width="485"
			height="501"
			class="max-w-full h-auto"
		/>
	</section>
	<section class="rounded-lg bg-base-200 text-base-content p-4 space-y-3" aria-labelledby="choco-banana">
		<h2 id="choco-banana" class="text-xl font-bold">6.7. Choco Banana Treasure Hunt</h2>
		<p>Correct URL: <a class="link" href="https://tinyurl.com/yrk8h8wb">https://tinyurl.com/yrk8h8wb</a></p>
	</section>
	<p class="text-sm">
		Have a question or found an issue? Please include the section and puzzle number in your message
		so we can check it.
	</p>
	<a
		class="btn btn-primary text-primary-content"
		href="mailto:sakulbuth@gmail.com?subject=Logic%20Puzzle%20Contest%202%20Book%20-%20Errata"
		>Report an issue by email</a
	>
	<p class="text-sm"><a class="link" href="mailto:sakulbuth@gmail.com">sakulbuth@gmail.com</a></p>
</main>

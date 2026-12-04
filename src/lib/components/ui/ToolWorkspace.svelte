<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import PageHeading from './PageHeading.svelte';
	import Surface from './Surface.svelte';
	let {
		title,
		description,
		settingsTitle = 'ตั้งค่า / Settings',
		resultTitle = 'ตัวอย่าง / Preview',
		backLabel = '← เครื่องมือทั้งหมด / All tools',
		helpLabel = 'วิธีใช้ / Help',
		eyebrow = 'CREATE / เครื่องมือ',
		help,
		settings,
		result,
		toolbar
	}: {
		title: string;
		description: string;
		settingsTitle?: string;
		resultTitle?: string;
		backLabel?: string;
		helpLabel?: string;
		eyebrow?: string;
		help: Snippet;
		settings: Snippet;
		result: Snippet;
		toolbar?: Snippet;
	} = $props();
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
</script>

<div class="tool-workspace" data-ready={ready}>
	<a class="link link-primary text-sm" href="/tools">{backLabel}</a>
	<div class="tool-introduction mt-4">
		<PageHeading {title} {description} {eyebrow} />
	</div>
	<details class="tool-help">
		<summary>{helpLabel}</summary>
		<div class="pt-3 text-sm botanical-muted">{@render help()}</div>
	</details>
	{#if toolbar}<fieldset class="tool-print-hide mb-5" disabled={!ready}>
			{@render toolbar()}
		</fieldset>{/if}
	<div class="tool-columns">
		<Surface class="tool-settings">
			<h2 class="tool-panel-title">{settingsTitle}</h2>
			<fieldset disabled={!ready} class="min-w-0">{@render settings()}</fieldset>
		</Surface>
		<Surface class="tool-result">
			<h2 class="tool-panel-title">{resultTitle}</h2>
			<fieldset disabled={!ready} class="min-w-0">{@render result()}</fieldset>
		</Surface>
	</div>
</div>

<style>
	.tool-workspace {
		text-align: left;
	}
	.tool-help {
		margin: -8px 0 24px;
		padding: 12px 16px;
		border: 1px solid var(--color-base-300);
		border-radius: 12px;
	}
	summary {
		cursor: pointer;
		font-size: 14px;
		font-weight: 600;
	}
	summary:focus-visible {
		outline: 3px solid var(--color-secondary);
		outline-offset: 4px;
	}
	.tool-columns {
		display: grid;
		grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
		gap: 24px;
		align-items: start;
	}
	.tool-workspace :global(.tool-settings),
	.tool-workspace :global(.tool-result) {
		min-width: 0;
		padding: 24px;
		border-radius: 18px !important;
		box-shadow: none !important;
	}
	.tool-workspace :global(.tool-panel-title) {
		margin: 0 0 20px;
		font-size: 16px;
		font-weight: 600;
	}
	.tool-workspace :global(.tool-field) {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 20px;
		min-width: 0;
	}
	.tool-workspace :global(.tool-field > label),
	.tool-workspace :global(.tool-field > legend) {
		font-size: 14px;
		font-weight: 600;
	}
	.tool-workspace :global(.input),
	.tool-workspace :global(.textarea),
	.tool-workspace :global(.select) {
		width: 100%;
		border-radius: 10px;
		background: var(--color-base-100);
		color: var(--color-base-content);
	}
	.tool-workspace :global(.tool-hint) {
		font-size: 13px;
		opacity: 0.8;
	}
	.tool-workspace :global(.tool-actions) {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		align-items: center;
	}
	.tool-workspace :global(.tool-empty) {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 12px;
		min-height: 320px;
		padding: 24px;
		text-align: center;
		background: var(--color-base-200);
		color: var(--color-base-content);
		border: 1px dashed var(--color-base-300);
		border-radius: 12px;
	}
	.tool-workspace :global(.tool-status) {
		font-size: 14px;
		margin-top: 16px;
		padding: 12px;
		border-radius: 10px;
		overflow-wrap: anywhere;
	}
	.tool-workspace :global(.tool-advanced) {
		border-top: 1px solid var(--color-base-300);
		padding: 16px 0;
		margin-top: 8px;
	}
	.tool-workspace :global(.tool-advanced > summary) {
		cursor: pointer;
		font-weight: 600;
		font-size: 14px;
		margin-bottom: 12px;
	}
	.tool-workspace :global(.tool-output-scroll) {
		max-width: 100%;
		overflow: auto;
		border: 1px solid var(--color-base-300);
		border-radius: 12px;
		padding: 16px;
		background: var(--color-base-200);
		color: var(--color-base-content);
	}
	@media (max-width: 850px) {
		.tool-columns {
			grid-template-columns: minmax(0, 1fr);
			gap: 20px;
		}
		.tool-workspace :global(.tool-settings),
		.tool-workspace :global(.tool-result) {
			padding: 20px;
		}
	}
	@media print {
		:global(body:has(.tool-workspace)),
		:global(html:has(.tool-workspace)) {
			background: white !important;
			color: black;
		}
		.tool-introduction,
		.tool-workspace :global(.tool-panel-title) {
			display: none;
		}
		:global(body:has(.tool-workspace) > header),
		:global(body:has(.tool-workspace) footer),
		:global(body:has(.tool-workspace) [data-testid='site-navbar']) {
			display: none !important;
		}
		:global(.site-main:has(.tool-workspace)) {
			padding: 0;
			max-width: none;
		}
		.tool-help,
		.tool-workspace > a,
		.tool-workspace :global(.tool-settings),
		.tool-workspace :global(.tool-actions) {
			display: none;
		}
		.tool-workspace :global(.tool-print-hide),
		.tool-workspace :global(.tool-hint),
		.tool-workspace :global(.tool-advanced) {
			display: none;
		}
		.tool-workspace :global(.tool-output-scroll) {
			overflow: visible;
			border: 0;
			padding: 0;
			background: none;
		}
		.tool-workspace :global(.wordsearch-grid) {
			width: 100% !important;
			grid-template-columns: repeat(var(--ws-columns), minmax(0, 1fr)) !important;
		}
		.tool-workspace :global(.wordsearch-grid > div) {
			height: auto !important;
			aspect-ratio: 1;
			font-size: 16pt !important;
		}
		.tool-columns {
			display: block;
		}
		.tool-workspace :global(.tool-result) {
			border: 0 !important;
			padding: 0;
			background: white !important;
		}
	}
</style>

<script lang="ts">
	import ToolWorkspace from '#lib/components/ui/ToolWorkspace.svelte';
	import { goto, afterNavigate, beforeNavigate } from '$app/navigation';
	import { onDestroy, untrack } from 'svelte';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
	let query = $state(untrack(() => data.query));
	let syllables = $state(untrack(() => data.syllables));
	let vowel = $state(untrack(() => data.vowel));
	let tone = $state(untrack(() => data.tone));
	let timer: ReturnType<typeof setTimeout>;
	let error = $state('');
	beforeNavigate(() => clearTimeout(timer));
	afterNavigate(({ type }) => {
		if (type === 'popstate') {
			query = data.query;
			syllables = data.syllables;
			vowel = data.vowel;
			tone = data.tone;
		}
	});
	onDestroy(() => clearTimeout(timer));
	function link(page = 1) {
		return `?${new URLSearchParams({ q: query, syllables, vowel, tone, page: String(page) })}`;
	}
	function search(delay = 0) {
		clearTimeout(timer);
		timer = setTimeout(() => {
			error = '';
			void goto(link(), { replace: true, reset: false }).catch(() => {
				error = 'ค้นหาไม่สำเร็จ กรุณาลองอีกครั้ง';
			});
		}, delay);
	}
</script>

<svelte:head>
	<title>คำคล้องจอง · ไขสนุก</title>
	<meta
		name="description"
		content="ค้นหาคำคล้องจองจากพจนานุกรม เลือกจำนวนพยางค์ เสียงสระ และรูปวรรณยุกต์ได้"
	/>
</svelte:head>

<ToolWorkspace
	title="คำคล้องจอง"
	description="ค้นหาคำที่คล้องจองกับพยางค์ท้ายของคำที่คุณเลือก"
	settingsTitle="ค้นหาคำ"
	resultTitle="ผลการค้นหา"
	backLabel="← เครื่องมือทั้งหมด"
	helpLabel="วิธีใช้"
	eyebrow="เครื่องมือ"
>
	{#snippet help()}<p>
			พิมพ์คำแล้วเลือกเงื่อนไขที่ต้องการ
			ระบบจะค้นหาคำที่มีเสียงสระและตัวสะกดของพยางค์ท้ายคล้องจองกัน
		</p>{/snippet}
	{#snippet settings()}
		<form
			method="GET"
			class="space-y-5"
			onsubmit={(event) => {
				event.preventDefault();
				search();
			}}
		>
			<label class="flex flex-col gap-2" for="rhyme-word"
				>คำที่ต้องการค้นหา
				<input
					id="rhyme-word"
					name="q"
					type="search"
					class="input w-full"
					bind:value={query}
					oninput={() => search(250)}
					placeholder="พิมพ์คำ เช่น ความรัก"
					maxlength="100"
				/>
			</label>
			<div class="grid gap-4">
				<label class="flex flex-col gap-2" for="rhyme-syllables"
					>จำนวนพยางค์
					<select
						id="rhyme-syllables"
						aria-label="จำนวนพยางค์"
						name="syllables"
						class="select w-full"
						bind:value={syllables}
						onchange={() => search()}
						><option value="match">เท่ากับคำที่ค้นหา</option><option value="any">ไม่จำกัด</option
						></select
					>
				</label>
				<label class="flex flex-col gap-2" for="rhyme-vowel"
					>เสียงสระ
					<select
						id="rhyme-vowel"
						aria-label="เสียงสระ"
						name="vowel"
						class="select w-full"
						bind:value={vowel}
						onchange={() => search()}
						><option value="match">ตรงตามคำที่ค้นหา</option><option value="both"
							>รวมเสียงสั้นและยาว</option
						></select
					>
				</label>
				<label class="flex flex-col gap-2" for="rhyme-tone"
					>รูปวรรณยุกต์
					<select
						id="rhyme-tone"
						aria-label="รูปวรรณยุกต์"
						name="tone"
						class="select w-full"
						bind:value={tone}
						onchange={() => search()}
						><option value="match">ตรงตามคำที่ค้นหา</option><option value="any">ไม่จำกัด</option
						></select
					>
				</label>
			</div>
			<button class="btn btn-primary text-primary-content" type="submit">ค้นหาคำคล้องจอง</button>
			{#if error}<p role="alert" class="text-error">{error}</p>{/if}
		</form>
	{/snippet}
	{#snippet result()}
		<div aria-live="polite" aria-atomic="true" class="mb-4">
			{#if !data.query}<p class="botanical-muted">พิมพ์คำเพื่อเริ่มค้นหาคำคล้องจอง</p>
			{:else if !data.found}<p>ไม่พบคำนี้ในพจนานุกรม ลองค้นหาด้วยคำอื่น</p>
			{:else}<h2 class="text-lg font-bold">คำที่คล้องจองกับ “{data.query}”</h2>
				<p class="botanical-muted text-sm">{data.total.toLocaleString('th-TH')} คำ</p>{/if}
		</div>
		{#if data.found && data.total === 0}<p>
				ไม่พบคำคล้องจองตามเงื่อนไขที่เลือก ลองปรับตัวเลือกการค้นหา
			</p>{/if}
		<ul class="flex flex-wrap gap-2" aria-label="คำคล้องจอง">
			{#each data.words as word}<li
					class="badge badge-outline h-auto whitespace-normal break-all py-2 font-headed text-lg"
				>
					{word}
				</li>{/each}
		</ul>
		{#if data.pages > 1}<nav
				class="mt-6 flex flex-wrap items-center justify-center gap-3"
				aria-label="หน้าผลการค้นหา"
			>
				{#if data.page > 1}<a class="btn btn-sm btn-outline" href={link(data.page - 1)}>หน้าก่อน</a
					>{/if}
				<span>หน้า {data.page} จาก {data.pages}</span>
				{#if data.page < data.pages}<a class="btn btn-sm btn-outline" href={link(data.page + 1)}
						>หน้าถัดไป</a
					>{/if}
			</nav>{/if}
	{/snippet}
</ToolWorkspace>

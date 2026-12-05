<script lang="ts">
	import { enhance, type SubmitFunction } from '$app/forms';
	import { page } from '$app/state';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$app/env/public';
	import Button from '#lib/components/core/Button.svelte';
	import Title from '#lib/components/core/Title.svelte';
	import { Turnstile } from 'svelte-turnstile';
	import type { PageProps } from './$types';

	let resetTurnstile = $state<() => void>();
	const resetCaptchaOnSubmit: SubmitFunction =
		() =>
		async ({ update }) => {
			await update();
			resetTurnstile?.();
		};

	let { form }: PageProps = $props();

	const key = $derived(page.url.searchParams.get('k'));
</script>

<svelte:head>
	<title>Verify Account - 1.9 GDPS</title>
	<meta name="og:site_name" content="1.9 GDPS" />
	<meta name="og:title" content="Verify Account" />
</svelte:head>

<Title>Verify Account</Title>

<form method="POST" use:enhance={resetCaptchaOnSubmit} action={`?k=${key}`}>
	{#if form?.error}
		<p>{form.error}</p>
	{/if}

	<input type="hidden" name="key" value={key} />

	{#if PUBLIC_TURNSTILE_SITE_KEY}
		<Turnstile
			siteKey={PUBLIC_TURNSTILE_SITE_KEY}
			action="reset-finish"
			bind:reset={resetTurnstile}
		/>
	{:else}
		<input type="hidden" name="cf-turnstile-response" value="dummy" />
	{/if}

	<div>
		<Button type="submit">Activate</Button>
	</div>
</form>

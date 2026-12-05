<script lang="ts">
	import { enhance, type SubmitFunction } from '$app/forms';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$app/env/public';
	import Button from '#lib/components/core/Button.svelte';
	import FormInput from '#lib/components/core/FormInput.svelte';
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
</script>

<svelte:head>
	<title>Resend Activation Email - 1.9 GDPS</title>
	<meta name="og:site_name" content="1.9 GDPS" />
	<meta name="og:title" content="Resend Activation Email" />
</svelte:head>

<Title>Resend Activation</Title>

<form method="POST" use:enhance={resetCaptchaOnSubmit}>
	{#if form?.error}
		<p>{form.error}</p>
	{:else if form?.success}
		<p>
			Success, check your email to continue. If you don't receive an email after 15 minutes, try
			again
		</p>
	{/if}

	<FormInput type="email" label="Email" name="email" value={form?.email ?? ''} required />

	{#if PUBLIC_TURNSTILE_SITE_KEY}
		<Turnstile siteKey={PUBLIC_TURNSTILE_SITE_KEY} action="reset" bind:reset={resetTurnstile} />
	{:else}
		<input type="hidden" name="cf-turnstile-response" value="dummy" />
	{/if}

	<div>
		<Button type="submit">Get Activation Email</Button>
	</div>
</form>

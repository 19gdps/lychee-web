<script lang="ts">
	// copied from the original TOC plugin's Toc.svelte

	import { getContext, type Snippet } from 'svelte';
	import type { PluginDataContext } from 'mdsvex/compile';
	import { toc_tree, type TocHeading, type TocNode } from '@mdsvex/plugin-toc';
	import UL from './UL.svelte';
	import LI from './LI.svelte';
	import A from './A.svelte';

	interface Props {
		min_depth?: number | string;
		max_depth?: number | string;
		label?: Snippet;
	}

	const { min_depth = 1, max_depth = 6, label, ...rest }: Props = $props();

	const id = $props.id();
	const data = getContext<PluginDataContext | undefined>(Symbol.for('mdsvex.plugin_data'));

	const tree = $derived.by(() => {
		const all: TocHeading[] = data?.current?.toc?.headings ?? [];
		const min = Number(min_depth);
		const max = Number(max_depth);
		return toc_tree(all.filter((h) => h.depth >= min && h.depth <= max));
	});
</script>

{#snippet list(nodes: TocNode[])}
	<UL>
		{#each nodes as node (node)}
			<LI>
				<A href="#{node.id}">{node.text}</A>
				{#if node.children.length > 0}{@render list(node.children)}{/if}
			</LI>
		{/each}
	</UL>
{/snippet}

{#if tree.length > 0}
	<nav aria-labelledby={label ? `${id}-label` : undefined} {...rest}>
		{#if label}<p id="{id}-label">{@render label()}</p>{/if}
		{@render list(tree)}
	</nav>
{/if}

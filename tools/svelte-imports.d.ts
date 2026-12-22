// svelte-check removes Svelte's wildcard declaration. Restore it for
// plain TypeScript only; the mapper checks actual components instead.
declare module '*.svelte' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}

<script lang="ts">
	import { page } from "$app/stores";
	import { derived } from "svelte/store";
	import * as Breadcrumb from "$lib/components/ui/breadcrumb/index.js";
	import { Separator } from "$lib/components/ui/separator/index.js";
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import * as Sidebar from "$lib/components/ui/sidebar/index.js";

	let { children, data } = $props();
	let user = data.user;

	const segments = derived(page, ($page) => {
		return $page.url.pathname
			.split("/")
			.filter(Boolean)
	});
</script>

<Sidebar.Provider>
	<AppSidebar user={user} />
	<Sidebar.Inset>
		<header
			class="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear"
		>
			<div class="flex items-center gap-2 px-4">
				<Sidebar.Trigger class="-ml-1" />
				<Separator
					orientation="vertical"
					class="mr-2 data-[orientation=vertical]:h-4"
				/>

				<Breadcrumb.Root>
					<Breadcrumb.List>
						{#each $segments as segment, i}
							<Breadcrumb.Item class="capitalize text-md font-bold">
								{#if i < $segments.length - 1}
									<Breadcrumb.Link
										href={"/" + $segments.slice(0, i + 1).join("/")}
									>
										{segment}
									</Breadcrumb.Link>
								{:else}
									<Breadcrumb.Page>{segment}</Breadcrumb.Page>
								{/if}
							</Breadcrumb.Item>
							{#if i < $segments.length - 1}
								<Breadcrumb.Separator />
							{/if}
						{/each}
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		</header>

		<div class="flex flex-1 flex-col gap-4 p-4 pt-0">
			{@render children?.()}
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>

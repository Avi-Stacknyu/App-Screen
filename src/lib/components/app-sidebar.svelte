<script lang="ts" module>
	import AudioWaveformIcon from "@lucide/svelte/icons/audio-waveform";
	import BookOpenIcon from "@lucide/svelte/icons/book-open";
	import BotIcon from "@lucide/svelte/icons/bot";
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import CommandIcon from "@lucide/svelte/icons/command";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import MapIcon from "@lucide/svelte/icons/map";
	import Settings2Icon from "@lucide/svelte/icons/settings-2";
	import SquareTerminalIcon from "@lucide/svelte/icons/square-terminal";
	import UserIcon from "@lucide/svelte/icons/user";

	// This is sample data.
	const data = {
		teams: [
			{
				name: "Acme Inc",
				logo: GalleryVerticalEndIcon,
				plan: "Enterprise",
			},
			{
				name: "Acme Corp.",
				logo: AudioWaveformIcon,
				plan: "Startup",
			},
			{
				name: "Evil Corp.",
				logo: CommandIcon,
				plan: "Free",
			},
		],
		navMain: [
			{
				title: "Users",
				url: "#",
				icon: UserIcon,
				isActive: true,
				items: [
					{
						title: "List of Users",
						url: "/users",
					},
				],
			},
		],

		// projects: [
		// 	{
		// 		name: "Design Engineering",
		// 		url: "#",
		// 		icon: FrameIcon,
		// 	},
		// 	{
		// 		name: "Sales & Marketing",
		// 		url: "#",
		// 		icon: ChartPieIcon,
		// 	},
		// 	{
		// 		name: "Travel",
		// 		url: "#",
		// 		icon: MapIcon,
		// 	},
		// ],
	};
</script>

<script lang="ts">
    import NavMain from "./nav-main.svelte";
    import NavUser from "./nav-user.svelte";
    import TeamSwitcher from "./team-switcher.svelte";
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";
    import type { ComponentProps } from "svelte";

    let { 
        user,
        collapsible = "icon",
        ...restProps 
    } = $props<ComponentProps<typeof Sidebar.Root> & { user: any }>();
</script>


<Sidebar.Root {collapsible} {...restProps}>
	<Sidebar.Header>
		<TeamSwitcher teams={data.teams} />
	</Sidebar.Header>
	<Sidebar.Content>
		<NavMain items={data.navMain} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<NavUser user={user} />
	</Sidebar.Footer>
	<Sidebar.Rail />
</Sidebar.Root>

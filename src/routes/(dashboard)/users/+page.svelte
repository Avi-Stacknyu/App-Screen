<script lang="ts">
    import Input from "$lib/components/ui/input/input.svelte";
    import * as Table from "$lib/components/ui/table/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";
    import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
    import { Badge } from "$lib/components/ui/badge/index.js";
    import * as Dialog from "$lib/components/ui/dialog";
    import * as Select from "$lib/components/ui/select/index.js";
    import Trash_2 from "@lucide/svelte/icons/trash-2";
    import Pen from "@lucide/svelte/icons/pen";
    import Loader2 from "@lucide/svelte/icons/loader-2";
    import { goto } from "$app/navigation";

    let name = $state("");
    let email = $state("");
    let role = $state("");

    let { data } = $props();


    let users = $derived(data.users);
    let search = $derived(data.search);
    let selectedRole = $derived(data.role);
    let currentPage = $derived(data.currentPage);
    let totalPages = $derived(data.totalPages);
    let isSearching = $state(false);

    function roleColor(role: string) {
        switch (role) {
            case "Traveller":
                return "bg-blue-100 text-blue-700";
            case "Provider":
                return "bg-purple-100 text-purple-700";
            default:
                return "bg-muted text-muted-foreground";
        }
    }

    let pageSize = 5;
    let editUser = $state<any | null>(null);
    let isEditDialogOpen = $state(false);

    function openEditDialog(user: any) {
        editUser = { ...user };
        isEditDialogOpen = true;
    }
    async function applyFilters() {
        isSearching = true;
        await goto(
            `?search=${encodeURIComponent(search)}&role=${encodeURIComponent(
                selectedRole,
            )}&page=1`,
        );
        isSearching = false;
    }

    function prevPage() {
        if (currentPage > 1) {
            goto(
                `?search=${encodeURIComponent(search)}&role=${encodeURIComponent(
                    selectedRole,
                )}&page=${currentPage - 1}`,
            );
        }
    }

    function nextPage() {
        if (currentPage < totalPages) {
            goto(
                `?search=${encodeURIComponent(search)}&role=${encodeURIComponent(
                    selectedRole,
                )}&page=${currentPage + 1}`,
            );
        }
    }
</script>

<div class="min-h-screen p-6 bg-muted/10">
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
            <Input
                class="w-96"
                placeholder="Search users..."
                bind:value={search}
                onkeydown={(e) => {
                    if (e.key === "Enter") {
                        applyFilters();
                    }
                }}
            />

            <Button
                class="bg-blue-600 hover:bg-blue-700 cursor-pointer"
                onclick={applyFilters}
            >
                {#if isSearching}
                    <!-- <Loader2 class="ml-2 h-4 w-4 animate-spin" /> -->
                    Searching...
                {:else}
                    Search
                {/if}
            </Button>
        </div>

        <div class="flex items-center gap-4">
            <!-- Add Dialog -->
            <Dialog.Root>
                <Dialog.Trigger asChild>
                    <Button
                        class="bg-blue-600 hover:bg-blue-700 hover:cursor-pointer"
                    >
                        Add New User
                    </Button>
                </Dialog.Trigger>

                <Dialog.Content class="sm:max-w-[425px]">
                    <Dialog.Header>
                        <Dialog.Title>Add New User</Dialog.Title>
                        <Dialog.Description>
                            Fill in the details below to create a new user.
                        </Dialog.Description>
                    </Dialog.Header>

                    <form method="post">
                        <div class="grid gap-4 py-4">
                            <div class="grid grid-cols-4 items-center gap-4">
                                <label for="name" class="text-center"
                                    >Name</label
                                >
                                <Input
                                    id="name"
                                    name="name"
                                    bind:value={name}
                                    class="col-span-3"
                                />
                            </div>
                            <div class="grid grid-cols-4 items-center gap-4">
                                <label for="email" class="text-center"
                                    >Email</label
                                >
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    bind:value={email}
                                    class="col-span-3"
                                />
                            </div>
                            <div class="grid grid-cols-4 items-center gap-4">
                                <label for="role" class="text-center"
                                    >Role</label
                                >
                                <div class="col-span-3">
                                    <div class="col-span-3">
                                        <Select.Root
                                            bind:value={role}
                                            name="role"
                                            class="col-span-3"
                                        >
                                            <Select.Trigger
                                                id="role"
                                                class="w-full flex justify-between"
                                            >
                                                <span>
                                                    {role
                                                        ? role
                                                        : "Select a role"}
                                                </span>
                                            </Select.Trigger>

                                            <Select.Content>
                                                <Select.Group>
                                                    <Select.Label
                                                        >Roles</Select.Label
                                                    >

                                                    <Select.Item
                                                        value="Traveller"
                                                        >Traveller</Select.Item
                                                    >
                                                    <Select.Item
                                                        value="Provider"
                                                        >Provider</Select.Item
                                                    >
                                                </Select.Group>
                                            </Select.Content>
                                        </Select.Root>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Dialog.Footer>
                            <Button
                                type="submit"
                                formaction="?/create"
                                class="bg-blue-600 hover:bg-blue-700 hover:cursor-pointer"
                                >Save</Button
                            >
                        </Dialog.Footer>
                    </form>
                </Dialog.Content>
            </Dialog.Root>

            <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                    <Button variant="outline" class="flex items-center gap-2">
                        {selectedRole === "All"
                            ? "Filter by Role"
                            : selectedRole}
                    </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content class="w-40">
                    <DropdownMenu.Item
                        onclick={() => {
                            selectedRole = "All";
                            applyFilters();
                        }}>All</DropdownMenu.Item
                    >
                    <DropdownMenu.Item
                        onclick={() => {
                            selectedRole = "Traveller";
                            applyFilters();
                        }}>Traveller</DropdownMenu.Item
                    >
                    <DropdownMenu.Item
                        onclick={() => {
                            selectedRole = "Provider";
                            applyFilters();
                        }}>Provider</DropdownMenu.Item
                    >
                </DropdownMenu.Content>
            </DropdownMenu.Root>
        </div>
    </div>

    <!-- Edit dialog -->
    <Dialog.Root bind:open={isEditDialogOpen}>
        <Dialog.Content class="sm:max-w-[425px]">
            <Dialog.Header>
                <Dialog.Title>Edit User</Dialog.Title>
                <Dialog.Description>
                    Update the details for this user.
                </Dialog.Description>
            </Dialog.Header>

            {#if editUser}
                <form method="post" action="?/update">
                    <input type="hidden" name="id" value={editUser.id} />

                    <div class="grid gap-4 py-4">
                        <div class="grid grid-cols-4 items-center gap-4">
                            <label for="name" class="text-center">Name</label>
                            <Input
                                id="name"
                                name="name"
                                bind:value={editUser.name}
                                class="col-span-3"
                            />
                        </div>

                        <div class="grid grid-cols-4 items-center gap-4">
                            <label for="role" class="text-center">Role</label>
                            <div class="col-span-3">
                                <Select.Root
                                    bind:value={editUser.role}
                                    name="role"
                                    class="w-full"
                                >
                                    <Select.Trigger
                                        class="w-full flex justify-between"
                                    >
                                        {editUser.role || "Select a role"}
                                    </Select.Trigger>

                                    <Select.Content>
                                        <Select.Group>
                                            <Select.Label>Roles</Select.Label>
                                            <Select.Item value="Traveller"
                                                >Traveller</Select.Item
                                            >
                                            <Select.Item value="Provider"
                                                >Provider</Select.Item
                                            >
                                        </Select.Group>
                                    </Select.Content>
                                </Select.Root>
                            </div>
                        </div>
                    </div>

                    <Dialog.Footer>
                        <Button
                            type="submit"
                            formaction="?/update"
                            class="bg-blue-600 hover:bg-blue-700"
                        >
                            Save Changes
                        </Button>
                    </Dialog.Footer>
                </form>
            {/if}
        </Dialog.Content>
    </Dialog.Root>

    <!-- Users Table -->
    <div class="rounded-xl border bg-background shadow-md overflow-hidden">
        <div class="overflow-x-auto">
            <Table.Root>
                <Table.Header class="bg-muted/50 sticky top-0 z-10">
                    <Table.Row>
                        <Table.Head>Sr. No</Table.Head>
                        <Table.Head>ID</Table.Head>
                        <Table.Head>Name</Table.Head>
                        <Table.Head>Email</Table.Head>
                        <Table.Head>Role</Table.Head>
                        <Table.Head class="w-[96px] text-right"
                            >Actions</Table.Head
                        >
                    </Table.Row>
                </Table.Header>

                <Table.Body>
                    {#if users.length > 0}
                        {#each users as user, i (user.id)}
                            <Table.Row
                                class={`transition-colors ${
                                    i % 2 === 0 ? "bg-white" : "bg-muted/20"
                                } hover:bg-muted/40`}
                            >
                                <Table.Cell>
                                    {(currentPage - 1) * pageSize + i + 1}
                                </Table.Cell>

                                <Table.Cell class="font-medium"
                                    >{user.id}</Table.Cell
                                >
                                <Table.Cell>{user.name}</Table.Cell>
                                <Table.Cell class="text-muted-foreground"
                                    >{user.email}</Table.Cell
                                >
                                <Table.Cell>
                                    <Badge class={roleColor(user.role)}
                                        >{user.role || "N/A"}</Badge
                                    >
                                </Table.Cell>

                                <Table.Cell class="text-right">
                                    <DropdownMenu.Root>
                                        <DropdownMenu.Trigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                class="h-8 w-8 p-0"
                                            >
                                                <MoreHorizontal
                                                    class="size-4"
                                                />
                                            </Button>
                                        </DropdownMenu.Trigger>

                                        <DropdownMenu.Content
                                            align="end"
                                            class="w-40"
                                        >
                                            <!-- svelte-ignore event_directive_deprecated -->
                                            <form method="post">
                                                <input
                                                    type="hidden"
                                                    name="id"
                                                    value={user.id}
                                                />
                                                <DropdownMenu.Item
                                                    onclick={() =>
                                                        openEditDialog(user)}
                                                    class="w-full flex items-center gap-2"
                                                >
                                                    <Pen />
                                                    Edit
                                                </DropdownMenu.Item>
                                            </form>

                                            <DropdownMenu.Separator />
                                            <form method="post">
                                                <input
                                                    type="hidden"
                                                    name="id"
                                                    value={user.id}
                                                />
                                                <DropdownMenu.Item
                                                    class="text-red-600 w-full flex items-center gap-2"
                                                >
                                                    <button
                                                        formaction="?/delete"
                                                        class="flex items-center gap-2"
                                                    >
                                                        <Trash_2
                                                            class="text-red-600"
                                                        />
                                                        Delete
                                                    </button>
                                                </DropdownMenu.Item>
                                            </form>
                                        </DropdownMenu.Content>
                                    </DropdownMenu.Root>
                                </Table.Cell>
                            </Table.Row>
                        {/each}
                    {:else}
                        <Table.Row>
                            <Table.Cell
                                colspan={5}
                                class="text-center py-6 text-muted-foreground"
                            >
                                No users found
                            </Table.Cell>
                        </Table.Row>
                    {/if}
                </Table.Body>
            </Table.Root>
        </div>

        <div class="flex items-center justify-between p-4 border-t bg-muted/30">
            <span class="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
            </span>
            <div class="flex gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onclick={prevPage}
                    disabled={currentPage === 1}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onclick={nextPage}
                    disabled={currentPage === totalPages}
                >
                    Next
                </Button>
            </div>
        </div>
    </div>
</div>

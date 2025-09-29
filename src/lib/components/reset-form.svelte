<script lang="ts">
    import { Button } from "$lib/components/ui/button/index.js";
    import * as Card from "$lib/components/ui/card/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { cn } from "$lib/utils.js";
    import { enhance } from "$app/forms";
    import { page } from "$app/stores";

    let { class: className, ...restProps } = $props();

    const id = $props.id();
    const token = $page.url.searchParams.get("token") ?? "";
</script>

<div class={cn("flex flex-col gap-6", className)} {...restProps}>
    <Card.Root>
        <Card.Header class="text-center">
            <Card.Title class="text-xl">Reset Password</Card.Title>
            <Card.Description class="font-semibold"
                >Reset your Admin Password</Card.Description
            >
        </Card.Header>
        <Card.Content>
            <form method="POST">
                <div class="grid gap-6">
                           <input type="hidden" name="token" value={token} />
                    <div class="grid gap-3">
                        <Label for="newPassword-{id}">New Password</Label>
                        <Input
                            id="password-{id}"
                            type="password"
                            name="newPassword"
                            placeholder="Enter your new password"
                            required
                        />
                    </div>
                    <div class="grid gap-3">
                        <Label for="newPassword-{id}">New Password</Label>
                        <Input
                            id="confirmPassword-{id}"
                            type="password"
                            name="ConfirmPassword"
                            placeholder="Confirm your new password"
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        formaction="?/reset"
                        class="w-full bg-blue-600 hover:bg-blue-700 hover:cursor-pointer"
                        >Reset Password</Button
                    >
                </div>
            </form>
        </Card.Content>
    </Card.Root>
    <div class="text-center text-xs text-primary space-y-1">
        <p>
            By signing in, you agree to our{" "}
            <button
                class="text-blue-600 hover:text-blue-600/80 hover:cursor-pointer underline underline-offset-4"
            >
                Terms of Service
            </button>{" "}
            and{" "}
            <button
                class="text-blue-600 hover:text-blue-600/80 hover:cursor-pointer underline underline-offset-4"
            >
                Privacy Policy
            </button>
        </p>
    </div>
</div>

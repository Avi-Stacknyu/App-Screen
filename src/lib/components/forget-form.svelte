<script lang="ts">
    import { Button } from "$lib/components/ui/button/index.js";
    import * as Card from "$lib/components/ui/card/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { cn } from "$lib/utils.js";
  

    let { class: className, form, ...restProps } = $props();

    const id = $props.id();
</script>

<div class={cn("flex flex-col gap-6", className)} {...restProps}>
    <Card.Root>
        <Card.Header class="text-center">
            <Card.Title class="text-xl">Forget Password</Card.Title>
            <Card.Description class="font-semibold"
                >Send Reset password link to your Admin Email</Card.Description
            >
        </Card.Header>
        <Card.Content>
            <form method="POST">
                <div class="grid gap-6">
                    <div class="grid gap-3">
                        <Label for="email-{id}">Email</Label>
                        <Input
                            id="email-{id}"
                            name="email"
                            type="email"
                            placeholder="Enter your Email"
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        formaction="?/request"
                        class="w-full bg-blue-600 hover:bg-blue-700 hover:cursor-pointer"
                        >Send Reset Link</Button
                    >
                </div>

                {#if form?.error}
                    <p class="mt-4 text-sm text-red-600">{form.error}</p>
                {/if}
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

import { fail, redirect, type Actions } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    if (locals.user) {
        throw redirect(303, '/');
    }
    return {};
};

export const actions: Actions = {
    reset: async ({ request, locals }) => {
        const formdata = await request.formData();
        const newPassword = formdata.get("newPassword") as string;
        const confirmPassword = formdata.get("ConfirmPassword") as string;
        const token = formdata.get("token") as string;

        if (!token || !newPassword || !confirmPassword) {
            return fail(400, {
                error: "All fields are required",
                values: { newPassword, confirmPassword }
            });
        }

        if (newPassword !== confirmPassword) {
            return fail(400, { error: "Passwords do not match" });
        }

        try {
            const data = await locals.pb
                .collection("users")
                .confirmPasswordReset(token, newPassword, confirmPassword);

            console.log("Password reset data:", data);
            return { success: "Password has been reset successfully." };
        } catch (err: any) {
            console.error("Error resetting password:", err);
            return fail(400, { error: err?.message || "Failed to reset password" });
        }
    }
};

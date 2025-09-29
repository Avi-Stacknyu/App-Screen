import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from './$types';
import { superValidate } from "sveltekit-superforms/server";
import { loginSchema } from "$lib/schema/login";
import { zod } from "sveltekit-superforms/adapters";

export const load: PageServerLoad = async ({ locals }) => {
    if (locals.user) {
        throw redirect(303, '/');
    }
    return {};
};

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const form = await superValidate(request, zod(loginSchema));

        if (!form.valid) {
            return fail(400, { form });
        }

        const { email, password } = form.data;

        try {
            if (!locals.pb) throw new Error('PocketBase is not initialized');

            const authData = await locals.pb
                .collection('users')
                .authWithPassword(email, password);

            if (authData.record.role !== 'Admin') {
                locals.pb.authStore.clear();
                console.warn(`Unauthorized login attempt for user: ${email}`);
                return fail(403, { error: 'Only Admins can login' });
            }

            throw redirect(303, '/');
        } catch (err: any) {

            if (err?.status && err.status >= 300 && err.status < 400) {
                throw err;
            }

            console.error('Login error:', err);
            return fail(400, { error: err.message || 'Login failed' });
        }
    }
};

import type { Actions, PageServerLoad } from "./$types";
import { getPocketBase } from "$lib/pocketbase.server";
import { fail } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms/server";
import { zod } from 'sveltekit-superforms/adapters';
import { userCreateSchema, userUpdateSchema, userDeleteSchema } from "$lib/schema/user";

function escapeFilterString(str: string) {
    return str.replace(/"/g, '\\"');
}

export const load: PageServerLoad = async (event) => {
    const pb = await getPocketBase(event);
    const search = event.url.searchParams.get("search") || "";
    const role = event.url.searchParams.get("role") || "All";
    const page = parseInt(event.url.searchParams.get("page") || "1", 10);
    const perPage = 5;

    let filter = `role != "Admin"`;

    if (search) {
        const safeSearch = escapeFilterString(search);
        filter += ` && (name~"${safeSearch}" || email~"${safeSearch}")`;
    }

    if (role !== "All") {
        filter += ` && role="${role}"`;
    }

    const result = await pb.collection("users").getList(page, perPage, {
        filter,
        sort: "-created",
    });

    return {
        users: result.items,
        totalPages: result.totalPages,
        currentPage: result.page,
        search,
        role,
    };
};



export const actions: Actions = {

   create: async (event) => {
        const pb = await getPocketBase(event);
        const form = await superValidate(event.request, zod(userCreateSchema));

        if (!form.valid) {
            return fail(400, { form });
        }

        try {
            const password = Math.random().toString(36).slice(-10);

            await pb.collection("users").create({
                ...form.data,
                password,
                passwordConfirm: password,
                emailVisibility: true
            });

            return { form, success: true, message: "User created successfully" };
        } catch (error) {
            console.error("Error creating user:", error);
            return fail(500, { form, error: "Failed to create user" });
        }
    },

    delete: async (event) => {
        const pb = await getPocketBase(event);
        const form = await superValidate(event.request, zod(userDeleteSchema));
        console.log(form);


        if (!form.valid) {
            return fail(400, { form });
        }

        try {
            await pb.collection("users").delete(form?.data?.id);
            return { form, success: true, message: "User deleted successfully" };
        } catch (error) {
            console.error("Delete failed:", error);
            return fail(500, { form, error: "Failed to delete user" });
        }
    },

    update: async (event) => {
        const pb = await getPocketBase(event);
        const form = await superValidate(event.request, zod(userUpdateSchema));

        if (!form.valid) {
            return fail(400, { form });
        }

        try {
            await pb.collection("users").update(form?.data?.id, {
                name: form.data.name,
                role: form.data.role
            });

            return { form, success: true, message: "User updated successfully" };
        } catch (error) {
            console.error("Update failed:", error);
            return fail(500, { form, error: "Failed to update user" });
        }
    },

};

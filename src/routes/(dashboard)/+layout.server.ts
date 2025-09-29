import { getPocketBase } from "$lib/pocketbase.server";
import { redirect } from "@sveltejs/kit";

export const load = async (event) => {
    const { locals } = event;

    if (!locals.user) {
        throw redirect(303, '/adminlogin');
    }

    const user = locals.user;
    const pb = await getPocketBase(event);
    let avatarUrl = null;

    if (user?.avatar) {
        avatarUrl = pb.files.getURL(user, user.avatar);
    }

    return {
        user:
        {
            name: user.name,
            email: user.email,
            avatar: avatarUrl,
        }

    };
};

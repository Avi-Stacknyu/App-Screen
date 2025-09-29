import { getPocketBase } from "$lib/pocketbase.server";
import { type RequestHandler, json } from "@sveltejs/kit";

export const POST: RequestHandler = async (event) => {
    const pb = await getPocketBase(event);


    pb.authStore.clear();

    event.cookies.delete('pb_auth', { path: '/' });

    return json({ success: true, message: 'Logged out successfully' });
}
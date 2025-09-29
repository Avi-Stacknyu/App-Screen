import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    if (locals.user) {
        throw redirect(303, '/');
    }
    return {};
};

export const actions: Actions = {
  request: async ({request, locals}) => {
    const data = await request.formData();
    const email = data.get('email') as string;

    if(!email){
        return fail (400, {error: 'Email is Required'});
    }

    try {
        const user = await locals.pb.collection('users').requestPasswordReset(email);
        console.log("Password reset email sent: ", user);
        return {success: true};
    } catch (error) {
        console.error("Password reset Error: ", error);
        return fail(400, {error: error || "Failed to send reset password link."});
        
    }
  }
};
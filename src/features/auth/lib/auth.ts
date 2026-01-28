// this should include login with oauth
// this should include login with email otp
import supabase from "@/lib/supabase";
import type { Providers } from "../types/auth-types";

async function signInWithOAuth(provider: Providers) {
	const { data, error } = await supabase.auth.signInWithOAuth({
		provider,
		options: {
			skipBrowserRedirect: true,
		},
	});

	// TODO: need to setup a server now to listen to deeplinks from the frontend and finish with PCKE
}

async function signInWithEmailOTP() {
	// await supabase.auth.signInWithOtp()
}

async function signOut() {
	await supabase.auth.signOut();
}

export { signInWithOAuth, signOut };

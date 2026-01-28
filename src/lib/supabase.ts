import { createClient } from "@supabase/supabase-js";
import { env } from "@/config/env";

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
	auth: {
		persistSession: true,
		storageKey: env.APP_NAME,
		storage: window.localStorage,
		flowType: "pkce",
	},
});

export default supabase;

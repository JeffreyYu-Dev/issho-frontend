import { z } from "zod";

const createEnv = () => {
	const envSchema = z.object({
		SUPABASE_URL: z.string().min(1),
		SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
		APP_NAME: z.string().min(1),
	});

	const { success, data } = envSchema.safeParse({
		SUPABASE_URL: process.env.SUPABASE_URL,
		SUPABASE_PUBLISHABLE_KEY: process.env.SUPABASE_PUBLISHABLE_KEY,
		APP_NAME: process.env.APP_NAME,
	});

	if (!success) throw Error("Invalid env");

	return data ?? {};
};

export const env = createEnv();

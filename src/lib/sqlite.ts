import Database from "@tauri-apps/plugin-sql";
import { env } from "@/config/env";

// TODO: must do migrations, permissions and something else i forgot
const sqlite = await Database.load(`sqlite:${env.APP_NAME}.db`);

export { sqlite };

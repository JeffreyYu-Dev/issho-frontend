import { createFileRoute, Link } from "@tanstack/react-router";
import { LoginForm } from "@/features/auth/components/login-form";
import {
  onOpenUrl,
  getCurrent as getCurrentDeepLinkUrls,
} from "@tauri-apps/plugin-deep-link";

import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Component,
});

const handleUrl = (url: string) => {
  try {
    const urlObject = new URL(url);
    console.error("urlObject:", urlObject);

    switch (urlObject.pathname) {
      case "oauth_callback": {
        const code = urlObject.searchParams.get("code");
        const provider = urlObject.searchParams.get("provider");

        console.log("THIS IS THE CODE", code);
        break;
      }

      default:
        console.log("Unhandled deep link path:", urlObject.pathname);
    }
  } catch (err) {
    console.error("Failed to parse URL:", err);
  }
};

function Component() {
  useEffect(() => {
    getCurrentDeepLinkUrls()
      .then((urls) => {
        if (urls && urls.length > 0) {
          handleUrl(urls[0]);
        }
      })
      .catch((err) => console.error("Failed to get initial URLs:", err));

    const unlisten = onOpenUrl((urls) => handleUrl(urls[0]));

    return () => {
      unlisten.then((fn) => fn());
    };
  }, []);

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm onSuccess={() => console.log("success!")} />
        {/* FIXME: temporary */}

        <Link to="/home">test</Link>
      </div>
    </div>
  );
}

export default Component;

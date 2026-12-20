import { sveltekit } from "@sveltejs/kit/vite";
import adapter from "@sveltejs/adapter-node";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      // SvelteKit's origin check refuses Slack's slash command, a form post
      // with no Origin header. The same check is in src/hooks.server.ts for
      // every route but that one, so SvelteKit's own check is switched off.
      csrf: { trustedOrigins: ["*"] },
    }),
  ],
  server: {
    // Allow ngrok to forward requests without host blocking
    allowedHosts: true,
  },
});

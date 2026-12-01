import index from "../pages/index.html";
import mailbox from "../pages/mailbox.html";

import { messages } from "../src/messages";
import { meow } from "../src/meow";

export default {
  /**
   * @param {Request} request
   * @param {any} env
   * @returns
   */
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname;

    let content;

    switch (pathname) {
      case "/":
        content = index;
        break;
      case "/mailbox":
        content = mailbox;
        break;
      case "/functions/messages":
        return messages(request, env);
      case "/functions/meow":
        return meow(request, env);
    }

    if (content) {
      let meows;

      try {
        const result = await env.DB.prepare(
          `
            SELECT value
            FROM kv_store
            WHERE key = 'meows'
          `,
        ).first();

        meows = result.value;
      } catch (err) {
        meows = "Unsure, try reloading the page";
      } finally {
        content = content.replace("{meows}", meows);
      }

      return new Response(content, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    return env.ASSETS.fetch(request);
  },
};

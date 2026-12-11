import messagesRoute from "./api/messages";
import meowRoute from "./api/meow";

import layoutPage from "../pages/layout.html";
import notFoundPage from "../pages/404.html";

import indexPage from "../pages/index.html";
import aboutPage from "../pages/about.html";
import sitemapPage from "../pages/sitemap.html";
import yuiPage from "../pages/yui.html";
import schemePage from "../pages/scheme.html";
import bouncePage from "../pages/bounce.html";

import mailboxPage from "../pages/mailbox.html";

export default {
  /**
   * @param {Request} request
   * @param {any} env
   */
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname;

    let pageContent;

    switch (pathname) {
      case "/":
        pageContent = indexPage;
        break;
      case "/about":
        pageContent = aboutPage;
        break;
      case "/map":
        pageContent = sitemapPage;
        break;
      case "/yui":
        pageContent = yuiPage;
        break;
      case "/scheme":
        pageContent = schemePage;
        break;
      case "/bounce":
        pageContent = bouncePage;
        break;
      case "/mailbox":
        pageContent = mailboxPage;
        break;
      case "/api/messages":
        return messagesRoute(request, env);
      case "/api/meow":
        return meowRoute(request, env);
      default:
        pageContent = notFoundPage;
        break;
    }

    if (pageContent) {
      if (["/"].includes(pathname)) {
        try {
          await env.DB.batch([
            env.DB.prepare(
              `
                CREATE TABLE IF NOT EXISTS kv_store (
                  key TEXT PRIMARY KEY,
                  value TEXT
                );
              `,
            ),
            env.DB.prepare(
              `
                INSERT OR IGNORE INTO kv_store (key, value)
                VALUES ('meows', '0')
              `,
            ),
          ]);
        } catch {
          return Response.json(
            { error: "Internal Server Error" },
            { status: 500 },
          );
        }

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
          pageContent = pageContent.replace("{meows}", meows);
        }
      }

      /** @type {Object<string, string>} */
      const pageList = {
        "/": "index",
        "/about": "about",
        "/map": "map",
        "/yui": "yui",
        "/scheme": "scheme",
        "/bounce": "bounce",
      };
      const currentPage = pageList[pathname];

      let layoutContent = layoutPage;
      layoutContent = layoutContent.replace(
        /\{header-classes-(\w+)\}/g,
        (_, name) => (name === currentPage ? "current" : ""),
      );

      const content = layoutContent.replace("{body}", pageContent);
      return new Response(content, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

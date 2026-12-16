import { listLinks, resolveLink, type KVNamespace } from "./links";
import { renderLandingPage, renderNotFoundPage, renderProjectPage } from "./page";
import { projects } from "./projects";

interface Env {
  LINKS: KVNamespace;
}

function decodeSlug(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, "");
  try {
    return decodeURIComponent(trimmed);
  } catch {
    return trimmed;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const { pathname, origin } = new URL(request.url);
    const slug = decodeSlug(pathname);

    const project = projects.find(item => slug === `projects/${item.slug}`);
    if (!slug || project) {
      const html = project
        ? renderProjectPage(project, origin)
        : renderLandingPage(await listLinks(env.LINKS));
      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=300",
        },
      });
    }

    const destination = await resolveLink(env.LINKS, slug);
    if (destination) {
      return Response.redirect(destination, 302);
    }

    return new Response(renderNotFoundPage(), {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  },
};

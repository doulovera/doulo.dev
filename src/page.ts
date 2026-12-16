import { projects, type Image, type Post, type Project, type Video } from "./projects";
import { ICONS, type DockLink } from "./links";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return ch;
    }
  });
}

function renderDockItem(link: DockLink): string {
  const label = escapeHtml(link.label);
  const href = escapeHtml(link.href);
  const style = [
    `--icon-bg:${link.iconBg}`,
    `--icon-color:${link.iconColor}`,
    `--icon-scale:${link.iconScale ?? "54%"}`,
  ].join(";");

  return `
          <li class="dock-item" data-dock-item>
            <a
              class="dock-link"
              href="${href}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${label}"
              style="${style}"
            >
              <span class="dock-tooltip" aria-hidden="true">${label}</span>
              <span class="dock-icon" aria-hidden="true">${link.icon}</span>
              <span class="dock-indicator" aria-hidden="true"></span>
            </a>
          </li>`;
}

export function renderLandingPage(links: DockLink[]): string {
  const dockMarkup =
    links.length > 0
      ? `
      <nav class="dock-region" aria-label="Links">
        <div class="dock" data-dock>
          <div class="dock-shelf" aria-hidden="true"></div>
          <ul class="dock-list" role="list">${links.map(renderDockItem).join("")}
          </ul>
        </div>
      </nav>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Douglas Lovera — Software Developer &amp; Engineering</title>
  <meta name="description" content="Douglas Lovera — Software Developer &amp; Engineering." />
  <meta name="theme-color" content="#000000" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/main.css" />
  <script type="module" src="/assets/dock.js"></script>
  <link rel="stylesheet" href="/assets/projects.css" />
</head>
<body>
  <div class="stage">
    <div class="ambient" aria-hidden="true"></div>

    <div class="intro">
      <main class="hero">
        <p class="hero-name">Douglas Lovera</p>
        <h1 class="hero-role">Software Developer<br />&amp; Engineering</h1>
      </main>
      ${dockMarkup}
    </div>
    <section class="projects" id="showcase" aria-labelledby="showcase-heading">
      <h2 id="showcase-heading">Showcase</h2>
      <div class="collection">${projects.map(project => `
        <a class="entry ${project.id}" href="/projects/${project.slug}">
          <span class="thumb${project.framed ? " framed" : ""}"><img src="/assets/${project.id}.jpg" alt="" width="680" height="400" loading="lazy" /></span>
          <span class="caption">
            <strong>${escapeHtml(project.name)}</strong>
            <span>${escapeHtml(project.summary)}</span>
          </span>
          <span class="arrow" aria-hidden="true">↗</span>
        </a>`).join("")}
      </div>
    </section>
  </div>
</body>
</html>`;
}

export function renderNotFoundPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Not Found — Douglas Lovera</title>
  <meta name="theme-color" content="#000000" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/main.css" />
</head>
<body>
  <div class="stage">
    <div class="ambient" aria-hidden="true"></div>

    <main class="hero">
      <p class="hero-name">404</p>
      <h1 class="hero-role">Link not found</h1>
      <a class="back-pill" href="/">Return home</a>
    </main>
  </div>
</body>
</html>`;
}

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

const BADGE_COLORS = { blue: "#1d9bf0", gold: "#e2b719" };

function badge(color: "blue" | "gold"): string {
  const fill = BADGE_COLORS[color];
  const label = color === "gold" ? "Verified organization" : "Verified account";
  return `<svg class="verified" viewBox="0 0 24 24" role="img" aria-label="${label}"><g fill="${fill}"><rect x="4" y="4" width="16" height="16" rx="4.5"/><rect x="4" y="4" width="16" height="16" rx="4.5" transform="rotate(45 12 12)"/></g><path d="m8.2 12.3 2.6 2.6 5-5.4" fill="none" stroke="${color === "gold" ? "#3a2c00" : "#fff"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

const ratio = (media: Video | Image) => `${media.width} / ${media.height}`;

function renderVideo(project: Project): string {
  const { video, mobileVideo } = project;
  const style = `--ratio: ${ratio(video)}${mobileVideo ? `; --ratio-mobile: ${ratio(mobileVideo)}` : ""}`;
  return `<div class="hero-media${project.framed ? " framed" : ""}">
        <video class="hero-video" controls autoplay muted loop playsinline preload="metadata"
          poster="${escapeHtml(video.poster)}" ${mobileVideo ? `data-mobile-poster="${escapeHtml(mobileVideo.poster)}"` : ""}
          style="${style}" aria-label="${escapeHtml(project.name)} walkthrough">
          ${mobileVideo ? `<source media="(max-width: 660px)" src="${escapeHtml(mobileVideo.src)}" type="video/mp4" />` : ""}
          <source src="${escapeHtml(video.src)}" type="video/mp4" />
        </video>
      </div>`;
}

/** Escapes the post text and highlights @mentions. They aren't links: the whole card links to the post. */
function renderPostText(text: string): string {
  return escapeHtml(text).replace(/(^|[^\w])@(\w{1,15})/g, (_, before, handle) => `${before}<span class="mention">@${handle}</span>`);
}

function renderAuthor(post: Pick<Post, "name" | "handle" | "avatar" | "verified">, extra = ""): string {
  return `<span class="byline">
            <img src="${escapeHtml(post.avatar)}" alt="" width="40" height="40" />
            <span class="who">
              <strong><span class="name">${escapeHtml(post.name)}</span>${post.verified ? badge(post.verified) : ""}</strong>
              <span>@${escapeHtml(post.handle)}${extra}</span>
            </span>
          </span>`;
}

function renderImage(image: Image, className: string): string {
  return `<img class="${className}" src="${escapeHtml(image.src)}" alt="" width="${image.width}" height="${image.height}" loading="lazy" style="--ratio: ${ratio(image)}" />`;
}

function renderPost(post: Post): string {
  const date = new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  const stats = (["views", "likes", "reposts", "bookmarks"] as const)
    .map(key => `<span><strong>${compact.format(post.stats[key])}</strong> ${key}</span>`).join("");
  const { quote } = post;
  return `<a class="post" href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${post.name} on X, ${date}`)}">
          <span class="post-head">
            ${renderAuthor(post, ` · <time datetime="${post.date}">${date}</time>`)}
            <span class="x-logo" aria-hidden="true">${ICONS.x}</span>
          </span>
          <span class="post-text">${renderPostText(post.text)}</span>
          ${post.image ? renderImage(post.image, "post-media") : ""}
          ${quote ? `<span class="quote">
            ${renderAuthor(quote)}
            <span class="quote-body">
              <span class="post-text">${renderPostText(quote.text)}</span>
              ${quote.image ? renderImage(quote.image, "post-media") : ""}
            </span>
          </span>` : ""}
          <span class="stats">${stats}</span>
        </a>`;
}

export function renderProjectPage(project: Project, origin: string): string {
  const { id, post, get } = project;
  const name = escapeHtml(project.name);
  const summary = escapeHtml(project.summary);
  const url = escapeHtml(`${origin}/projects/${project.slug}`);
  const image = escapeHtml(`${origin}/assets/${id}.jpg`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${name} — Douglas Lovera</title>
  <meta name="description" content="${summary}" />
  <meta name="theme-color" content="#000000" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${name}" />
  <meta property="og:description" content="${summary}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/main.css" />
  <link rel="stylesheet" href="/assets/projects.css" />
  <script type="module" src="/assets/projects.js"></script>
</head>
<body>
  <main class="pitch ${id}">
    <div class="ambient" aria-hidden="true"></div>
    <nav><a class="back-pill" href="/#showcase">← Showcase</a></nav>
    <header>
      <p class="hero-name">Douglas Lovera</p>
      <h1 class="hero-role">${name}</h1>
      <p class="lede">${summary}</p>
    </header>
    <div class="board" data-layout="${project.featured ? "featured" : post ? "post" : "plain"}">
      ${renderVideo(project)}
      ${post ? `<div class="tile mine">${renderPost(post)}</div>` : ""}
      <section class="note">
        <h2>Why I built it</h2>
        <p>${escapeHtml(project.story)}</p>
      </section>
      ${get ? `<section class="try get">
        <h2>Get the block</h2>
        <p>Custom blocks don’t carry over when you duplicate a template, so open the template and use the prompt to build the block.</p>
        <div class="actions">
          <a class="button primary" href="${escapeHtml(get.template)}" target="_blank" rel="noopener noreferrer">Open Notion template ↗</a>
          <button class="button" type="button" data-copy="${escapeHtml(get.prompt)}">Copy prompt</button>
        </div>
      </section>` : ""}
      ${project.featured ? `<div class="tile featured">${renderPost(project.featured)}</div>` : ""}
    </div>
  </main>
</body>
</html>`;
}

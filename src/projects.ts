export interface Video {
  src: string;
  poster: string;
  width: number;
  height: number;
}

export interface Image {
  src: string;
  width: number;
  height: number;
}

/** A snapshot of a post on X. Stats are copied by hand (or from api.fxtwitter.com). */
export interface Post {
  url: string;
  name: string;
  handle: string;
  /** Saved locally under /assets/avatars so it doesn't break when the profile picture changes. */
  avatar: string;
  /** Set by hand: blue for people, gold for organizations. */
  verified?: "blue" | "gold";
  /** YYYY-MM-DD */
  date: string;
  text: string;
  stats: { views: number; likes: number; reposts: number; bookmarks: number };
  /** Thumbnail of the media attached to the post. */
  image?: Image;
  /** The post this one quotes, shown as a small card inside it. */
  quote?: Pick<Post, "name" | "handle" | "avatar" | "verified" | "text" | "image">;
}

export interface Project {
  /** Used for asset names and the card thumbnail (/assets/<id>.jpg). */
  id: string;
  slug: string;
  name: string;
  summary: string;
  story: string;
  video: Video;
  /** Served instead of `video` on screens up to 660px wide. */
  mobileVideo?: Video;
  /** My own post about the project. */
  post?: Post;
  /** A post by someone else about the project, shown in a wide tile. */
  featured?: Post;
  /** Show the thumbnail and video inset on the project's gradient (for screen recordings). */
  framed?: boolean;
  /** Buttons to get the project: a Notion template and a prompt to copy. */
  get?: { template: string; prompt: string };
}

const me = { name: "Douglas Lovera", handle: "doulovera", avatar: "/assets/avatars/doulovera.jpg" };

const planner: Video = { src: "/assets/planner.mp4", poster: "/assets/planner.jpg", width: 1208, height: 720 };
const plannerThumb: Image = { src: "/assets/planner.jpg", width: 1200, height: 715 };

const myPost: Post = {
  ...me,
  url: "https://x.com/doulovera/status/2130563214119178351",
  date: "2026-12-09",
  text: "📸 Last one for today\nYou can simulate your instagram profile feed with the @NotionHQ Custom Blocks to have the best content planner",
  stats: { views: 6960, likes: 76, reposts: 11, bookmarks: 55 },
  image: plannerThumb,
};

export const projects: Project[] = [
  {
    id: "planner",
    slug: "instagram-content-planner",
    name: "Instagram Content Planner",
    summary: "A Notion custom block that previews your Instagram feed.",
    story: "I plan my posts in a Notion calendar, but a list of captions never showed me how my grid would look. So I built a block that lays them out as a real profile feed.",
    video: planner,
    mobileVideo: { src: "/assets/planner-mobile.mp4", poster: "/assets/planner-mobile.jpg", width: 720, height: 1280 },
    framed: true,
    post: myPost,
    featured: {
      name: "Notion",
      handle: "NotionHQ",
      avatar: "/assets/avatars/notionhq.jpg",
      verified: "gold",
      url: "https://x.com/NotionHQ/status/2130738212532613489",
      date: "2026-12-09",
      text: "4/ An Instagram feed simulator for planning posts before they go live. By @doulovera",
      stats: { views: 2986, likes: 36, reposts: 1, bookmarks: 30 },
      quote: myPost,
    },
    // TODO: replace with the real template link and prompt.
    get: {
      template: "https://www.notion.so/",
      prompt: "TODO: paste the custom block prompt here.",
    },
  },
];

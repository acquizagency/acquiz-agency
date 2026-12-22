import type { PostCardData } from "../components/blog/PostCard";
import { formatPostDate, type Post } from "./posts";
import { getPostMeta } from "./postMeta";

export function toPostCard(p: Post): PostCardData {
  return {
    slug: p.slug,
    title: p.title,
    description: p.description,
    dateLabel: formatPostDate(p.date),
    readingMinutes: p.readingMinutes,
    category: getPostMeta(p.slug).category,
    image: p.image,
  };
}

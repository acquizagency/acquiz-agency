import Image from "next/image";
import Link from "next/link";
import type { PostImage } from "../../lib/posts";

export type PostCardData = {
  slug: string;
  title: string;
  description: string;
  dateLabel: string;
  readingMinutes: number;
  category: string;
  image: PostImage;
};

export default function PostCard({ post, as: Title = "h2" }: { post: PostCardData; as?: "h2" | "h3" }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-white/60 transition-[border-color,box-shadow,transform] hover:-translate-y-1 hover:border-charcoal/30 hover:shadow-xl hover:shadow-charcoal/5"
    >
      <Image
        src={post.image.src}
        alt={post.image.alt}
        width={post.image.width}
        height={post.image.height}
        sizes="(max-width: 768px) 100vw, 500px"
        className="h-auto w-full border-b border-charcoal/10"
      />
      <div className="flex flex-1 flex-col items-start p-6">
        <span className="rounded-full bg-charcoal px-3 py-1 font-body text-xs font-semibold uppercase tracking-wider text-cream">
          {post.category}
        </span>
        <Title className="mt-4 font-display text-xl font-semibold text-charcoal">{post.title}</Title>
        <p className="mt-2 font-body text-charcoal/70">{post.description}</p>
        <p className="mt-4 font-body text-sm text-charcoal/50">
          {post.dateLabel} · {post.readingMinutes} min de lecture
        </p>
        <span className="mt-auto pt-4 font-body text-sm font-semibold text-charcoal">
          Lire l&apos;article{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

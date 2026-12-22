"use client";

import { useState } from "react";
import PostCard, { type PostCardData } from "./PostCard";

const ALL = "Tous les articles";

export default function BlogGrid({ posts, categories }: { posts: PostCardData[]; categories: string[] }) {
  const [active, setActive] = useState(ALL);

  return (
    <>
      <div role="group" aria-label="Filtrer les articles par thème" className="mt-10 flex flex-wrap gap-2">
        {[ALL, ...categories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className="rounded-full border border-charcoal/15 px-4 py-2 font-body text-sm text-charcoal transition-colors hover:border-charcoal/40 aria-pressed:border-charcoal aria-pressed:bg-charcoal aria-pressed:text-cream"
          >
            {c}
          </button>
        ))}
      </div>
      {/* Tous les articles restent dans la page (lus par Google), le filtre ne fait que les masquer */}
      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug} className={active === ALL || p.category === active ? "" : "hidden"}>
            <PostCard post={p} />
          </li>
        ))}
      </ul>
    </>
  );
}

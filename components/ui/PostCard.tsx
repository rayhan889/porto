import Link from "next/link";
import { formatDate } from "@/lib/date";

export interface PostCard {
  slug: string;
  title: string;
  description: string;
  date: string;
}

export function PostCard({ post }: { post: PostCard }) {
  return (
    <Link
      href={`/writings/${post.slug}`}
      className="group border bg-card border-muted rounded-lg p-4 flex flex-col space-y-3 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_4px_20px_-12px_rgba(0,0,0,0.12)]"
    >
      <time className="text-xs sm:text-sm font-mono text-muted-foreground whitespace-nowrap transition-colors duration-300 group-hover:text-foreground/70">
        {formatDate(post.date)}
      </time>
      <h3 className="text-sm sm:text-base font-medium text-foreground">
        {post.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
        {post.description}
      </p>
    </Link>
  );
}

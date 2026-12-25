import { Link } from "react-router-dom";
import Photo from "@/components/Photo";
import type { BlogPost } from "@/data/blog";

export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <li className="group relative grid grid-cols-[7rem_1fr] items-start gap-4 md:block">
      <div className="aspect-square overflow-hidden rounded-2xl md:aspect-[16/10]">
        <Photo
          name={post.photo}
          alt=""
          sizes="(min-width: 768px) 420px, 100vw"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div>
        <h3 className="text-balance text-xl font-bold leading-snug md:mt-5">
          <Link to={`/blog/${post.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{post.title}</Link>
        </h3>
        <p className="mt-2 leading-relaxed text-ink-soft">{post.description}</p>
      </div>
    </li>
  );
}

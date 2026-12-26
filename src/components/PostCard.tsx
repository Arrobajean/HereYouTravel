import { Link } from "react-router-dom";
import Photo from "@/components/Photo";
import type { BlogPost } from "@/data/blog";

export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <li data-in="" className="group relative grid grid-cols-[6.5rem_1fr] items-start gap-4 md:block">
      <div className="tray !rounded-[1.5rem] md:!rounded-[2rem]">
        <div className="aspect-square overflow-hidden rounded-[1.125rem] md:aspect-[4/3] md:rounded-3xl">
          <Photo
            name={post.photo}
            alt=""
            sizes="(min-width: 768px) 420px, 110px"
            className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      </div>
      <div>
        <h3 className="text-balance text-xl font-bold leading-[1.15] tracking-[-0.025em] md:mt-6 md:text-2xl">
          <Link to={`/blog/${post.slug}`} className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{post.title}</Link>
        </h3>
        <p className="mt-2 leading-snug text-ink-soft md:text-lg md:leading-snug">{post.description}</p>
      </div>
    </li>
  );
}

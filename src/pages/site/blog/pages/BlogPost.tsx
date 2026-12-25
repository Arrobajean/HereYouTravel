import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Photo from "@/components/Photo";
import PostCard from "@/components/PostCard";
import Seo from "@/components/Seo";
import { blogPosts, findPost } from "@/data/blog";

export default function BlogPost() {
  const post = findPost(useParams().slug);
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <>
      <Seo title={post.title} description={post.description} />
      <div className="wrap pb-20 pt-28 md:pb-32 md:pt-32">
        <article>
          <Link to="/blog" className="link"><ArrowLeft aria-hidden className="size-4" /> Todos los artículos</Link>
          <h1 className="mt-5 max-w-[22ch] text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-6xl">{post.title}</h1>
          <p className="mt-5 text-ink-soft">{post.date}</p>
          <Photo name={post.photo} sizes="(min-width: 1320px) 1260px, 100vw" loading="eager" fetchPriority="high" className="mt-8 aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[21/9]" />
          <div className="mx-auto mt-12 max-w-[68ch] md:mt-16">
            <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">{post.intro}</p>
            {post.plans.map(({ name, description }) => (
              <section key={name} className="mt-10">
                <h2 className="text-2xl font-bold">{name}</h2>
                <p className="mt-2 text-lg leading-relaxed text-ink-soft">{description}</p>
              </section>
            ))}
            <section className="panel mt-14">
              <h2 className="text-2xl font-bold">Cuándo ir</h2>
              <p className="mt-2 text-lg leading-relaxed">{post.tip}</p>
              <Link to="/contacto" className="btn btn-brand mt-6">Cuéntanos tu viaje</Link>
            </section>
          </div>
        </article>
        <section className="mt-20 md:mt-28">
          <h2 className="title mb-9">Sigue leyendo</h2>
          <ul className="grid gap-10 md:grid-cols-2 md:gap-8">
            {blogPosts.filter(({ slug }) => slug !== post.slug).map((other) => <PostCard key={other.slug} post={other} />)}
          </ul>
        </section>
      </div>
    </>
  );
}

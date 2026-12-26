import { Link, Navigate, useParams } from "react-router-dom";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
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
      <div className="wrap pt-24 md:pt-32">
        <article>
          <Link to="/blog" className="link"><Icon name="back" /> Todos los artículos</Link>
          <h1 className="mt-5 max-w-[18ch] text-balance text-[clamp(2.4rem,6.4vw,5.5rem)] font-bold leading-[1] tracking-[-0.045em]">{post.title}</h1>
          <p className="mt-5 text-ink-soft">{post.date}</p>
          <div className="tray mt-9 md:mt-14">
            <Photo name={post.photo} sizes="(min-width: 1400px) 1260px, 100vw" eager className="aspect-[4/3] w-full rounded-[1.625rem] object-cover sm:rounded-3xl md:aspect-[21/9]" />
          </div>
          <div className="mx-auto mt-12 max-w-[62ch] md:mt-20">
            <p className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] md:text-3xl md:leading-[1.25]">{post.intro}</p>
            {post.plans.map(({ name, description }) => (
              <section key={name} className="mt-11">
                <h2 className="text-2xl font-bold leading-tight tracking-[-0.03em] md:text-3xl">{name}</h2>
                <p className="mt-2.5 text-lg leading-relaxed text-ink-soft">{description}</p>
              </section>
            ))}
            <section className="tray mt-14">
              <div className="card p-6 sm:p-10">
                <h2 className="text-3xl font-bold tracking-[-0.03em]">Cuándo ir</h2>
                <p className="mb-7 mt-3 text-lg leading-relaxed">{post.tip}</p>
                <Button to="/contacto">Cuéntanos tu viaje</Button>
              </div>
            </section>
          </div>
        </article>
        <section className="air">
          <h2 className="title mb-9 md:mb-14">Sigue leyendo</h2>
          <ul className="grid gap-9 md:grid-cols-[1.35fr_1fr] md:gap-8">
            {blogPosts.filter(({ slug }) => slug !== post.slug).map((other) => <PostCard key={other.slug} post={other} />)}
          </ul>
        </section>
      </div>
    </>
  );
}

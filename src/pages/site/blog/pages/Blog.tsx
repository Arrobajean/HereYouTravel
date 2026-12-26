import PageTitle from "@/components/PageTitle";
import PostCard from "@/components/PostCard";
import Seo from "@/components/Seo";
import { blogPosts } from "@/data/blog";

export default function Blog() {
  return (
    <>
      <Seo title="Blog de viajes" description="Qué ver en Turquía, Miami y Dubái, y en qué meses conviene ir." />
      <div className="wrap pt-28 md:pt-40">
        <PageTitle title="Antes de hacer la maleta">Lo que contamos en la oficina a quien va por primera vez: qué ver, qué saltarse y en qué mes ir.</PageTitle>
        <h2 className="sr-only">Artículos</h2>
        <ul className="mt-12 grid gap-9 md:mt-20 md:grid-cols-[1.35fr_1fr_1fr] md:gap-8">
          {blogPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </ul>
      </div>
    </>
  );
}

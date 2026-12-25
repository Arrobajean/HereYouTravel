import PageTitle from "@/components/PageTitle";
import PostCard from "@/components/PostCard";
import Seo from "@/components/Seo";
import { blogPosts } from "@/data/blog";

export default function Blog() {
  return (
    <>
      <Seo title="Blog de viajes" description="Qué ver en Turquía, Miami y Dubái, y en qué meses conviene ir." />
      <div className="wrap pb-20 pt-32 md:pb-32 md:pt-40">
        <PageTitle title="Antes de hacer la maleta">Lo que contamos en la oficina a quien va por primera vez: qué ver, qué saltarse y en qué mes ir.</PageTitle>
        <h2 className="sr-only">Artículos</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {blogPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </ul>
      </div>
    </>
  );
}

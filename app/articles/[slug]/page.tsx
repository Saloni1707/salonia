import { notFound } from "next/navigation";
import { getArticle } from "@/lib/items";
import RichText from "../../components/RichText";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  return (
    <article className="mx-auto max-w-2xl px-6 pb-32 pt-32">
    <Link href="/" className="mb-10 block w-fit text-sm tracking-wide text-muted hover:text-foreground">
      ← back
    </Link>
    <time className="block text-xs tracking-wide text-muted">
      {new Date(a.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
    </time>
      <h1 className="mb-10 mt-3 flex items-start gap-3 font-serif text-6xl italic leading-[1.05]">
        {a.title}
        {a.personal && <span aria-label="Personal article" title="Personal article" className="mt-2 text-3xl text-rose-500">♥</span>}
      </h1>
      <div className="whitespace-pre-wrap font-serif text-2xl leading-10">
        <RichText text={a.body} />
      </div>
    </article>
  );
}

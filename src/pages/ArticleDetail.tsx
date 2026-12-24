import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Archive } from "@/components/Archive";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import Subscribe from "@/components/Subscribe";
import { articles, posts } from "@/lib/content";
import NotFound from "./NotFound";

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  const { meta, readingTimeMin, body } = article;
  const next = posts[(posts.indexOf(article) + 1) % posts.length];
  return (
    <Archive type="letter" title={meta.title}>
      <div className="reading-line">
        <a href="/blog">
          <ArrowLeft size={16} />
          Back to Blog
        </a>
        <span>
          {meta.date &&
            new Date(meta.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}{" "}
          · {readingTimeMin} min read
        </span>
      </div>
      <MarkdownRenderer markdown={body} className="reading" />
      {meta.original && (
        <p className="original-publication">
          <a href="https://medium.com/@koza.kurumlu">Koza Kurumlu</a> · Revised for this blog ·{" "}
          <a href={meta.original}>Original on Medium</a>
        </p>
      )}
      {article.slug !== "disclaimer" && <Subscribe />}
      {next && next !== article && (
        <a className="read-next" href={"/blog/" + encodeURIComponent(next.slug)}>
          Next · {next.meta.title}
          <ArrowRight />
        </a>
      )}
    </Archive>
  );
}

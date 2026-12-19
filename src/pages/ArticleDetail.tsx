import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Archive } from "@/components/Archive";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { articles } from "@/lib/content";
import NotFound from "./NotFound";

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  const { meta, readingTimeMin, body } = article;
  const list = articles.filter((item) => item.slug !== "disclaimer");
  const next = list[(list.indexOf(article) + 1) % list.length];
  return (
    <Archive type="letter" title={meta.title}>
      <div className="reading-line">
        <a href="/essays">
          <ArrowLeft size={16} />
          All essays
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
      {next && next !== article && (
        <a className="read-next" href={"/essays/" + next.slug}>
          Next · {next.meta.title}
          <ArrowRight />
        </a>
      )}
    </Archive>
  );
}

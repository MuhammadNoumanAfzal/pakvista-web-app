import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

function renderFormattedContent(content = "") {
  return content.split("\n\n").map((block, idx) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={idx}
          className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50 pt-3"
        >
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (block.startsWith("> ")) {
      return (
        <blockquote
          key={idx}
          className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-500/10 border-l-4 border-sky-500 text-sm italic text-slate-700 dark:text-slate-200"
        >
          {block.replace("> ", "")}
        </blockquote>
      );
    }
    if (block.includes("\n- ") || block.startsWith("- ")) {
      const items = block
        .split("\n")
        .filter((line) => line.trim().startsWith("- "))
        .map((line) => line.replace(/^- /, ""));
      return (
        <ul key={idx} className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
          {items.map((item, i) => (
            <li key={i} className="text-base leading-relaxed">
              {item.replace(/\*\*/g, "")}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        {block}
      </p>
    );
  });
}

function BlogDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || (import.meta.env.VITE_API_URL || "http://localhost:5000/api")}/blogs`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const found = Array.isArray(data) ? data.find((b) => b.id === id) : null;
        setPost(found || null);
      })
      .catch(() => {});
  }, [id]);

  if (!post) {
    return (
      <section className="py-28 text-center px-4">
        <p className="text-slate-500">Loading article...</p>
        <Link to="/blog" className="btn-primary mt-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <article className="bg-[#F8FAFC] dark:bg-[#050E26] min-h-screen transition-colors pb-16">
      <div className="relative h-[420px] sm:h-[480px] w-full overflow-hidden bg-[#050E26]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050E26] via-[#050E26]/45 to-[#050E26]/20" />

        <div className="absolute inset-0 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col justify-between pt-28 pb-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-xs font-semibold hover:bg-sky-500 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Journal
          </Link>

          <div className="space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/25 border border-sky-400/40 text-sky-300 text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-sky-400" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-5">
          {renderFormattedContent(post.content)}
        </div>
      </div>
    </article>
  );
}

export default BlogDetail;

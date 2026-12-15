import { useRef, useState } from "react";
import {
  Bold,
  Eye,
  Heading2,
  List,
  PenLine,
  Quote,
  Save,
  Upload,
} from "lucide-react";

const CATEGORIES = ["Travel Guides", "Packing Tips", "Destinations", "Luxury Stays"];

function AdminBlogEditor({ initialData, onSave, onCancel }) {
  const textareaRef = useRef(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [form, setForm] = useState({
    title: initialData?.title || "",
    category: initialData?.category || "Travel Guides",
    author: initialData?.author || "Salman Karim",
    readTime: initialData?.readTime || "5 min read",
    image:
      initialData?.image ||
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=75&fm=webp",
    excerpt: initialData?.excerpt || "",
    content:
      initialData?.content ||
      "## Introduction\nWrite your travel guide here...\n\n## Key Highlights\n- First highlight\n- Second highlight\n\n> Pro Tip: Share an insider local tip for travelers.",
  });

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const insertFormat = (prefix, suffix = "") => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = form.content.slice(start, end) || "text";
    const next =
      form.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      form.content.slice(end);
    setForm((prev) => ({ ...prev, content: next }));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...(initialData || {}),
      ...form,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {initialData ? "Edit Blog Article" : "Write New Blog Article"}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Format with headings, lists, quotes, and live preview before publishing
          </p>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="md:col-span-2 lg:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Article Title
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Best Time to Visit Hunza Valley"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Read Time
          </label>
          <input
            type="text"
            value={form.readTime}
            onChange={(e) => setForm({ ...form, readTime: e.target.value })}
            placeholder="5 min read"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Author
          </label>
          <input
            type="text"
            required
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Cover Image (Upload or URL)
          </label>
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold cursor-pointer shrink-0">
              <Upload className="w-4 h-4" />
              Upload Cover
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <input
              type="text"
              required
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
            {form.image && (
              <img
                src={form.image}
                alt="Cover preview"
                className="w-12 h-11 rounded-xl object-cover border border-emerald-200 shrink-0"
              />
            )}
          </div>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
          Short Excerpt
        </label>
        <input
          type="text"
          required
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          placeholder="Brief 1-2 sentence summary shown on the blog card..."
          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
        />
      </div>
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-t-2xl bg-emerald-50/70 border border-emerald-100">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => insertFormat("\n## ")}
              title="Heading"
              className="p-2 rounded-lg text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <Heading2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("**", "**")}
              title="Bold"
              className="p-2 rounded-lg text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("\n- ")}
              title="Bullet List"
              className="p-2 rounded-lg text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("\n> ")}
              title="Quote"
              className="p-2 rounded-lg text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <Quote className="w-4 h-4" />
            </button>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-white border border-emerald-100">
            <button
              type="button"
              onClick={() => setPreviewMode(false)}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
                !previewMode ? "bg-emerald-600 text-white" : "text-slate-600"
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              Write
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode(true)}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
                previewMode ? "bg-emerald-600 text-white" : "text-slate-600"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Preview
            </button>
          </div>
        </div>

        {previewMode ? (
          <div className="min-h-[240px] p-6 rounded-b-2xl border border-t-0 border-slate-200 bg-slate-50 space-y-3 text-sm text-slate-700 whitespace-pre-wrap">
            {form.content}
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            rows={10}
            required
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full p-4 rounded-b-2xl border border-t-0 border-slate-200 bg-white text-sm text-slate-900 font-mono leading-relaxed focus:outline-none focus:border-emerald-500"
          />
        )}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-semibold text-sm shadow-lg shadow-emerald-600/25 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {initialData ? "Update Article" : "Publish Article"}
        </button>
      </div>
    </form>
  );
}

export default AdminBlogEditor;

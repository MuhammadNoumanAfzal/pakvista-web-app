import { useState } from "react";
import { Plus, Trash2, Save, Image as ImageIcon, Upload, X, Bold, List, Heading2, Eye } from "lucide-react";

const CATEGORIES = [
  "Family Holidays",
  "Adventure & Camping",
  "Mountain Treks",
  "Honeymoon Escapes",
  "4x4 Road Trips",
];

function AdminPackageForm({ initialData, categories = [], onSave, onCancel }) {
  const categoryOptions = Array.from(
    new Set([
      ...CATEGORIES,
      ...categories.map((c) => c.name).filter(Boolean),
    ])
  );
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: initialData?.title || "",
    location: initialData?.location || "",
    category: initialData?.category || "Family Holidays",
    tag: initialData?.tag || "Featured",
    duration: initialData?.duration || "5 Days / 4 Nights",
    price: initialData?.price || "",
    rating: initialData?.rating || 4.8,
    image:
      initialData?.image ||
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=700&q=75&fm=webp",
    gallery: Array.isArray(initialData?.gallery) ? initialData.gallery : [],
    overview: initialData?.overview || "",
    highlights: initialData?.highlights || ["Luxury Hotel", "4x4 Jeep", "Local Guide"],
    included:
      Array.isArray(initialData?.included) && initialData.included.length
        ? initialData.included
        : ["Verified 4-Star Mountain Stays", "Luxury AC Transport & 4x4 Jeeps", "Daily Breakfast & Local Guide"],
    excluded:
      Array.isArray(initialData?.excluded) && initialData.excluded.length
        ? initialData.excluded
        : ["Lunches & Personal Expenses", "Optional Adventure Activities"],
    itinerary: initialData?.itinerary || [
      { day: "Day 01", title: "Departure & Scenic Drive", description: "" },
    ],
  });

  const [newHighlight, setNewHighlight] = useState("");
  const [newIncluded, setNewIncluded] = useState("");
  const [newExcluded, setNewExcluded] = useState("");
  const [previewOverview, setPreviewOverview] = useState(false);

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setForm((prev) => ({ ...prev, gallery: [...prev.gallery, reader.result] }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const addIncluded = () => {
    const val = newIncluded.trim();
    if (!val || form.included.includes(val)) return;
    setForm((prev) => ({ ...prev, included: [...prev.included, val] }));
    setNewIncluded("");
  };

  const addExcluded = () => {
    const val = newExcluded.trim();
    if (!val || form.excluded.includes(val)) return;
    setForm((prev) => ({ ...prev, excluded: [...prev.excluded, val] }));
    setNewExcluded("");
  };

  const insertOverviewFormat = (snippet) => {
    setForm((prev) => ({
      ...prev,
      overview: prev.overview ? `${prev.overview}\n${snippet}` : snippet,
    }));
  };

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

  const addHighlight = () => {
    const val = newHighlight.trim();
    if (!val || form.highlights.includes(val)) return;
    setForm((prev) => ({ ...prev, highlights: [...prev.highlights, val] }));
    setNewHighlight("");
  };

  const removeHighlight = (item) => {
    setForm((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((h) => h !== item),
    }));
  };

  const addDay = () => {
    const nextNum = String(form.itinerary.length + 1).padStart(2, "0");
    setForm((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        { day: `Day ${nextNum}`, title: "", description: "" },
      ],
    }));
  };

  const updateDay = (idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((d, i) =>
        i === idx ? { ...d, [field]: value } : d
      ),
    }));
  };

  const removeDay = (idx) => {
    setForm((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const numericPrice = Number(form.price) || 0;
      await onSave({
      ...(initialData || {}),
      id:
        initialData?.id ||
        form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-4),
      title: form.title.trim(),
      location: form.location.trim(),
      category: form.category,
      tag: form.tag.trim() || "Featured",
      duration: form.duration.trim(),
      price: numericPrice,
      priceLabel: `PKR ${numericPrice.toLocaleString()}`,
      rating: Number(form.rating) || 4.8,
      reviews: initialData?.reviews || 12,
      image: form.image.trim(),
      gallery: form.gallery.length ? form.gallery : [form.image.trim()].filter(Boolean),
      overview: form.overview.trim(),
      highlights: form.highlights,
      included: form.included,
      excluded: form.excluded,
      itinerary: form.itinerary,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {initialData ? "Edit Tour Package" : "Add New Tour Package"}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Fill in the details, highlights, and dynamic day-by-day itinerary
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="self-start sm:self-auto px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Package Title
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Hunza & Attabad Lake Grand Tour"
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
            {categoryOptions.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Location
          </label>
          <input
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Gilgit-Baltistan"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Duration
          </label>
          <input
            type="text"
            required
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="e.g. 5 Days / 4 Nights"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Price Per Person (PKR)
          </label>
          <input
            type="number"
            required
            min="1000"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="48000"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Cover Image (Upload from Computer or Paste URL)
          </label>
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold cursor-pointer shrink-0 transition-colors">
              <Upload className="w-4 h-4" />
              <span>Upload Photo</span>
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
              placeholder="Or paste image URL..."
              className="flex-1 min-w-[180px] px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
            {form.image ? (
              <img
                src={form.image}
                alt="Preview"
                className="w-12 h-11 rounded-xl object-cover border border-emerald-200 shrink-0"
              />
            ) : (
              <div className="w-12 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                <ImageIcon className="w-5 h-5" />
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Badge Tag
          </label>
          <input
            type="text"
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
            placeholder="Best Seller"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
        </div>
        <div className="md:col-span-3 space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Gallery Photos (Multiple Images Supported — {form.gallery.length} added)
            </label>
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Multiple Photos</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryUpload}
                className="hidden"
              />
            </label>
          </div>
          {form.gallery.length > 0 && (
            <div className="flex flex-wrap gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
              {form.gallery.map((src, idx) => (
                <div key={idx} className="relative group w-20 h-16 rounded-xl overflow-hidden border border-emerald-200">
                  <img src={src} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        gallery: prev.gallery.filter((_, i) => i !== idx),
                      }))
                    }
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-950/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Tour Overview (Supports Bullet Points &amp; Formatting)
          </label>
          <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => insertOverviewFormat("## Key Experience")}
              title="Insert Heading"
              className="p-1.5 rounded-md text-slate-600 hover:bg-white hover:text-emerald-700 cursor-pointer"
            >
              <Heading2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertOverviewFormat("**Important Highlight:** ")}
              title="Insert Bold"
              className="p-1.5 rounded-md text-slate-600 hover:bg-white hover:text-emerald-700 cursor-pointer"
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertOverviewFormat("• ")}
              title="Insert Bullet Point"
              className="p-1.5 rounded-md text-slate-600 hover:bg-white hover:text-emerald-700 cursor-pointer"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewOverview((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                previewOverview ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-white"
              }`}
            >
              <Eye className="w-3 h-3" />
              {previewOverview ? "Edit" : "Preview"}
            </button>
          </div>
        </div>
        {previewOverview ? (
          <div className="min-h-[96px] p-4 rounded-xl bg-slate-50 border border-emerald-200 text-sm text-slate-800 space-y-1.5 whitespace-pre-line">
            {form.overview || "Nothing written yet..."}
          </div>
        ) : null}
        <textarea
          rows={3}
          value={form.overview}
          onChange={(e) => setForm({ ...form, overview: e.target.value })}
          placeholder="Write a compelling summary of this journey..."
          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white resize-none"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* What's Included */}
          <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
              What&apos;s Included ({form.included.length})
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newIncluded}
                onChange={(e) => setNewIncluded(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addIncluded();
                  }
                }}
                placeholder="e.g. Daily Breakfast, 4x4 Jeep..."
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-emerald-200 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={addIncluded}
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
              >
                + Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {form.included.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-800 text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        included: prev.included.filter((i) => i !== item),
                      }))
                    }
                    className="text-emerald-500 hover:text-rose-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* What's Not Included */}
          <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-rose-700">
              What&apos;s Not Included ({form.excluded.length})
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newExcluded}
                onChange={(e) => setNewExcluded(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addExcluded();
                  }
                }}
                placeholder="e.g. Lunches, Boating Fees..."
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-rose-200 text-xs text-slate-900 focus:outline-none focus:border-rose-500"
              />
              <button
                type="button"
                onClick={addExcluded}
                className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
              >
                + Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {form.excluded.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-rose-800 text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        excluded: prev.excluded.filter((i) => i !== item),
                      }))
                    }
                    className="text-rose-400 hover:text-rose-700 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Dynamic Highlights
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={newHighlight}
            onChange={(e) => setNewHighlight(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addHighlight();
              }
            }}
            placeholder="Add highlight (e.g. Bonfire Night, 4x4 Jeep)..."
            className="flex-1 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
          />
          <button
            type="button"
            onClick={addHighlight}
            className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            + Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {form.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold"
            >
              {item}
              <button
                type="button"
                onClick={() => removeHighlight(item)}
                className="text-emerald-600 hover:text-rose-600 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* What's Included */}
          <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
              What&apos;s Included ({form.included.length})
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newIncluded}
                onChange={(e) => setNewIncluded(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addIncluded();
                  }
                }}
                placeholder="e.g. Daily Breakfast, 4x4 Jeep..."
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-emerald-200 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={addIncluded}
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
              >
                + Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {form.included.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-800 text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        included: prev.included.filter((i) => i !== item),
                      }))
                    }
                    className="text-emerald-500 hover:text-rose-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* What's Not Included */}
          <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-rose-700">
              What&apos;s Not Included ({form.excluded.length})
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newExcluded}
                onChange={(e) => setNewExcluded(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addExcluded();
                  }
                }}
                placeholder="e.g. Lunches, Boating Fees..."
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-rose-200 text-xs text-slate-900 focus:outline-none focus:border-rose-500"
              />
              <button
                type="button"
                onClick={addExcluded}
                className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
              >
                + Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {form.excluded.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-rose-800 text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        excluded: prev.excluded.filter((i) => i !== item),
                      }))
                    }
                    className="text-rose-400 hover:text-rose-700 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Dynamic Itinerary ({form.itinerary.length} Days)
          </label>
          <button
            type="button"
            onClick={addDay}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Day
          </button>
        </div>

        <div className="space-y-3">
          {form.itinerary.map((step, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
            >
              <input
                type="text"
                value={step.day}
                onChange={(e) => updateDay(idx, "day", e.target.value)}
                className="md:col-span-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-bold text-emerald-700"
              />
              <input
                type="text"
                value={step.title}
                onChange={(e) => updateDay(idx, "title", e.target.value)}
                placeholder="Day title"
                className="md:col-span-4 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900"
              />
              <div className="md:col-span-5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Daily Routine / Points
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDay(
                        idx,
                        "description",
                        step.description ? `${step.description}\n• ` : "• "
                      )
                    }
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[10px] font-bold cursor-pointer"
                  >
                    <List className="w-3 h-3" />+ Point
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={step.description}
                  onChange={(e) => updateDay(idx, "description", e.target.value)}
                  placeholder={"• 07:00 AM Breakfast\n• 09:00 AM Sightseeing\n• 08:00 PM Dinner & Stay"}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                type="button"
                onClick={() => removeDay(idx)}
                aria-label="Remove day"
                className="md:col-span-1 p-2 rounded-lg text-rose-500 hover:bg-rose-50 justify-self-end cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-slate-100 flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-display font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {submitting ? "Saving..." : initialData ? "Update Package" : "Publish Package"}
        </button>
      </div>
    </form>
  );
}

export default AdminPackageForm;

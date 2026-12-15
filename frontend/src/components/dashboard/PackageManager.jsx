import { useState } from "react";
import { Plus, Trash2, MapPin, Clock } from "lucide-react";

function PackageManager({ packages, onAddPackage, onDeletePackage }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    location: "",
    duration: "",
    price: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.location || !form.price) return;

    onAddPackage({
      id: Date.now(),
      title: form.title,
      location: form.location,
      duration: form.duration || "4 Days / 3 Nights",
      price: `PKR ${Number(form.price).toLocaleString()}`,
    });

    setForm({ title: "", location: "", duration: "", price: "" });
    setShowForm(false);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0A1938] border border-blue-100 dark:border-blue-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-blue-100 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#050E26] dark:text-white">
            Manage Tour Packages
          </h2>
          <p className="text-xs text-neutral-700 dark:text-blue-200 mt-0.5">
            Add or remove active Pakistan travel packages
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary !py-2.5 !px-5"
        >
          <Plus className="w-4 h-4" />
          {showForm ? "Cancel" : "Add Package"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="p-6 bg-[#F3F7FF] dark:bg-[#050E26] border-b border-blue-100 dark:border-blue-900/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          <input
            type="text"
            placeholder="Package Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0A1938] border border-blue-200 dark:border-blue-900 text-sm text-black dark:text-white focus:outline-none focus:border-blue-600"
          />
          <input
            type="text"
            placeholder="Location (e.g. Hunza)"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0A1938] border border-blue-200 dark:border-blue-900 text-sm text-black dark:text-white focus:outline-none focus:border-blue-600"
          />
          <input
            type="text"
            placeholder="Duration (e.g. 5 Days)"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0A1938] border border-blue-200 dark:border-blue-900 text-sm text-black dark:text-white focus:outline-none focus:border-blue-600"
          />
          <input
            type="number"
            placeholder="Price (PKR)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0A1938] border border-blue-200 dark:border-blue-900 text-sm text-black dark:text-white focus:outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            className="btn-primary !rounded-xl !py-2.5"
          >
            Save Package
          </button>
        </form>
      )}

      <div className="divide-y divide-blue-50 dark:divide-blue-900/50">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8FBFF] dark:hover:bg-[#081636] transition-colors"
          >
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#050E26] dark:text-white">
                {pkg.title}
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-800 dark:text-blue-200">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                  {pkg.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                  {pkg.duration}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-extrabold text-blue-600 dark:text-sky-400">
                {pkg.price}
              </span>
              <button
                onClick={() => onDeletePackage(pkg.id)}
                aria-label={`Delete ${pkg.title}`}
                className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PackageManager;

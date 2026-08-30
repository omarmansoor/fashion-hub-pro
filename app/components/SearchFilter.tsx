type SearchFilterProps = {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
};

export default function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
}: SearchFilterProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-xl border border-slate-300 p-4 text-slate-900 outline-none focus:border-rani-600"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-300 p-4 text-slate-900 outline-none focus:border-rani-600"
        >
          <option value="All">All Categories</option>
          <option value="Fashion">Fashion</option>
          <option value="Mens">Mens</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Mobile Covers">Mobile Covers</option>
          <option value="Samsung Covers">Samsung Covers</option>
          <option value="Smart Watch">Smart Watch</option>
          <option value="Power Bank">Power Bank</option>
          <option value="Undergarments">Undergarments</option>
        </select>
      </div>
    </section>
  );
}

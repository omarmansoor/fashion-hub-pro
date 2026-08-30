type CategoriesProps = {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

export default function Categories({
  selectedCategory,
  onSelectCategory,
}: CategoriesProps) {
  const categories = [
    {
      icon: "👗",
      title: "Fashion",
      text: "Ladies dresses, kurtis & fabrics",
      value: "Fashion",
    },
    {
      icon: "👔",
      title: "Mens",
      text: "Shirts, kurtas & casual wear",
      value: "Mens",
    },
    {
      icon: "🎧",
      title: "Electronics",
      text: "Earbuds, headphones & gadgets",
      value: "Electronics",
    },
    {
      icon: "🎒",
      title: "Accessories",
      text: "Chargers, cables, stands & more",
      value: "Accessories",
    },
    {
      icon: "📲",
      title: "Mobile Covers",
      text: "Cases & covers for iPhone & tablets",
      value: "Mobile Covers",
    },
    {
      icon: "🤖",
      title: "Samsung Covers",
      text: "Cases & covers for Samsung phones",
      value: "Samsung Covers",
    },
    {
      icon: "⌚",
      title: "Smart Watch",
      text: "Smart watches & watch combo sets",
      value: "Smart Watch",
    },
    {
      icon: "🔋",
      title: "Power Bank",
      text: "Portable chargers, all capacities",
      value: "Power Bank",
    },
    {
      icon: "👙",
      title: "Undergarments",
      text: "Innerwear & sleepwear",
      value: "Undergarments",
    },
  ];

  return (
    <section id="categories" className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="mb-10 text-center text-4xl font-black text-slate-900">
        Shop by Category
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onSelectCategory(item.value)}
            className={`rounded-3xl bg-white p-8 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl ${
              selectedCategory === item.value ? "ring-4 ring-rani-500" : ""
            }`}
          >
            <div className="text-5xl">{item.icon}</div>
            <h3 className="mt-4 text-xl font-black text-slate-900">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{item.text}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

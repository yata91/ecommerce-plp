interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onClear: () => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  onClear,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter by category">
      {["all", ...categories].map((category) => {
        const isSelected = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onCategoryChange(category)}
            className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 ${
              isSelected
                ? "border-slate-950 bg-slate-950 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
            }`}
          >
            {category === "all" ? "All products" : category}
          </button>
        );
      })}
      <button
        type="button"
        onClick={onClear}
        disabled={selectedCategory === "all"}
        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
      >
        Clear filter
      </button>
    </div>
  );
}

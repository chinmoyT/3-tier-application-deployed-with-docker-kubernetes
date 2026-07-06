export default function TagFilter({ tags, categories, activeTag, activeCategory, onChange }) {
  return (
    <div className="tag-filter">
      <select
        value={activeCategory || ""}
        onChange={(e) => onChange({ category: e.target.value || null, tag: activeTag })}
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        value={activeTag || ""}
        onChange={(e) => onChange({ tag: e.target.value || null, category: activeCategory })}
      >
        <option value="">All tags</option>
        {tags.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );
}

function CategoryCard({ category, selected, onSelect }) {
    return (
        <button
            type="button"
            className={selected ? "category-card selected" : "category-card"}
            onClick={() => onSelect(category.name)}
        >
            <img src={category.image} alt={category.name} />

            <span className="category-info">
                <strong>{category.name}</strong>
                <span>Explore Collection →</span>
            </span>
        </button>
    );
}

export default CategoryCard;
function CategoryCard({ category }) {
    return (
        <a
            className="category-card"
            href={`./categories.html?category=${encodeURIComponent(category.name)}#categoryProducts`}
            style={{
                display: "block",
                textDecoration: "none"
            }}
        >
            <img
                src={category.image}
                alt=""
            />

            <span className="category-info">

                <strong>{category.name}</strong>

                <span>Explore Collection →</span>

            </span>

        </a>
    );
}

export default CategoryCard;
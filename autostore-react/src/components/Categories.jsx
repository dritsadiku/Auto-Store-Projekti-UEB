import { useState } from 'react';
import CategoryCard from './CategoryCard';

const categories = [
    {
        name: "Wheels & Tires",
        image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=600"
    },
    {
        name: "Car Accessories",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600"
    },
    {
        name: "Interior Accessories",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600"
    },
    {
        name: "Car Care",
        image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600"
    }
];

function Categories({ search }) {
    const [selected, setSelected] = useState("");

    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase().trim())
    );

    return (
        <section className="categories" id="categories">
            <div className="section-heading">
                <p>EXPLORE OUR COLLECTION</p>

                <h2>
                    SHOP BY <span>CATEGORY</span>
                </h2>

                <span>Everything your car needs, all in one place.</span>
            </div>

            <div className="category-container">
                {filteredCategories.map((category) => (
                    <CategoryCard
                        key={category.name}
                        category={category}
                        selected={selected === category.name}
                        onSelect={setSelected}
                    />
                ))}
            </div>

            {filteredCategories.length === 0 && (
                <p className="search-message">No categories found!</p>
            )}

            {selected && (
                <p className="search-message">
                    You selected: {selected}
                </p>
            )}
        </section>
    );
}

export default Categories;
import { useState } from 'react';
import products from '../products';
import ProductCard from './ProductCard';
import Cart from './Cart';

function AllProducts() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = [
        ...new Set(products.map((product) => product.category))
    ];

    const filteredProducts =
        selectedCategory === "All"
            ? products
            : products.filter(
                (product) => product.category === selectedCategory
            );

    return (
        <section className="products">
            <div className="all-products-tools">
                <div className="back-home">
                    <a href="./">← BACK TO HOME</a>
                </div>

                <Cart />
            </div>

            <div className="section-heading">
                <p>OUR COLLECTION</p>

                <h2>
                    ALL <span>PRODUCTS</span>
                </h2>

                <span>
                    Explore all products for your car.
                </span>
            </div>

            <div className="category-filter">
                <label htmlFor="categoryFilter">
                    Choose a category
                </label>

                <select
                    id="categoryFilter"
                    value={selectedCategory}
                    onChange={(event) =>
                        setSelectedCategory(event.target.value)
                    }
                >
                    <option value="All">All Products</option>

                    {categories.map((category) => (
                        <option
                            key={category}
                            value={category}
                        >
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            <div className="product-container">
                {filteredProducts.map((product) => (
                    <ProductCard
                        key={product.name}
                        product={product}
                    />
                ))}
            </div>
        </section>
    );
}

export default AllProducts;
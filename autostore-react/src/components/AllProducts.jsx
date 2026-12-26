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
        <section className="products container-fluid">

            {/* Back Home and Cart */}
            <div className="all-products-tools d-flex
                            justify-content-between align-items-center">

                <div className="back-home m-0 text-start">
                    <a
                        href="./"
                        className="d-inline-block fw-bold text-decoration-none"
                    >
                        ← BACK TO HOME
                    </a>
                </div>

                <Cart />
            </div>

            
            <div className="section-heading text-center">

                <p className="fw-bold">
                    OUR COLLECTION
                </p>

                <h2 className="lh-1">
                    ALL <span>PRODUCTS</span>
                </h2>

                <span>
                    Explore all products for your car.
                </span>

            </div>

           
            <div className="category-filter d-flex
                            justify-content-center align-items-center">

                <label
                    htmlFor="categoryFilter"
                    className="fw-semibold"
                >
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

            
            <div className="row all-products-grid">

                {filteredProducts.map((product) => (
                    <div
                        className="col-12 product-column d-flex"
                        key={product.name}
                    >
                        <ProductCard product={product} />
                    </div>
                ))}

            </div>

        </section>
    );
}

export default AllProducts;
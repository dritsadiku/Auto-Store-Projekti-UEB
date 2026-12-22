import products from '../products';
import ProductCard from './ProductCard';

function Products() {
    const featuredProducts = [
        products[0],
        products[2],
        products[5],
        products[9]
    ];

    return (
        <section className="products" id="products">
            <div className="section-heading">
                <p>OUR COLLECTION</p>

                <h2>
                    FEATURED <span>PRODUCTS</span>
                </h2>

                <span>
                    Choose quality products for your car.
                </span>
            </div>

            <div className="product-container">
                {featuredProducts.map((product) => (
                    <ProductCard
                        key={product.name}
                        product={product}
                    />
                ))}
            </div>

            <div className="shop-more">
                <a href="./all-products.html">
                    SHOP MORE →
                </a>
            </div>
        </section>
    );
}

export default Products;
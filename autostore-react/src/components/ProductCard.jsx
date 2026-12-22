import { addToCart } from '../cart';
import './Products.css';

function ProductCard({ product }) {
    return (
        <div className="product-card">
            <div className="product-image">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />
            </div>

            <div className="product-info">
                <p className="product-category">
                    {product.category}
                </p>

                <h3>{product.name}</h3>

                <p className="product-price">
                    {product.price}
                </p>

                <button
                    type="button"
                    onClick={() => addToCart(product)}
                >
                    <span>+</span> ADD TO CART
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
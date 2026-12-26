import { addToCart } from '../cart';
import 'bootstrap/dist/css/bootstrap-utilities.min.css';
import './Products.css';

function ProductCard({ product }) {
    return (
        <div className="product-card d-flex flex-column overflow-hidden">

            <div className="product-image overflow-hidden">
                <img
                    className="d-block w-100 h-100 object-fit-cover"
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />
            </div>

            <div className="product-info d-flex flex-column align-items-start">

                <p className="product-category d-inline-block fw-bold text-uppercase">
                    {product.category}
                </p>

                <h3 className="fw-bold">
                    {product.name}
                </h3>

                <p className="product-price">
                    {product.price}
                </p>

                <button
                    className="w-100 mt-auto d-flex align-items-center justify-content-center fw-bold"
                    type="button"
                    onClick={() => addToCart(product)}
                >
                    <span className="lh-1">+</span>
                    ADD TO CART
                </button>

            </div>
        </div>
    );
}

export default ProductCard;
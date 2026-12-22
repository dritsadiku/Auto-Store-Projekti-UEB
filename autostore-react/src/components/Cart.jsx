import { useState, useEffect } from 'react';
import { getCart, saveCart } from '../cart';
import './Cart.css';

function Cart() {
    const [cart, setCart] = useState(getCart);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        function updateCart() {
            setCart(getCart());
        }

        function openCart() {
            setIsOpen(true);
        }

        function handleKey(event) {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        }

        window.addEventListener("cart-updated", updateCart);
        window.addEventListener("storage", updateCart);
        window.addEventListener("cart-added", openCart);
        window.addEventListener("keydown", handleKey);

        return () => {
            window.removeEventListener("cart-updated", updateCart);
            window.removeEventListener("storage", updateCart);
            window.removeEventListener("cart-added", openCart);
            window.removeEventListener("keydown", handleKey);
        };
    }, []);

    function removeProduct(name) {
        const updatedCart = cart.filter(
            (item) => item.name !== name
        );

        saveCart(updatedCart);
    }

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) =>
            sum + Number(item.price.replace("€", "")) * item.quantity,
        0
    );

    return (
        <>
            <button
                type="button"
                className="cart-toggle"
                onClick={() => setIsOpen(true)}
            >
                🛒 CART <span>{count}</span>
            </button>

            {isOpen && (
                <div
                    className="cart-overlay"
                    onClick={() => setIsOpen(false)}
                >
                    <aside
                        className="cart-panel"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Shopping cart"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="cart-heading">
                            <h2>YOUR CART</h2>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close cart"
                            >
                                ✕
                            </button>
                        </div>

                        {cart.length === 0 && (
                            <p>Your cart is empty.</p>
                        )}

                        {cart.map((item) => (
                            <div className="cart-item" key={item.name}>
                                <img src={item.image} alt={item.name} />

                                <div>
                                    <h3>{item.name}</h3>
                                    <p>{item.price} × {item.quantity}</p>

                                    <button
                                        type="button"
                                        onClick={() => removeProduct(item.name)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="cart-total">
                            Total: €{total.toFixed(2)}
                        </div>

                        <button
                            type="button"
                            className="continue-shopping"
                            onClick={() => setIsOpen(false)}
                        >
                            CONTINUE SHOPPING
                        </button>
                    </aside>
                </div>
            )}
        </>
    );
}

export default Cart;
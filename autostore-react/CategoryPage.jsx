import { useState, useEffect } from 'react';
import '../main/style.css';
import '../main/categories.css';
import Cart from './src/components/Cart';
import ProductCard from './src/components/ProductCard';
import products from './src/products';

const icons = [
    <>
        <circle cx="24" cy="24" r="17" />
        <circle cx="24" cy="24" r="6" />
        <path d="M24 7v11m0 12v11M7 24h11m12 0h11M12 12l8 8m8 8 8 8m0-24-8 8m-8 8-8 8" />
    </>,
    <>
        <path d="M16 9v14a5 5 0 0 0 5 5h11l3 7H15a5 5 0 0 1-5-5V20a4 4 0 0 1 4-4h2M20 28l-4 7M11 23h10" />
    </>,
    <>
        <path d="m7 25 3-9a4 4 0 0 1 4-3h16a4 4 0 0 1 4 3l3 9v10h-4v-4H11v4H7V25Z" />
        <path d="M10 25h28M14 29h.01M34 29h.01M15 13l2 12m16-12-2 12" />
    </>,
    <>
        <path d="m24 5 3.5 11.5L39 20l-11.5 3.5L24 35l-3.5-11.5L9 20l11.5-3.5L24 5Z" />
        <path d="m37 30 1.7 4.3L43 36l-4.3 1.7L37 42l-1.7-4.3L31 36l4.3-1.7L37 30ZM10 5l1.3 3.7L15 10l-3.7 1.3L10 15l-1.3-3.7L5 10l3.7-1.3L10 5Z" />
    </>,
    <>
        <path d="M9 18h6l4-5h8l4 5h4v17H9z" />
        <path d="M15 18v-5m12 5v-5M5 23h4m26 3h4v5h-4M15 35v4m14-4v4M17 25h11v7H17z" />
    </>,
    <>
        <path d="m27 5-15 21h11l-2 13 15-22H25l2-12Z" />
        <path d="M8 8h5M6 14h4m25 21h4m-6 5h5" />
    </>,
    <>
        <path d="M34 8a11 11 0 0 0-13 14L8 35l5 5 13-13A11 11 0 0 0 40 14l-7 7-6-2-2-6 9-5Z" />
    </>,
    <>
        <path d="M6 20h36v19H6zM11 20l3-8h20l3 8M17 12V8h14v4M6 28h36M12 39v3m24-3v3" />
    </>
];

const groups = [
    [
        'wheels-tires',
        'Wheels & Tires'
    ],
    [
        'interior',
        'Interior Accessories'
    ],
    [
        'accessories',
        'Car Accessories'
    ],
    [
        'care',
        'Car Care'
    ],
    [
        'performance-engine',
        'Performance & Engine Parts',
        'Performance Parts',
        'Engine Parts'
    ],
    [
        'electrical-electronics',
        'Electrical & Electronics',
        'Electrical Parts',
        'Car Electronics'
    ],
    [
        'car-parts',
        'Car Parts'
    ],
    [
        'travel-tools',
        'Travel & Tools',
        'Travel Accessories',
        'Car Tools'
    ]
].map(([id, title, ...names]) => {

    const categories = names.length ? names : [title];

    const items = products.filter(product =>
        categories.includes(product.category)
    );

    const cover = items.find(product =>
        product.category === categories[0]
    ) || items[0];

    return {
        id,
        title,
        categories,
        items,
        image: cover?.image.replace('w=700', 'w=1200')
    };
});

function Links() {
    return (
        <>
            <a href="index.html#home">Home</a>

            <a
                href="categories.html"
                className="active"
                aria-current="page"
            >
                Categories
            </a>

            <a href="all-products.html">Products</a>

            <a href="index.html#about">About Us</a>

            <a href="index.html#contact">Contact</a>
        </>
    );
}

export default function CategoryPage() {

    const [params, setParams] = useState(
        () => new URLSearchParams(location.search)
    );

    const [notice, setNotice] = useState('');

    const category = params.get('category');

    const group =
        groups.find(g => g.id === params.get('group')) ||
        groups.find(g => g.categories.includes(category));

    const visible = !group
        ? products
        : group.categories.includes(category) && !params.has('group')
            ? group.items.filter(
                product => product.category === category
            )
            : group.items;

    useEffect(() => {

        if (location.hash === '#categoryProducts') {
            document
                .getElementById('categoryProducts')
                .scrollIntoView();
        }

        function refreshCart() {
            window.dispatchEvent(new Event('cart-updated'));
        }

        window.addEventListener('pageshow', refreshCart);

        return () => {
            window.removeEventListener('pageshow', refreshCart);
        };

    }, []);

    function selectGroup(next) {

        const url = new URL(location.href);

        url.searchParams.delete('category');
        url.searchParams.delete('group');

        if (next?.categories.length === 1) {

            url.searchParams.set(
                'category',
                next.categories[0]
            );

        } else if (next) {

            url.searchParams.set('group', next.id);

        }

        url.hash = 'categoryProducts';

        history.replaceState(null, '', url);

        setParams(url.searchParams);

        document
            .getElementById('categoryProducts')
            .scrollIntoView({
                behavior: 'smooth'
            });
    }

    function subscribe(event) {

        event.preventDefault();

        setNotice(
            'Thanks for your interest. Newsletter sign-up is not connected yet.'
        );

        event.currentTarget.reset();
    }

    return (
        <>

            <style>{`
                .header {
                    min-height: 85px;
                    height: auto;
                    flex-wrap: wrap;
                    gap: 16px;
                    padding-block: 16px;
                }

                .cart-overlay .cart-panel {
                    position: relative;
                    margin: 0;
                }

                .category-products .product-image {
                    aspect-ratio: auto;
                }

                .category-products .product-card img {
                    height: 215px !important;
                }

                @media (max-width: 550px) {
                    .category-products .product-card img {
                        height: 230px !important;
                    }
                }

                @media (max-width: 950px) {
                    .navbar {
                        order: 3;
                        width: 100%;
                        justify-content: center;
                        flex-wrap: wrap;
                        gap: 14px;
                    }
                }
            `}</style>

            <header className="header">

                <a href="index.html#home" className="logo">
                    AUTO <span>STORE.</span>
                </a>

                <nav className="navbar">
                    <Links />
                </nav>

                <Cart />

            </header>

            <main>

                <section className="categories-hero">

                    <div className="categories-hero-content">

                        <p className="categories-eyebrow">
                            EXPLORE OUR COLLECTION
                        </p>

                        <h1>
                            SHOP BY <span>CATEGORY</span>
                        </h1>

                        <p className="categories-intro">
                            Find the perfect car accessories
                            for your vehicle.
                        </p>

                    </div>

                    <a
                        className="hero-scroll"
                        href="#categories"
                        aria-label="Explore categories"
                    >
                        ↓
                    </a>

                </section>

                <section
                    className="categories-page"
                    id="categories"
                >

                    <div className="categories-section-heading">

                        <p>BUILT AROUND YOUR DRIVE</p>

                        <h2>
                            EXPLORE <span>OUR CATEGORIES</span>
                        </h2>

                        <span>
                            Shop the parts, accessories and essentials
                            already in our collection.
                        </span>

                    </div>

                    <div className="category-toolbar">

                        <button
                            className="category-chip"
                            aria-pressed={!group}
                            onClick={() => selectGroup(null)}
                        >
                            All Products
                        </button>

                    </div>

                    <div className="category-container">

                        {groups.map((g, i) => (

                            <button
                                key={g.id}
                                className={
                                    group === g
                                        ? 'category-card is-active'
                                        : 'category-card'
                                }
                                aria-pressed={group === g}
                                onClick={() => selectGroup(g)}
                            >

                                <img
                                    src={g.image}
                                    alt=""
                                />

                                <span className="category-info">

                                    <span
                                        className="category-symbol"
                                        aria-hidden="true"
                                    >
                                        <svg viewBox="0 0 48 48">
                                            {icons[i]}
                                        </svg>
                                    </span>

                                    <span className="category-count">

                                        {g.items.length}

                                        {g.items.length === 1
                                            ? ' PRODUCT'
                                            : ' PRODUCTS'
                                        }

                                    </span>

                                    <span className="category-card-title">
                                        {g.title}
                                    </span>

                                    <span className="category-subtitle">
                                        {g.categories.join(' · ')}
                                    </span>

                                    <span className="category-link">
                                        Explore →
                                    </span>

                                </span>

                            </button>

                        ))}

                    </div>

                </section>

                <section
                    className="category-products"
                    id="categoryProducts"
                >

                    <div className="categories-section-heading">

                        <p>QUALITY FOR EVERY JOURNEY</p>

                        <h2>
                            PRODUCTS BY <span>CATEGORY</span>
                        </h2>

                        <span aria-live="polite">

                            {visible.length}

                            {visible.length === 1
                                ? ' product'
                                : ' products'
                            }

                            {' in '}

                            {group?.title || 'All Products'}

                        </span>

                    </div>

                    <div className="product-container">

                        {visible.map(product => (

                            <ProductCard
                                key={product.name}
                                product={product}
                            />

                        ))}

                    </div>

                </section>

                <section className="newsletter">

                    <div className="newsletter-copy">

                        <p className="newsletter-eyebrow">
                            STAY UPDATED
                        </p>

                        <h2>
                            Get the latest deals and offers!
                        </h2>

                        <p>
                            Sign up for news on new arrivals
                            and offers from AutoStore.
                        </p>

                    </div>

                    <form
                        className="newsletter-form"
                        onSubmit={subscribe}
                    >

                        <input
                            type="email"
                            aria-label="Email address"
                            placeholder="Enter your email address"
                            required
                        />

                        <button type="submit">
                            SUBSCRIBE →
                        </button>

                        <p
                            className="newsletter-status"
                            role="status"
                        >
                            {notice}
                        </p>

                    </form>

                </section>

            </main>

            <footer className="footer">

                <div className="footer-container">

                    <div className="footer-about">

                        <a
                            className="logo"
                            href="index.html#home"
                        >
                            AUTO<span>STORE</span>
                        </a>

                        <p>
                            Your trusted destination for premium
                            automotive accessories and car products.
                        </p>

                        <div
                            className="footer-socials"
                            aria-label="Social media"
                        >

                            <span
                                aria-label="Facebook"
                                title="Facebook"
                            >
                                f
                            </span>

                            <span
                                aria-label="Instagram"
                                title="Instagram"
                            >

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >

                                    <rect
                                        x="3"
                                        y="3"
                                        width="18"
                                        height="18"
                                        rx="5"
                                    />

                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="4"
                                    />

                                    <circle
                                        className="social-dot"
                                        cx="18"
                                        cy="6"
                                        r="1"
                                    />

                                </svg>

                            </span>

                            <span
                                aria-label="X"
                                title="X"
                            >

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >

                                    <path d="M5 4h4.2l9.8 16h-4.2L5 4Zm0 16L19 4" />

                                </svg>

                            </span>

                        </div>

                    </div>

                    <div className="footer-links">

                        <h3>QUICK LINKS</h3>

                        <Links />

                    </div>

                    <div className="footer-contact">

                        <h3>CONTACT US</h3>

                        <p>Email: info@autostore.com</p>

                        <p>Phone: +383 44 123 456</p>

                        <p>Location: Prishtina, Kosovo</p>

                    </div>

                </div>

                <div className="footer-bottom">

                    <p>
                        © 2026 AutoStore. All Rights Reserved.
                    </p>

                    <p>
                        DRIVE YOUR STYLE. UPGRADE YOUR RIDE.
                    </p>

                </div>

            </footer>

        </>
    );
}

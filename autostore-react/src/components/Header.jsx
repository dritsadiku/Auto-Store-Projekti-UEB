import Cart from './Cart';

function goHome(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function Header({ productsPage = false }) {
    const home = productsPage ? "./#home" : "#home";

    return (
        <header className="header">
            <a href={home} onClick={productsPage ? undefined : goHome} className="logo">
                AUTO <span>STORE.</span>
            </a>

            <nav className="navbar">
                <a href={home} onClick={productsPage ? undefined : goHome}>Home</a>
                <a href={productsPage ? "./categories.html" : "#categories"}>Categories</a>
                <a href={productsPage ? "./all-products.html" : "#products"} className={productsPage ? "active" : undefined} aria-current={productsPage ? "page" : undefined}>Products</a>
                <a href={productsPage ? "./#about" : "#about"}>About Us</a>
                <a href={productsPage ? "./#contact" : "#contact"}>Contact</a>
            </nav>

            <Cart />
        </header>
    );
}

export default Header;
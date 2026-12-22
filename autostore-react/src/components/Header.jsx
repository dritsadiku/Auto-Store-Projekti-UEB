import Cart from './Cart';

function Header() {
    return (
        <header className="header" id="home">
            <a href="#home" className="logo">
                AUTO <span>STORE.</span>
            </a>

            <nav className="navbar">
                <a href="#home">Home</a>
                <a href="#products">Products</a>
                <a href="#categories">Categories</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact</a>
            </nav>

            <Cart />
        </header>
    );
}

export default Header;
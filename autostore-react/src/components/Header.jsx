function Header({ search, setSearch }) {
    return (
        <header className="header" id="home">
            <a href="#home" className="logo">
                AUTO <span>STORE.</span>
            </a>

            <nav className="navbar">
                <a href="#home">Home</a>
                <a href="#categories">Products</a>
                <a href="#categories">Categories</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact</a>
            </nav>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search categories..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>
        </header>
    );
}

export default Header;
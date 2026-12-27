function Footer({ productsPage = false }) {
    const home = productsPage ? "./#home" : "#home";

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-about">
                    <a href={home} className="logo">
                        AUTO <span>STORE.</span>
                    </a>

                    <p>
                        Your trusted destination for premium
                        automotive accessories and car products.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>QUICK LINKS</h3>

                    <a href={home}>Home</a>
                    <a href={productsPage ? "./categories.html" : "#categories"}>Categories</a>
                    <a href={productsPage ? "./all-products.html" : "#products"}>Products</a>
                    <a href={productsPage ? "./#about" : "#about"}>About Us</a>
                    <a href={productsPage ? "./#contact" : "#contact"}>Contact</a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 AutoStore. All Rights Reserved.</p>
                <p>DRIVE YOUR STYLE. UPGRADE YOUR RIDE.</p>
            </div>
        </footer>
    );
}

export default Footer;

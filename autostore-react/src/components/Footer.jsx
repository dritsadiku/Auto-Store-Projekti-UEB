function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-about" id="about">
                    <a href="#home" className="logo">
                        AUTO <span>STORE.</span>
                    </a>

                    <p>
                        Your trusted destination for premium
                        automotive accessories and car products.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>QUICK LINKS</h3>

                    <a href="#home">Home</a>
                    <a href="#categories">Products</a>
                    <a href="#categories">Categories</a>
                    <a href="#about">About Us</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-contact" id="contact">
                    <h3>CONTACT US</h3>

                    <p>Email: info@autostore.com</p>
                    <p>Phone: +383 44 123 456</p>
                    <p>Location: Prishtina, Kosovo</p>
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
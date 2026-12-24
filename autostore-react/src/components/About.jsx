import './About.css';

function About() {
    return (
        <section className="about-section" id="about">
            <div className="about-heading">
                <p>GET TO KNOW US</p>
                <h2>ABOUT <span>AUTOSTORE</span></h2>
            </div>

            <div className="about-content">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
                        alt="Premium sports car"
                    />

                    <div className="image-label">
                        AUTOMOTIVE EXCELLENCE
                    </div>
                </div>

                <div className="about-text">
                    <h3>Driven by Passion</h3>

                    <p>
                        At AutoStore, trust is at the heart of everything we do.
                        We are committed to providing reliable products, quality
                        service and a shopping experience our customers can count
                        on. Our mission is to become your trusted destination for
                        everything your vehicle needs.
                    </p>

                    <p>
                        AutoStore is your destination for automotive
                        accessories, car care products and vehicle parts.
                        We bring everything you need for your car
                        together in one place.
                    </p>

                    <p>
                        Our goal is to make finding quality automotive
                        products simple and enjoyable.
                    </p>
                    <div className="trust-label">
                        YOUR TRUSTED AUTOMOTIVE PARTNER
                    </div>

                    <a href="#products" className="about-btn">
                        EXPLORE PRODUCTS →
                    </a>
                </div>
            </div>

            <div className="about-values">
                <div className="about-value">
                    <div className="value-icon">✦</div>
                    <span>01</span>
                    <h3>Quality Products</h3>
                    <p>Discover carefully selected automotive products.</p>
                </div>

                <div className="about-value">
                    <div className="value-icon">◈</div>
                    <span>02</span>
                    <h3>Wide Selection</h3>
                    <p>Explore accessories, parts and car care essentials.</p>
                </div>

                <div className="about-value">
                    <div className="value-icon">✓</div>
                    <span>03</span>
                    <h3>Customer Focus</h3>
                    <p>Find the right products for your vehicle.</p>
                </div>
            </div>
            <div className="about-team">
                <p>PROJECT TEAM</p>
                <h3>Designed by</h3>

                <div className="team-names">
                    <span>Drit</span>
                    <span>Edi</span>
                    <span>Drilon</span>
                    <span>Anea</span>
                    <span>Asja</span>
                </div>
            </div>
        </section>
    );
}

export default About;
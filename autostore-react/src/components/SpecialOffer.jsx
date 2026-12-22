function SpecialOffer() {
    return (
        <section className="special-offer" id="offers">
            <div className="offer-content">
                <p className="offer-subtitle">LIMITED TIME OFFER</p>

                <h2>
                    UP TO <span>30% OFF</span>
                </h2>

                <h3>ON SELECTED CAR ACCESSORIES</h3>

                <p>
                    Upgrade your driving experience with our
                    exclusive automotive deals.
                </p>

                <a href="#categories" className="offer-btn">
                    EXPLORE OFFERS →
                </a>
            </div>

            <div className="offer-label">
                <span>SPECIAL</span>
                <strong>30%</strong>
                <span>DISCOUNT</span>
            </div>
        </section>
    );
}

export default SpecialOffer;
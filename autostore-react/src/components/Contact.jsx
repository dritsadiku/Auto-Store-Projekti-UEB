import { useState } from 'react';

const contactEmail = 'info@autostore.com';

function Contact() {
    const [showSuccess, setShowSuccess] = useState(false);

    function checkMessage(event) {
        const field = event.target;
        field.setCustomValidity(field.value.trim() ? '' : 'Please enter a message.');
    }

    function sendMessage(event) {
        event.preventDefault();

        // Class demo only. No email is sent.
        event.currentTarget.reset();
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    }

    return (
        <section className="contact-section" id="contact" aria-labelledby="contact-title">
            <div>
                <p className="subtitle">CUSTOMER SUPPORT</p>
                <h2 id="contact-title">CONTACT <span>US</span></h2>
                <p>Need help with a product or an order?</p>
                <address>
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                    <a href="tel:+38344123456">+383 44 123 456</a>
                    <span>Prishtina, Kosovo</span>
                </address>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
                <h3>SEND A MESSAGE</h3>
                <label>
                    Name
                    <input name="name" pattern=".*\S.*" autoComplete="name" placeholder="Your name" maxLength={100} required />
                </label>
                <label>
                    Email
                    <input type="email" name="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
                </label>
                <label>
                    Message
                    <textarea name="message" rows="5" onChange={checkMessage} placeholder="How can we help?" maxLength={2000} required />
                </label>
                <button className="contact-btn" type="submit" disabled={showSuccess}>
                    SEND MESSAGE →
                </button>
            </form>
            {showSuccess && (
                <p className="contact-success" role="status">✓ Email sent successfully!</p>
            )}
        </section>
    );
}

export default Contact;

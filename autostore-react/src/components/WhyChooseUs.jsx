import { useState } from 'react';
import './WhyChooseUs.css';

function WhyChooseUs({ title, benefits }) {
    const [selectedBenefit, setSelectedBenefit] = useState(null);

    return (
        <section className="why-choose-us">
            <h2>{title}</h2>

            <div className="benefits">
                {benefits.map((benefit, index) => (
                    <div
                        className="benefit-card"
                        key={index}
                        onClick={() => setSelectedBenefit(
                            selectedBenefit === index ? null : index
                        )}
                    >
                        <h3>{benefit.name}</h3>
                        <p>{benefit.description}</p>

                        {selectedBenefit === index && (
                            <p>{benefit.details}</p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WhyChooseUs;
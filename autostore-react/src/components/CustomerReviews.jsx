
import { useState } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import reviews from '../reviews.js';
import './CustomerReviews.css';

function CustomerReviews() {
    const [currentReview, setCurrentReview] = useState(0);

    const nextReview = () => {
        setCurrentReview((prev) => (prev + 1) % reviews.length);
    };

    const previousReview = () => {
        setCurrentReview((prev) =>
            (prev - 1 + reviews.length) % reviews.length
        );
    };

    const review = reviews[currentReview];

    return (
        <Container className="reviews-section">
            <h2>CUSTOMER REVIEWS</h2>

            <p className="reviews-description">
                See what our customers say about AutoStore.
            </p>

            <Card className="reviews-box">
                <Card.Body>
                    <div className="reviews-rating">
                        {'★'.repeat(review.rating)}
                        {'☆'.repeat(5 - review.rating)}
                    </div>

                    <p className="reviews-text">
                        "{review.comment}"
                    </p>

                    <h5 className="reviews-author">
                        {review.name}
                    </h5>

                    <p className="reviews-position">
                        {review.role}
                    </p>

                    <p className="reviews-number">
                        {currentReview + 1} / {reviews.length}
                    </p>

                    <div className="reviews-buttons">
                        <Button
                            variant="outline-light"
                            onClick={previousReview}
                        >
                            Previous
                        </Button>

                        <Button
                            variant="danger"
                            onClick={nextReview}
                        >
                            Next
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default CustomerReviews;

import { useState } from 'react';

function ReviewForm() {
  const [reviews, setReviews] = useState([]);
  const [sortOrder, setSortOrder] = useState('desc');

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const text = e.target.text.value;
    const rating = parseInt(e.target.rating.value);

    const newReview = { name, text, rating, id: Date.now() };
    setReviews([newReview, ...reviews]);
    e.target.reset();
  };

  const sortedReviews = [...reviews].sort((a, b) =>
    sortOrder === 'asc' ? a.rating - b.rating : b.rating - a.rating
  );

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-body">

          <h3 className="card-title text-center mb-4 text-primary">
            Submit a Review
          </h3>

          {/* Review Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                name="name"
                type="text"
                className="form-control"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="mb-3">
              <textarea
                name="text"
                className="form-control"
                rows="3"
                placeholder="Write your review..."
                required
              ></textarea>
            </div>

            <div className="mb-3">
              <select name="rating" className="form-select" required>
                <option value="">Select Rating</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} Star{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary rounded-pill">
                Submit Review
              </button>
            </div>
          </form>

          {/* Reviews Section */}
          <hr className="my-4" />

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">All Reviews</h5>
            <div className="btn-group">
              <button
                onClick={() => setSortOrder('asc')}
                className={`btn btn-sm ${
                  sortOrder === 'asc' ? 'btn-primary' : 'btn-outline-primary'
                }`}
              >
                Lowest
              </button>
              <button
                onClick={() => setSortOrder('desc')}
                className={`btn btn-sm ${
                  sortOrder === 'desc' ? 'btn-primary' : 'btn-outline-primary'
                }`}
              >
                Highest
              </button>
            </div>
          </div>

          {/* Reviews List */}
          <ul className="list-group">
            {sortedReviews.map((review) => (
              <li key={review.id} className="list-group-item mb-2 rounded shadow-sm">
                <div className="fw-bold text-primary">{review.name}</div>

                <div className="text-warning">
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </div>

                <p className="mb-0 mt-1 text-muted">
                  {review.text}
                </p>
              </li>
            ))}

            {sortedReviews.length === 0 && (
              <li className="list-group-item text-center text-muted">
                No reviews yet. Be the first to add one!
              </li>
            )}
          </ul>

        </div>
      </div>
    </div>
  );
}

export default ReviewForm;

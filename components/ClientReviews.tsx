import { Star } from "lucide-react";
import { fiverrReviews, fiverrSummary, type FiverrReview } from "@/data/reviews";

const monthYear = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Date(year, month - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

function Stars({ value, label }: { value: number; label?: string }) {
  return (
    <span className="stars" role="img" aria-label={label ?? `${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={n <= Math.round(value) ? "is-on" : ""} />
      ))}
    </span>
  );
}

function ReviewCard({ review, spotlight = false }: { review: FiverrReview; spotlight?: boolean }) {
  return (
    <figure className={`review${spotlight ? " review--spot" : ""}`}>
      <div className="review__top">
        <Stars value={review.rating} />
        {review.repeatClient ? <span className="review__tag">Repeat client</span> : null}
      </div>
      <blockquote>{review.text}</blockquote>
      <figcaption>
        <span className="review__avatar" aria-hidden="true">
          {review.reviewer.charAt(0).toUpperCase()}
        </span>
        <span>
          <strong>{review.reviewer}</strong>
          <small>
            {review.country}, {monthYear(review.date)}
          </small>
        </span>
      </figcaption>
    </figure>
  );
}

const publicReviews = fiverrReviews.filter((review) => !/fiverr|upwork|toptal/i.test(review.text));
const spotlight = publicReviews.slice(0, 3);
const rest = publicReviews.slice(3);
const rows = [rest.filter((_, i) => i % 2 === 0), rest.filter((_, i) => i % 2 === 1)];

export default function ClientReviews() {
  const { rating, reviewCount, breakdown } = fiverrSummary;
  const hasReviews = publicReviews.length > 0;

  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-title" data-glow>
      <span className="glow" aria-hidden="true" />
      <div className="container">
        <div className="reviews__head">
          <div>
            <p className="reviews__source">Client reviews</p>
            <h2 id="reviews-title">What clients said after the work was done.</h2>
          </div>

          <div className="reviews__score">
            {rating ? (
              <div className="reviews__rating">
                <strong>{rating.toFixed(1)}</strong>
                <span>
                  <Stars value={rating} label={`Rated ${rating.toFixed(1)} out of 5`} />
                  {reviewCount ? `${reviewCount} client reviews` : "client reviews"}
                </span>
              </div>
            ) : null}
            {breakdown.length ? (
              <dl className="reviews__breakdown">
                {breakdown.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>
                      <span className="meter" aria-hidden="true">
                        <i style={{ width: `${(item.value / 5) * 100}%` }} />
                      </span>
                      {item.value.toFixed(1)}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>

        {hasReviews ? (
          <div className="reviews__spot">
            {spotlight.map((review, i) => (
              <ReviewCard key={`spot-${i}`} review={review} spotlight />
            ))}
          </div>
        ) : (
          <div className="reviews__empty">
            <p>Client comments appear here after a project is finished.</p>
          </div>
        )}
      </div>

      {hasReviews ? (
        <div className="review-rows" aria-label="More client reviews">
          {rows.map((row, r) => (
            <div className={`review-row review-row--${r + 1}`} key={r}>
              <div className="review-row__track">
                {[0, 1].map((copy) => (
                  <div
                    className="review-row__group"
                    key={copy}
                    aria-hidden={copy === 1 || undefined}
                  >
                    {row.map((review, i) => (
                      <ReviewCard key={`${r}-${copy}-${i}`} review={review} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

import { Star } from "lucide-react";
import PlatformIcon from "@/components/PlatformIcon";
import { fiverrReviews } from "@/data/reviews";

function shortQuote(text: string, max = 140) {
  const sentence = text.split(/(?<=\.)\s/)[0] ?? text;
  if (sentence.length <= max) return sentence;
  const cut = sentence.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

const strip = fiverrReviews.slice(0, 6);

export default function ReviewStrip() {
  if (strip.length === 0) return null;

  return (
    <section className="praise" aria-label="Recent client reviews">
      <div className="container">
        <ul className="praise__row">
          {strip.map((review) => (
            <li key={`${review.reviewer}-${review.date}`}>
              <figure className="praise__card">
                <div className="praise__top">
                  <span className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        aria-hidden="true"
                        className={n <= Math.round(review.rating) ? "is-on" : ""}
                      />
                    ))}
                  </span>
                  <span className="praise__platform">
                    <PlatformIcon name="fiverr" />
                    Fiverr
                  </span>
                </div>
                <blockquote>{shortQuote(review.text)}</blockquote>
                <figcaption>{review.reviewer}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

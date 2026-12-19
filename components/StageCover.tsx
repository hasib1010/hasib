// Resting portfolio-card banner. Hover fades this away so the capture
// underneath can scroll or lift into view.
export default function StageCover({
  title,
  category,
  image,
  frame = "browser",
}: {
  title: string;
  category: string;
  image: string;
  frame?: "browser" | "phone";
}) {
  return (
    <div className="stage-cover" aria-hidden="true">
      <div className="stage-cover__meta">
        <span className="stage-cover__pill">{category}</span>
        <strong className="stage-cover__title">{title}</strong>
      </div>
      <div
        className={`stage-cover__preview${frame === "phone" ? " stage-cover__preview--phone" : ""}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative crop of the same card shot */}
        <img src={image} alt="" />
      </div>
    </div>
  );
}

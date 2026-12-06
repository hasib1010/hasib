import Image from "next/image";
import { featuredWork, moreWork, nameFor } from "@/data/showcase";

// Decorative backdrop. The same projects are listed, with text, further down
// the page. Keep the set small so the homepage does not download every shot.
const skip = new Set(["/work/lab.webp"]);
const shots = [...featuredWork, ...moreWork]
  .filter((study) => study.image && !skip.has(study.image))
  .slice(0, 12)
  .map((study) => ({
    src: study.image,
    alt: `${nameFor(study)} project preview`,
  }));
const columns = [0, 1, 2].map((col) => shots.filter((_, index) => index % 3 === col));

export default function HeroWall() {
  return (
    <div className="wall" aria-hidden="true">
      <div className="wall__plane">
        {columns.map((column, index) => (
          <div className={`wall__col wall__col--${index + 1}`} key={index}>
            <div className="wall__track">
              {[...column, ...column].map((shot, i) => (
                <div className="wall__shot" key={`${shot.src}-${i}`}>
                  <span className="wall__bar">
                    <i />
                    <i />
                    <i />
                  </span>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={640}
                    height={400}
                    sizes="(max-width: 700px) 42vw, 280px"
                    loading="lazy"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

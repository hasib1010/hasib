import Image from "next/image";

export default function GameStage({
  poster,
  icon,
  iconAlt = "Game icon",
  phones,
}: {
  poster: string;
  icon?: string;
  iconAlt?: string;
  phones: { src: string; alt: string }[];
}) {
  return (
    <div className="game-stage" style={{ backgroundImage: `url(${poster})` }}>
      {icon ? (
        <Image className="game-stage__icon" src={icon} alt={iconAlt} width={64} height={64} unoptimized />
      ) : null}
      <div className="game-stage__phones">
        {phones.map((phone) => (
          <div className="phone" key={phone.src}>
            <Image src={phone.src} alt={phone.alt} width={280} height={498} sizes="210px" unoptimized />
          </div>
        ))}
      </div>
    </div>
  );
}

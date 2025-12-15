interface CardsProps {
  name: string;
  imageSrc: string;
}

export default function Cards({ name, imageSrc }: CardsProps) {
  return (
    <div className="m-10">
      <div className="h-80 rounded-3xl mx-auto overflow-hidden shadow-2xs transition-all duration-300 hover:shadow-2xl group relative hover:-translate-y-1">
        {/* tinted overlay on hover */}
        <div className="absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
        {/* name of card  */}
        <h1 className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 flex items-center justify-center text-white text-4xl font-serif">
          {name}
        </h1>
        {/* image of card */}
        <img src={imageSrc} alt="forest" className="hover:brightness-20" />
      </div>
    </div>
  );
}

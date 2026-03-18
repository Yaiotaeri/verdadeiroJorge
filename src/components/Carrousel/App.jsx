import { useEffect, useState } from 'react';

export default function Carrousel({ images = [], interval = 3000 }) {
  const [current, setCurrent] = useState(0);

  if (!images.length) return null;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="relative w-full h-[400px] overflow-hidden rounded-2xl">
      {images.map((img, index) => (
        <img
          key={index}
          src={img.src}
          alt={img.alt || "imagem"}
          className={`absolute w-full h-full object-cover transition-opacity duration-700 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
}
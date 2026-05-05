import { useEffect, useState } from "react";

const quotes = [
  "La belleza comienza en el momento en que decides ser tú misma.",
  "No hay mejor maquillaje que una sonrisa genuina.",
  "Cuida tu piel, es el único lugar en el que tienes que vivir.",
  "El glamour nunca pasa de moda."
];

export default function Quotes() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % quotes.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="quote-section d-flex justify-content-center align-items-center">
      <div className="text-center">
        <i className="bi bi-quote quote-icon"></i>

        <p className="quote-text">
          "{quotes[currentIndex]}"
        </p>

        <div className="quote-dots mt-3">
          {quotes.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
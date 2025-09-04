import React, { useState, useCallback } from "react";
import "./Slider.css";

// Datos de las diapositivas
const SLIDES_DATA = [
  {
    id: 1,
    title: "Highlands",
    subtitle: "Scotland",
    description: "The mountains are calling",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    alt: "Paisaje montañoso de las Highlands de Escocia",
  },
  {
    id: 2,
    title: "Machu Picchu",
    subtitle: "Peru",
    description: "Ancient citadel in the Andes",
    img: "https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?auto=format&fit=crop&w=1200&q=80",
    alt: "Vista aérea de la ciudadela inca de Machu Picchu",
  },
  {
    id: 3,
    title: "Alps",
    subtitle: "Switzerland",
    description: "Snowy peaks & green valleys",
    img: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80",
    alt: "Paisaje alpino suizo con picos nevados y valles verdes",
  },
];

// Hook personalizado para la navegación del slider
const useSliderNavigation = (totalSlides) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  }, [totalSlides]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index) => {
      if (index >= 0 && index < totalSlides) {
        setCurrentIndex(index);
      }
    },
    [totalSlides]
  );

  return {
    currentIndex,
    goToNext,
    goToPrevious,
    goToSlide,
  };
};

// Función para determinar la posición de una diapositiva
const getSlidePosition = (index, currentIndex, totalSlides) => {
  if (index === currentIndex) {
    return "activeSlide";
  }

  const prevIndex = currentIndex === 0 ? totalSlides - 1 : currentIndex - 1;
  if (index === prevIndex) {
    return "lastSlide";
  }

  return "nextSlide";
};

// Componente para una diapositiva individual
const Slide = ({ slide, position }) => (
  <div className={`slide ${position}`}>
    <img src={slide.img} alt={slide.alt || slide.title} loading="lazy" />
    <div className="caption">
      <h2>{slide.title}</h2>
      <h3>{slide.subtitle}</h3>
      <p>{slide.description}</p>
    </div>
  </div>
);

// Componente principal del Slider
const Slider = ({ onSlideChange }) => {
  const { currentIndex, goToNext, goToPrevious } = useSliderNavigation(
    SLIDES_DATA.length
  );

  // Notificar al componente padre cuando cambie la diapositiva
  React.useEffect(() => {
    if (onSlideChange) {
      onSlideChange(SLIDES_DATA[currentIndex]);
    }
  }, [currentIndex, onSlideChange]);

  return (
    <div className="slider" role="region" aria-label="Carrusel de imágenes">
      <button
        className="slider-btn prev"
        onClick={goToPrevious}
        aria-label="Diapositiva anterior"
        type="button"
      >
        ❮
      </button>

      <div className="slides-wrapper">
        {SLIDES_DATA.map((slide, index) => {
          const position = getSlidePosition(
            index,
            currentIndex,
            SLIDES_DATA.length
          );

          return <Slide key={slide.id} slide={slide} position={position} />;
        })}
      </div>

      <button
        className="slider-btn next"
        onClick={goToNext}
        aria-label="Diapositiva siguiente"
        type="button"
      >
        ❯
      </button>
    </div>
  );
};

export default Slider;

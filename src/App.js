import React, { useState, useEffect } from "react";
import Slider from "./components/Slider/Slider";

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(null);

  // Función para manejar el cambio de diapositiva
  const handleSlideChange = (slide) => {
    setCurrentSlide(slide);
  };

  // Aplicar el fondo dinámicamente
  useEffect(() => {
    if (currentSlide) {
      document.body.style.background = `
        linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
        url("${currentSlide.img}") center/cover no-repeat fixed
      `;
    }
  }, [currentSlide]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Carrusel de Imágenes</h1>
      </header>
      <main className="app-main">
        <Slider onSlideChange={handleSlideChange} />
      </main>
    </div>
  );
};

export default App;

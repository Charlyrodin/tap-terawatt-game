// Importamos 'useState' de React, la herramienta para añadir "memoria"
import { useState } from 'react';
import orbNormal from './assets/orbe_normal.png';
import orbTocado from './assets/orbe_tocado.png';
import './App.css';

function App() {
  // Creamos una "caja" en la memoria para guardar la puntuación.
  // Empieza en 0.
  const [score, setScore] = useState(0);

  // Creamos otra "caja" para saber si el orbe está siendo tocado.
  // Empieza en 'false' (no está siendo tocado).
  const [isTapped, setIsTapped] = useState(false);

  // Esta es la función que se ejecutará CADA VEZ que hagamos clic en el orbe.
  const handleOrbClick = () => {
    // 1. Aumentamos la puntuación en 1.
    setScore(score + 1);

    // 2. Activamos el estado "tocado" para cambiar la imagen.
    setIsTapped(true);

    // 3. Después de un instante (100 milisegundos), volvemos a desactivarlo.
    // Esto crea el efecto de "flash" o "pulsación".
    setTimeout(() => {
      setIsTapped(false);
    }, 100);
  };

  return (
    <div className="App">
      <div className="score-container">
        <h1 className="score-label">Vatios Generados</h1>
        {/* Mostramos la puntuación que está guardada en nuestra "memoria" */}
        <p className="score-value">{score}</p>
      </div>

      <div className="orb-container">
        {/*
          - La imagen que se muestra depende de si 'isTapped' es true o false.
          - 'onClick' le dice a la imagen que ejecute nuestra función 'handleOrbClick' cada vez que se le hace clic.
        */}
        <img
          src={isTapped ? orbTocado : orbNormal}
          className="orb"
          alt="Orbe de energía"
          onClick={handleOrbClick}
        />
      </div>

      <div className="energy-container">
        <p className="energy-label">Energía</p>
        <div className="energy-bar-background">
          <div className="energy-bar-foreground"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
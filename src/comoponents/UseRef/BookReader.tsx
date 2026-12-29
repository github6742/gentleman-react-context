// objetivo - 1: nos permite crear una referencia mutable que
// persiste durante todo el cico de de vida del componente
// SIN causar un re - render
// objetivo - 2: hacer referencia a un objetivo del DOM
// alan buscaglia
// Ejemplo:
// Un marcador de un libro que utilizamos la ultima posicion
// de la lectura. NO MODFICA EL CONTENIDO DEL LIBRO.
import { useRef } from "react";
import { useState } from "react";
export const BookReader = () => {
  const currentPageRef = useRef<number>(1);
  const [currentPage, setCurrentPage] = useState(1);

  const nextPage = () => {
    currentPageRef.current += 1;
    console.log(`avanzaste a la painga ${currentPageRef.current}`);
  };

  const previousPage = () => {
    currentPageRef.current > 1 &&
      (currentPageRef.current -= 1) &&
      console.log(`Retroseso a la pagina ${currentPageRef.current}`);
  };

  const goToPage = (page: number) => {
    if (page < 1) {
      console.log(`No se puede saltar a un valor imposible`);
      return;
    }
    currentPageRef.current = page;
    setCurrentPage(50);
    console.log(`Saltaste a la pagina ${currentPageRef.current}`);
  };

  return (
    <div>
      <h2>Lectura de libro</h2>
      <p>Pagina actual: {currentPageRef.current}</p>
      <p>Pagina actual [ STATE]: {currentPage}</p>
      <button onClick={previousPage}>Pagina Anterior</button>
      <button onClick={nextPage}>Pagina Siguiente</button>
      <button
        onClick={() => {
          goToPage(50);
        }}
      >
        Ir a la pagina 50
      </button>
    </div>
  );
};

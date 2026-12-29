// objetivo: memorizar (crea un cache) el resultado de ejecutar una funcion costosa
// para evitar que se vuelva a llamar al metodo
// Ejemplo:
// tenemos una lista de compras y ya calculaste el costo total de hacer toda la compra
// Si no agregamos nada ni tampoco cambio nada, cua es el cosot total ?
import { useMemo } from "react";
import { useState } from "react";

interface Item {
  id: number;
  name: string;
  price: number;
}

export const ShoppinCart = () => {
  const [items, setItems] = useState<Item[]>([
    {
      id: 1,
      name: "Manzana",
      price: 1.5,
    },
    {
      id: 2,
      name: "Pera",
      price: 2.0,
    },
    {
      id: 3,
      name: "Leche",
      price: 1.0,
    },
  ]);
  const [discount, setDiscount] = useState<number>(0);

  //const totalCost = items.reduce((total, item) => total + item.price, 0);
  const totalCost = useMemo(
    () => items.reduce((total, item) => total + item.price, 0),
    [items],
  );

  //const finalCost = totalCost - discount;
  const finalCost = useMemo(() => totalCost - discount, [totalCost, discount]);

  const addItem = () => {
    const newItem = {
      id: items.length + 1,
      name: `Producto ${items.length + 1}`,
      price: Math.random() * 5,
    };

    setItems([...items, newItem]);
  };
  //};
  //
  //export const UseMemo = () => {
  return (
    <div>
      <h2>Lista de Compras</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name}: ${item.price.toFixed(2)}
          </li>
        ))}
      </ul>

      <p>Costo Total: ${totalCost.toFixed(2)}</p>

      <p>
        Descuento: $
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
        />
      </p>
      <p>Costo Final: ${finalCost.toFixed(2)}</p>

      <button onClick={addItem}>Agregar Producto</button>
    </div>
  );
};

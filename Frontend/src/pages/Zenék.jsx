import React from "react";
import { useEffect, useState } from "react";

export default function Zenék() {
  const [zenek, setZenek] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/zenek`)
      .then((response) => {
        if (!response.ok) throw new Error("A zenék betöltése sikertelen!");
        return response.json();
      })
      .then(setZenek)
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <h3>Zenék</h3>
      {zenek.map((zene) => (
        <div key={zene.id}>{zene.cim}</div>
      ))}
    </>
  );
}

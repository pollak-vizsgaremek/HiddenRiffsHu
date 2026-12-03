import React from "react";
import { useEffect, useState } from "react";

export default function Zenék() {
  const [zenek, setZenek] = useState([]);

  async function getZenek() {
    fetch("/api/v1/auth/zenek").then(async (res) => {
      const data = await res.json();
      setZenek(data);
    });
  }

  useEffect(() => {
    getZenek();
  }, []);

  return (
    <>
      <div>
        <div className="navbar">
          <h1 className="cim">HiddenRiffsHu</h1>
          <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
        </div>
        <h3>Zenék</h3>
        {zenek.map((zene) => (
          <div key={zene.id}>
            <h2>cím: {zene.cim}</h2>
            <h2>album: {zene.albumId.name}</h2>
            <h2>banda: {zene.bandaId.name}</h2>
            <h2>műfaj: {zene.mufajId.name}</h2>
          </div>
        ))}
      </div>
    </>
  );
}

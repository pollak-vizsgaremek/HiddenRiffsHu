import React, { useEffect } from "react";
import { useState } from "react";

export default function Albumok() {
  const [albumok, setAlbumok] = useState([]);

  async function getAlbumok() {
    fetch("/api/v1/auth/albumok").then(async (res) => {
      const data = await res.json();
      setAlbumok(data);
    });
  }

  useEffect(() => {
    getAlbumok();
  });

  return (
    <div>
      <div className="navbar">
        <h1 className="cim">HiddenRiffsHu</h1>
        <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
      </div>
      <h3>Albumok</h3>
      {albumok.map((album) => {
        <div>
          <h2>album neve: {album.name}</h2>
          <h2>zenék száma: {album.zenek_szama}</h2>
        </div>;
      })}
    </div>
  );
}

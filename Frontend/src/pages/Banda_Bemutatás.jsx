import React, { useState } from "react";

export default function Műfajok() {
  const [banda, setBanda] = useState([]);
  const [album, setAlbum] = useState([]);
  const [zenek, setZenek] = useState([]);

  return (
    <div>
      <div className="navbar">
        <h1 className="cim">HiddenRiffsHu</h1>
        <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
      </div>
      <h3>Banda Bemutatás</h3>
      <div></div>
    </div>
  );
}

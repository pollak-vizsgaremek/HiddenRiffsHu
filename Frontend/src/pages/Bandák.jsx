import React, { useEffect, useState } from "react";

export default function Bandák() {
  const [bandak, setBandak] = useState([]);

  async function getBandak() {
    fetch("/api/v1/auth/bandak").then(async (res) => {
      const data = await res.json();
      setBandak(data);
    });
  }

  useEffect(() => {
    getBandak();
  }, []);

  return (
    <div>
      <div className="navbar">
        <h1 className="cim">HiddenRiffsHu</h1>
        <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
      </div>
      <h3>Bandák</h3>
      {bandak.map((banda) => {
        <div></div>;
      })}
    </div>
  );
}

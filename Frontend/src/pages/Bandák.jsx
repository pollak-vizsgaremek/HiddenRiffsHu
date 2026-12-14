import React, { useEffect, useState } from "react";
import { Link } from "react-router";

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
        <h3 className="felirat">Bandák</h3>
      </div>
      <div className="bandak">
        {bandak.map((banda) => {
          <div className="row" id={banda.id}>
            <Link to="/bandabemutato/:banda.id">
              <h3>{banda.name}</h3>
            </Link>
          </div>;
        })}
      </div>
    </div>
  );
}

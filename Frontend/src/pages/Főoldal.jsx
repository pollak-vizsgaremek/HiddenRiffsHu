import React from "react";
import { Link } from "react-router";

export default function Főoldal() {
  return (
    <div>
      <div className="navbar">
        <h1 className="cim">HiddenRiffsHu</h1>
        <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
      </div>
      <div className="szoveg">
        A HiddenRiffsHu magyar alternatív zenekarokkal foglalkozik -akiknek még
        nem sikerült a felszínre törni-. Ha szeretnél megismerni aktív hazai
        zenekarokat az alternatív összes műfajában, ez az oldal neked szól!{" "}
        <br /> Ha úgy gondolod, hogy a te bandád is ide illik, vedd fel velünk a
        kapcsolatot!
      </div>
      <div className="btns">
        <h3 className="fooldalszoveg">Műfajok:</h3>
        <button type="button">Metal</button>
        <button type="button">Rock</button>
        <button type="button">Punk</button>
        <button type="button">Alter</button>
      </div>
      <div className="elerhetosegek">
        <h2>Elérhetőségek: </h2>
        <h2>instagram: @hiddenriffshu</h2>
        <h2>tiktok: @hiddenriffshu</h2>
        <h2>facebook: HiddenRiffsHungary</h2>
      </div>
    </div>
  );
}

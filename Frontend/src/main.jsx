import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";

const MainPage = lazy(() => import("./pages/Főoldal.jsx"));
const BemutatoPage = lazy(() => import("./pages/Banda_Bemutatás.jsx"));
const BandakPage = lazy(() => import("./pages/Bandák.jsx"));
const AlbumokPage = lazy(() => import("./pages/Albumok.jsx"));
const ZenekPage = lazy(() => import("./pages/Zenék.jsx"));
const FelvetelPage = lazy(() => import("./pages/Zene_Felvétel.jsx"));
const RegisztracioPage = lazy(() => import("./pages/Regisztráció.jsx"));
const BejelentkezesPage = lazy(() => import("./pages/Bejelentkezés.jsx"));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div>Betöltés...</div>}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/regisztracio" element={<RegisztracioPage />} />
          <Route path="/bejelentkezes" element={<BejelentkezesPage />} />
          <Route path="/felvetel" element={<FelvetelPage />} />
          <Route path="/bandabemutato" element={<BemutatoPage />} />
          <Route path="/zenek" element={<ZenekPage />} />
          <Route path="/bandak" element={<BandakPage />} />
          <Route path="/albumok" element={<AlbumokPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);

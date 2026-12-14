import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";

// betöltő animáció idejének beállítása (ms)
const LOADER_MS = 1000;

const minDelay = new Promise((resolve) => setTimeout(resolve, LOADER_MS));

const lazyWithDelay = (importFn) =>
  lazy(() => Promise.all([importFn(), minDelay]).then(([module]) => module));

const MainPage = lazyWithDelay(() => import("./pages/Főoldal.jsx"));
const BemutatoPage = lazyWithDelay(() => import("./pages/Banda_Bemutatás.jsx"));
const BandakPage = lazyWithDelay(() => import("./pages/Bandák.jsx"));
const AlbumokPage = lazyWithDelay(() => import("./pages/Albumok.jsx"));
const ZenekPage = lazyWithDelay(() => import("./pages/Zenék.jsx"));
const RegisztracioPage = lazyWithDelay(() => import("./pages/Regisztráció.jsx"));
const BejelentkezesPage = lazyWithDelay(() => import("./pages/Bejelentkezés.jsx"));
const TortaPage = lazyWithDelay(() => import("./pages/Törtnénelem.jsx"));

//betöltő animáció
const Loader = () => (
  <div className="loader" style={{ "--duration": `${LOADER_MS}ms` }}>
    <div className="loader-ring" />
    <p className="loader-text">Betöltés...</p>
    <div className="loader-bar">
      <span />
    </div>
  </div>
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/regisztracio" element={<RegisztracioPage />} />
          <Route path="/bejelentkezes" element={<BejelentkezesPage />} />
          <Route path="/bandabemutato" element={<BemutatoPage />} />
          <Route path="/zenek" element={<ZenekPage />} />
          <Route path="/bandak" element={<BandakPage />} />
          <Route path="/albumok" element={<AlbumokPage />} />
          <Route path="/tortenelem" element={<TortaPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
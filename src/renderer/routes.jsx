import React from "react";
import { HashRouter, Routes as DomRoutes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Setup from "./pages/Setup/Setup";

export function Routes() {
  return (
    <HashRouter>
      <DomRoutes>
        <Route path="/" element={<Home />} />
        <Route path="/setup" element={ <Setup/> } />
      </DomRoutes>
    </HashRouter>
  );
}

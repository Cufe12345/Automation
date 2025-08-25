import React from "react";
import { HashRouter, Routes as DomRoutes, Route } from "react-router-dom";

import Home from "./pages/Home";

export function Routes() {
  return (
    <HashRouter>
      <DomRoutes>
        <Route path="/" element={<Home />} />
      </DomRoutes>
    </HashRouter>
  );
}

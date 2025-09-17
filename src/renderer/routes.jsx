import React from "react";
import { HashRouter, Routes as DomRoutes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Setup from "./pages/Setup/Setup";
import Ready from "./pages/Ready";
import CreateAutomation from "./pages/Create/CreateAutomation";
import CreateModel from "./pages/Create/CreateModel";
import RunningAutomation from "./pages/RunningAutomation";

export function Routes() {
  return (
    <HashRouter>
      <DomRoutes>
        <Route path="/" element={<Home />} />
        <Route path="/setup" element={ <Setup/> } />
        <Route path="/ready" element={ <Ready/> }/>
        <Route path="/createAutomation" element={ <CreateAutomation/> }/>
        <Route path="/createModel" element={ <CreateModel/> }/>
        <Route path="/runningAutomation" element={<RunningAutomation/> }/>
      </DomRoutes>
    </HashRouter>
  );
}

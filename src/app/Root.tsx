import React from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Main } from "../pages/Main";

export const Root = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
      </Routes>
    </BrowserRouter>
  );
};

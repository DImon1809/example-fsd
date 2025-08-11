import React from "react";
import { Loader } from "../../shared";

const MainComponent = React.lazy(() => import("./Main"));

export const Main = () => {
  return (
    <React.Suspense fallback={<Loader />}>
      <MainComponent />
    </React.Suspense>
  );
};

"use client"

import { observer } from "mobx-react-lite";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import { Suspense } from "react";
import { ErrorScreen } from "./components/ErrorScreen";
import { Game } from "./components/Game";
import { LoadingScreen } from "./components/LoadingScreen";

export const Home = observer(() => {
  return (
    <ErrorBoundary fallback={<ErrorScreen />}>
      <Suspense fallback={<LoadingScreen />}>
        <Game />
      </Suspense>
    </ErrorBoundary>
  );
});

export default Home;

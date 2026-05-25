import { lazy, Suspense, useEffect } from "react";
import "./App.css";
import { LoadingProvider } from "./context/LoadingProvider";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));

const App = () => {
  useEffect(() => {
    // Register section-wide scroll animations after first paint
    import("./components/utils/GsapScroll").then(({ setSectionTimelines }) => {
      requestAnimationFrame(() => setSectionTimelines());
    });
  }, []);

  return (
    <LoadingProvider>
      <Suspense fallback={null}>
        <MainContainer>
          <Suspense fallback={null}>
            <CharacterModel />
          </Suspense>
        </MainContainer>
      </Suspense>
    </LoadingProvider>
  );
};

export default App;

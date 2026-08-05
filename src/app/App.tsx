import { BrowserRouter, useRoutes } from "react-router-dom";
import { AppProvider } from "./providers/appProvider";
import { routes } from "./router/routes";

function AppRoutes() {
  const element = useRoutes(routes);
  return element;
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider as ThemeUIProvider } from "theme-ui";
import { I18nProvider } from "./i18n";
import { themeUI } from "./theme-ui";
import App from "./App.tsx";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeUIProvider theme={themeUI}>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ThemeUIProvider>
  </StrictMode>
);

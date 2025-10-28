import { useT } from "./i18n";
import { BUILDINGS } from "./config/buildings";
import Elevator from "./components/elevator";
import { CallCenterProvider } from "./context/call-center";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";
import {
  Campus,
  BuildingWrap,
  BuildingTitle,
  ElevatorsGrid,
  Global,
} from "./ui";
import { LangSelect } from "./components/lang-select";

export default function App() {
  const { t } = useT();

  return (
    <ThemeProvider theme={theme}>
      <Global />
      <div className="app">
        <div className="topbar">
          <LangSelect />
        </div>

        <div style={{ width: "100%", maxWidth: 920 }}>
          <h2 style={{ textAlign: "center", marginBottom: 16 }}>
            {t("title")}
          </h2>

          <Campus>
            {BUILDINGS.map((b) => (
              <CallCenterProvider key={b.id}>
                <BuildingWrap>
                  <BuildingTitle>{b.title}</BuildingTitle>
                  <ElevatorsGrid>
                    {Array.from({ length: b.elevators }, (_, idx) => (
                      <Elevator
                        key={`${b.id}-${idx}`}
                        id={`${b.id}-${idx}`}
                        floorsCount={b.floors}
                        label={`Elevator ${idx + 1}`}
                      />
                    ))}
                  </ElevatorsGrid>
                </BuildingWrap>
              </CallCenterProvider>
            ))}
          </Campus>
        </div>
      </div>
    </ThemeProvider>
  );
}

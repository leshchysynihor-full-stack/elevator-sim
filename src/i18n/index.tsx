/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import en from "./en.json";
import pl from "./pl.json";

type Dict = Record<string, string>;
const dictionaries: Record<string, Dict> = { en, pl };

type Ctx = {
  lang: keyof typeof dictionaries;
  t: (k: string, vars?: Record<string, string | number>) => string;
  setLang: (l: keyof typeof dictionaries) => void;
};

const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<keyof typeof dictionaries>(
    (localStorage.getItem("lang") as keyof typeof dictionaries) || "en"
  );
  const dict = dictionaries[lang] || dictionaries.en;
  const t = useCallback(
    (k: string, vars?: Record<string, string | number>) => {
      const s = dict[k] ?? k;
      if (!vars) return s;
      return Object.keys(vars).reduce(
        (acc, key) => acc.replaceAll(`{{${key}}}`, String(vars[key])),
        s
      );
    },
    [dict]
  );
  const setLang = useCallback((l: keyof typeof dictionaries) => {
    localStorage.setItem("lang", l);
    setLangState(l);
  }, []);
  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useT() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useT must be used within I18nProvider");
  return ctx;
}

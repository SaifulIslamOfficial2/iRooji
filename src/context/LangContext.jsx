import React, { createContext, useContext, useState } from 'react';
import { UI_TEXT } from '../utils/constants';

// Safe default so useLang() never returns null if used outside <LangProvider>.
const LangContext = createContext({
  lang: 'bn',
  t: UI_TEXT.bn,
  toggle: () => {},
  setLangDirect: () => {},
});

export function LangProvider({ children }) {
  const [lang, setLang] = useState('bn');
  const t = UI_TEXT[lang] || UI_TEXT.bn;
  const toggle = () => setLang(l => l==='bn'?'en':l==='en'?'bl':'bn');
  const setLangDirect = (l) => setLang(l);
  return (
    <LangContext.Provider value={{ lang, t, toggle, setLangDirect }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

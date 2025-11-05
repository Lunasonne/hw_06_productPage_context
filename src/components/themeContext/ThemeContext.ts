  import { createContext, useState, useContext } from "react";
import type { JSX, ReactNode } from "react";

export interface ThemeContextType {
  theme: string;
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined> (undefined);
export default ThemeContext


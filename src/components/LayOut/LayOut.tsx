import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import { useTheme } from "../themeContext/useTheme";
import style from "./LayOut.module.css";
import type { JSX } from "react";

export default function LayOut(): JSX.Element {
  const { theme } = useTheme();

  return (
    <div className={`${style.container} ${theme === "dark" ? style.dark : style.light}`}>
      <NavBar />
      <Outlet />
    </div>
  );
}
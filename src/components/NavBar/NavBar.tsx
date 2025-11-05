import type { JSX } from 'react';
import style from './NavBar.module.css'
import { NavLink } from 'react-router-dom';
import { useTheme } from "../themeContext/useTheme";

export default function NavBar():JSX.Element {
     const { theme, toggleTheme } = useTheme();
       return(
        <nav className={style.navigation}>
            <ul className={style.list}>
           
            <li className={style.listElement}>
            <NavLink to="home" className={style.link}>
            Home
            </NavLink>
            </li>
                
             <li className={style.listElement}>
            <NavLink to="productspage" className={style.link}>
            ProductsPage
            </NavLink>
            </li>
           
            <li/>  
      <button type="button" className={style.themeToggle } onClick={toggleTheme} >Переключить тему (текущая: {theme})</button>
            </ul>
        </nav>
    )
}
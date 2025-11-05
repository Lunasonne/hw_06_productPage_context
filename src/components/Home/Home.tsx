import type { JSX } from "react";
import style from "./Home.module.css"
 


export default function Home():JSX.Element {
  return (
    
 <section className={style.home}> 
       <div className={style.textBox}>
      <h1>Добро пожаловать на наш сайт</h1>
      <p>Здесь вы можете приобрести товары на любой вкус </p>
      <p> Отличное качество, приятные скидки и быстрая доставка  </p>
    </div>
      </section>
  )
}
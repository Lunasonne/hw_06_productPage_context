import { useEffect, useState, type JSX } from "react";
import type Product from "./types/Product";
import { Link } from "react-router-dom";


export default function ProductsPage(): JSX.Element {
    const [products, setProduct] = useState<Product[]>([]);
  
    async function loadProducts(): Promise<void> {
    const res = await fetch("https://fakestoreapi.com/products");
    const arr = await res.json();
    setProduct(arr)
    }
    useEffect(() => {loadProducts()},[])
    return (
        <div>
 <ul>
        {products.map((product)=>(
            <li style={{border: 'solid black 2px', margin:'10px'}} key={product.id}>
             
        <img src={product.image} alt="fotoProduct" />
              
            <div>наименование:{product.title}</div>
            <div>цена: {product.price} </div>
            <div>описание: {product. description}</div>
           
            <div>rating : {product.rating.rate}  {product.rating.count}</div>
          <Link to= {String(product.id)}>к продукту </Link>
            </li>
        ))}
      </ul>
        </div>
    )
}

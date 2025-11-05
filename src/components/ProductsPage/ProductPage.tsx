import { useEffect, useState, type JSX } from "react";
import { Link, useParams } from "react-router-dom";
import type Product from "./types/Product";


export default function ProductPage(): JSX.Element {
    const { productId } = useParams();
    const initialValue: Product = {
        id: 0,
        title: "",
        price: 0,
        description: "",
        image: "",
        rating: {
            rate: 0,
            count: 0
        } }

    const [product, setProduct] = useState<Product>(initialValue)

    useEffect(() => {
        async function loadProduct(): Promise<void> {
            const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
            const obj = await res.json();
            setProduct(obj) }

        loadProduct()}, [product.id])

    return (
        <div style={{ border: 'solid black 2px', margin: '10px' }} key={product.id}>
            <div>наименование: {product.title}</div>
            <div>цена: {product.price}</div>
            <div> описание {product.description} </div>
            <div>рейтинг : {product.rating.rate}  {product.rating.count}</div>

            <Link to="../productspage">К списку продуктов</Link>
        </div>
    )
}

function productParams(): { productId: any; } {
    throw new Error("Function not implemented.");
}

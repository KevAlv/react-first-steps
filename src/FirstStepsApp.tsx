import { ItemCounter } from "./shoping-cart/ItemCounter";

interface ItemInCart {
    productName: string;
}

const itemsInCart: ItemInCart[] = [
    { productName: "Nintendo Switch" },
    { productName: "Playstation 5" },
    { productName: "Xbox Series X"},
]
export function FirstStepsApp() {
    return (
        <>
            <h1>Carrito de compras</h1>
        {
            itemsInCart.map(item => (
                <ItemCounter key={item.productName} productName={item.productName}/>
            ))
        }
        </>
    )
}

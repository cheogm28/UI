import { ItemCounter } from "./shopping-cart/ItemCounter";

interface itemInCart {
    id: number,
    productName: String,
    quantity: number
}

const itemsInCart: itemInCart[] = [
    {   
        id: 1,
        productName: "item1",
        quantity: 1
    },
    {
        id: 2,
        productName: "item2",
        quantity: 2
    }
]

export function FirstStepsApp() {
    return (
        <>
            <h1> Shopping Cart ! </h1>
            {itemsInCart.map(({productName, quantity, id }) => 
                (<ItemCounter name={productName} quantity={quantity} key={id}></ItemCounter>)
            )}
        </>
    );
}
interface Props {
    productName: string;
    quantity?: number;
}

import { useState } from "react"
export const ItemCounter = ({ productName }: Props) => {
    const [counter, setCounter] = useState(0)

    const handleAdd = () => {
        setCounter(counter +1)
    }

    const handleSubstract = () => {
        if (counter === 1) {
            return
        }
        setCounter(counter - 1)

    }

    return (
        <section style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
            <span style={{width: '150px'}}>
                {productName}
            </span>
            <button onClick={handleSubstract}> -1 </button>
            <span>{counter}</span>
            <button onClick={handleAdd}> +1 </button>
        </section>
    )
}
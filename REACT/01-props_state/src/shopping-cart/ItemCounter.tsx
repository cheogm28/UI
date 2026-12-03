import { useState, type CSSProperties } from 'react'

import styles from  './ItemCounter.module.css';

interface ItemCounterProps  {
    name: String,
    quantity?: number
}


export function ItemCounter({ name, quantity = 0 }: ItemCounterProps) {
    const [count, setCount] = useState(0);
    const handleAdd = () => setCount(count+1) ;
    const handelSubstract = () => setCount(count>0?count-1:0);
    return (
        
        <section className={styles['item-row']}>
            <h3>{name}</h3>
            <button
            onClick={handleAdd}
            >+1</button>
            <span>{count}</span>
            <button
            onClick={handelSubstract}
            >-1</button>
        </section>
        
    )
}

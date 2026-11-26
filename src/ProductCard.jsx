import styles from './ProductCard.module.css'



export default function ProductCard(props) {
    return (
        <article className={styles.card}>
            <h2>{props.name}</h2>
            <p>₪{props.price.toFixed(2)}</p>
            <p>{props.inStock ? 'במלאי' : 'אזל מהמלאי'}</p>

            <button
                type="button"
                disabled={!props.inStock}
                onClick={() => props.onSelect(props.name)}
            >
                בחר מוצר
            </button>

        </article>
    )
}
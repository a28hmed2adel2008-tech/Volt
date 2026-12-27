import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext.jsx'
import { fallbackImg } from '../../data/products.js'
import style from './ProductCard.module.css'

function ProductCard(props) {
  let product = props.product
  let { addToCart } = useContext(CartContext)
  let off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  return (
    <article className={style.card}>
      <Link to={'/product/' + product.id} className={style.imgBox}>
        <img
          src={product.img}
          alt={product.name + ' ' + product.model}
          loading="lazy"
          onError={function (e) { e.target.src = fallbackImg }}
        />
        {off ? <span className={style.off}>خصم {off}%</span> : null}
      </Link>
      <div className={style.body}>
        <Link to={'/product/' + product.id} className={style.name}>
          {product.name} <bdi className={style.model}>{product.model}</bdi>
        </Link>
        <p className={style.spec}>{product.spec}</p>
        {product.tag ? <span className={style.tag}>{product.tag}</span> : null}
        <div className={style.row}>
          <p className={style.price}>
            {product.price.toLocaleString('en-US')} جنيه
            {product.oldPrice ? <s>{product.oldPrice.toLocaleString('en-US')}</s> : null}
          </p>
        </div>
        {product.stock ? (
          <button className={style.add} onClick={function () { addToCart(product) }}>
            <i className="fa-solid fa-bag-shopping"></i> إضافة للسلة
          </button>
        ) : <span className={style.out}>غير متوفر</span>}
      </div>
    </article>
  )
}

export default ProductCard

import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CartContext } from '../../context/CartContext.jsx'
import { cats, products, fallbackImg } from '../../data/products.js'
import ProductCard from '../ProductCard/ProductCard.jsx'
import style from './ProductDetails.module.css'

function ProductDetails() {
  let { id } = useParams()
  let { addToCart } = useContext(CartContext)
  let product = products.find(function (item) {
    return item.id == id
  })

  if (!product) {
    return (
      <main className="wrap">
        <section className={style.page}>
          <div className={style.empty}>
            <p className={style.bigNum}>404</p>
            <h1>المنتج ده مش موجود</h1>
            <p>ممكن يكون اتشال من المتجر أو الرابط غلط.</p>
            <Link to="/products" className={style.btn}>تصفح المنتجات</Link>
          </div>
        </section>
      </main>
    )
  }

  let cat = cats.find(function (item) {
    return item.id == product.cat
  })
  let off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  let hours = product.battery ? product.battery.split(' ')[0] : ''
  let similar = products.filter(function (item) {
    return item.cat == product.cat && item.id != product.id
  })
  if (similar.length < 4) {
    let rest = products.filter(function (item) {
      return item.cat != product.cat && item.id != product.id
    })
    similar = similar.concat(rest).slice(0, 4)
  }

  return (
    <main className="wrap">
      <section className={style.page}>
        <p className={style.crumb}>
          <Link to="/products">المنتجات</Link>
          <span>/</span>
          {cat ? cat.name : ''}
          <span>/</span>
          <bdi className={style.model}>{product.model}</bdi>
        </p>
        <div className={style.top}>
          <div className={style.imgBox}>
            <img
              src={product.hero ? product.hero : product.img}
              alt={product.name + ' ' + product.model}
              onError={function (e) { e.target.src = fallbackImg }}
            />
            {off ? <span className={style.off}>خصم {off}%</span> : null}
          </div>
          <div className={style.info}>
            <p className={style.kicker}>{cat ? cat.name : ''}</p>
            <h1 className={style.title}>
              {product.name} <bdi className={style.model}>{product.model}</bdi>
            </h1>
            <p className={style.spec}>{product.spec}</p>
            {product.tag ? <span className={style.tag}>{product.tag}</span> : null}
            <div className={style.nums}>
              {hours ? (
                <div className={style.num}>
                  <strong>{hours}h</strong>
                  <span>بطارية</span>
                </div>
              ) : null}
              <div className={style.num}>
                <strong>{product.price.toLocaleString('en-US')}</strong>
                <span>جنيه</span>
              </div>
              {off ? (
                <div className={style.num}>
                  <strong>{off}%</strong>
                  <span>خصم</span>
                </div>
              ) : null}
            </div>
            <p className={style.price}>
              {product.price.toLocaleString('en-US')} جنيه
              {product.oldPrice ? <s>{product.oldPrice.toLocaleString('en-US')}</s> : null}
            </p>
            {product.stock ? (
              <button className={style.btn} onClick={function () { addToCart(product) }}>
                <i className="fa-solid fa-cart-plus"></i> ضيف للسلة
              </button>
            ) : <p className={style.out}>غير متوفر دلوقتي</p>}
          </div>
        </div>
        <section className={style.tableBox}>
          <h2>المواصفات</h2>
          <table className={style.table}>
            <tbody>
              <tr>
                <th>الموديل</th>
                <td><bdi className={style.model}>{product.model}</bdi></td>
              </tr>
              <tr>
                <th>البراند</th>
                <td><bdi className={style.model}>{product.brand}</bdi></td>
              </tr>
              <tr>
                <th>القسم</th>
                <td>{cat ? cat.name : ''}</td>
              </tr>
              {product.battery ? (
                <tr>
                  <th>البطارية</th>
                  <td>{product.battery}</td>
                </tr>
              ) : null}
              <tr>
                <th>أهم المواصفات</th>
                <td>{product.spec}</td>
              </tr>
              {product.tag ? (
                <tr>
                  <th>ملحوظة</th>
                  <td>{product.tag}</td>
                </tr>
              ) : null}
              <tr>
                <th>الحالة</th>
                <td>{product.stock ? 'متوفر' : 'غير متوفر'}</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section className={style.similar}>
          <h2>منتجات مشابهة</h2>
          <div className={style.grid}>
            {similar.map(function (item) {
              return <ProductCard key={item.id} product={item} />
            })}
          </div>
        </section>
      </section>
    </main>
  )
}

export default ProductDetails

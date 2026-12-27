import { useContext, useState } from 'react'
import { CartContext } from '../../context/CartContext.jsx'
import { cats, products } from '../../data/products.js'
import ProductCard from '../ProductCard/ProductCard.jsx'
import style from './Product.module.css'

function Product() {
  let { cat, setCat } = useContext(CartContext)
  let [search, setSearch] = useState('')

  let list = products.filter(function (product) {
    let word = search.trim().toLowerCase()
    let inCat = cat == 'all' || product.cat == cat
    let inSearch = !word || product.name.includes(word) || product.model.toLowerCase().includes(word) || product.brand.toLowerCase().includes(word)
    return inCat && inSearch
  })

  function clearAll() {
    setCat('all')
    setSearch('')
  }

  return (
    <main className={'wrap ' + style.page}>
      <p className={style.kicker}>مختبر الصوت</p>
      <div className={style.head}>
        <h1 className={style.title}>المنتجات</h1>
        <p className={style.count}><span>{list.length}</span> نتيجة</p>
      </div>
      <div className={style.tools}>
        <div className={style.chips} role="group" aria-label="فلترة بالأقسام">
          <button className={cat == 'all' ? style.chipOn : style.chip} onClick={function () { setCat('all') }} aria-pressed={cat == 'all'}>الكل</button>
          {cats.map(function (item) {
            return (
              <button key={item.id} className={cat == item.id ? style.chipOn : style.chip} onClick={function () { setCat(item.id) }} aria-pressed={cat == item.id}>
                {item.name}
              </button>
            )
          })}
        </div>
        <div className={style.search}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="search"
            placeholder="دور بالاسم أو الموديل أو البراند"
            aria-label="بحث في المنتجات"
            value={search}
            onChange={function (e) { setSearch(e.target.value) }}
          />
        </div>
      </div>
      {list.length ? (
        <div className={style.grid}>
          {list.map(function (product) {
            return <ProductCard key={product.id} product={product} />
          })}
        </div>
      ) : (
        <div className={style.empty}>
          <h2>مفيش منتج بالاسم ده</h2>
          <p>جرب كلمة تانية أو امسح البحث والفلتر.</p>
          <button className={style.clear} onClick={clearAll}>امسح البحث</button>
        </div>
      )}
    </main>
  )
}

export default Product

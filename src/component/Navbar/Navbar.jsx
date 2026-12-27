import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext.jsx'
import { cats, products, fallbackImg } from '../../data/products.js'
import style from './Navbar.module.css'

function Navbar() {
  let { cartCount, user, setCat } = useContext(CartContext)
  let [menu, setMenu] = useState(false)
  let [search, setSearch] = useState('')
  let [open, setOpen] = useState(false)

  let results = products.filter(function (product) {
    let word = search.trim().toLowerCase()
    if (!word) return false
    return product.name.includes(word) || product.model.toLowerCase().includes(word) || product.brand.toLowerCase().includes(word)
  })

  function onKey(e) {
    if (e.key == 'Escape') {
      setMenu(false)
      setOpen(false)
    }
  }

  return (
    <header className={style.head} onKeyDown={onKey}>
      <div className={style.top}>توصيل مجاني للطلبات فوق 2,000 جنيه</div>
      <nav className={'wrap ' + style.nav} aria-label="التنقل الرئيسي">
        <button className={style.burger} onClick={function () { setMenu(!menu) }} aria-label="القائمة" aria-expanded={menu}>
          <i className="fa-solid fa-bars"></i>
        </button>
        <Link to="/" className={style.logo}><span className={style.mark}><i className="fa-solid fa-bolt"></i></span>VOLT</Link>
        <div className={style.links}>
          <Link to="/">الرئيسية</Link>
          <Link to="/products" onClick={function () { setCat('all') }}>المنتجات</Link>
          <Link to="/about">من نحن</Link>
          <span className={style.sep}></span>
          {cats.map(function (cat) {
            return <Link key={cat.id} to="/products" onClick={function () { setCat(cat.id) }}>{cat.name}</Link>
          })}
        </div>
        <div className={style.search}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="search"
            placeholder="دور بالموديل أو البراند"
            aria-label="بحث"
            value={search}
            onChange={function (e) { setSearch(e.target.value); setOpen(true) }}
            onFocus={function () { setOpen(true) }}
          />
          {open && search.trim() ? (
            <div className={style.results}>
              <p className={style.count}>{results.length} نتيجة</p>
              {results.length ? results.map(function (product) {
                return (
                  <Link key={product.id} to={'/product/' + product.id} className={style.result} onClick={function () { setOpen(false) }}>
                    <img src={product.img} alt="" onError={function (e) { e.target.src = fallbackImg }} />
                    <span>{product.name} <bdi>{product.model}</bdi></span>
                    <span className={style.price}>{product.price.toLocaleString('en-US')} جنيه</span>
                  </Link>
                )
              }) : (
                <div className={style.empty}>
                  <p>مفيش منتج بالاسم ده</p>
                  <button onClick={function () { setSearch('') }}>امسح البحث</button>
                </div>
              )}
            </div>
          ) : null}
        </div>
        <Link to="/login" className={style.icon} aria-label="الحساب">
          <i className="fa-regular fa-user"></i>
          {user ? <span className={style.userName}>{user.name.split(' ')[0]}</span> : null}
        </Link>
        <Link to="/cart" className={style.icon} aria-label="السلة">
          <i className="fa-solid fa-bag-shopping"></i>
          {cartCount ? <span className={style.badge}>{cartCount}</span> : null}
        </Link>
      </nav>
      {menu ? (
        <div className={'wrap ' + style.mobileLinks}>
          <Link to="/" onClick={function () { setMenu(false) }}>الرئيسية</Link>
          <Link to="/products" onClick={function () { setCat('all'); setMenu(false) }}>المنتجات</Link>
          <Link to="/about" onClick={function () { setMenu(false) }}>عنا</Link>
          {cats.map(function (cat) {
            return <Link key={cat.id} to="/products" onClick={function () { setCat(cat.id); setMenu(false) }}>{cat.name}</Link>
          })}
        </div>
      ) : null}
    </header>
  )
}

export default Navbar

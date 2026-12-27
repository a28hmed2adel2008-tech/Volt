import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext.jsx'
import { cats } from '../../data/products.js'
import style from './Footer.module.css'

function Footer() {
  let { setCat } = useContext(CartContext)

  function goTop() {
    window.scrollTo(0, 0)
  }

  return (
    <footer className={style.foot}>
      <div className={'wrap ' + style.grid}>
        <div>
          <p className={style.logo}><span className={style.mark}><i className="fa-solid fa-bolt"></i></span>VOLT</p>
          <p className={style.text}>سماعات وإلكترونيات بضمان وكيل، والتوصيل لكل المحافظات.</p>
        </div>
        <div>
          <h3>الأقسام</h3>
          {cats.map(function (cat) {
            return <Link key={cat.id} to="/products" onClick={function () { setCat(cat.id); goTop() }}>{cat.name}</Link>
          })}
        </div>
        <div>
          <h3>خدمة العملاء</h3>
          <Link to="/about" onClick={goTop}>من نحن </Link>
          <Link to="/products" onClick={function () { setCat('all'); goTop() }}>المنتجات</Link>
          <Link to="/cart" onClick={goTop}>السلة</Link>
          <Link to="/login" onClick={goTop}>حسابي</Link>
        </div>
        <div>
          <h3>الدفع والتوصيل</h3>
          <p className={style.text}>دفع عند الاستلام، وتقسيط بدون فوائد على منتجات مختارة. الإرجاع خلال 14 يوم.</p>
          <div className={style.social}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="فيسبوك"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="إنستجرام"><i className="fa-brands fa-instagram"></i></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="يوتيوب"><i className="fa-brands fa-youtube"></i></a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="تيك توك"><i className="fa-brands fa-tiktok"></i></a>
          </div>
        </div>
      </div>
      <div className={'wrap ' + style.bottom}>VOLT © 2026</div>
    </footer>
  )
}

export default Footer

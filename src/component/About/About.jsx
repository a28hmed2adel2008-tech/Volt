import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext.jsx'
import { cats } from '../../data/products.js'
import style from './About.module.css'

function About() {
  let { setCat } = useContext(CartContext)

  return (
    <main className={'wrap ' + style.page}>
      <p className={style.kicker}><i className="fa-solid fa-bolt"></i> VOLT</p>
      <h1 className={style.title}>من نحن </h1>
      <p className={style.lead}>فولت متجر مصري متخصص في السماعات والإيربودز ومعدات الجيمنج. بنختار كل منتج بالأرقام والمواصفات الحقيقية، عشان تشتري وانت عارف هتسمع إيه بالظبط.</p>

      <section className={style.grid}>
        <div className={style.box}>
          <i className="fa-solid fa-headphones"></i>
          <h2>بنختار بالأرقام</h2>
          <p>عمر البطارية وحجم وحدة الصوت ونوع البلوتوث مكتوبين قدامك في كل منتج، من غير كلام تسويقي فاضي.</p>
        </div>
        <div className={style.box}>
          <i className="fa-solid fa-shield-halved"></i>
          <h2>ضمان وكيل</h2>
          <p>منتجاتنا بضمان وكيل، ولو حصلت مشكلة بنساعدك توصل لمركز الصيانة المعتمد.</p>
        </div>
        <div className={style.box}>
          <i className="fa-solid fa-truck-fast"></i>
          <h2>توصيل لكل المحافظات</h2>
          <p>الدفع عند الاستلام، والتوصيل مجاني للطلبات فوق 2,000 جنيه، والإرجاع خلال 14 يوم.</p>
        </div>
      </section>

      <section className={style.catsBox}>
        <h2>تسوق بالقسم</h2>
        <div className={style.cats}>
          {cats.map(function (cat) {
            return <Link key={cat.id} to="/products" onClick={function () { setCat(cat.id) }}>{cat.name}</Link>
          })}
        </div>
      </section>

      <section className={style.socialBox}>
        <h2>تابعنا</h2>
        <p>جديد الموديلات والعروض بينزل على منصاتنا أول بأول.</p>
        <div className={style.social}>
          <a href="https://facebook.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i> فيسبوك</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i> إنستجرام</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-youtube"></i> يوتيوب</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-tiktok"></i> تيك توك</a>
        </div>
        <Link to="/products" className={style.cta} onClick={function () { setCat('all') }}>تصفح المنتجات</Link>
      </section>
    </main>
  )
}

export default About

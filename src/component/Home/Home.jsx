import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toast from 'react-hot-toast'
import { CartContext } from '../../context/CartContext.jsx'
import { cats, products, fallbackImg } from '../../data/products.js'
import ProductCard from '../ProductCard/ProductCard.jsx'
import heroImg from '../../assets/images/hero-lab.webp'
import style from './Home.module.css'

function Home() {
  let { setCat } = useContext(CartContext)
  let featured = products.filter(function (product) {
    return product.featured
  })

  let formik = useFormik({
    initialValues: { email: '' },
    validationSchema: Yup.object({
      email: Yup.string().email('اكتب بريد صحيح').required('البريد مطلوب')
    }),
    onSubmit: function (values, helpers) {
      toast.success('اتسجلت في النشرة')
      helpers.resetForm()
    }
  })

  return (
    <main>
      <section className={style.hero}>
        <img className={style.heroBg} src={heroImg} alt="سماعة سوداء مفككة تقنيًا وحلقة صوت زرقاء مضيئة في مختبر مظلم" onError={function (e) { e.target.src = fallbackImg }} />
        <div className={style.ring}></div>
        <div className={style.ring2}></div>
        <div className={'wrap ' + style.heroInner}>
          <p className={style.kicker}><span className={style.dot}></span> مختبر الصوت</p>
          <h1 className={style.title}>اسمع الصوت<br />من جوه<span className={style.blue}>.</span></h1>
          <p className={style.sub}>سماعات وإيربودز وجيمنج مختارة بالأرقام، بضمان وكيل ودفع عند الاستلام في كل المحافظات.</p>
          <div className={style.actions}>
            <Link to="/products" className={style.cta} onClick={function () { setCat('all') }}>تصفح المنتجات</Link>
            <Link to={'/product/' + products[0].id} className={style.ghost}>شوف <bdi>{products[0].model}</bdi></Link>
          </div>
          <div className={style.wave} aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <div className={style.heroCats}>
            {cats.map(function (cat) {
              return <Link key={cat.id} to="/products" onClick={function () { setCat(cat.id) }}>{cat.name}</Link>
            })}
          </div>
        </div>
      </section>

      <section className={style.trust} aria-label="مزايا الشراء">
        <div className={'wrap ' + style.trustRow}>
          <span><i className="fa-solid fa-money-bill-wave"></i> دفع عند الاستلام</span>
          <span><i className="fa-regular fa-credit-card"></i> تقسيط بدون فوائد</span>
          <span><i className="fa-solid fa-shield-halved"></i> ضمان وكيل</span>
          <span><i className="fa-solid fa-rotate-left"></i> إرجاع 14 يوم</span>
        </div>
      </section>

      <section className={'wrap ' + style.section}>
        <div className={style.head}>
          <h2>تسوق بالقسم</h2>
        </div>
        <div className={style.cats}>
          {cats.map(function (cat) {
            return (
              <Link key={cat.id} to="/products" className={style.cat} onClick={function () { setCat(cat.id) }}>
                <span className={style.catImg}>
                  <img src={cat.img} alt={cat.name} loading="lazy" onError={function (e) { e.target.src = fallbackImg }} />
                </span>
                <span className={style.catName}>{cat.name}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className={style.lab}>
        <div className="wrap">
          <h2 className={style.labTitle}>أرقام المختبر</h2>
          <div className={style.labRow}>
            <div className={style.labItem + ' ' + style.labBig}>
              <span className={style.labNum}><bdi>30h</bdi></span>
              <p>عمر البطارية بشحنة واحدة، يكفي أسبوع شغل</p>
            </div>
            <div className={style.labItem}>
              <span className={style.labNum}><bdi>40mm</bdi></span>
              <p>حجم وحدة الصوت، باس واضح من غير تشويش</p>
            </div>
            <div className={style.labItem}>
              <span className={style.labNum}><bdi>20Hz</bdi></span>
              <p>أقل تردد توصله السماعة، تحس بيه قبل ما تسمعه</p>
            </div>
          </div>
        </div>
      </section>

      <section className={'wrap ' + style.section}>
        <div className={style.head}>
          <h2>منتجات مختارة</h2>
          <Link to="/products" className={style.all} onClick={function () { setCat('all') }}>كل المنتجات <i className="fa-solid fa-arrow-left"></i></Link>
        </div>
        <div className={style.grid}>
          {featured.map(function (product) {
            return <ProductCard key={product.id} product={product} />
          })}
        </div>
      </section>

      <section className={'wrap ' + style.news}>
        <div>
          <h2>جديد VOLT يوصلك أول بأول</h2>
          <p>موديلات جديدة وعروض حقيقية، من غير إزعاج.</p>
        </div>
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className={style.newsRow}>
            <label htmlFor="newsEmail" className="visually-hidden">البريد الإلكتروني</label>
            <input
              id="newsEmail"
              name="email"
              type="email"
              placeholder="بريدك الإلكتروني"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-describedby={formik.touched.email && formik.errors.email ? 'newsError' : undefined}
            />
            <button type="submit">اشترك</button>
          </div>
          {formik.touched.email && formik.errors.email ? (
            <p id="newsError" className={style.error} role="alert">{formik.errors.email}</p>
          ) : null}
        </form>
      </section>
    </main>
  )
}

export default Home

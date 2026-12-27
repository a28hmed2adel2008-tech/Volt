import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { CartContext } from '../../context/CartContext.jsx'
import style from './Checkout.module.css'

function Checkout() {
  let { cart, setCart, cartCount } = useContext(CartContext)
  let [done, setDone] = useState(false)

  let total = cart.reduce(function (sum, item) {
    return sum + item.price * item.count
  }, 0)

  function handleOrder() {
    setCart([])
    setDone(true)
  }

  let formik = useFormik({
    initialValues: {
      name: '',
      phone: '',
      address: '',
      city: '',
      pay: 'cash'
    },
    validationSchema: Yup.object({
      name: Yup.string().min(3, 'الاسم 3 حروف على الأقل').required('الاسم مطلوب'),
      phone: Yup.string().matches(/^01[1250][0-9]{8}$/, 'اكتب رقم موبايل مصري صح').required('رقم الموبايل مطلوب'),
      address: Yup.string().min(10, 'اكتب العنوان بالتفصيل').required('العنوان مطلوب'),
      city: Yup.string().required('اختار المحافظة'),
      pay: Yup.string().required('اختار طريقة الدفع')
    }),
    onSubmit: handleOrder
  })

  if (done) {
    return (
      <main className={'wrap ' + style.page}>
        <div className={style.done}>
          <i className="fa-regular fa-circle-check"></i>
          <h1>طلبك اتأكد</h1>
          <p>هنكلمك على رقم الموبايل اللي سجلته عشان نأكد معاد التوصيل، والدفع عند الاستلام.</p>
          <Link to="/products" className={style.browse}>كمل تصفح المنتجات</Link>
        </div>
      </main>
    )
  }

  return (
    <main className={'wrap ' + style.page}>
      <p className={style.kicker}>مختبر الصوت</p>
      <div className={style.head}>
        <h1 className={style.title}>إتمام الطلب</h1>
        <p className={style.count}><span>{cartCount}</span> منتج</p>
      </div>
      {cart.length ? (
        <div className={style.layout}>
          <form onSubmit={formik.handleSubmit} noValidate className={style.form}>
            <div className={style.field}>
              <label htmlFor="name">الاسم</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="اسمك بالكامل"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name ? <p className={style.error}>{formik.errors.name}</p> : null}
            </div>
            <div className={style.field}>
              <label htmlFor="phone">رقم الموبايل</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                dir="ltr"
                autoComplete="tel"
                placeholder="01xxxxxxxxx"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.phone && formik.errors.phone ? <p className={style.error}>{formik.errors.phone}</p> : null}
            </div>
            <div className={style.field}>
              <label htmlFor="city">المحافظة</label>
              <select
                id="city"
                name="city"
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">اختار المحافظة</option>
                <option value="القاهرة">القاهرة</option>
                <option value="الجيزة">الجيزة</option>
                <option value="الإسكندرية">الإسكندرية</option>
                <option value="القليوبية">القليوبية</option>
                <option value="المنصورة">المنصورة</option>
                <option value="طنطا">طنطا</option>
                <option value="أسيوط">أسيوط</option>
                <option value="أخرى">محافظة تانية</option>
              </select>
              {formik.touched.city && formik.errors.city ? <p className={style.error}>{formik.errors.city}</p> : null}
            </div>
            <div className={style.field}>
              <label htmlFor="address">العنوان</label>
              <input
                id="address"
                name="address"
                type="text"
                autoComplete="street-address"
                placeholder="الشارع ورقم العمارة والشقة"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.address && formik.errors.address ? <p className={style.error}>{formik.errors.address}</p> : null}
            </div>
            <div className={style.field}>
              <p className={style.label}>طريقة الدفع</p>
              <label className={style.pay}>
                <input
                  type="radio"
                  name="pay"
                  value="cash"
                  checked={formik.values.pay == 'cash'}
                  onChange={formik.handleChange}
                />
                <span>كاش عند الاستلام</span>
              </label>
              <label className={style.pay}>
                <input
                  type="radio"
                  name="pay"
                  value="installments"
                  checked={formik.values.pay == 'installments'}
                  onChange={formik.handleChange}
                />
                <span>تقسيط، لو متاح على منتجك هنأكده معاك في المكالمة</span>
              </label>
              {formik.touched.pay && formik.errors.pay ? <p className={style.error}>{formik.errors.pay}</p> : null}
            </div>
            <button type="submit" className={style.btn}>أكد الطلب</button>
          </form>
          <aside className={style.summary}>
            <h2>ملخص الطلب</h2>
            {cart.map(function (item) {
              return (
                <div key={item.id} className={style.row}>
                  <span>{item.name} <bdi className={style.model}>{item.model}</bdi> × {item.count}</span>
                  <span>{(item.price * item.count).toLocaleString('en-US')} جنيه</span>
                </div>
              )
            })}
            <div className={style.row}>
              <span>الشحن</span>
              <span>{total > 2000 ? 'مجاني' : 'يتحسب عند التأكيد'}</span>
            </div>
            {total > 2000 ? <p className={style.note}>التوصيل مجاني لأن طلبك فوق 2,000 جنيه.</p> : null}
            <div className={style.row + ' ' + style.grand}>
              <span>الإجمالي</span>
              <span>{total.toLocaleString('en-US')} جنيه</span>
            </div>
            <Link to="/cart" className={style.back}>ارجع للسلة</Link>
          </aside>
        </div>
      ) : (
        <div className={style.empty}>
          <h2>سلتك فاضية</h2>
          <p>ضيف منتج للسلة الأول وبعدين كمل طلبك من هنا.</p>
          <Link to="/products" className={style.browse}>تصفح المنتجات</Link>
        </div>
      )}
    </main>
  )
}

export default Checkout

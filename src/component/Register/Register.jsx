import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { CartContext } from '../../context/CartContext.jsx'
import style from './Register.module.css'

function Register() {
  let { setUser } = useContext(CartContext)
  let [show, setShow] = useState(false)
  let [error, setError] = useState('')
  let [loading, setLoading] = useState(false)
  let navigate = useNavigate()

  async function handleRegister(values) {
    setError('')
    setLoading(true)
    try {
      let response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', values)
      if (response.data.message == 'success') {
        localStorage.setItem('userToken', response.data.token)
        let payload = JSON.parse(atob(response.data.token.split('.')[1]))
        let user = { name: payload.name, email: values.email }
        localStorage.setItem('voltUser', JSON.stringify(user))
        setUser(user)
        navigate('/login')
      }
    } catch (err) {
      setError(err.response?.data.message || 'حصلت مشكلة، جرب تاني')
    }
    setLoading(false)
  }

  let formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().min(3, 'الاسم 3 حروف على الأقل').max(10, 'الاسم 10 حروف على الأكثر').required('الاسم مطلوب'),
      email: Yup.string().email('اكتب بريد إلكتروني صح').required('البريد الإلكتروني مطلوب'),
      password: Yup.string().matches(/^[A-Z][a-z0-9@#$!%*?&]{6,8}$/, 'كلمة المرور تبدأ بحرف كبير وبعدها من 6 لـ 8 حروف أو أرقام').required('كلمة المرور مطلوبة'),
      rePassword: Yup.string().oneOf([Yup.ref('password')], 'كلمة المرور مش زي اللي فوق').required('اكتب كلمة المرور تاني'),
      phone: Yup.string().matches(/^01[1250][0-9]{8}$/, 'اكتب رقم موبايل مصري صح').required('رقم الموبايل مطلوب')
    }),
    onSubmit: handleRegister
  })

  return (
    <main className={'wrap ' + style.page}>
      <div className={style.card}>
        <p className={style.tag}><bdi>VOLT — 02</bdi></p>
        <h1>اعمل حسابك</h1>
        <p className={style.text}>سجل بياناتك عشان تقدر تكمل طلبك على طول.</p>
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className={style.field}>
            <label htmlFor="name">الاسم</label>
            <input
              id="name"
              name="name"
              type="text"
              className={style.rtl}
              autoComplete="name"
              placeholder="اسمك"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name ? <p className={style.error}>{formik.errors.name}</p> : null}
          </div>
          <div className={style.field}>
            <label htmlFor="email">البريد الإلكتروني</label>
            <input
              id="email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder="name@mail.com"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email ? <p className={style.error}>{formik.errors.email}</p> : null}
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
            <label htmlFor="password">كلمة المرور</label>
            <div className={style.pass}>
              <input
                id="password"
                name="password"
                type={show ? 'text' : 'password'}
                dir="ltr"
                autoComplete="new-password"
                placeholder="••••••"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <button type="button" onClick={function () { setShow(!show) }} aria-label={show ? 'اخفي كلمة المرور' : 'اظهر كلمة المرور'}>
                <i className={show ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}></i>
              </button>
            </div>
            {formik.touched.password && formik.errors.password ? <p className={style.error}>{formik.errors.password}</p> : null}
          </div>
          <div className={style.field}>
            <label htmlFor="rePassword">اكتب كلمة المرور تاني</label>
            <input
              id="rePassword"
              name="rePassword"
              type={show ? 'text' : 'password'}
              dir="ltr"
              autoComplete="new-password"
              placeholder="••••••"
              value={formik.values.rePassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.rePassword && formik.errors.rePassword ? <p className={style.error}>{formik.errors.rePassword}</p> : null}
          </div>
          {error ? <p className={style.alert} role="alert">{error}</p> : null}
          <button type="submit" className={style.btn} disabled={loading}>{loading ? 'جاري إنشاء الحساب...' : 'اعمل الحساب'}</button>
        </form>
        <p className={style.switch}>عندك حساب أصلًا؟ <Link to="/login">سجل دخولك</Link></p>
      </div>
    </main>
  )
}

export default Register

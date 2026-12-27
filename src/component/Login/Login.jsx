import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { CartContext } from '../../context/CartContext.jsx'
import style from './Login.module.css'

function Login() {
  let { setUser } = useContext(CartContext)
  let [show, setShow] = useState(false)
  let [error, setError] = useState('')
  let [loading, setLoading] = useState(false)
  let navigate = useNavigate()

  async function handleLogin(values) {
    setError('')
    setLoading(true)
    try {
      let response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', values)
      if (response.data.message == 'success') {
        localStorage.setItem('userToken', response.data.token)
        let payload = JSON.parse(atob(response.data.token.split('.')[1]))
        let user = { name: payload.name, email: values.email }
        localStorage.setItem('voltUser', JSON.stringify(user))
        setUser(user)
        navigate('/')
      }
    } catch (err) {
      setError(err.response?.data.message || 'حصلت مشكلة، جرب تاني')
    }
    setLoading(false)
  }

  let formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      email: Yup.string().email('اكتب بريد إلكتروني صح').required('البريد الإلكتروني مطلوب'),
      password: Yup.string().min(6, 'كلمة المرور 6 حروف على الأقل').required('كلمة المرور مطلوبة')
    }),
    onSubmit: handleLogin
  })

  return (
    <main className={'wrap ' + style.page}>
      <div className={style.card}>
        <p className={style.tag}><bdi>VOLT — 01</bdi></p>
        <h1>أهلًا بيك تاني</h1>
        <p className={style.text}>سجل دخولك عشان تكمل طلبك وتشوف سلتك.</p>
        <form onSubmit={formik.handleSubmit} noValidate>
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
            <label htmlFor="password">كلمة المرور</label>
            <div className={style.pass}>
              <input
                id="password"
                name="password"
                type={show ? 'text' : 'password'}
                dir="ltr"
                autoComplete="current-password"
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
          {error ? <p className={style.alert} role="alert">{error}</p> : null}
          <button type="submit" className={style.btn} disabled={loading}>{loading ? 'جاري تسجيل الدخول...' : 'سجل الدخول'}</button>
        </form>
        <p className={style.switch}>لسه معندكش حساب؟ <Link to="/register">اعمل حساب</Link></p>
      </div>
    </main>
  )
}

export default Login

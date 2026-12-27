import { Link } from 'react-router-dom'
import style from './Notfound.module.css'

function Notfound() {
  return (
    <main className={'wrap ' + style.box}>
      <p className={style.num}><bdi>404</bdi></p>
      <h1>الصفحة دي مش موجودة</h1>
      <p className={style.text}>يمكن الرابط اتغير، أو الصفحة لسه بتتبني في مرحلة جاية.</p>
      <Link to="/" className={style.btn}>ارجع للرئيسية</Link>
    </main>
  )
}

export default Notfound

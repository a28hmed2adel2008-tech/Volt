import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext.jsx'
import { fallbackImg } from '../../data/products.js'
import style from './Cart.module.css'

function Cart() {
  let { cart, setCart, cartCount } = useContext(CartContext)

  let total = cart.reduce(function (sum, item) {
    return sum + item.price * item.count
  }, 0)

  function changeCount(id, count) {
    if (count < 1) {
      return
    }
    setCart(cart.map(function (item) {
      if (item.id == id) {
        return { ...item, count: count }
      }
      return item
    }))
  }

  function removeItem(id) {
    setCart(cart.filter(function (item) {
      return item.id != id
    }))
  }

  return (
    <main className={'wrap ' + style.page}>
      <p className={style.kicker}>مختبر الصوت</p>
      <div className={style.head}>
        <h1 className={style.title}>السلة</h1>
        <p className={style.count}><span>{cartCount}</span> منتج</p>
      </div>
      {cart.length ? (
        <div className={style.layout}>
          <div className={style.list}>
            {cart.map(function (item) {
              return (
                <article key={item.id} className={style.item}>
                  <div className={style.imgBox}>
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      onError={function (e) { e.target.src = fallbackImg }}
                    />
                  </div>
                  <div className={style.info}>
                    <h2 className={style.name}>
                      {item.name} <bdi className={style.model}>{item.model}</bdi>
                    </h2>
                    <p className={style.spec}>{item.spec}</p>
                    {item.stock ? null : <p className={style.out}>غير متوفر دلوقتي</p>}
                    <p className={style.unit}>{item.price.toLocaleString('en-US')} جنيه للقطعة</p>
                  </div>
                  <div className={style.controls}>
                    <div className={style.qty}>
                      <button
                        onClick={function () { changeCount(item.id, item.count - 1) }}
                        disabled={item.count == 1}
                        aria-label={'قلل كمية ' + item.model}
                      >
                        <i className="fa-solid fa-minus"></i>
                      </button>
                      <span>{item.count}</span>
                      <button
                        onClick={function () { changeCount(item.id, item.count + 1) }}
                        aria-label={'زود كمية ' + item.model}
                      >
                        <i className="fa-solid fa-plus"></i>
                      </button>
                    </div>
                    <button className={style.remove} onClick={function () { removeItem(item.id) }}>
                      <i className="fa-regular fa-trash-can"></i> احذف
                    </button>
                  </div>
                  <p className={style.lineTotal}>{(item.price * item.count).toLocaleString('en-US')} جنيه</p>
                </article>
              )
            })}
          </div>
          <aside className={style.summary}>
            <h2>ملخص الطلب</h2>
            <div className={style.row}>
              <span>المجموع</span>
              <span>{total.toLocaleString('en-US')} جنيه</span>
            </div>
            <div className={style.row}>
              <span>الشحن</span>
              <span>{total > 2000 ? 'مجاني' : 'يتحسب عند إتمام الطلب'}</span>
            </div>
            {total > 2000 ? (
              <p className={style.note}>التوصيل مجاني لأن طلبك فوق 2,000 جنيه.</p>
            ) : (
              <p className={style.note}>التوصيل مجاني للطلبات فوق 2,000 جنيه.</p>
            )}
            <div className={style.row + ' ' + style.grand}>
              <span>الإجمالي</span>
              <span>{total.toLocaleString('en-US')} جنيه</span>
            </div>
            <Link to="/checkout" className={style.checkout}>إتمام الطلب</Link>
            <p className={style.pay}>الدفع عند الاستلام، والتقسيط متاح على منتجات مختارة.</p>
          </aside>
        </div>
      ) : (
        <div className={style.empty}>
          <h2>سلتك فاضية</h2>
          <p>لسه ما ضفتش حاجة. شوف المنتجات واختار اللي يناسبك.</p>
          <Link to="/products" className={style.browse}>تصفح المنتجات</Link>
        </div>
      )}
    </main>
  )
}

export default Cart

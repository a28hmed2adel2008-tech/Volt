import { createContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

let CartContext = createContext()

function CartProvider(props) {
  let [cart, setCart] = useState(function () {
    let saved = localStorage.getItem('voltCart')
    return saved ? JSON.parse(saved) : []
  })
  let [cat, setCat] = useState('all')
  let [user, setUser] = useState(function () {
    let saved = localStorage.getItem('voltUser')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(function () {
    localStorage.setItem('voltCart', JSON.stringify(cart))
  }, [cart])

  function addToCart(product) {
    let found = cart.find(function (item) {
      return item.id == product.id
    })
    if (found) {
      setCart(cart.map(function (item) {
        if (item.id == product.id) {
          return { ...item, count: item.count + 1 }
        }
        return item
      }))
    } else {
      setCart([...cart, { ...product, count: 1 }])
    }
    toast.success('اتضافت للسلة')
  }

  let cartCount = cart.reduce(function (total, item) {
    return total + item.count
  }, 0)

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, cartCount, user, setUser, cat, setCat }}>
      {props.children}
    </CartContext.Provider>
  )
}

export { CartContext, CartProvider }

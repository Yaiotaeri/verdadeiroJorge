import iconCart from '/images/iconCart.png'
import { useState, useEffect } from 'react'

export default function Cart() {
  const [openMenu, setOpenMenu] = useState(false)

  useEffect(() => {
    if (openMenu) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [openMenu])

  return (
    <>
      <div
        className={`
    fixed top-[6.5rem] right-5 z-50
    bg-black p-2 rounded-full cursor-pointer
    transition-transform  hover:scale-[0.90]

    ${openMenu ? '-translate-x-[310px]' : 'translate-x-0'}
  `}
        onClick={() => setOpenMenu(!openMenu)}
      >
        <img src={iconCart} alt="cart" className="w-6" />
      </div>

      {openMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpenMenu(false)}
        />
      )}

      <div
        className={`
          fixed top-[5rem] right-0 z-50
          w-[300px] max-w-[90%] h-screen bg-white
          rounded-l-3xl shadow-xl
          transition-transform duration-300 ease-in-out
          ${openMenu ? 'translate-x-0' : 'translate-x-full'}
        `}
        style={{ border: '2px solid rgba(0,0,0,0.3)' }}
      >
        <div className="p-4">
          <h2 className="text-lg font-bold mb-4">Carrinho</h2>

          <p className="text-gray-500">Seu carrinho está vazio.</p>
        </div>
      </div>
    </>
  )
}

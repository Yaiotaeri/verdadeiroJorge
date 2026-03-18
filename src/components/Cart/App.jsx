import iconCart from '/images/iconCart.png'
import { useState, useEffect } from 'react'
import { useCart } from '../../context/CartContext'

export default function Cart() {
  const [openMenu, setOpenMenu] = useState(false)

  const {
    cart,
    getTotal,
    increase,
    decrease,
    removeItem
  } = useCart()

  function handleCheckout() {
    const numero = '5535988874386'

    let mensagem = '🛒 *Pedido Via Specialty Coffee*%0A%0A'

    cart.forEach((item) => {
      mensagem += `• ${item.nome} (x${item.quantidade})%0A`
    })

    mensagem += `%0ATotal: R$ ${getTotal().toFixed(2)}`

    window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
  }

  useEffect(() => {
    document.body.style.overflow = openMenu ? 'hidden' : 'auto'
    return () => (document.body.style.overflow = 'auto')
  }, [openMenu])

  return (
    <>
      {/* BOTÃO */}
      <div
        className={`
        fixed top-[6.5rem] right-5 z-50
        bg-black p-2 rounded-full cursor-pointer
        transition-transform hover:scale-[0.90]
        ${openMenu ? '-translate-x-[310px]' : 'translate-x-0'}
      `}
        onClick={() => setOpenMenu(!openMenu)}
      >
        <img src={iconCart} alt="cart" className="w-6" />
      </div>

      {/* OVERLAY */}
      {openMenu && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={() => setOpenMenu(false)}
        />
      )}

      {/* CARRINHO */}
      <div
        className={`
        fixed top-[5rem] right-0 z-50
        w-[320px] max-w-[90%] h-screen bg-white
        rounded-l-3xl shadow-2xl
        transition-transform duration-300
        ${openMenu ? 'translate-x-0' : 'translate-x-full'}
      `}
      >
        <div className="p-5 flex flex-col h-full">

          {/* HEADER */}
          <h2 className="text-xl font-bold mb-4 text-[#6b2e05] font-title">
            🛒 Seu Carrinho
          </h2>

          {/* LISTA */}
          <div className="flex-1 overflow-y-auto pr-1">

            {cart.length === 0 ? (
              <p className="text-gray-500 text-center mt-10">
                Seu carrinho está vazio ☕
              </p>
            ) : (
              cart.map((item, index) => (
                <div
                  key={index}
                  className="mb-4 p-3 rounded-xl bg-gray-50 shadow-sm"
                >
                  <p className="font-semibold text-sm mb-1">
                    {item.nome}
                  </p>

                  <p className="text-xs text-gray-500 mb-2">
                    {item.preco}
                  </p>

                  {/* CONTROLES */}
                  <div className="flex items-center justify-between">

                    {/* + - */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => decrease(item)}
                        className="w-7 h-7 bg-gray-200 rounded-md font-bold"
                      >
                        -
                      </button>

                      <span className="text-sm font-semibold">
                        {item.quantidade}
                      </span>

                      <button
                        onClick={() => increase(item)}
                        className="w-7 h-7 bg-gray-800 text-white rounded-md"
                      >
                        +
                      </button>
                    </div>

                    {/* DELETE */}
                    <button
                      onClick={() => removeItem(item)}
                      className="text-red-500 text-sm"
                    >
                      remover
                    </button>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* TOTAL + BOTÃO */}
         {cart.length > 0 && (
  <div className="border-t pt-4 pb-2 bg-white sticky bottom-0">

    <div className="flex justify-between mb-3 font-bold text-lg">
      <span>Total</span>
      <span className="text-[#6b2e05]">
        R$ {getTotal().toFixed(2)}
      </span>
    </div>

    <button
      onClick={handleCheckout}
      className="
        w-full py-3
        bg-green-500 hover:bg-green-600
        text-white font-semibold
        rounded-xl
        transition-all
        shadow-md
      "
    >
      Finalizar pedido
    </button>

  </div>
)}

        </div>
      </div>
    </>
  )
}
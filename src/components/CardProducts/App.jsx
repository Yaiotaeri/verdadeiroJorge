import { useCart } from '../../context/CartContext'
import { useState } from 'react'
import Toast from '../../components/toast/App'

export default function CardProducts({ nome, preco, imagem }) {
  const { addToCart } = useCart()
  const [showToast, setShowToast] = useState(false)

  function handleAdd() {
    addToCart({ nome, preco })

    setShowToast(true)

    setTimeout(() => {
      setShowToast(false)
    }, 3000)
  }

  return (
    <>
      <div
        className="
        w-[140px] lg:w-[220px]
        p-3 lg:p-4
        flex flex-col
        justify-between
        rounded-2xl bg-[#fafafa] shadow-md hover:shadow-xl 
        transition-all duration-300 hover:scale-[1.02] border border-gray-100
      "
      >
        {/* PARTE DE CIMA */}
        <div className="flex flex-col items-center">

          {/* TAGS */}
          <div className="flex gap-1 lg:gap-2 mb-2 flex-wrap justify-center">
            <span className="text-[8px] lg:text-[10px] bg-[#8b0303] text-white px-2 py-1 rounded-full">
              Torrado recente
            </span>

            <span className="text-[8px] lg:text-[10px] bg-[#804E2F] text-white px-2 py-1 rounded-full">
              100% Arábica
            </span>
          </div>

          {/* IMAGEM */}
          <div className="h-[90px] lg:h-[140px] flex items-center justify-center mb-2 lg:mb-3">
            <img
              src={imagem}
              alt={nome}
              className="w-[80px] lg:w-[120px] object-contain transition duration-300 hover:scale-110"
            />
          </div>

          {/* TEXTO */}
          <div className="text-center mb-2 lg:mb-4 h-[50px] lg:h-[60px] flex flex-col justify-center">
            <p className="text-[#222] font-semibold text-[12px] lg:text-[15px] font-body leading-tight">
              {nome}
            </p>

            <p className="text-[#804E2F] font-bold text-[14px] lg:text-[18px] mt-1 font-body">
              {preco}
            </p>
          </div>

        </div>

        {/* BOTÃO */}
        <button
          onClick={handleAdd}
          className="
          w-full 
          py-1.5 lg:py-2
          text-[12px] lg:text-[14px]
          bg-black text-white 
          rounded-lg lg:rounded-xl
          transition-all
          active:scale-95
        "
        >
          Adicionar
        </button>
      </div>

      {/* TOAST */}
      {showToast && <Toast />}
    </>
  )
}
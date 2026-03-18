export default function CardProducts({ nome, preco, imagem }) {
  const handleWhats = () => {
    const numero = '5535988874386'

    const mensagem = encodeURIComponent(
      `Olá! Tenho interesse no ${nome} ☕`
    )

    window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
  }

  return (
    <div className="w-[220px] p-4 flex flex-col items-center 
    rounded-2xl bg-[#fafafa] shadow-md hover:shadow-xl 
    hover:-translate-y-1 transition-all duration-300 hover:scale-[1.02] border border-gray-100">

      
      <div className="flex gap-2 mb-2">
        <span className="text-[10px] bg-[#8b0303] text-white px-2 py-1 rounded-full">
          Torrado recente
        </span>

        <span className="text-[10px] bg-[#804E2F] text-white px-2 py-1 rounded-full">
          100% Arábica
        </span>
      </div>

      
      <div className="h-[140px] flex items-center justify-center mb-3">
        <img 
          src={imagem} 
          alt={nome}
          className="w-[120px] object-contain transition duration-300 hover:scale-110"
        />
      </div>

      
      <div className="text-center mb-4">
        <p className="text-[#222] font-semibold  text-[15px] font-body">{nome}</p>
        <p className="text-[#804E2F] font-bold text-[18px] mt-1 font-body">
          {preco}
        </p>
      </div>

      
      <button 
        onClick={handleWhats}
        className="w-full py-2 bg-[#25D366] hover:bg-[#1ebe5d]
        text-white font-semibold rounded-xl transition-all font-body
        active:scale-95 cursor-pointer shadow-md hover:shadow-lg "
      >
        Pedir no WhatsApp
      </button>

    </div>
  )
}
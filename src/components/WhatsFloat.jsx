export default function WhatsFloat() {

  const numero = "5535988874386"

  const mensagem = encodeURIComponent(
    "Olá! Vim pelo site e quero saber mais sobre os cafés ☕"
  )

  const link = `https://wa.me/${numero}?text=${mensagem}`

  return (
    <a 
      href={link}
      target="_blank"
      className="fixed bottom-5 right-5 bg-[#25D366] w-14 h-14 hidden min-[1307px]:flex items-center justify-center rounded-full shadow-lg hover:-translate-y-[12px] transition"
    >
      <span className="text-white text-2xl">💬</span>
    </a>
  )
}
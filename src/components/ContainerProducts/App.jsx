import CardProducts from "../CardProducts/App"
import cafe500g from '../../assets/cafe500g.png'
import cafefiltro500g from '../../assets/cafefiltro500g.png'
import WhatsFloat from '../../components/WhatsFloat' 
import Sociais from '../../components/Sociais/App'

export default function ContainerProducts(){

  const cafeFiltro  = [
    { nome: "Bourbon Coffee 500g", preco: "R$70,00", imagem: cafefiltro500g },
    { nome: "Bourbon Coffee 1kg", preco: "R$120,00", imagem: cafefiltro500g },
    { nome: "Bourbon Coffee 250g", preco: "R$40,00", imagem: cafefiltro500g },
    { nome: "Arara Coffee 500g", preco: "R$80,00", imagem: cafefiltro500g },
  ]

  const cafeGrao = [
      {nome: "Grão Especial 500g", preco: "R$70,00", imagem: cafe500g },
      {nome: "Grão Especial 1kg", preco: "R$140,00", imagem: cafe500g },
      {nome: "Grão Expresso 500g", preco: "R$60,00", imagem: cafe500g },
      {nome: "Grão Expresso 1kg", preco: "R$120,00", imagem: cafe500g },

  ]
  const outherItems = [
      {nome: "French Press 1L", preco: "R$160,00", imagem: cafe500g },
      {nome: "Jarra V60 500ml ", preco: "R$80,00", imagem: cafe500g },
      {nome: "Filtros V60 100un", preco: "R$60,00", imagem: cafe500g },
      {nome: "Moedor Para Filtro", preco: "R$50,99", imagem: cafe500g },

  ]

  return (
  <div className="pt-10">  
  <WhatsFloat/> 
<div className="mb-12">
<div className="max-w-[700px] mx-auto text-center mb-12">
  <h2 className="text-[26px] font-bold text-[#6b2e05] mb-3 font-title">
    Mais do que café, uma experiência
  </h2>

  <p className="text-gray-600 leading-relaxed">
    Selecionamos grãos especiais para quem valoriza qualidade de verdade. 
    Cada detalhe importa — da origem à torra — para que você sinta a diferença em cada xícara.
  </p>
</div>
  
  <h1 className="text-[30px] text-[#6b2e05] mb-6 font-bold text-center tracking-wide font-title">
    Café para filtros
  </h1>

  <div className="max-w-[700px] mx-auto flex flex-wrap justify-center gap-6 bg-white p-6 rounded-2xl shadow-md">
    {cafeFiltro.map((item, index) => (
      <CardProducts key={index} {...item} />
    ))}
  </div>
</div>


<div>
  <h1 className="text-[30px] text-[#6b2e05] mb-6 font-bold text-center tracking-wide font-title">
    Café em grão
  </h1>

  <div className="max-w-[700px] mx-auto flex flex-wrap justify-center gap-6 bg-white p-6 rounded-2xl shadow-md">
    {cafeGrao.map((item, index) => (
      <CardProducts key={index} {...item} />
    ))}
  </div>
</div>


<div className="mt-12">
  <h1 className="text-[30px] text-[#6b2e05] mb-6 font-bold text-center tracking-wide font-title">
    Outros Items
  </h1>

  <div className="max-w-[700px] mx-auto flex flex-wrap justify-center gap-6 bg-white p-6 rounded-2xl shadow-md">
    {outherItems.map((item, index) => (
      <CardProducts key={index} {...item} />
    ))}
  </div>
</div>

<Sociais/>

    </div>
  )
}
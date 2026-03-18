import MyMeny from '../../components/MyMenu/App';
import WhatsFloat from '../../components/WhatsFloat';
import Carrousel from '../../components/Carrousel/App';
import Sociais from '../../components/Sociais/App'

export default function PageHistory() {
  const images = [
    { src: '/images/provadecafe.jpg' },
    { src: '/images/jorgequebrando.png' },
    { src: '/images/jorgeprovando.png' },
  ];

  return (
    <>
    <div>
      <MyMeny />
      <WhatsFloat />

     <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 px-4 py-10">
  
  
  <div className="w-full lg:w-1/2 max-w-[600px] -z-10">
    <Carrousel images={images} />
  </div>

  
  <div className="w-full lg:w-1/2 text-center lg:text-left">
    <h1 className="text-[#d70b0b] text-2xl lg:text-4xl font-bold mb-4">
      Nossa História
    </h1>

    <p className="text-sm lg:text-base leading-relaxed text-gray-700">
      Há mais de 40 anos, eu, Jorge menezes, degustador profissional, dedico
      minha trajetória à busca pelos melhores grãos e à excelência na arte
      do café. Com essa experiência, tenho a convicção de oferecer um café
      verdadeiramente especial.

      <br /><br />

      A Via Specialty representa o autêntico café espresso — uma bebida de
      características únicas e incomparáveis. Desde a seleção criteriosa dos
      grãos até a composição do blend e sua preparação, cada detalhe é pensado
      para proporcionar uma experiência sensorial completa, com aroma refinado,
      crema densa e um retrogosto marcante.

      <br /><br />

      Nosso café possui identidade própria: corpo aveludado, intensidade
      equilibrada e qualidade superior em cada xícara.

      <br /><br />

      A Via Specialty nasceu do incentivo da família e amigos, aliada à paixão
      pelo café. Hoje, esse sonho se tornou realidade, levando até você uma
      experiência única e diferenciada.

      <br /><br />

      Ao saborear a Via Specialty, você descobrirá um prazer inesquecível.
    </p>

    <h2 className="mt-6 text-lg lg:text-xl font-semibold">
      Jorge menezes
    </h2>
  </div>

</div>
    </div>

    <Sociais/>
    </>
  );
}

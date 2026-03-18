import { useNavigate } from 'react-router-dom'

import MyBg from '../../components/MyBg/App'
import MyMenu from '../../components/MyMenu/App'
import Sociais from '../../components/Sociais/App'
import WhatsFloat from '../../components/WhatsFloat'

import videoMain from '/images/videoMain.mp4'

export default function PageMain() {
  const navigate = useNavigate()
  return (
    <MyBg>
      <MyMenu />

      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col lg:flex-row items-center gap-10">
        <video
          src={videoMain}
          autoPlay
          muted
          loop
          playsInline
          className="w-full max-w-[600px] rounded-2xl shadow-lg pointer-events-none"
        ></video>

        <div>
          <h1
            className="text-[32px] font-bold text-[#8b0303] mb-4 font-title"
            style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.7)' }}
          >
            Specialty Coffee
          </h1>

          <p className="text-gray-600 leading-relaxed font-body">
            A Via Specialty Coffee nasce para quem enxerga o café como uma
            experiência, não apenas uma bebida. Trabalhamos com grãos especiais
            cuidadosamente selecionados, valorizando a origem, a torra e cada
            detalhe do preparo.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed font-body">
            Nosso objetivo é transformar cada xícara em um momento único — com
            aroma marcante, sabor equilibrado e qualidade que se sente no
            primeiro gole. ☕✨
          </p>

          <button
            onClick={() => navigate('/products')}
            className="mt-6 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
          >
            Ver Produtos
          </button>
        </div>
      </div>
      <WhatsFloat />
      <Sociais />
    </MyBg>
  )
}

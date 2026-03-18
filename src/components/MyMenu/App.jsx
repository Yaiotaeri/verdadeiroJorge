import logo from '../../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
export default function MyMenu() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)


  return (
    <>
      <div
        className="w-full h-[5rem] bg-[#1a1a1a]
     flex items-center justify-between
      px-6 shadow-md z-50 relative"
      >
        <img
          src={logo}
          alt="logo"
          className="w-28 cursor-pointer"
          onClick={() => navigate('/')}
        />

        <div className="hidden sm:flex gap-6  ">
          <span
            onClick={() => navigate('/')}
            className="text-white font-medium cursor-pointer font-title
           hover:text-[#ff4d4d] transition"
          >
            Início
          </span>

          <span
            onClick={() => navigate('/history')}
            className="text-white font-medium cursor-pointer font-title
           hover:text-[#ff4d4d] transition"
          >
            Nossa História
          </span>

          <span
            onClick={() => navigate('/products')}
            className="text-white font-medium cursor-pointer font-title
           hover:text-[#ff4d4d] transition"
          >
            Produtos
          </span>
        </div>

        <div
          className={`sm:hidden flex flex-col
      ${menuOpen ? 'animate-rotateMenu' : 'animate-rotateMenuBack'}
      `}
          onClick={()=>{
            setMenuOpen(!menuOpen)
            setHasInteracted(true)
          }}
        >
          <div className="w-8 h-1 bg-white mb-2"></div>
          <div className="w-8 h-1 bg-white mb-2"></div>
          <div className="w-8 h-1 bg-white "></div>
        </div>
      </div>

      <div
        className={`w-40 bg-black flex-col text-lg 
  absolute top-[5rem] right-0 p-2
  ${
    !hasInteracted
      ? 'hidden'
      : menuOpen
        ? 'flex animate-openMenu'
        : 'flex animate-closeMenu'
  }
`}
      >
        <span
          onClick={() => navigate('/')}
          className="text-white font-medium cursor-pointer font-title
           hover:text-[#ff4d4d] transition mb-2"
        >
          Início
        </span>

        <span
          onClick={() => navigate('/history')}
          className="text-white font-medium cursor-pointer font-title
           hover:text-[#ff4d4d] transition mb-2"
        >
          Nossa História
        </span>

        <span
          onClick={() => navigate('/products')}
          className="text-white font-medium cursor-pointer font-title
           hover:text-[#ff4d4d] transition"
        >
          Produtos
        </span>
      </div>
    </>
  )
}

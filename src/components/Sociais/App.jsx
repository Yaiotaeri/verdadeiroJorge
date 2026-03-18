import insta from '../../assets/insta.png';
import wtszp from '../../assets/wtszp.png';

export default function Sociais() {
  const numero = '5535988874386';

  const mensagem = encodeURIComponent(
    'Olá! Vim pelo site e quero saber mais sobre os cafés ☕',
  );

  const link = `https://wa.me/${numero}?text=${mensagem}`;

  const goLink = () => {
    window.open(link, '_blank');
  };

  return (
    <div className="w-full bg-[#111] py-6 mt-10 fixed bottom-0">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center px-4">
        <p className="text-gray-400 text-sm font-body">© 2026 Via Specialty Coffee</p>

        <div className="flex gap-4">
          <img
            src={insta}
            className="w-10 cursor-pointer hover:scale-110 transition"
            
            alt="Instagram"
          />

          <img
            src={wtszp}
            onClick={goLink}
            className="w-9 h-9 cursor-pointer hover:scale-110 transition"
            alt="wtszp"
          />
        </div>
      </div>
    </div>
  );
}

export default function Toast() {
  return (
    <div
      className="w-[12rem] h-10 fixed bg-[#55ac5c] 
         rounded-3xl shadow-[3px_3px_3px_rgba(0,0,0,0.4)]
            top-[5.2rem] left-2
         "
    >
      <div className="flex w-full h-full justify-center items-center">
        <h1
          className="text-center text-white font-bold font-body"
          style={{ textShadow: '2px 2px 2px black' }}
        >
          Produto Adicionado
        </h1>
      </div>
    </div>
  )
}

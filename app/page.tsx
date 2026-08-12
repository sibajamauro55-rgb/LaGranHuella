export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4E9D2] flex items-center justify-center px-6">
      <div className="w-full max-w-3xl text-center">

        {/* Marca */}
        <div className="mb-10">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#214F46] shadow-lg">
            <span className="text-4xl">🐾</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-[#214F46] sm:text-5xl">
            La Gran Huella
          </h1>

          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#EA7E4B]">
            Accesorios para mascotas
          </p>
        </div>

        {/* Mensaje */}
        <section className="rounded-3xl bg-white/80 p-8 shadow-xl backdrop-blur-sm sm:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F29A16]/15">
            <span className="text-3xl">🔧</span>
          </div>

          <h2 className="text-3xl font-extrabold text-[#214F46] sm:text-4xl">
            Estamos haciendo unas mejoras
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
            Nuestra tienda está temporalmente en mantenimiento.
            Estamos preparando una mejor experiencia para ti y tu mascota.
          </p>

          <p className="mt-4 font-semibold text-[#214F46]">
            Volvemos muy pronto. 🐶🐱
          </p>

          <div className="mt-8 flex justify-center gap-3 text-2xl opacity-60">
            <span>🐾</span>
            <span>🐾</span>
            <span>🐾</span>
          </div>
        </section>

        {/* Footer */}
        <p className="mt-8 text-sm text-[#214F46]/60">
          © {new Date().getFullYear()} La Gran Huella
        </p>
      </div>
    </main>
  )
}
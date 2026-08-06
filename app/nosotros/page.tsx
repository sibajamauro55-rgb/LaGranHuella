import Link from "next/link"

export default function NosotrosPage() {
  return (
    <main className="container px-4 py-16 mx-auto">

      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">
          La Gran Huella
        </h1>

        <p className="text-lg text-muted-foreground">
          Lo que tu mascota necesita, cuando lo necesita.
        </p>
      </section>


      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">
          Nuestra historia
        </h2>

        <p className="text-muted-foreground mb-4">
          La Gran Huella nació de una convicción simple pero poderosa:
          las mascotas no son solo animales de compañía, son familia.
          Cansados de encontrar productos de calidad irregular, tiempos de
          entrega eternos y poca atención real a las necesidades de perros
          y gatos, decidimos crear un espacio donde todo estuviera pensado
          para ellos… y para quienes los cuidan.
        </p>

        <p className="text-muted-foreground">
          Empezamos seleccionando solo productos premium: alimentos
          nutricionalmente completos, juguetes que realmente estimulan,
          suplementos respaldados por especialistas y accesorios duraderos.
          Hoy seguimos con la misma exigencia: cada producto que llega a tu
          puerta ha pasado por un filtro de calidad, seguridad y bienestar animal.
        </p>
      </section>


      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">
          Nuestra misión
        </h2>

        <p className="text-muted-foreground mb-8">
          Facilitar el acceso a productos de alta calidad que mejoren la salud,
          la felicidad y el bienestar de perros y gatos, con la comodidad de
          una entrega rápida y un servicio que realmente se preocupa.
        </p>


        <div className="grid gap-6 md:grid-cols-2">

          {[
            {
              title: "Calidad primero",
              text: "Seleccionamos rigurosamente cada producto. Solo ofrecemos lo que nosotros mismos usaríamos con nuestras mascotas."
            },
            {
              title: "Bienestar real",
              text: "Priorizamos nutrición, estimulación mental, salud articular, digestiva e inmunológica. No vendemos moda, vendemos cuidado."
            },
            {
              title: "Comodidad sin complicaciones",
              text: "Envío rápido, devoluciones fáciles y atención al cliente que responde de verdad."
            },
            {
              title: "Comunidad de amantes de las mascotas",
              text: "No somos solo una tienda. Somos personas que entienden la huella que dejan nuestras mascotas en nuestra vida."
            }
          ].map((valor) => (
            <div
              key={valor.title}
              className="p-6 rounded-lg border"
            >
              <h3 className="font-semibold text-xl mb-3">
                {valor.title}
              </h3>

              <p className="text-muted-foreground">
                {valor.text}
              </p>
            </div>
          ))}

        </div>
      </section>


      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">
          Nuestro compromiso
        </h2>

        <ul className="space-y-3 text-muted-foreground list-disc pl-6">
          <li>
            Productos seleccionados con criterios de calidad y seguridad.
          </li>

          <li>
            Envíos confiables para que recibas lo que tu mascota necesita.
          </li>

          <li>
            Política de devolución clara y sin complicaciones.
          </li>

          <li>
            Atención al cliente para resolver cualquier duda.
          </li>
        </ul>
      </section>


      <section className="text-center">
        <p className="text-lg mb-6">
          ¿Quieres conocer mejor lo que ofrecemos?
        </p>

        <Link
          href="/shop"
          className="inline-flex px-6 py-3 rounded-md bg-primary text-primary-foreground"
        >
          Ver productos
        </Link>
      </section>

    </main>
  )
}

import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";

const gallery = [
  {
    title: "Ambientes de aprendizagem",
    category: "Salas de aula",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-2 md:row-span-2 min-h-[320px] md:min-h-[530px]",
  },
  {
    title: "Espaços de leitura",
    category: "Biblioteca",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
    className: "min-h-[250px]",
  },
  {
    title: "Aprendizagem em movimento",
    category: "Espaços de convivência",
    image:
      "https://images.unsplash.com/photo-1472162314594-eca3c3d90c10?auto=format&fit=crop&w=900&q=85",
    className: "min-h-[250px]",
  },
];

export default function GallerySection() {
  return (
    <section className="overflow-hidden bg-background py-24 sm:py-32">
      <div className="container-custom">
        {/* Cabeçalho */}
        <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-secondary" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                Nossa estrutura
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Um ambiente preparado
              <span className="block text-secondary">
                para aprender e crescer.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-text-secondary sm:text-base">
              Acreditamos que o ambiente escolar faz parte da experiência
              educacional. Cada espaço deve contribuir para uma rotina de
              aprendizagem, convivência e desenvolvimento.
            </p>
          </div>
        </div>

        {/* Galeria */}
        <div className="grid gap-5 md:grid-cols-2 md:grid-rows-2">
          {gallery.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl ${item.className}`}
            >
              <div
                role="img"
                aria-label={item.title}
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${item.image}')` }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-accent-light">
                  {item.category}
                </span>

                <h3 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
              </div>

              {index === 0 && (
                <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-white shadow-lg">
                  <Images size={21} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Rodapé da seção */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-primary/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-7 text-text-secondary">
            Conheça os espaços que fazem parte da jornada de aprendizagem
            dos nossos alunos.
          </p>

          <Link
            href="/estrutura"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-secondary"
          >
            Conheça nossa estrutura
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

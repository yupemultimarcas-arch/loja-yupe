import { MapPin } from 'lucide-react'

export function Apresentacao() {
  return (
    <section className="px-5 pt-6 pb-6 text-center sm:px-6">
      <p className="surgir-1 inline-flex items-center gap-1.5 rounded-full bg-yupe-preto px-4 py-1.5 text-xs font-semibold text-white">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        Cajapió – Maranhão
      </p>

      <h1 className="surgir-2 mt-5 font-display text-[clamp(1.35rem,7.5cqw,2.1rem)] leading-[1.08] font-black italic tracking-[-0.01em] text-yupe-preto uppercase">
        Seu estilo.
        <span className="block text-yupe-azul">Sua identidade.</span>
      </h1>

      <p className="surgir-3 mx-auto mt-3 max-w-[32ch] text-[14.5px] leading-relaxed text-[#4B4F58]">
        Bem-vindo à YUPE STORE! Encontre estilo, personalidade e peças masculinas para transformar seu visual.
      </p>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { IconeInstagram } from '@/components/Icones'
import { linkInstagram, marca } from '@/data/marca'

export function BotaoInstagram() {
  return (
    <a
      href={linkInstagram(marca.instagram)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram da ${marca.nome}: @${marca.instagram}`}
      className="botao-yupe-instagram surgir-5 group"
    >
      <IconeInstagram className="h-6 w-6 shrink-0 text-yupe-azul transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7" />

      <span className="min-w-0 flex-1 text-left">
        <span className="block font-display text-[clamp(0.75rem,4.05cqw,1.05rem)] leading-tight font-extrabold italic text-balance uppercase">
          Siga no Instagram
        </span>
        <span className="mt-0.5 block text-[12.5px] font-medium text-[#4B4F58]">@{marca.instagram}</span>
      </span>

      <ArrowUpRight className="h-5 w-5 shrink-0 text-yupe-preto transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </a>
  )
}

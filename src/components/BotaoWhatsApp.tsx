import { IconeWhatsApp } from '@/components/Icones'
import { linkWhatsApp, type Atendimento } from '@/data/marca'

type Props = {
  atendimento: Atendimento
  atraso?: 1 | 2 | 3 | 4
}

export function BotaoWhatsApp({ atendimento, atraso = 3 }: Props) {
  return (
    <a
      href={linkWhatsApp(atendimento.numero, atendimento.mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Atendimento WhatsApp ${atendimento.id}: comprar pelo WhatsApp`}
      className={`botao-yupe surgir-${atraso} group`}
    >
      <IconeWhatsApp className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8" />

      <span className="min-w-0 flex-1 text-left">
        <span className="block font-display text-[clamp(0.75rem,4.05cqw,1.2rem)] leading-tight font-extrabold italic text-balance uppercase">
          Atendimento WhatsApp {atendimento.id}
        </span>
        <span className="mt-0.5 block text-[12.5px] font-medium text-white/85">Comprar pelo WhatsApp</span>
      </span>
    </a>
  )
}

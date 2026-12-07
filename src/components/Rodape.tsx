import { linkInstagram, marca } from '@/data/marca'

export function Rodape() {
  return (
    <footer className="px-5 pt-7 pb-9 text-center sm:px-6">
      <p className="font-display text-xs font-bold tracking-[0.3em] text-yupe-preto/75 uppercase">
        {marca.nome} © 2026
      </p>
      <p className="mt-1 text-[11px] text-[#6B7078]">Todos os direitos reservados · {marca.cidade}</p>
      <a
        href={linkInstagram(marca.instagram)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-[11px] font-semibold text-yupe-azul underline-offset-2 hover:underline"
      >
        @{marca.instagram}
      </a>
    </footer>
  )
}

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Banner } from '@/components/Banner'
import { Apresentacao } from '@/components/Apresentacao'
import { BotaoWhatsApp } from '@/components/BotaoWhatsApp'
import { BotaoInstagram } from '@/components/BotaoInstagram'
import { Rodape } from '@/components/Rodape'
import { atendimentos } from '@/data/marca'

function LinkNaBio() {
  return (
    <div className="fundo-pagina min-h-svh overflow-x-clip sm:py-8">
      <div className="@container mx-auto flex min-h-svh w-full max-w-[27rem] flex-col bg-white sm:min-h-0 sm:overflow-hidden sm:rounded-2xl sm:shadow-[0_24px_60px_-30px_rgba(5,5,5,0.35)]">
        <Banner />
        <span aria-hidden="true" className="block h-2 shrink-0 bg-yupe-azul" />
        <main className="flex-1">
          <Apresentacao />
          <section aria-label="Atendimento pelo WhatsApp" className="flex flex-col gap-4 px-5 pt-1 pb-2">
            {atendimentos.map((atendimento, indice) => (
              <BotaoWhatsApp key={atendimento.id} atendimento={atendimento} atraso={indice === 0 ? 3 : 4} />
            ))}
          </section>
          <section aria-label="Instagram da loja" className="px-5 pt-1 pb-2">
            <BotaoInstagram />
          </section>
        </main>
        <Rodape />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LinkNaBio />} />
        <Route path="*" element={<LinkNaBio />} />
      </Routes>
    </BrowserRouter>
  )
}

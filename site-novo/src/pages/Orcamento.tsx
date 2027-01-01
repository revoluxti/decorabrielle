import { useState, type FormEvent } from 'react'
import { linkWhatsApp } from '../lib/whatsapp'

const FESTAS = ['Infantil', 'Aniversário adulto', 'Chá revelação ou de bebê', 'Casamento ou noivado', 'Evento de empresa', 'Outra']
const FAIXAS = ['Até R$ 500', 'De R$ 500 a R$ 1.000', 'De R$ 1.000 a R$ 2.500', 'Acima de R$ 2.500', 'Ainda não sei']

/** Data de hoje no fuso do visitante, no formato do campo de data. */
const hoje = () => new Date().toLocaleDateString('sv-SE')

export function Orcamento() {
  const [link, setLink] = useState('')

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    const campo = (nome: string) => String(dados.get(nome) ?? '').trim()
    const linhas: [string, string][] = [
      ['Nome', campo('nome')],
      ['Atendimento para', campo('pessoa')],
      ['Tipo de festa', campo('festa')],
      ['Data', campo('data').split('-').reverse().join('/')],
      ['Convidados', campo('convidados')],
      ['Cidade e bairro', campo('cidade')],
      ['Faixa de investimento', campo('faixa')],
      ['Detalhes', campo('detalhes')],
    ]
    const url = linkWhatsApp(
      ['Olá, Gabrielle! Gostaria de um orçamento.', '', ...linhas.filter(([, v]) => v).map(([r, v]) => `${r}: ${v}`)].join('\n'),
    )
    setLink(url)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <section className="section pagina">
      <h1>Solicitar orçamento</h1>
      <p className="subtitulo">Conte sobre a sua festa. É sem compromisso.</p>
      <form className="painel formulario" onSubmit={enviar} onChange={() => setLink('')}>
        <label className="largo">Seu nome<input name="nome" required maxLength={80} autoComplete="name" /></label>
        <fieldset className="largo">
          <legend>O atendimento é para</legend>
          <label><input type="radio" name="pessoa" value="Pessoa física" defaultChecked /> Pessoa física</label>
          <label><input type="radio" name="pessoa" value="Empresa" /> Empresa</label>
        </fieldset>
        <label>
          Tipo de festa
          <select name="festa" required defaultValue="">
            <option value="" disabled>Escolha</option>
            {FESTAS.map((f) => <option key={f}>{f}</option>)}
          </select>
        </label>
        <label>Data da festa (opcional)<input type="date" name="data" min={hoje()} /></label>
        <label>Convidados (opcional)<input type="number" name="convidados" min={1} max={5000} inputMode="numeric" /></label>
        <label>Cidade e bairro<input name="cidade" required maxLength={100} /></label>
        <label className="largo">
          Quanto pretende investir? (opcional)
          <select name="faixa" defaultValue="">
            <option value="">Prefiro não informar</option>
            {FAIXAS.map((f) => <option key={f}>{f}</option>)}
          </select>
          <small>Ajuda a Gabrielle a sugerir opções que cabem no seu orçamento.</small>
        </label>
        <label className="largo">Tema, cores e outros detalhes (opcional)<textarea name="detalhes" rows={4} maxLength={600} /></label>
        <p className="largo aviso">
          Ao continuar, o WhatsApp abre com suas respostas para você conferir e enviar. Elas são usadas para
          preparar o seu orçamento e não ficam gravadas neste site.
        </p>
        <button type="submit" className="cta-button largo">Continuar no WhatsApp</button>
        <p role="status" className="largo">
          {link && <>O WhatsApp não abriu? <a href={link} target="_blank" rel="noopener noreferrer" className="link-texto">Abrir a conversa</a></>}
        </p>
      </form>
    </section>
  )
}

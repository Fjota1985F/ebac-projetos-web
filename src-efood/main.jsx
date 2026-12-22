import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, Route, Routes, useParams } from 'react-router-dom'
import { Provider, useDispatch, useSelector } from 'react-redux'
import styled, { createGlobalStyle } from 'styled-components'
import { add, remove, clear, store, total } from './store'

const api = 'https://api-ebac.vercel.app/api/efood/restaurantes'
const brl = value => value.toLocaleString('pt-BR', {style:'currency',currency:'BRL'})
const Global = createGlobalStyle`
  * {box-sizing:border-box}
  body {margin:0;background:#fff8f1;color:#4a2624;font:16px/1.5 system-ui,sans-serif}
  h1 {font:normal clamp(36px,7vw,76px)/1.02 Georgia;margin:12px 0}
  a {color:inherit}
  button,input {font:inherit}
  button {border:0;border-radius:5px;cursor:pointer;padding:9px 13px;background:#a83f39;color:white}
  button:hover {background:#752d2a}
  input {width:100%;padding:7px;border:1px solid #a5746c;border-radius:5px}
  img {display:block;width:100%;object-fit:cover}
`
const Header = styled.header`
  padding:18px 6vw;display:flex;justify-content:space-between;align-items:center;
  gap:20px;background:#ffe5d7;color:#762d29
`
const Logo = styled(Link)`
  border:2px solid #a83f39;color:#8a2926;padding:1px 12px;font:italic 700 30px Georgia;
  text-decoration:none
`
const Hero = styled.section`
  padding:42px max(6vw,calc((100vw - 1100px)/2));background:#ffe5d7;
  color:#722d28;text-align:center
`
const Banner = styled.div`
  position:relative;background:#2f1614;color:white;min-height:240px;display:grid;
  align-items:end;padding:24px 6vw;isolation:isolate;
  img {position:absolute;inset:0;height:100%;opacity:.43;z-index:-1}
  h1 {font-size:clamp(38px,7vw,68px)}
`
const Grid = styled.main`
  max-width:1160px;margin:auto;padding:34px 20px;display:grid;gap:24px;
  grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr))
`
const Card = styled.article`
  background:#fffdf8;border:1px solid #e5b8af;overflow:hidden;border-radius:7px;
  > img {height:200px}
  section {padding:18px}
  h2 {font:28px Georgia;margin:0 0 10px}
  p {margin:10px 0}
  a {font-weight:700;text-underline-offset:4px}
  small {font-weight:700;color:#943630}
`
const Panel = styled.main`
  max-width:800px;margin:auto;padding:24px 20px 60px;
  li {margin-top:14px;display:flex;white-space:normal;justify-content:space-between;align-items:center;gap:12px}
  ul {padding-left:0}
  form {display:grid;gap:15px;background:#fff1e4;padding:20px}
  label {display:block}
  p:last-child {margin-bottom:0}
`
const Footer = styled.footer`
  text-align:center;background:#ffe5d7;padding:23px;color:#762d29
`

function Home({data}) {
  return <>
    <Hero><h1>Escolha o restaurante.<br/>Descubra seu próximo prato.</h1></Hero>
    <Grid>{data.map(r => <Card key={r.id}>
      <img src={r.capa} alt="" loading="lazy" /><section>
        <small>{r.tipo} · Avaliação {r.avaliacao}</small>
        <h2>{r.titulo}</h2><p>{r.descricao}</p>
        <Link to={'/restaurante/'+r.id}>Ver cardápio</Link>
      </section>
    </Card>)}</Grid>
  </>
}

function Menu({data}) {
  const { id } = useParams()
  const r = data.find(item => String(item.id) === id)
  const dispatch = useDispatch()
  const [prato, setPrato] = useState(null)
  if (!r) return <Panel><h1>Restaurante indisponível</h1><Link to="/">Voltar</Link></Panel>
  return <>
    <Banner><img src={r.capa} alt="" /><div><small>{r.tipo}</small><h1>{r.titulo}</h1></div></Banner>
    <Grid>{r.cardapio.map(item => <Card key={item.id}>
      <img src={item.foto} alt="" loading="lazy"/><section><h2>{item.nome}</h2>
      <small>{brl(item.preco)}</small><p>{item.porcao}</p>
      <button onClick={() => setPrato(item)}>Ver detalhes</button></section>
    </Card>)}</Grid>
    {prato && <Panel role="region" aria-label="Detalhes do prato">
      <h2>{prato.nome}</h2><p>{prato.descricao}</p><p>Serve {prato.porcao}</p>
      <button onClick={() => {dispatch(add(prato));setPrato(null)}}>Adicionar · {brl(prato.preco)}</button>
      <button onClick={() => setPrato(null)}>Fechar</button>
    </Panel>}
  </>
}

function Cart() {
  const items = useSelector(s => s.cart)
  const dispatch = useDispatch()
  const [step, setStep] = useState('cart')
  const [address, setAddress] = useState(null)
  const [receipt, setReceipt] = useState('')
  if (step === 'done') return <Panel><h1>Pedido simulado</h1>
    <p>Protocolo {receipt} para {address.nome}. Nenhum pagamento foi efetuado.</p><Link to="/">Voltar aos restaurantes</Link>
  </Panel>
  return <Panel>
    <h1>{step === 'cart' ? 'Seu carrinho' : step === 'delivery' ? 'Entrega' : 'Pagamento de teste'}</h1>
    {!items.length ? <p>O carrinho está vazio. <Link to="/">Ver restaurantes</Link></p> : <>
      {step === 'cart' && <ul>{items.map(item => <li key={item.id}>
        <span>{item.quantity} × {item.nome} · {brl(item.quantity * item.preco)}</span>
        <button onClick={() => dispatch(remove(item.id))}>Remover {item.nome}</button>
      </li>)}</ul>}
      <p><strong>Total {brl(total(items))}</strong></p>
      {step === 'cart' && <button onClick={() => setStep('delivery')}>Continuar para entrega</button>}
      {step === 'delivery' && <form onSubmit={e => {
        e.preventDefault()
        setAddress(Object.fromEntries(new FormData(e.currentTarget)))
        setStep('payment')
      }}>
        {Object.entries({nome:'Nome de quem recebe', endereco:'Endereço', cidade:'Cidade', cep:'CEP', numero:'Número'}).map(([key,label]) =>
          <label key={key}>{label}<input required name={key} defaultValue={address?.[key]} pattern={key === 'cep' ? '[0-9]{5}-?[0-9]{3}' : undefined}/></label>
        )}
        <label>Complemento<input name="complemento" defaultValue={address?.complemento}/></label>
        <button>Continuar para pagamento</button><button type="button" onClick={() => setStep('cart')}>Voltar ao carrinho</button>
      </form>}
      {step === 'payment' && <form onSubmit={e => {
        e.preventDefault()
        setReceipt(crypto.randomUUID().slice(0,8).toUpperCase())
        setStep('done')
        dispatch(clear())
      }}>
        <p>Checkout demonstrativo. Use os valores de teste preenchidos.</p>
        <label>Cartão de teste<input name="cartao" readOnly value="4111 1111 1111 1111"/></label>
        <label>Titular de teste<input name="titular" readOnly value="Pessoa de Teste"/></label>
        <button>Simular pedido</button><button type="button" onClick={() => setStep('delivery')}>Voltar à entrega</button>
      </form>}
    </>}
  </Panel>
}

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const count = useSelector(s => s.cart.reduce((sum, item) => sum + item.quantity, 0))
  useEffect(() => {
    const controller = new AbortController()
    setError(false)
    fetch(api, {signal:controller.signal}).then(r => {
      if (!r.ok) throw Error(r.status)
      return r.json()
    }).then(setData).catch(e => { if (e.name !== 'AbortError') setError(true) })
    return () => controller.abort()
  }, [attempt])
  return <><Global/><Header><Logo to="/" aria-label="efood — restaurantes">efood</Logo><Link to="/carrinho">Carrinho ({count})</Link></Header>
    <Routes>
      <Route path="/carrinho" element={<Cart/>}/>
      <Route path="*" element={error ? <Panel><p role="alert">O catálogo não respondeu.</p><button onClick={() => setAttempt(i => i+1)}>Tentar novamente</button></Panel>
        : !data ? <Panel role="status">Carregando restaurantes…</Panel>
        : <Routes><Route path="/" element={<Home data={data}/>}/><Route path="/restaurante/:id" element={<Menu data={data}/>}/></Routes>}/>
    </Routes><Footer>efood · Projeto de estudo da EBAC</Footer>
  </>
}

createRoot(document.getElementById('app')).render(<Provider store={store}><HashRouter><App/></HashRouter></Provider>)

import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Provider, useDispatch, useSelector } from 'react-redux'
import {
  Global, Header, ProfileHeader, Banner, Grid, RestaurantCard, DishCard,
  Action, ActionLink, Panel, Details, Close, Drawer, Footer
} from './styles'
import logo from './assets/logo.png'
import star from './assets/star.png'
import closeIcon from './assets/close.png'
import trash from './assets/lixeira.png'
import instagram from './assets/instagram.png'
import facebook from './assets/facebook.png'
import twitter from './assets/twitter.png'
import { add, remove, clear, store, total } from './store'

const api = 'https://api-ebac.vercel.app/api/efood/restaurantes'
const brl = value => value.toLocaleString('pt-BR', {style:'currency',currency:'BRL'})
function Brand() {
  return <Link to="/" aria-label="efood — restaurantes">
    <img src={logo} alt="efood" width="125" height="58" />
  </Link>
}

function Home({data}) {
  return <>
    <Header>
      <Brand />
      <h1>Viva experiências gastronômicas no conforto da sua casa</h1>
    </Header>
    <Grid aria-label="Restaurantes">
      {data.map(restaurant => <RestaurantCard key={restaurant.id}>
        <img src={restaurant.capa} alt="" loading="lazy" />
        <aside>
          {restaurant.destacado && <small>Destaque da semana</small>}
          <small>{restaurant.tipo}</small>
        </aside>
        <section>
          <header>
            <h2>{restaurant.titulo}</h2>
            <span aria-label={`Avaliação ${restaurant.avaliacao}`}>
              {restaurant.avaliacao} <img src={star} alt="" width="21" height="21" />
            </span>
          </header>
          <p>{restaurant.descricao}</p>
          <ActionLink to={`/restaurante/${restaurant.id}`} aria-label={`Saiba mais sobre ${restaurant.titulo}`}>
            Saiba mais
          </ActionLink>
        </section>
      </RestaurantCard>)}
    </Grid>
  </>
}

function Menu({data, count}) {
  const { id } = useParams()
  const restaurant = data.find(item => String(item.id) === id)
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const [dish, setDish] = useState(null)
  const modal = useRef(null)
  useEffect(() => {
    if (dish && modal.current && !modal.current.open) modal.current.showModal()
  }, [dish])
  if (!restaurant) return <Panel><h1>Restaurante indisponível</h1><Link to="/">Voltar</Link></Panel>

  return <>
    <ProfileHeader>
      <div>
        <Link to="/">Restaurantes</Link>
        <Brand />
        <Link to="/carrinho" state={{background: location}}>{count} {count === 1 ? 'produto' : 'produtos'} no carrinho</Link>
      </div>
    </ProfileHeader>
    <Banner><img src={restaurant.capa} alt="" /><div><p>{restaurant.tipo}</p><h1>{restaurant.titulo}</h1></div></Banner>
    <Grid $menu aria-label="Cardápio">
      {restaurant.cardapio.map(item => <DishCard key={item.id}>
        <img src={item.foto} alt="" loading="lazy" />
        <h2>{item.nome}</h2>
        <p>{item.descricao}</p>
        <Action onClick={() => setDish(item)}>Mais detalhes</Action>
      </DishCard>)}
    </Grid>
    {dish && <Details ref={modal} onClose={() => setDish(null)} aria-labelledby="prato">
      <Close type="button" onClick={() => modal.current.close()} aria-label="Fechar detalhes">
        <img src={closeIcon} alt="" width="16" height="16" />
      </Close>
      <div>
        <img className="dish" src={dish.foto} alt="" />
        <section>
          <h2 id="prato">{dish.nome}</h2>
          <p>{dish.descricao}</p>
          <p>Serve {dish.porcao}</p>
          <Action onClick={() => {
            dispatch(add(dish))
            modal.current.close()
            navigate('/carrinho', {state: {background: location}})
          }}>Adicionar ao carrinho · {brl(dish.preco)}</Action>
        </section>
      </div>
    </Details>}
  </>
}

function Cart({returnTo}) {
  const dialog = useRef(null)
  const navigate = useNavigate()
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])
  const close = () => navigate(returnTo, {replace: true})
  const items = useSelector(s => s.cart)
  const dispatch = useDispatch()
  const [step, setStep] = useState('cart')
  const [address, setAddress] = useState(null)
  const [receipt, setReceipt] = useState('')
  const [sending, setSending] = useState(false)
  const [failure, setFailure] = useState('')

  async function checkout(event) {
    event.preventDefault()
    setFailure('')
    setSending(true)
    try {
      const products = items.flatMap(item =>
        Array.from({length:item.quantity}, () => ({id:item.id, price:item.preco})))
      const response = await fetch('https://api-ebac.vercel.app/api/efood/checkout', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          products,
          delivery:{
            receiver:'Pessoa de Teste',
            address:{
              description:'Rua de Teste', city:'Cidade de Teste',
              zipCode:'01001000', number:1, complement:''
            }
          },
          payment:{card:{
            name:'Pessoa de Teste', number:'4111111111111111',
            code:123, expires:{month:12,year:2030}
          }}
        })
      })
      if (!response.ok) throw Error(response.status)
      const {orderId} = await response.json()
      if (!orderId) throw Error('Protocolo ausente')
      setReceipt(orderId)
      setStep('done')
      dispatch(clear())
    } catch {
      setFailure('A API não confirmou o pedido de teste. Tente novamente.')
    } finally {
      setSending(false)
    }
  }
  return <Drawer ref={dialog} onClose={close} aria-labelledby="checkout-title">
    <Close type="button" onClick={() => dialog.current.close()} aria-label="Fechar carrinho">
      <img src={closeIcon} alt="" width="16" height="16" />
    </Close>
    <h1 id="checkout-title">
      {{cart: 'Seu carrinho', delivery: 'Entrega', payment: 'Pagamento de teste', done: 'Pedido realizado'}[step]}
    </h1>
    {step === 'done' ? <>
      <p>Protocolo {receipt} para {address.nome}. Nenhum pagamento foi efetuado.</p>
      <ActionLink to="/">Voltar aos restaurantes</ActionLink>
    </> : !items.length ? <p>O carrinho está vazio.</p> : <>
      {step === 'cart' && <ul>{items.map(item => <li key={item.id}>
        <img src={item.foto} alt="" />
        <section><h2>{item.nome}</h2><p>{item.quantity} × {brl(item.preco)}</p></section>
        <Close type="button" onClick={() => dispatch(remove(item.id))} aria-label={`Remover ${item.nome}`}>
          <img src={trash} alt="" width="16" height="16" />
        </Close>
      </li>)}</ul>}
      <p><strong>Valor total {brl(total(items))}</strong></p>
      {step === 'cart' && <Action onClick={() => setStep('delivery')}>Continuar com a entrega</Action>}
      {step === 'delivery' && <form onSubmit={e => {
        e.preventDefault()
        setAddress(Object.fromEntries(new FormData(e.currentTarget)))
        setStep('payment')
      }}>
        {Object.entries({nome:'Quem irá receber', endereco:'Endereço', cidade:'Cidade', cep:'CEP', numero:'Número'}).map(([key,label]) =>
          <label key={key}>{label}<input required name={key} defaultValue={address?.[key]} pattern={key === 'cep' ? '[0-9]{5}-?[0-9]{3}' : undefined}/></label>
        )}
        <label>Complemento (opcional)<input name="complemento" defaultValue={address?.complemento}/></label>
        <Action type="submit">Continuar com o pagamento</Action>
        <Action type="button" onClick={() => setStep('cart')}>Voltar para o carrinho</Action>
      </form>}
      {step === 'payment' && <form onSubmit={checkout}>
        <p>Checkout demonstrativo. O endereço informado fica no navegador. A API recebe apenas dados fictícios para o exercício.</p>
        <label>Cartão de teste<input name="cartao" readOnly value="4111 1111 1111 1111"/></label>
        <label>Titular de teste<input name="titular" readOnly value="Pessoa de Teste"/></label>
        <Action type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Simular pedido'}</Action>
        <Action disabled={sending} type="button" onClick={() => setStep('delivery')}>Voltar para a entrega</Action>
        {failure && <p role="alert">{failure}</p>}
      </form>}
    </>}
  </Drawer>
}

function SiteFooter() {
  return <Footer>
    <Brand />
    <div aria-hidden="true">
      <img src={instagram} alt="" width="24" height="24" />
      <img src={facebook} alt="" width="24" height="24" />
      <img src={twitter} alt="" width="24" height="24" />
    </div>
    <p>A efood é uma plataforma para divulgação de estabelecimentos. A responsabilidade pela entrega e pela qualidade dos produtos é do estabelecimento escolhido.</p>
  </Footer>
}

function App() {
  const location = useLocation()
  const cartOpen = location.pathname === '/carrinho'
  const background = cartOpen ? (location.state?.background ?? '/') : location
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
  return <>
    <Global />
    {error ? <Panel><p role="alert">O catálogo não respondeu.</p><Action onClick={() => setAttempt(i => i + 1)}>Tentar novamente</Action></Panel>
      : !data ? <Panel role="status">Carregando restaurantes…</Panel>
      : <Routes location={background}>
        <Route path="/" element={<Home data={data} />} />
        <Route path="/restaurante/:id" element={<Menu data={data} count={count} />} />
      </Routes>}
    <SiteFooter />
    {cartOpen && <Cart returnTo={typeof background === 'string' ? background : background.pathname} />}
  </>
}

createRoot(document.getElementById('app')).render(<Provider store={store}><HashRouter><App/></HashRouter></Provider>)

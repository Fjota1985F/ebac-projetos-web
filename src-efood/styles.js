import styled, { createGlobalStyle, css } from 'styled-components'
import { Link } from 'react-router-dom'
import background from './assets/fundo.png'

const coral = '#e66767'
const cream = '#ffebd9'
const width = 'min(1024px, calc(100% - 32px))'

export const Global = createGlobalStyle`
  * { box-sizing: border-box; }
  body { margin: 0; background: #fff8f2; color: ${coral}; font: 16px/1.4 Roboto, Arial, sans-serif; }
  h1, h2, p { margin: 0; }
  a { color: inherit; }
  button, input { font: inherit; }
  button { cursor: pointer; }
  button:disabled { cursor: wait; }
  img { display: block; }
  :focus-visible { outline: 2px solid #682e2e; outline-offset: 3px; }
`

const patterned = css`
  background: ${cream} url(${background}) repeat-x top center;
`

export const Header = styled.header`
  ${patterned}
  display: grid;
  place-items: start center;
  min-height: 360px;
  padding: 40px 16px;
  text-align: center;
  h1 { align-self: end; max-width: 560px; font-size: clamp(26px, 5vw, 36px); font-weight: 900; line-height: 1.17; }
`

export const ProfileHeader = styled.header`
  ${patterned}
  > div {
    display: grid;
    width: ${width};
    min-height: 164px;
    margin: auto;
    grid-template-columns: 1fr auto 1fr;
    align-items: start;
    gap: 8px;
    padding-top: 40px;
  }
  a { text-decoration: none; }
  a:not(:nth-child(2)) { margin-top: 20px; font-weight: 900; }
  a:last-child { text-align: right; }
  @media (max-width: 520px) {
    > div { min-height: 120px; align-items: center; padding-top: 0; }
    a:not(:nth-child(2)) { margin-top: 0; font-size: 13px; }
    img { width: 90px; height: auto; }
  }
`

export const Banner = styled.section`
  position: relative;
  display: grid;
  min-height: 280px;
  isolation: isolate;
  background: #271a18;
  color: white;
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .55; z-index: -1; }
  > div { display: grid; align-content: space-between; width: ${width}; margin: auto; min-height: 280px; padding: 25px 0 30px; }
  p, h1 { font-size: clamp(24px, 4vw, 32px); }
  p { font-weight: 100; text-transform: capitalize; }
  h1 { font-weight: 900; }
`

export const Grid = styled.main`
  width: ${width};
  margin: 0 auto;
  padding: ${({ $menu }) => $menu ? '56px 0 120px' : '80px 0 120px'};
  display: grid;
  grid-template-columns: repeat(${({ $menu }) => $menu ? 3 : 2}, minmax(0, 1fr));
  gap: ${({ $menu }) => $menu ? '32px' : '48px 80px'};
  @media (max-width: 850px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
  @media (max-width: 580px) { grid-template-columns: 1fr; padding: 32px 0 56px; }
`

const action = css`
  display: inline-block;
  border: 0;
  padding: 4px 8px;
  background: ${coral};
  color: white;
  font-size: 14px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`

export const ActionLink = styled(Link)`${action}`
export const Action = styled.button`${action}`

export const RestaurantCard = styled.article`
  display: flex;
  position: relative;
  flex-direction: column;
  background: white;
  > img { width: 100%; height: 217px; object-fit: cover; }
  > section { flex: 1; display: flex; flex-direction: column; align-items: flex-start; border: 1px solid ${coral}; border-top: 0; padding: 8px; }
  header { display: flex; width: 100%; justify-content: space-between; align-items: baseline; gap: 12px; }
  h2 { font-size: 18px; font-weight: 700; }
  p { flex: 1; margin: 12px 0 16px; font-size: 14px; line-height: 22px; }
  span { display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 700; }
  aside { position: absolute; display: flex; gap: 8px; top: 16px; right: 16px; }
  small { background: ${coral}; color: white; padding: 6px; font-size: 12px; font-weight: 700; text-transform: capitalize; }
`

export const DishCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: ${coral};
  color: ${cream};
  padding: 8px;
  img { width: 100%; height: 167px; object-fit: cover; }
  h2 { font-size: 16px; font-weight: 900; }
  p { flex: 1; font-size: 14px; line-height: 22px; }
  button { width: 100%; background: ${cream}; color: ${coral}; }
`

export const Panel = styled.main`
  width: ${width};
  margin: auto;
  padding: 32px 0 64px;
`

export const Details = styled.dialog`
  width: ${width};
  max-width: none;
  border: 0;
  color: white;
  background: ${coral};
  padding: 32px;
  &::backdrop { background: rgb(0 0 0 / .8); }
  > div { display: grid; grid-template-columns: 280px 1fr; gap: 24px; }
  .dish { width: 100%; height: 280px; object-fit: cover; }
  h2 { font-size: 18px; font-weight: 900; }
  p { margin: 16px 0; font-size: 14px; line-height: 22px; }
  ${Action} { background: ${cream}; color: ${coral}; }
  @media (max-width: 620px) {
    padding: 28px 16px 16px;
    > div { grid-template-columns: 1fr; gap: 16px; }
    .dish { height: min(34vh, 250px); }
  }
`

export const Close = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  border: 0;
  background: transparent;
  padding: 4px;
`

export const Drawer = styled.dialog`
  margin: 0 0 0 auto;
  width: min(360px, 100%);
  max-width: none;
  height: 100%;
  max-height: none;
  border: 0;
  padding: 32px 8px;
  background: ${coral};
  color: ${cream};
  &::backdrop { background: rgb(0 0 0 / .8); }
  h1 { margin: 0 22px 16px 0; font-size: 16px; }
  ul { padding: 0; margin: 0; list-style: none; }
  li { position: relative; display: flex; gap: 8px; margin-bottom: 16px; padding: 8px 26px 8px 8px; background: ${cream}; color: ${coral}; }
  li > img { width: 80px; height: 80px; object-fit: cover; }
  li h2 { margin-bottom: 12px; font-size: 18px; }
  p { margin-bottom: 12px; font-size: 14px; }
  form { display: grid; gap: 8px; }
  label { display: grid; font-size: 14px; font-weight: 700; gap: 4px; }
  input { width: 100%; min-width: 0; padding: 6px 8px; border: 0; background: ${cream}; color: #4b2828; }
  ${Action}, ${ActionLink} { display: block; width: 100%; margin-top: 8px; background: ${cream}; color: ${coral}; }
`

export const Footer = styled.footer`
  display: grid;
  justify-items: center;
  padding: 40px 16px;
  background: ${cream};
  > div { display: flex; gap: 8px; margin-top: 32px; }
  p { max-width: 480px; margin-top: 80px; font-size: 10px; line-height: 1.2; text-align: center; }
`

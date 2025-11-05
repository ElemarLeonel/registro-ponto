// JSX: Extensão do JavaScript para criacao de HTML
import './App.css'
import Layout from './app/Layout'
import { Auth } from './components/Auth'

// Por padrão, os componentes são tratados como
// Component Function, onde as funções sao chamadas 
// como componentes
export default function App() {
  return(
    // React não aceita mais de 1 componente pai
    // Fragment <>: aceita múltiplos elementos
    <>
      {/* <Layout /> */}
      <Auth />
    </>
  )
}

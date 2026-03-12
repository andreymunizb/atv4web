import { useState } from 'react'
import './style.scss'
import Modal from './components/Modal'

function App() {
  const [modalAberto, setModalAberto] = useState(false)

  return (
    <>
      <button onClick={() => setModalAberto(true)}>
        abrir Modal
      </button>

      {modalAberto && (
        <Modal fechar={() => setModalAberto(false)} />
      )}
    </>
  )
}

export default App
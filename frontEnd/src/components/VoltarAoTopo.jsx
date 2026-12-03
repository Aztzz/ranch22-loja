import { useEffect, useRef } from 'react'
import { FaArrowUp } from 'react-icons/fa'
import './VoltarAoTopo.css'

export default function VoltarAoTopo() {
  const frameRef = useRef(null)

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
  }, [])

  function voltarAoTopo() {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)

    const inicio = window.scrollY
    const duracao = 1100
    const inicioAnimacao = performance.now()
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (movimentoReduzido || inicio === 0) {
      window.scrollTo(0, 0)
      return
    }

    function animar(agora) {
      const progresso = Math.min((agora - inicioAnimacao) / duracao, 1)
      const suavizacao = 1 - Math.pow(1 - progresso, 3)
      window.scrollTo(0, inicio * (1 - suavizacao))

      if (progresso < 1) {
        frameRef.current = requestAnimationFrame(animar)
      } else {
        frameRef.current = null
      }
    }

    frameRef.current = requestAnimationFrame(animar)
  }

  return (
    <button
      type="button"
      className="botao-voltar-topo"
      onClick={voltarAoTopo}
      aria-label="Voltar ao topo da página"
      title="Voltar ao topo"
    >
      <FaArrowUp aria-hidden="true" />
    </button>
  )
}

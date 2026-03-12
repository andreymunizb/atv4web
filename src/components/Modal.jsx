import { useState } from "react";

function Modal({ fechar }) {
  const [ligada, setLigada] = useState(false);

  return (
    <div className="overlay" onClick={fechar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Controle da Lâmpada</h2>

        <div className={ligada ? "lampada ligada" : "lampada"}></div>

        <div className="botoes">
          <button onClick={() => setLigada(!ligada)}>
            {ligada ? "Apagar" : "Acender"}
          </button>

          <button onClick={fechar}>Fechar</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;

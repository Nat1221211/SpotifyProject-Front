
function BarraSuperior_Buscador({textbuscador="", simbol1, simbol2, clasediv1, clasediv2, clasediv3}) {
  return (
    <div className={clasediv1}>
        <div className={clasediv2}>
            {simbol1}
            <p class="textbuscador"> {textbuscador}</p>
        </div>
        <div className={clasediv3}>
            {simbol2}        
        </div>
    </div>
  );
}

export default BarraSuperior_Buscador;

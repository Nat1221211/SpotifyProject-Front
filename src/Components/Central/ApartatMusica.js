
function ApartatMusica({clasdivprincipal, clastitolapartat, imgapartat, clasimgapartat, titolapartat, colorfonsapartat}) {
  return (
    <div class={clasdivprincipal} style={{backgroundColor: colorfonsapartat}}>
        <p class={clastitolapartat}>{titolapartat}</p>  
        <img class={clasimgapartat} src={imgapartat} alt=""/>
    </div>
  );
}

export default ApartatMusica;

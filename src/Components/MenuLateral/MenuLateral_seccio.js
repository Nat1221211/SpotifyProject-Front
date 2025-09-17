
function MenuLateral_Biblio({divprincipalclas, divsubprincipalcals, clasbuton, contingutTitol, continguttext, contingutboto}) {
  return (
    <div class={divprincipalclas}>
        <div class={divsubprincipalcals}>
            <p class="secciontitol">{contingutTitol}</p>
            <p class="secciotextnormal">{continguttext}</p>
        </div>
        <div>
            <button class={clasbuton}>{contingutboto}</button>
        </div>
    </div>
  );
}

export default MenuLateral_Biblio;


function MenuLateral_Biblio({svg1, svg2, divprincipalclas, divsubprincipalcals, clasbuton, svg3, divsvgclass, contingut}) {
  return (
    <div class={divprincipalclas}>
          <div class={divsubprincipalcals}>
              <button class={clasbuton}>
                {svg3}
                  <p class="textbiblioteca"> {contingut}</p>
              </button>
              <div class={divsvgclass}>
                {svg1}
              </div>
          </div>
    </div>
  );
}

export default MenuLateral_Biblio;

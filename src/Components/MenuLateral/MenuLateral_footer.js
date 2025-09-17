import Botons_referencia from "./Botons_referencia";

function MenuLateral_footer({divprincipalclas, divsubprincipalcals, div3, div4, clasbuton, svg1, contingutbotoidiomes}) {
  return (
    <div class={divprincipalclas}>
          <div class={divsubprincipalcals}>
              <div class={div3}>
                  <Botons_referencia divboto="referencia" claseboto="botoreferencia" textboto="Legal" />
                  <Botons_referencia divboto="referencia" claseboto="botoreferencia" textboto="Centro de seguridad i privacidad" />
                  <Botons_referencia divboto="referencia" claseboto="botoreferencia" textboto="Política de Privacidad" />
                  <Botons_referencia divboto="referencia" claseboto="botoreferencia" textboto="Configuracion de cookies" />
                  <Botons_referencia divboto="referencia" claseboto="botoreferencia" textboto="Informacion sobre los anuncios" />
                  <Botons_referencia divboto="referencia" claseboto="botoreferencia" textboto="Accesibilidad" />
              </div>
              <a class="Cookies" href="">Cookies</a>
          </div>
          <div class={div4}>
              <button class={clasbuton}>
                  {svg1}
                  <p class="textbotoidiomes">{contingutbotoidiomes}</p>
              </button>
          </div>
      </div>
  );
}

export default MenuLateral_footer;

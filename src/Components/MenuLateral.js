import MenuLateral_Biblio from "./MenuLateral/MenuLateral_Biblio";
import MenuLateral_seccio from "./MenuLateral/MenuLateral_seccio";
import MenuLateral_footer from "./MenuLateral/MenuLateral_footer";
import SVG_plus from './svg/svg_plus';
import SVG_rightarrow from './svg/svg_rightarrow';
import SVG_logobiblioteca from './svg/svg_logobiblioteca';
import SVG_idiomes from './svg/svg_idiomes';


function MenuLateral() {
  return (
    <div className="">
      <div class="menulateral">
                <MenuLateral_Biblio svg1={<SVG_plus className="plus"/>} svg2={<SVG_rightarrow className=""/>} 
                    divprincipalclas="biblioteca" divsubprincipalcals="titolmenulateral"
                    clasbuton="buttonbiblioteca" svg3={<SVG_logobiblioteca className="bibliotecalogo"/>} 
                    divsvgclass="simbolsbiblioteca" contingut="Tu biblioteca"
                />
                <div class="bodymenulateral">
                    <MenuLateral_seccio 
                        divprincipalclas="seccions" divsubprincipalcals="secciotext" clasbuton="botoseccio" 
                        contingutTitol="Crea tu primera lista" 
                        continguttext="Es muy fácil, y te echaremos una mano." 
                        contingutboto="Crear Lista"
                    />
                    <MenuLateral_seccio 
                        divprincipalclas="seccions" divsubprincipalcals="secciotext" clasbuton="botoseccio" 
                        contingutTitol="Encuentra pódcasts que quieras seguir" 
                        continguttext="Te avisaremos cuando salgan nuevos episodios." 
                        contingutboto="Explorar pódcasts"
                    />
                </div>
                <MenuLateral_footer
                    divprincipalclas="footermenulateral" divsubprincipalcals="paginesreferencia" div3="agrupaciopgreferencia" 
                    div4="idioma" clasbuton="botoidioma" svg1={<SVG_idiomes className="svgidiomes"/>} 
                    contingutbotoidiomes="Español de España"
                />
        </div>
    </div>
  );
}

export default MenuLateral;

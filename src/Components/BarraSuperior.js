import BarraSuperior_Bottons from './BarraSuperior/BarraSuperior_Bottons';
import Buscador from './BarraSuperior/BarraSuperior_Buscador';
import Logo from './BarraSuperior/BarraSuperior_Logo'
import SVG_Casa from './svg/svg_home';
import SVG_Logo from './svg/svg_logo';
import SVG_descarrega from './svg/svg_descarrega';
import SVG_lupa from './svg/svg_lupa';
import SVG_carpeta from './svg/svg_carpeta';
import SVG_Campana from './svg/svg_campana';

function BarraSuperior() {
  return (
    <div className="">
      <div class="menusuperior">
                <div className="left">
                  <Logo logo={<SVG_Logo clase='imatgelogo'/>} clas="logo"
                        
                  />
                </div>
                <div class="precenter">
                    <div class="center">
                        <BarraSuperior_Bottons claseboto="home" clasedivboto="" contingut={<SVG_Casa className='homeimage'/>} referencia=''/>
                        <Buscador clasediv1="Searchbar" clasediv2="search" clasediv3="explorardiv" textbuscador='¿Que quieres reproducir?' 
                                  simbol1={<SVG_lupa className='lupa'/>} simbol2={<SVG_carpeta className='explorar'/>}/>
                    </div>
                </div>
                <div class="right right2">
                    <BarraSuperior_Bottons  claseboto="register" clasedivboto="" contingut='Registrarte' referencia='' claseref="noref"/>
                    <BarraSuperior_Bottons  claseboto="login" clasedivboto="" contingut='Iniciar Sesion' referencia='' claseref="noref"/>
                </div>
            </div>
    </div>
  );
}

export default BarraSuperior;

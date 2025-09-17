import './Components/Tasca 2.css';
import BarraSuperior from './Components/BarraSuperior'
import MenuLateral from './Components/MenuLateral'
import Contingut from './Components/Contingut'
import BarraInferior from './Components/BarraInferior'

function App() {
  return (
      <body>
        <div class="pagina">
          <header className="BarraSuperior">
            <BarraSuperior/>
          </header>
          <div class="central">
            <MenuLateral/>
            <Contingut/>
          </div>
          <div class="inferior">
            <BarraInferior/>
          </div>
        </div>
      </body>
  );
}

export default App;

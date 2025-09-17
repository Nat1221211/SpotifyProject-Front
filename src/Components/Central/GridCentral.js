import Grid from '@mui/material/Grid';
import ApartatMusica from './ApartatMusica';

function GridCentral({clasdivprincipal, llista}) {


  return (
       <Grid className={clasdivprincipal} size={{ md: 4, xs:2, xl:8 }}>
          {llista.map((item) => {
            return(
              <Grid>
                <div>
                  <ApartatMusica
                    titolapartat={item.titolapartat}
                    clasdivprincipal={item.clasdivprincipal} 
                    clastitolapartat={item.clastitolapartat} 
                    imgapartat={item.imgapartat} 
                    clasimgapartat={item.clasimgapartat} 
                    colorfonsapartat={item.colorfonsapartat}
                  />
                </div>
              </Grid>
            )
          })}
       </Grid>
  );
}

export default GridCentral;

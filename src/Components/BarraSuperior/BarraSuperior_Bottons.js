
function BarraSuperior_Bottons({referencia="", contingut='', claseboto, clasedivboto, claseref}) {

  return (
    <div className={clasedivboto}>
        <button className={claseboto}>
            <a href={referencia} className={claseref}>
                {contingut}
            </a>
        </button> 
    </div>             
  );
}

export default BarraSuperior_Bottons;

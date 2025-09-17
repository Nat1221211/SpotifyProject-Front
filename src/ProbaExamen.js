
function Component(imatge, nom, joc, followers) {
  return (
      <div className="Component">
        <div className="Imatge">
          {imatge}
        </div>
        <div className="Info">
          <div className="namefollow">
            <div className="Nom">{nom}</div>
            <div className="Follows">{followers}</div>
          </div>
          <div className="Joc">
            {joc}
          </div>
        </div>
      </div>
  );
}

export default Component;

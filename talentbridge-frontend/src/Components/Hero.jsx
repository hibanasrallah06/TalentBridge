
function Hero(){

  return(
    <div className="containerHero">

      <video className="heroVideo" src="Public/videos/talentbridge-intro.mp4" 
             autoPlay 
             muted 
             loop 
             playsInline/>

      <div className="videoOverlay">
        <h2>Where emerging talent meets opportunity.</h2>
        <p>Show recruiters what you can build.
           Skip the<span className="changeColor"> "3&nbsp;years&nbsp;of&nbsp;experience" </span> wall and get discovered through real projects.
        </p>

      </div>

    </div>
  );
}

export default Hero;
function Hero() {
  return (
    <main className="hero">

      <div className="text-content">

        <h1>
          Make remote <br />
          work
        </h1>

        <p>
          Get your team in sync, no matter your location.
          Streamline processes, create team rituals,
          and watch productivity soar.
        </p>

        <button className="learn-btn">
          Learn more
        </button>

        <div className="clients">

          <img
            src="./assets/images/client-databiz.svg"
            alt="databiz"
          />

          <img
            src="./assets/images/client-audiophile.svg"
            alt="audiophile"
          />

          <img
            src="./assets/images/client-meet.svg"
            alt="meet"
          />

          <img
            src="./assets/images/client-maker.svg"
            alt="maker"
          />

        </div>

      </div>

      <picture>

        <source
          media="(min-width:769px)"
          srcSet="./assets/images/image-hero-desktop.png"
        />

        <img
          src="./assets/images/image-hero-mobile.png"
          alt="hero image"
        />

      </picture>

    </main>
  );
}

export default Hero;
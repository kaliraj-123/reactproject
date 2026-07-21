function MainContent() {
  return (
    <main className="main">

      <section className="heropage">

        <video width="600" height="400" autoPlay muted loop playsInline>
          <source src="images.mp4" type="video/mp4" />
        </video>

        <div className="content">

          <p>
            Access the latest news from trusted sources.
            Please log in to explore.
          </p>

          <button>
            Get Started
          </button>

        </div>

      </section>

    </main>
  );
}

export default MainContent;
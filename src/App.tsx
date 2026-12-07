import "./App.css";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.cricnice";

function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="container nav">
          <a className="brand" href="/">
            CricNice
          </a>

          <nav>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#download">Download</a>
            <a href="#support">Support</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-content">
            <p className="eyebrow">By Super Gully Stars</p>

            <h1>Fast scores and smart stats.</h1>

            <p className="hero-text">
              CricNice is a modern cricket scoring application designed to
              make scoring matches simple, fast, and insightful.
            </p>

            <div className="hero-actions">
              <a
                className="button primary"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
              >
                  Download on Google Play
              </a>

              <a className="button secondary" href="#features">
                Explore features
              </a>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <p className="eyebrow">Features</p>

            <h2>Everything you need to manage cricket.</h2>

            <p className="section-intro">
              From individual matches to complete tournaments, CricNice brings
              cricket scoring and statistics together in one place.
            </p>

            <div className="feature-grid">
              <article className="feature-card">
                <h3>Quick scoring</h3>
                <p>
                  Record runs, wickets, overs, extras, partnerships, and player
                  performances while the match is happening.
                </p>
              </article>

              <article className="feature-card">
                <h3>Match management</h3>
                <p>
                  Manage teams, players, innings, match details, and scoring
                  information from one simple experience.
                </p>
              </article>

              <article className="feature-card">
                <h3>Series</h3>
                <p>
                  Organize multiple matches into a series and keep related
                  cricket matches together.
                </p>
              </article>

              <article className="feature-card">
                <h3>Championships & tournaments</h3>
                <p>
                  Manage larger cricket competitions with multiple teams,
                  matches, and tournament structures.
                </p>
              </article>

              <article className="feature-card">
                <h3>Smart stats</h3>
                <p>
                  Track player and match statistics to understand performance
                  beyond the score.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="section muted">
          <div className="container narrow">
            <p className="eyebrow">About CricNice</p>

            <h2>Built for cricket.</h2>

            <p>
              CricNice is a cricket scoring product from Super Gully Stars,
              focused on making cricket scoring, match management, and
              cricket information easier to manage and share.
            </p>

            <p>
              CricNice is continuously evolving with new features and tools
              for scorers, players, teams, tournament organizers, and cricket
              communities.
            </p>
          </div>
        </section>

        <section id="download" className="section download-section">
          <div className="container download-card">
            <div>
              <p className="eyebrow">Get CricNice</p>

              <h2>Start scoring with CricNice.</h2>

              <p>
                Download CricNice from Google Play and start managing your
                cricket matches, series, and competitions.
              </p>
            </div>

            <a
              className="button primary"
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
            >
              Download on Google Play
            </a>
          </div>
        </section>

        <section id="support" className="section">
          <div className="container narrow">
            <p className="eyebrow">Support & Contact</p>

            <h2>Need help?</h2>

            <p>
              If you have questions, feedback, or need help with CricNice,
              please get in touch with our support team.
            </p>

            <a className="text-link" href="mailto:support@cricnice.com">
              cricnice11@gmail.com
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <strong>CricNice</strong>
            <p>By Super Gully Stars</p>
          </div>

          <div className="footer-links">
           <a href="/privacy/">Privacy Policy</a>
           <a href="/terms/">Terms of Use</a>
           <a href="/delete-account/">Delete account</a>
          </div>
        </div>

        <div className="container copyright">
          © {new Date().getFullYear()} Super Gully Stars. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
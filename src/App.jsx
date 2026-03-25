import { useState } from 'react';
import { moviesData } from './data';
import './App.css';
import logo from './assets/logo.png';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(moviesData[0]);
  const [showDetails, setShowDetails] = useState(true);
  const [activeTab, setActiveTab] = useState("Home");
  const [searchTerm, setSearchTerm] = useState("");

  const getFilteredMovies = (category) => {
    let filtered = moviesData;
    if (activeTab !== "Home") {
      filtered = filtered.filter(m => m.category === activeTab);
    } else {
      filtered = filtered.filter(m => m.category === category);
    }
    if (searchTerm) {
      filtered = filtered.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return filtered;
  };

  return (
    <div className="app-container">
      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <img src={logo} alt="CineLookup" className="logo-img" />
            <nav className="navbar">
              <ul>
                <li className={activeTab === "Home" ? "active" : ""} onClick={() => setActiveTab("Home")}>Home</li>
                <li className={activeTab === "Recent" ? "active" : ""} onClick={() => setActiveTab("Recent")}>Recent Movies</li>
                <li className={activeTab === "Popular" ? "active" : ""} onClick={() => setActiveTab("Popular")}>Popular Movies</li>
              </ul>
            </nav>
          </div>
          <div className="search-container">
            <input 
              type="text" 
              placeholder="Search movies..." 
              className="search-bar" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        {(activeTab === "Home" || activeTab === "Recent") && (
          <section>
            <h2 className="section-title">Recent Movies</h2>
            <div className="movie-grid">
              {getFilteredMovies("Recent").map(movie => (
                <div key={movie.id} className="movie-card" onClick={() => {setSelectedMovie(movie); setShowDetails(true);}}>
                  <img src={movie.image} alt={movie.title} />
                </div>
              ))}
            </div>
          </section>
        )}

        {(activeTab === "Home" || activeTab === "Popular") && (
          <section>
            <h2 className="section-title">Popular Movies</h2>
            <div className="movie-grid">
              {getFilteredMovies("Popular").map(movie => (
                <div key={movie.id} className="movie-card" onClick={() => {setSelectedMovie(movie); setShowDetails(true);}}>
                  <img src={movie.image} alt={movie.title} />
                </div>
              ))}
            </div>
          </section>
        )}

        {showDetails && selectedMovie.downImage && (
          <div className="bottom-image-container">
            <img src={selectedMovie.downImage} alt="Movie Scene" className="bottom-promo-img" />
          </div>
        )}
      </main>

      {showDetails && (
        <aside className="details-panel">
          <div className="details-bg-image" style={{ backgroundImage: `url(${selectedMovie.detailsBg})` }}></div>
          <div className="details-overlay">
            <div className="details-content">
              <div className="title-row">
                <h1 className="hero-title">{selectedMovie.title}</h1>
                <button className="watch-now-btn" onClick={() => window.open(selectedMovie.trailerUrl, '_blank')}>Watch Now</button>
              </div>
              <p className="meta-row">{selectedMovie.year} | {selectedMovie.duration} | {selectedMovie.genre}</p>
              <div className="cast-info">
                <p><span>Director:</span> {selectedMovie.director}</p>
                <p><span>Writers:</span> {selectedMovie.writers}</p>
                <p><span>Stars:</span> {selectedMovie.stars}</p>
              </div>
              <p className="description-text">{selectedMovie.description}</p>
              <div className="rating-section">
                <span className="star-icon">★</span>
                <span className="rating-value">{selectedMovie.rating} <small>/10</small></span>
              </div>
              <button className="back-btn" onClick={() => setShowDetails(false)}>Back</button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}

export default App;
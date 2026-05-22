import { useState } from 'react';
import { moviesData } from './data';
import './App.css';
import logo from './assets/logo.png';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(moviesData[0]);
  const [showDetails, setShowDetails] = useState(true);
  const [activeTab, setActiveTab] = useState("Home");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState("movies");
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [cart, setCart] = useState([]);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subscriptions = [
    { id: 1, name: "Basic", price: 5.99, quality: "HD", devices: "1 device" },
    { id: 2, name: "Standard", price: 9.99, quality: "Full HD", devices: "2 devices" },
    { id: 3, name: "Premium", price: 14.99, quality: "4K Ultra HD", devices: "4 devices" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: loginForm.email.split("@")[0] || "User", email: loginForm.email });
    setCurrentPage("movies");
  };

  const addToCart = (plan) => {
    setCheckoutComplete(false);
    if (!cart.find(item => item.id === plan.id)) {
      setCart([...cart, plan]);
    }
    setCurrentPage("cart");
  };

  const removeFromCart = (id) => {
    setCheckoutComplete(false);
    setCart(cart.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    if (!user) {
      alert("Please login first to complete your subscription.");
      setCurrentPage("login");
      return;
    }

    setCheckoutComplete(true);
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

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
                <li className={activeTab === "Home" && currentPage === "movies" ? "active" : ""} onClick={() => {setActiveTab("Home"); setCurrentPage("movies");}}>Home</li>
                <li className={activeTab === "Recent" && currentPage === "movies" ? "active" : ""} onClick={() => {setActiveTab("Recent"); setCurrentPage("movies");}}>Recent Movies</li>
                <li className={activeTab === "Popular" ? "active" : ""} onClick={() => {setActiveTab("Popular"); setCurrentPage("movies");}}>Popular Movies</li>
                <li className={currentPage === "subscriptions" ? "active" : ""} onClick={() => setCurrentPage("subscriptions")}>Subscriptions</li>
                <li className={currentPage === "cart" ? "active" : ""} onClick={() => setCurrentPage("cart")}>Cart ({cart.length})</li>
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
          <div className="user-actions">
            {user ? (
              <span className="user-chip">Hi, {user.name}</span>
            ) : (
              <button className="login-nav-btn" onClick={() => setCurrentPage("login")}>Login</button>
            )}
          </div>
        </header>

        {currentPage === "movies" && (activeTab === "Home" || activeTab === "Recent") && (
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

        {currentPage === "movies" && (activeTab === "Home" || activeTab === "Popular") && (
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

        {currentPage === "login" && (
          <section className="auth-card">
            <h2>Login</h2>
            <p>Sign in to manage your subscriptions.</p>
            <form onSubmit={handleLogin}>
              <input type="email" placeholder="Email" required value={loginForm.email} onChange={(e) => setLoginForm({...loginForm, email: e.target.value})} />
              <input type="password" placeholder="Password" required value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})} />
              <button type="submit">Login</button>
            </form>
          </section>
        )}

        {currentPage === "subscriptions" && (
          <section>
            <h2 className="section-title">Choose Subscription</h2>
            <div className="plans-grid">
              {subscriptions.map(plan => (
                <div className="plan-card" key={plan.id}>
                  <h3>{plan.name}</h3>
                  <p className="plan-price">€{plan.price}<span>/month</span></p>
                  <p>{plan.quality}</p>
                  <p>{plan.devices}</p>
                  <button onClick={() => addToCart(plan)}>Add to Cart</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {currentPage === "cart" && (
          <section className="cart-section">
            <h2 className="section-title">Your Cart</h2>
            {checkoutComplete && (
              <div className="checkout-success">
                <h3>Checkout completed successfully!</h3>
                <p>Your subscription is now active. This was a demo checkout, so no real payment was made.</p>
                <button onClick={() => setCurrentPage("subscriptions")}>Choose another plan</button>
              </div>
            )}
            {cart.length === 0 && !checkoutComplete ? <p className="empty-cart">Your cart is empty.</p> : cart.length > 0 ? (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.quality} • {item.devices}</p>
                    </div>
                    <span>€{item.price}</span>
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
                <div className="cart-total">Total: €{cartTotal.toFixed(2)}/month</div>
                <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
              </>
            ) : null}
          </section>
        )}

        {currentPage === "movies" && showDetails && selectedMovie.downImage && (
          <div className="bottom-image-container">
            <img src={selectedMovie.downImage} alt="Movie Scene" className="bottom-promo-img" />
          </div>
        )}
      </main>

      {currentPage === "movies" && showDetails && (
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
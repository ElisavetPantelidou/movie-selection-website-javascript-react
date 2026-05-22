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
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const [cart, setCart] = useState([]);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [activeSubscriptions, setActiveSubscriptions] = useState([]);
  const [oldSubscriptions, setOldSubscriptions] = useState([
    { id: 101, name: "Weekly", price: 2.99, period: "week", quality: "HD", devices: "1 device", started: "2026-01-10", ended: "2026-01-17", status: "Expired" },
    { id: 102, name: "Monthly", price: 9.99, period: "month", quality: "Full HD", devices: "2 devices", started: "2026-02-01", ended: "2026-03-01", status: "Expired" },
  ]);
  const [payments, setPayments] = useState([
    { id: 201, plan: "Weekly", amount: 2.99, date: "2026-01-10", status: "Paid" },
    { id: 202, plan: "Monthly", amount: 9.99, date: "2026-02-01", status: "Paid" },
  ]);

  const subscriptions = [
    { id: 1, name: "One-off", price: 1.99, period: "movie", quality: "HD", devices: "1 device", description: "Pay once and watch one selected movie." },
    { id: 2, name: "Weekly", price: 2.99, period: "week", quality: "HD", devices: "1 device", description: "Short access for one week." },
    { id: 3, name: "Monthly", price: 9.99, period: "month", quality: "Full HD", devices: "2 devices", description: "Best choice for regular movie watching." },
    { id: 4, name: "Quarterly", price: 24.99, period: "quarter", quality: "Full HD", devices: "3 devices", description: "Three months of access with a better price." },
    { id: 5, name: "Annual", price: 79.99, period: "year", quality: "4K Ultra HD", devices: "4 devices", description: "Full year access with the best value." },
  ];

  const openPage = (page) => {
    setCurrentPage(page);
    if (page !== "movies") {
      setShowDetails(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: loginForm.email.split("@")[0] || "User", email: loginForm.email });
    openPage("account");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    setUser({ name: registerForm.name || registerForm.email.split("@")[0], email: registerForm.email });
    setRegisterForm({ name: "", email: "", password: "", confirmPassword: "" });
    openPage("account");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: "", email: "", message: "" });
  };

  const addToCart = (plan) => {
    setCheckoutComplete(false);
    if (!cart.find(item => item.id === plan.id)) {
      setCart([...cart, plan]);
    }
    openPage("cart");
  };

  const removeFromCart = (id) => {
    setCheckoutComplete(false);
    setCart(cart.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    if (!user) {
      alert("Please login or create a new account first to complete your subscription.");
      openPage("login");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const newSubscriptions = cart.map(item => ({
      ...item,
      started: today,
      status: "Active",
    }));
    const newPayments = cart.map(item => ({
      id: Date.now() + item.id,
      plan: item.name,
      amount: item.price,
      date: today,
      status: "Paid - Demo",
    }));

    setActiveSubscriptions([...activeSubscriptions, ...newSubscriptions]);
    setPayments([...newPayments, ...payments]);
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
                <li className={activeTab === "Home" && currentPage === "movies" ? "active" : ""} onClick={() => {setActiveTab("Home"); setCurrentPage("movies"); setShowDetails(true);}}>Home</li>
                <li className={activeTab === "Recent" && currentPage === "movies" ? "active" : ""} onClick={() => {setActiveTab("Recent"); setCurrentPage("movies"); setShowDetails(true);}}>Recent Movies</li>
                <li className={activeTab === "Popular" && currentPage === "movies" ? "active" : ""} onClick={() => {setActiveTab("Popular"); setCurrentPage("movies"); setShowDetails(true);}}>Popular Movies</li>
                <li className={currentPage === "subscriptions" ? "active" : ""} onClick={() => openPage("subscriptions")}>Subscriptions</li>
                <li className={currentPage === "cart" ? "active" : ""} onClick={() => openPage("cart")}>Cart ({cart.length})</li>
                <li className={currentPage === "contact" ? "active" : ""} onClick={() => openPage("contact")}>Contact</li>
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
              <button className="user-chip" onClick={() => openPage("account")}>Hi, {user.name}</button>
            ) : (
              <>
                <button className="login-nav-btn" onClick={() => openPage("login")}>Login</button>
                <button className="secondary-nav-btn" onClick={() => openPage("register")}>Create Account</button>
              </>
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
            <p className="auth-switch">No account? <button onClick={() => openPage("register")}>Create New Account</button></p>
          </section>
        )}

        {currentPage === "register" && (
          <section className="auth-card">
            <h2>Create New Account</h2>
            <p>Register for a demo account and access your personal subscription area.</p>
            <form onSubmit={handleRegister}>
              <input type="text" placeholder="Full name" required value={registerForm.name} onChange={(e) => setRegisterForm({...registerForm, name: e.target.value})} />
              <input type="email" placeholder="Email" required value={registerForm.email} onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})} />
              <input type="password" placeholder="Password" required value={registerForm.password} onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})} />
              <input type="password" placeholder="Confirm password" required value={registerForm.confirmPassword} onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})} />
              <button type="submit">Create Account</button>
            </form>
            <p className="auth-switch">Already have an account? <button onClick={() => openPage("login")}>Login</button></p>
          </section>
        )}

        {currentPage === "contact" && (
          <section className="auth-card contact-card">
            <h2>Contact Us</h2>
            <p>Send a message to the company. This is a demo contact form.</p>
            {contactSent && <div className="checkout-success"><h3>Message sent successfully!</h3><p>The company received your demo message.</p></div>}
            <form onSubmit={handleContactSubmit}>
              <input type="text" placeholder="Your name" required value={contactForm.name} onChange={(e) => setContactForm({...contactForm, name: e.target.value})} />
              <input type="email" placeholder="Your email" required value={contactForm.email} onChange={(e) => setContactForm({...contactForm, email: e.target.value})} />
              <textarea placeholder="Your message" required value={contactForm.message} onChange={(e) => setContactForm({...contactForm, message: e.target.value})}></textarea>
              <button type="submit">Send Message</button>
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
                  <p className="plan-price">€{plan.price}<span>/{plan.period}</span></p>
                  <p>{plan.description}</p>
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
                <p>Your subscription is now active in your personal account. This was a demo checkout, so no real payment was made.</p>
                <button onClick={() => openPage("account")}>View Account</button>
              </div>
            )}
            {cart.length === 0 && !checkoutComplete ? <p className="empty-cart">Your cart is empty.</p> : cart.length > 0 ? (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.quality} • {item.devices} • {item.period}</p>
                    </div>
                    <span>€{item.price}</span>
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
                <div className="cart-total">Total: €{cartTotal.toFixed(2)}</div>
                <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
              </>
            ) : null}
          </section>
        )}

        {currentPage === "account" && (
          <section className="account-section">
            <h2 className="section-title">Personal Account</h2>
            {user ? (
              <>
                <div className="account-card">
                  <h3>User Information</h3>
                  <p><strong>Name:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                </div>
                <div className="account-card">
                  <h3>Active Subscriptions</h3>
                  {activeSubscriptions.length === 0 ? <p className="muted">No active subscription yet.</p> : activeSubscriptions.map(item => (
                    <div className="history-row" key={`${item.id}-${item.started}`}>
                      <span>{item.name}</span>
                      <span>€{item.price} / {item.period}</span>
                      <span>{item.started}</span>
                      <strong>{item.status}</strong>
                    </div>
                  ))}
                </div>
                <div className="account-card">
                  <h3>Old Subscriptions</h3>
                  {oldSubscriptions.map(item => (
                    <div className="history-row" key={item.id}>
                      <span>{item.name}</span>
                      <span>€{item.price} / {item.period}</span>
                      <span>{item.started} - {item.ended}</span>
                      <strong>{item.status}</strong>
                    </div>
                  ))}
                </div>
                <div className="account-card">
                  <h3>Payment History</h3>
                  {payments.map(payment => (
                    <div className="history-row" key={payment.id}>
                      <span>{payment.plan}</span>
                      <span>€{payment.amount}</span>
                      <span>{payment.date}</span>
                      <strong>{payment.status}</strong>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <p>Please login or create an account to view your personal account.</p>
                <button className="login-nav-btn" onClick={() => openPage("login")}>Login</button>
                <button className="secondary-nav-btn" onClick={() => openPage("register")}>Create Account</button>
              </div>
            )}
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
              <div className="comments-section">
                <h3>Comments</h3>
                <p>“Amazing movie selection and very easy to use!”</p>
                <p>“Great details, trailer and rating for every movie.”</p>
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

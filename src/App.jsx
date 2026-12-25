function App() {
  return (
    <div>
      <Navbar />
      <h1>Welcome to my website!</h1>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav>
      <h2>My Website</h2>
    </nav>
  );
}

function Footer() {
  return (
    <footer>
  <p> © 2026 My Website. All rights reserved.</p> 
    </footer>
  );
}

export default App;
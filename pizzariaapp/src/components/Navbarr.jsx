import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import logo from "../assets/pizzaria.png";

function Navbarr() {

  const handleIngredients = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch("http://localhost:8081/cart");
      const data = await res.json();

      if (data.length > 0) {
        window.location.href = "/ingredients";
      }
      else {
        alert("Please choose a pizza first!");
      }

    }
    catch (err) {
      console.log(err);
    }

  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">Pizzeria</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link" href="/">
                  <img
                    src={logo}
                    alt="Home"
                    className="d-inline-block align-top"
                    width="45"
                    height="30"
                  />
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/pizza">Order Pizza</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/ingredients" onClick={handleIngredients}>Build your Pizza</a>
              </li>
            </ul>

            <form className="d-flex align-items-center gap-3">
               <a href="/login" className="text-white text-decoration-none">
                Login
              </a>
              <a href="/cart" className="btn btn-warning">
                <ShoppingCartIcon /> Shopping Cart
              </a>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbarr;

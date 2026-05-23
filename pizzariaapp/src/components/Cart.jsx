import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { useEffect, useState } from 'react';
import SquareIcon from '@mui/icons-material/Square';
import { useNavigate } from 'react-router-dom';

function Cart() {

  const [cart, setCart] = useState([]);

  const navigate = useNavigate();

    useEffect(() => {

        const token = localStorage.getItem("token");

        if(!token){
            navigate("/login");
        }

    }, []);

  const getCartData = () => {
    fetch("http://localhost:8081/cart")
    .then(res => res.json())
    .then(data => setCart(data))
    .catch(err => console.log(err));
  }

  useEffect(() => {
    getCartData();
  },[]);

  const handleDelete = (id) => {
    fetch(`http://localhost:8081/cart/${id}`, {
      method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      setCart(cart.filter(item => item._id !== id));
    })
    .catch(err => console.log(err));
  }

  function renderTypeIcon(item) {
  if (item.type === "veg") {
    return <SquareIcon style={{ color: "green" }} />;
  } else if (item.type === "nonveg") {
    return <SquareIcon style={{ color: "red" }} />;
  } else {
    return null; // no icon for ingredients or unknown type
  }
}

    const handleQuantity = (id , newQuantity) => {
       fetch(`http://localhost:8081/cart/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQuantity })
      })
        .then(res => res.json())
        .then(updatedItem => {
          // update local state so UI refreshes
          setCart(cart.map(item =>
            item._id === id ? { ...item, quantity: updatedItem.quantity } : item
          ));
        })
        .catch(err => console.log(err));
    }

    const handleBuy = () => {
      fetch(`http://localhost:8081/cart`, {
      method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      setCart([]);
      alert("Order Placed!!");
    })
    .catch(err => console.log(err));
  }
    

  return (
    <div className='cartItem'>
      {cart.map((item) => (
      <Card style={{ width: '35rem' }} key={item._id}>
      <Card.Body>
        <div className='cardContainer'>
      
              <div key={item._id}>
                <Card.Img variant="top" src={item.image} style={{ width: "10rem", height : "10rem" }}/>
              </div>

              <div key={item._id}>
                <Card.Title>{item.name}</Card.Title>
                {renderTypeIcon(item)}
                <Card.Text>
                  {item.description}
                  <br /> <br />
                  <b>₹{item.price * item.quantity}</b>
                </Card.Text>
                
                <div className='addDelete'>
                  <p onClick={()=>handleDelete(item._id) }><DeleteOutlinedIcon style={{fontSize: "20px", cursor : "pointer"}} /></p>
                  <p >{item.quantity}</p>
                  <p onClick={() => handleQuantity(item._id, item.quantity + 1)} style={{fontWeight: "bolder", cursor : "pointer"}}>+</p>
                </div>
              </div>

        </div>
      </Card.Body>
    </Card>
    ))}
    <br />
    <h3>Total Cost : <b>₹{cart.reduce((sum, i) => sum + i.price * i.quantity, 0)}</b></h3>
    <br />
    <Button variant="warning" style={{borderRadius : "15px"}} onClick={handleBuy}>Proceed to Buy</Button>

    </div>
  )
}

export default Cart
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import SquareIcon from '@mui/icons-material/Square';

function Menu({pizza}) {

  const addtocart = () =>{
    fetch("http://localhost:8081/cart",{
      method: "POST",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify({
        pizzaId: pizza._id,
        image : pizza.image,
        name: pizza.name,
        description : pizza.description,
        type : pizza.type,
        price: pizza.price,
        quantity: 1
      })
    })
    .then(res => res.json())
    .then(data => console.log("Cart : ", data))
    .catch(err => console.log(err));
    alert("Added to cart!");
  }

  return (
    
    <Card className="mb-4 shadow-sm" style={{ width: "40rem" , height : "18rem"}}>
      <Card.Body>
        
        <div className="menuContainer">
            <div>
                <Card.Title>{pizza.name}</Card.Title>
                {pizza.type === "veg" ? (
                    <SquareIcon style={{color : "green"}}/>
                ) : (
                    <SquareIcon style={{color : "red"}}/>
                )
                }
                <br /> <br />
                <h6><b>₹{pizza.price}</b></h6>
            </div>
            
            <div>
                <Card.Text>{pizza.description}</Card.Text>
                <p><strong>Ingredients:</strong> {pizza.ingredients?.join(", ")}</p>
                <p><strong>Toppings:</strong> {pizza.topping?.join(", ")}</p>
            </div>


            <div>
                <Card.Img  src={pizza.image} alt={pizza.name} style={{ width: "10rem", height : "10rem" }} />
                <br /> <br />
                <Button variant="warning" onClick={addtocart}>Add to Cart</Button>
            </div>
        </div>

      </Card.Body>
    </Card>
    
  )
}

export default Menu
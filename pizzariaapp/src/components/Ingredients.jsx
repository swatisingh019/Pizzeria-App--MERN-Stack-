import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';

function Ingredients() {

  const [ingredients, setIngredients] = useState([]);
  const[selectedItems, setSelectedItems] = useState([]);

  const getIngredients = () => {
    fetch("http://localhost:8081/ingredients")
    .then(res => res.json())
    .then(data => setIngredients(data))
    .catch(err => console.log(err));
  }

  useEffect(() => {
    getIngredients();
  },[]);

  const handleSelectedItems= (item , e) => {
    const isChecked = e.target.checked;
    if(isChecked){
      setSelectedItems([...selectedItems, item]);
    }
    else{
      setSelectedItems(selectedItems.filter(i => i._id !== item._id));
    }
  }

  const handleBuildPizza = () =>{
    selectedItems.forEach(item => {
      fetch("http://localhost:8081/cart", {
        method : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({
          name : item.tname,
          price : item.price,
          image : item.image,
          quantity : 1
        })
      })
      .then(res => res.json())
      .then(data => {
        console.log(data);
      })
      .catch(err => console.log(err));
    });
    alert("Items added to cart!");
  };

  return (
    <div className='ingredientsContainer'>
      <p>
        Pizzeria now give you option to build your own pizza. 
        Customize your pizza choosing ingredients from the list given below. 
      </p>
     
     <div className='tableWrapper'>
       <Table striped bordered hover>
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Add</th>
          </tr>
        </thead>
        <tbody>
          {ingredients.map((item) => (
            <tr key={item._id}>
              <td><img src={item.image} alt={item.image} width= "60px" height= "50px"/></td>
              <td><b>{item.tname}&nbsp;&nbsp;&nbsp;₹{item.price}</b></td>
              <td>
                Add 
                &nbsp;&nbsp;
                <input type="checkbox" onChange={(e) => handleSelectedItems(item , e)}/>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <h4>Total Cost : <b>₹{selectedItems.reduce((sum ,i) => sum + i.price, 0)}</b></h4>
      <br />
      <Button onClick={handleBuildPizza} variant="warning" type='submit' style={{backgroundColor: "#212529" ,color:"#ffc107"}}>
        Build Your Pizza
      </Button>
     </div>

    </div>
  )
}

export default Ingredients
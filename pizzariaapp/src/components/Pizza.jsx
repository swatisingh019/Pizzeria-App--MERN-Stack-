import { useEffect, useState } from "react"
import { Container, Row, Col } from "react-bootstrap";
import Menu from "./Menu";


function Pizza() {

  const [pizza, setPizza] = useState([]);

  const getPizza = () => {
    fetch("http://localhost:8081/pizza")
    .then(res => res.json())
    .then(data => setPizza(data))
    .catch(err => console.log(err));
  }

  useEffect(() => {
    getPizza();
  },[]);

  return (
    <div>
      <Container className="mt-4">
      <Row>
        {pizza.map((item) => (
          <Col xs={12} sm={6} key={item._id}>
            <Menu pizza={item} />
          </Col>
        ))}
      </Row>
    </Container>
    </div>
  )
}

export default Pizza
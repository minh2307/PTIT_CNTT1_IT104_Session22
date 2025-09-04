import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export const Cards = () => {
  return (
    <>
      <Card style={{ width: "18rem" }}>
        <Card.Img
          variant="top"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbPlqkjmrCVdz6C5AYqej4LTXy06QF5kMOlTX2rjRbBvZe5AkCKwON3Ljg5bV4Y3ylpm0&usqp=CAU"
        />
        <Card.Body>
          <Card.Title>MacBook Air 2018</Card.Title>
          <Card.Text>
            The reason I am selling the machine is because it is too much power
            for what i need
          </Card.Text>
          <div className="d-flex justify-content-between">
            <Button variant="primary">Xem chi tiet</Button>
            <p>30000 d</p>
          </div>
        </Card.Body>
      </Card>
      <Card style={{ width: "18rem" }}>
        <Card.Img
          variant="top"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbPlqkjmrCVdz6C5AYqej4LTXy06QF5kMOlTX2rjRbBvZe5AkCKwON3Ljg5bV4Y3ylpm0&usqp=CAU"
        />
        <Card.Body>
          <Card.Title>MacBook Pro 2019</Card.Title>
          <Card.Text>
            he reason i am selling the machine is because it is too much power
            for what i need
          </Card.Text>
          <div className="d-flex justify-content-between">
            <Button variant="primary">Xem chi tiet</Button>
            <p>30000 d</p>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};

import React from "react";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">Mon Projet</Navbar.Brand>
          </Container>
        </Navbar>

        <h1>Bienvenue sur mon site</h1>

        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>Carte 1</Card.Title>
            <Card.Text>Contenu de la première carte.</Card.Text>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>Carte 2</Card.Title>
            <Card.Text>Contenu de la deuxième carte.</Card.Text>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>Carte 3</Card.Title>
            <Card.Text>Contenu de la troisième carte.</Card.Text>
          </Card.Body>
        </Card>
      </div>
    </>
  );
}

export default App;

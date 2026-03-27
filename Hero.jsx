import React from 'react';
import { Container, Badge } from 'react-bootstrap';

const Hero = () => {
  return (
    <div id="home" className="bg-light py-5 text-center">
      <Container className="py-5">
        <h1 className="display-4 fw-bold">Hello, I'm a Web Developer</h1>
        <p className="lead text-muted mb-4">
          I build modern, responsive, and dynamic web applications.
        </p>
        <Badge bg="primary" pill className="fs-5 px-4 py-2">Available for hire</Badge>
      </Container>
    </div>
  );
};

export default Hero;

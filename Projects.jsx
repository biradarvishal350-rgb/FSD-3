import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const projectsData = [
  { id: 1, title: 'Project One', desc: 'A fantastic project using React.' },
  { id: 2, title: 'Project Two', desc: 'A great application using Bootstrap.' },
  { id: 3, title: 'Project Three', desc: 'A stunning portfolio website.' },
  { id: 4, title: 'Project Four', desc: 'An e-commerce platform.' },
  { id: 5, title: 'Project Five', desc: 'A personal blog.' },
  { id: 6, title: 'Project Six', desc: 'A weather dashboard.' }
];

const Projects = () => {
  return (
    <Container id="projects" className="py-5">
      <h2 className="text-center mb-5">My Projects</h2>
      <Row className="g-4">
        {projectsData.map((project) => (
          <Col key={project.id} xs={12} md={6} lg={4}>
            <Card className="h-100 project-card shadow-sm border-0">
              <Card.Img 
                variant="top" 
                src={`https://via.placeholder.com/300x200?text=${project.title.replace(' ', '+')}`} 
                alt={project.title}
              />
              <Card.Body>
                <Card.Title>{project.title}</Card.Title>
                <Card.Text>{project.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Projects;

"use client"
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ContactSection() {
    return (
        <Container className='my-5 py-5'>
            <Row className='my-3 py-5'>
                <Col md={12} className="mb-3">
                    <Card className="text-center p-5 shadow-lg border-0" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)'}}>
                        <h2 className="fw-bold mb-3">Get In Touch</h2>
                        <p className="lead mb-4">Mari berkolaborasi! Saya terbuka untuk diskusi tentang proyek Finance & Data Analysis, atau teknologi.</p>
                        <Form className="mt-3 p-4 text-start">
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formName">
                                        <Form.Label className="fw-semibold">Name</Form.Label>
                                        <Form.Control type="text" placeholder="Enter your name" required size="lg"></Form.Control>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formEmail">
                                        <Form.Label className="fw-semibold">Email</Form.Label>
                                        <Form.Control type="email" placeholder="Enter your email" required size="lg"></Form.Control>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Form.Group className="mb-3" controlId="formMessage">
                                <Form.Label className="fw-semibold">Message</Form.Label>
                                <Form.Control as="textarea" rows={6} placeholder="Enter your message" required style={{resize: 'none'}}></Form.Control>
                            </Form.Group>
                            <div className="text-center">
                                <Button variant="primary" type="submit" size="lg" className="px-5">
                                    Send Message
                                </Button>
                            </div>
                        </Form> 
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactSection;
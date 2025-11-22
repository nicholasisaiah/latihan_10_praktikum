"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer id="footer" className="pt-md-5 pd-md-2 py-3 bg-light">
            <Container>
                <Row>
                    {/* About */}
                    <Col md={3}>
                        <h3>About</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#about">About Me</a></li>
                            <li className="mb-2"><a href="#skills">Skills</a></li>
                            <li className="mb-2"><a href="#projects">Projects</a></li>
                            <li className="mb-2"><a href="#contact">Contact</a></li>
                        </ul>
                    </Col>
                    {/* Quick Links */}
                    <Col md={3}>
                        <h3>Quick Links</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#home">Home</a></li>
                            <li className="mb-2"><a href="#about">About</a></li>
                            <li className="mb-2"><a href="#skills">Skills</a></li>
                            <li className="mb-2"><a href="#projects">Projects</a></li>
                            <li className="mb-2"><a href="#contact">Contact</a></li>
                        </ul>
                    </Col>
                    {/* Skills */}
                    <Col md={3}>
                        <h3>Expertise</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2">Data Analysis</li>
                            <li className="mb-2">Financial Analysis</li>
                            <li className="mb-2">Python Programming</li>
                            <li className="mb-2">SQL & Database</li>
                            <li className="mb-2">Web Development</li>
                        </ul>
                    </Col>
                {/* Social Media */}
                <Col md={3}>
                    <h3>Connect With Me</h3>
                    <p className="mb-3">Let's connect and collaborate!</p>
                    <h5>Follow Me</h5>
                    <ul className="list-unstyled d-flex gap-3">
                        <li><a href="#" title="LinkedIn"><i className="bi bi-linkedin fs-4"></i></a></li>
                        <li><a href="#" title="GitHub"><i className="bi bi-github fs-4"></i></a></li>
                        <li><a href="#" title="Instagram"><i className="bi bi-instagram fs-4"></i></a></li>
                        <li><a href="#" title="Email"><i className="bi bi-envelope fs-4"></i></a></li>
                    </ul>
                </Col>
                {/* Copyright */}
                <Row className="mt-3">
                    <Col md={12} className="text-center">
                        <hr></hr>
                        <p className="mb-0">© 2024 Nicholas Isaiah (535240144) - Portfolio. All rights reserved.</p>
                    </Col>
                </Row>
              </Row>
            </Container>
        </footer>   

    )
}
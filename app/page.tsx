"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

 
export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <div id="home"></div>
        <HeroSection></HeroSection>
        <Container id="about" className="my-5 pt-5">
          <Row className="my-4">
            <Col md={6} className="align-self-center mb-3">
              <h2 className="fw-bold mb-3">About Me</h2>
              <h5 className="text-primary mb-2">Nicholas Isaiah</h5>
              <p className="text-muted mb-3"><strong>NIM:</strong> 535240144</p>
              <p className="mb-3">
                <strong>Minat:</strong> <span className="badge bg-primary">Finance & Data Analyst</span>
              </p>
              <p className="mb-3">
                Saya adalah mahasiswa Teknik Informatika semester 3 dengan passion yang kuat di bidang Finance & Data Analyst. 
                Saya percaya bahwa kombinasi antara teknologi dan analisis data dapat menghasilkan solusi yang powerful untuk 
                berbagai masalah bisnis dan keuangan. Saat ini, saya terus mengembangkan skill dalam data analysis, programming, 
                dan financial modeling untuk menjadi seorang profesional yang kompeten di bidang ini.
              </p>
              <p className="mb-4">
                Minat saya meliputi analisis data menggunakan Python, SQL, dan tools seperti Excel untuk menghasilkan insights 
                yang dapat membantu pengambilan keputusan. Saya juga tertarik dengan dunia finance, terutama dalam hal financial 
                analysis, investment analysis, dan risk management.
              </p>
              <Button variant="primary" size="lg" href="#contact">Get In Touch</Button>
            </Col>
            <Col md={6}>
              <p>
                <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop" alt="About Me" width={500}
                height={500} style={{borderRadius: '10px'}}></Image>
              </p>
            </Col>
          </Row>
        </Container>
        <section className="bg-dark">
          <WorkSection></WorkSection>
        </section>
        <ServiceSection></ServiceSection>
        <section id="contact">
          <ContactSection></ContactSection>
        </section>
        <Footer></Footer>
      </main>
    </div>
  );
}
"use client";
import { Container, Row, Col, Image } from 'react-bootstrap';

function ServiceSection() {
    return (
        <Container id="skills" className='my-5 py-5'>
            <Row className="mb-4">
                <Col md={12} className="text-center">
                    <h2>Skills & Expertise</h2>
                    <p>Kemampuan dan keahlian yang terus saya kembangkan</p>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-3 text-center mb-3 py-3">
                    <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop" alt="Data Analysis" fluid style={{maxHeight: '200px', objectFit: 'cover', borderRadius: '10px'}}></Image>
                    <h3 className="mt-3">Data Analysis</h3>
                    <p>Menganalisis data menggunakan Python, SQL, dan Excel untuk menghasilkan insights yang actionable. 
                       Terampil dalam data cleaning, visualization, dan statistical analysis.</p>
                </Col>
                <Col md={4} className="mb-3 text-center mb-3 py-3">
                    <Image src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=300&fit=crop" alt="Finance" fluid style={{maxHeight: '200px', objectFit: 'cover', borderRadius: '10px'}}></Image>
                    <h3 className="mt-3">Finance Analysis</h3>
                    <p>Memahami konsep keuangan, financial modeling, dan investment analysis. 
                       Tertarik dengan risk management dan portfolio optimization.</p>
                </Col>
                <Col md={4} className="mb-3 text-center mb-3 py-3">
                    <Image src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop" alt="Programming" fluid style={{maxHeight: '200px', objectFit: 'cover', borderRadius: '10px'}}></Image>
                    <h3 className="mt-3">Programming</h3>
                    <p>Menguasai bahasa pemrograman seperti Python, JavaScript, dan memahami web development. 
                       Terus belajar untuk meningkatkan kemampuan coding dan problem-solving.</p>
                </Col>
            </Row>
        </Container>
    )
}

export default ServiceSection;
'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    return (
        <Container id="projects" className="py-5">
            <Row className='mb-3'>
                <Col md={12} className="text-center text-white">
                    <h2>My Projects</h2>
                    <p>Beberapa proyek yang telah saya kerjakan dalam bidang Data Analysis dan Finance</p>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Img variant="top" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop" style={{height: '250px', objectFit: 'cover'}} alt="Sales Dashboard"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Sales Data Analysis Dashboard
                            </Card.Title>
                            <Card.Text>
                                Analisis data penjualan menggunakan Python dan pandas untuk mengidentifikasi tren, 
                                pola musiman, dan rekomendasi strategi peningkatan penjualan. Visualisasi interaktif 
                                menggunakan matplotlib dan seaborn.
                            </Card.Text>
                            <Button variant="primary">View Details</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Img variant="top" src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&h=400&fit=crop" style={{height: '250px', objectFit: 'cover'}} alt="Financial Portfolio"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Financial Portfolio Tracker
                            </Card.Title>
                            <Card.Text>
                                Aplikasi web untuk tracking portfolio investasi dengan fitur analisis performa, 
                                risk assessment, dan rekomendasi diversifikasi. Dibangun menggunakan React dan 
                                mengintegrasikan API financial data.
                            </Card.Text>
                            <Button variant="primary">View Details</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Img variant="top" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop" style={{height: '250px', objectFit: 'cover'}} alt="Customer Analysis"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Customer Behavior Analysis
                            </Card.Title>
                            <Card.Text>
                                Proyek analisis perilaku pelanggan menggunakan teknik machine learning untuk 
                                segmentasi customer, prediksi churn rate, dan personalisasi rekomendasi produk. 
                                Menggunakan scikit-learn dan SQL untuk data processing.
                            </Card.Text>
                            <Button variant="primary">View Details</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default WorkSection;
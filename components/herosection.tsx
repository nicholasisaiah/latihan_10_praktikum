"use client"
import Carousel from 'react-bootstrap/Carousel';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Nicholas Isaiah",
            subtitle: "Finance & Data Analyst | Mahasiswa Teknik Informatika Semester 3 | NIM: 535240144",
            imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80",
        },
        {
            title: "Turning Data Into Insights",
            subtitle: "Mengubah data mentah menjadi wawasan yang dapat ditindaklanjuti untuk keputusan bisnis yang lebih baik",
            imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80",
        },
        {
            title: "Finance Meets Technology",
            subtitle: "Menggabungkan pengetahuan keuangan dengan teknologi untuk solusi inovatif",
            imageUrl: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=1920&q=80",
        },
    ]

    return (
        <Carousel fade interval={4000} data-bs-theme="dark">
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        style={{
                            backgroundImage:`url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "60vh",
                        }}>
                    </div>
                    <Carousel.Caption>
                        <h1 className="display-4 fw-bold">{slide.title}</h1>
                        <p className="lead">{slide.subtitle}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            )
            )}
        </Carousel>
    )
}

export default HeroSection;
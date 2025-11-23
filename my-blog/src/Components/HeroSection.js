import { Link } from "react-router-dom";
import "./HeroSection.css";
import bannerImg from "../assest/banner.jpg";
import { Navbar, Nav, Container } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function HeroSection() {
  return (
    <div className="hero-wrapper">

      {/* Top Menu */}
      <div className="header-wrapper container-fluid py-3 d-flex justify-content-between align-items-center">

        {/* Navbar */}
        <Navbar bg="light" expand="lg" className="p-0">
          <Container className="p-0">
            <Navbar.Brand href="/">FoodieBlog</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="/" className="me-3">Trang chủ</Nav.Link>
                <Nav.Link href="/register" className="me-3">Đăng ký</Nav.Link>
                <Nav.Link href="/login">Đăng nhập</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Social & search icons */}
        <div className="d-flex gap-3 social-icons">
          <i className="bi bi-search"></i>
          <i className="bi bi-facebook"></i>
          <i className="bi bi-pinterest"></i>
          <i className="bi bi-twitter"></i>
          <i className="bi bi-instagram"></i>
        </div>
      </div>

      {/* Banner Image */}
      <div className="container-fluid mt-3">
        <img
          src={bannerImg}
          className="w-100 hero-img"
          alt="banner"
        />
      </div>

      <h3 className="text-center mt-4 mb-5 section-title">FOOD BLOG</h3>

    </div>
  );
}

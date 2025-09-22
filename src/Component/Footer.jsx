import React from 'react';
import { FaFacebook, FaInstagramSquare, FaTwitterSquare } from 'react-icons/fa';
import { IoLogoWhatsapp } from 'react-icons/io';
import { Nav, Container, Row, Col } from 'react-bootstrap';


function Footer() {
    
    return (
        <footer className="bg-dark text-primary py-4 mt-5">
            <Container fluid className=' text-center align-items-center'>
                <Row >
                    <Col md={3} className='md-justify-content-center'>
                        <img src="/Viowrite.png" alt="no image" style={{ width: "100px", height: "100px" }} />
                        <div className="d-flex justify-content-center gap-3 mt-3">
                            <FaFacebook className='fs-2' />
                            <IoLogoWhatsapp className='fs-2' />
                            <FaTwitterSquare className='fs-2' />
                            <FaInstagramSquare className='fs-2' />
                        </div>
                    </Col>

                    <Col md={3} >
                        <h5 >Support</h5>
                        <Nav className="flex-column">
                            <Nav.Link href="*" className="text-light">FAQ</Nav.Link>
                            <Nav.Link href="*" className="text-light">Help Center</Nav.Link>
                            <Nav.Link href="*" className="text-light">Feedback</Nav.Link>
                        </Nav>
                    </Col>

                    <Col md={3} >
                        <h5>Legal</h5>
                        <Nav className="flex-column">
                            <Nav.Link href="*" className="text-light">Terms of Service</Nav.Link>
                            <Nav.Link href="*" className="text-light">Privacy Policy</Nav.Link>
                        </Nav>
                    </Col>

                    <Col md={3} >
                        <h5>Company</h5>
                        <Nav className="flex-column">
                            <Nav.Link href="*" className="text-light">About Us</Nav.Link>
                            <Nav.Link href="*" className="text-light">Contact</Nav.Link>
                        </Nav>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;
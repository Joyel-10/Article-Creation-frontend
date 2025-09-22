import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { IoArchiveOutline } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";


function Header() {

    return (
        <>

            <Navbar collapseOnSelect expand="lg" bg="dark" className='p-3'>
                <Container>
                    <Navbar.Brand href="#home"><img style={{ height: "30px " }} src="/Viowrite.png" alt="no image" className='me-5' /></Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" className='bg-secondary' />
                    <Navbar.Collapse id="responsive-navbar-nav">

                        <Nav className="me-auto fs-6">
                            <Nav.Link as={Link} to="/" className="text-primary">Home</Nav.Link>
                            <Nav.Link as={Link} to="/login" className="text-primary">Premium</Nav.Link>
                            <Nav.Link as={Link} to="/article" className="text-primary">Tools</Nav.Link>
                            <Nav.Link as={Link} to="/" className="text-primary">Contact Us</Nav.Link>
                        </Nav>

                        <div className="d-flex align-items-center text-light">
                            <Link to="/login">
                                <FaUserCircle className="me-2 fs-3" aria-label="User Icon" />
                            </Link>
                            <Link to="/archive">
                                <IoArchiveOutline className="ms-4 fs-3" aria-label="Archive Icon" />
                            </Link>
                        </div>

                    </Navbar.Collapse>

                </Container>

            </Navbar >
        </>
    )
}

export default Header
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Login() {
    const [login, setLogin] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const submitLogin = (e) => {
        e.preventDefault();

        if (!login.email || !login.password) {
            toast.error("Please fill in all fields");
           
            return;
        }

        fetch(`http://localhost:4000/users?email=${login.email}&password=${login.password}`)
            .then((res) => res.json())
            .then((users) => {

                if (users.length > 0) {
                    toast.success("Login successful!");
                    localStorage.setItem("user", JSON.stringify(users[0]));
                    navigate("/");
                } else {
                    toast.error("Invalid email or password");
                  
                }
            })
            .catch((err) => {
                toast.error("Error: " + err.message);
            
            });
    };


    return (
        <Container fluid className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={8} md={6} lg={4}>
                    <Card className="shadow bg-dark">
                        <Card.Body>
                            <h3 className="text-center text-light mb-4">Login</h3>
                            <Form onSubmit={submitLogin}>
                                <Form.Group className="mb-3" controlId="formEmail">
                                    <Form.Control
                                        onChange={(e) => setLogin({ ...login, email: e.target.value })}
                                        type="email"
                                        placeholder="Enter email"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formPassword">
                                    <Form.Control
                                        onChange={(e) => setLogin({ ...login, password: e.target.value })}
                                        type="password"
                                        placeholder="Password"
                                    />
                                </Form.Group>


                                <Button variant="primary" type="submit" className="w-100">
                                    Login
                                </Button>
                            </Form>

                            <div className="mt-3 text-center">
                                <Link to="/forgot-password" className="d-block">Forgot Password?</Link>
                                <Link to="/register">Don't have an account? Sign Up</Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Login;

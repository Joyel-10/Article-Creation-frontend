import React, { useState } from 'react'
import { Container, Form, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { addArticleDataAPI } from '../Sevices/allApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


function Article() {

    const [articleData, setArticleData] = useState({

        title: "",
        subTitle: "",
        authorName: "",
        date: "",
        introduction: "",
        body: "",
        conclusion: ""

    })
    console.log(articleData);

    const navigate = useNavigate()

    const handleAddJob = async () => {

        const { title, subTitle, authorName, date, introduction, body, conclusion } = articleData
        console.log(title, subTitle, authorName, date, introduction, body, conclusion);
        if (!title || !subTitle || !authorName || !date || !introduction || !body || !conclusion) {

            toast.error("Please Fill Everything");

        } else {

            try {
                const result = await addArticleDataAPI(articleData)
                console.log(result);
                navigate('/previw');



            } catch (error) {
                console.log(error);


            }
        }

    }


    return (
        <>

            <Container className="mt-5 shadow-lg p-4 mt-5" >
                <h2 className="mb-4 text-center">Compose a New Article</h2>


                <Form >
                    <Form.Group className="mb-3" controlId="formTitle" >
                        <Form.Label>Title</Form.Label>
                        <Form.Control onChange={(e) => setArticleData({ ...articleData, title: e.target.value })}

                            type="text"

                            placeholder="Enter article title"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formSubtitle">
                        <Form.Label>Subtitle </Form.Label>
                        <Form.Control
                            onChange={(e) => setArticleData({ ...articleData, subTitle: e.target.value })}
                            type="text"

                            placeholder="Enter subtitle "
                        />
                    </Form.Group>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3" controlId="formAuthor">
                                <Form.Label>Author Name</Form.Label>
                                <Form.Control
                                    onChange={(e) => setArticleData({ ...articleData, authorName: e.target.value })}
                                    type="text"


                                    placeholder="Your name"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3" controlId="formDate">
                                <Form.Label>Date</Form.Label>
                                <Form.Control
                                    onChange={(e) => setArticleData({ ...articleData, date: e.target.value })}
                                    type="date"


                                />
                            </Form.Group>
                        </Col>
                    </Row>



                    <Form.Group className="mb-4" controlId="formIntro">
                        <Form.Label>Introduction</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            onChange={(e) => setArticleData({ ...articleData, introduction: e.target.value })}

                            placeholder="Write your introduction..."
                        />
                    </Form.Group>

                    <Form.Group className="mb-4" controlId="formBody">
                        <Form.Label>Body</Form.Label>
                        <Form.Control
                            onChange={(e) => setArticleData({ ...articleData, body: e.target.value })}
                            as="textarea"
                            rows={6}


                            placeholder="Main content goes here..."
                        />
                    </Form.Group>

                    <Form.Group className="mb-4" controlId="formConclusion">
                        <Form.Label>Conclusion</Form.Label>
                        <Form.Control
                            onChange={(e) => setArticleData({ ...articleData, conclusion: e.target.value })}
                            as="textarea"
                            rows={3}


                            placeholder="Wrap up your thoughts..."
                        />
                    </Form.Group>

                    <div className="justify-content-center d-flex ">
                        <Button variant="primary" onClick={(e) => handleAddJob(e)}>
                            Submit Article
                        </Button>


                    </div>
                </Form>
            </Container>

        </>
    )
}

export default Article
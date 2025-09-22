import React from 'react'
import { FaEdit } from "react-icons/fa";
import { Button } from 'react-bootstrap';
import { Container, Form, Row, Col } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getArticleDataByIdAPI, updateArticleDataIdAPI } from '../Sevices/allApi';
import { FaRegArrowAltCircleLeft } from "react-icons/fa";


function Edit() {

  const { id } = useParams();  // This gives you the article ID from the URL

  // const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    subTitle: "",
    authorName: "",
    date: "",
    introduction: "",
    body: "",
    conclusion: ""
  });
  console.log(formData);


  useEffect(() => {

    const editArticle = async () => {
      try {
        const result = await getArticleDataByIdAPI(id);
        console.log(result);

        setFormData(result.data);
      } catch (error) {
        console.error('Error article:', error);
      }
    };

    editArticle();
  }, [id]);



  const updateArticle = async () => {
    
    try {
      const response = await updateArticleDataIdAPI(id, formData);
      console.log(response.data);


    } catch (error) {
      console.log("Update failed", error);


    }

  }

  return (
    <>


      <Container className="shadow-lg p-4 mt-5" >
        <h2 className="mb-4 text-center">Edit Article</h2>


        <Form >
          <Form.Group className="mb-3" controlId="formTitle" >
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}

              type="text"
              name="title"
              placeholder="Enter article title"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formSubtitle">
            <Form.Label>subtitle</Form.Label>
            <Form.Control
              value={formData.subTitle}
              onChange={(e) => setFormData({ ...formData, subTitle: e.target.value })}
              type="text"
              name="subtitle"
              placeholder="Enter subtitle "
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="formAuthor">
                <Form.Label>author</Form.Label>
                <Form.Control
                  value={formData.authorName}
                  onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                  type="text"
                  name="author"

                  placeholder="Your name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="formDate">
                <Form.Label>date</Form.Label>
                <Form.Control
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  type="date"
                  name="date"

                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-4" controlId="formIntro">
            <Form.Label>introduction</Form.Label>
            <Form.Control
              value={formData.introduction}
              onChange={(e) => setFormData({ ...formData, introduction: e.target.value })}
              as="textarea"
              rows={3}
              name="introduction"

              placeholder="Write your introduction..."
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formBody">
            <Form.Label>body</Form.Label>
            <Form.Control
              value={formData.body}
              onChange={(e) => setFormData({ ...formData, body: e.target.value })}
              as="textarea"
              rows={6}
              name="body"

              placeholder="Main content goes here..."
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formConclusion">
            <Form.Label>conclusion</Form.Label>
            <Form.Control
              value={formData.conclusion}
              onChange={(e) => setFormData({ ...formData, conclusion: e.target.value })}
              as="textarea"
              rows={3}
              name="conclusion"

              placeholder="Wrap up your thoughts..."
            />
          </Form.Group>

          <div className="justify-content-center d-flex ">

            <Button variant="primary" type="submit" onClick={updateArticle}>
              Update
            </Button>

            <Link to={'/previw'}>
              <Button variant="primary" type="submit" className='ms-5'>
                <FaRegArrowAltCircleLeft />
              </Button>
            </Link>

          </div>
        </Form>
      </Container>




    </>
  )
}

export default Edit
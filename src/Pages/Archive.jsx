import React, { useEffect, useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { deleteArticleDataAPI, getArticleDataAPI, updateArticleDataIdAPI } from '../Sevices/allApi';
import { MdDelete } from "react-icons/md";
import { toast } from 'react-toastify';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FaDownload } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';
import { FaEdit } from "react-icons/fa";

function Archive() {

  const [articles, setArticles] = useState([]);
  const [isArticleUpdated, setIsArticleUpdated] = useState()


  const downloadPDF = async (id, title) => {
    const input = document.getElementById(`result-${id}`);
    const canvas = await html2canvas(input, { scale: 2 });
    const picData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const margin = 10;

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const availableWidth = pdfWidth - 2 * margin;

    // Calculate height based on scaled width to maintain aspect ratio
    const imgHeight = (canvas.height * availableWidth) / canvas.width;

    pdf.addImage(picData, "PNG", margin, margin, availableWidth, imgHeight);
    pdf.save(`${title || "article"}.pdf`);

  };


  const handleDelete = async (id) => {

    try {
      const result = await deleteArticleDataAPI(id)
      console.log(result);
      setIsArticleUpdated(result.data)
      toast.success(" Article deleted successfully");

    } catch (error) {
      console.log(error);
      toast.error(" Article not deleted!");
    }

  }
  const updateArticle = async () => {

    try {
      const response = await updateArticleDataIdAPI(id, formData);
      console.log(response.data);


    } catch (error) {
      console.log("Update failed", error);


    }

  }




  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const result = await getArticleDataAPI();
        setArticles(result.data);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      }

    };

    fetchArticles();


  }, [isArticleUpdated, setIsArticleUpdated]);


  return (
    <Container className="mt-5">
      <h2 className="mb-4 text-center text-primary">Archived Articles</h2>
      {articles.length > 0 ? (
        articles.map((article) => (
          <div id={`result-${article.id}`} key={article.id} className="mb-5 p-4 mt-5 border rounded">
            <h3 className='text-center'>{article.title}</h3>
            <h5 className="text-muted text-center">{article.subTitle}</h5>
            <p><strong>{article.authorName}</strong> - {article.date}</p>
            <p>{article.introduction}</p>
            <p>{article.body}</p>
            <p>{article.conclusion}</p>
            <div className="text-end mt-5">
              <Button
                variant="outline-primary"
                onClick={() => handleDelete(article?.id)}
                className="me-2"
              >
                <MdDelete className="me-2" /> Delete
              </Button>
              <Link to={`/edit/${article.id}`}>

                <Button variant="outline-primary" className="me-2">
                  <FaEdit className="me-2" /> Edit Article
                </Button>
              </Link>



              <Button
                onClick={() => downloadPDF(article.id, article.title)}
                variant="outline-primary"
              >
                <FaDownload className="me-2" /> Download
              </Button>
            </div>


          </div>
        ))
      ) : (
        <p>No archived articles found.</p>
      )}


    </Container>
  );
}

export default Archive;
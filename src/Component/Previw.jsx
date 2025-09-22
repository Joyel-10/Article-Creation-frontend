import React, { useEffect, useState } from 'react'
import { Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaEdit } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { getArticleDataAPI } from '../Sevices/allApi';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';



function Previw() {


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



  const [getArtcleData, setGetArticleData] = useState([]);



  const getallArticles = async () => {

    try {
      const result = await getArticleDataAPI()
      console.log(result);
      setGetArticleData(result.data)

    } catch (error) {
      console.log(error);


    }
  }
  console.log(getArtcleData);



  useEffect(() => {
    getallArticles()


  }, [])




  return (

    <>

      <Container className="mt-5 shadow-lg p-5">
        {getArtcleData?.length > 0 ? (
          getArtcleData.map((article) => (
            <div className="mb-5">
              <div id={`result-${article.id}`}  >
                <h1 className=' text-center p-2'>{article.title}</h1>
                <h5 className="text-center text-muted">{article.subTitle}</h5>
                <p>
                  <strong>{article.authorName} -</strong> {article.date}
                </p>

                <p>{article.introduction}</p>
                <p>{article.body}</p>
                <p>{article.conclusion}</p>
              </div>

              <div className="text-end mt-4">

                <Link to={`/edit/${article.id}`}>

                  <Button variant="outline-primary" className="me-2">
                    <FaEdit className="me-2" /> Edit Article
                  </Button>
                </Link>

                <Button
                  onClick={() => downloadPDF(article.id, article.title)}
                  variant="outline-primary"
                  className="me-2"
                >
                  <FaDownload className="me-2" /> Download
                </Button>



              </div>
            </div>
          ))
        ) : (
          <h4>No Articles</h4>
        )}
      </Container>



    </>
  )
}

export default Previw
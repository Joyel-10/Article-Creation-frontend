import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import Accordion from 'react-bootstrap/Accordion';
import { FaPenAlt } from "react-icons/fa";
import { HiMiniBars3BottomLeft } from "react-icons/hi2";
import { FaHandshake } from "react-icons/fa";
import { FaRobot } from "react-icons/fa";
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <>
            <section aria-label="Hero Section">
                <div className="container-fluid">

                    {/* Carousel Section */}
                    <Carousel fade id='main' style={{ backgroundcolor:"rgba(1, 0.7, 0.7, 0.6"}}>
                        <Carousel.Item>
                            <img src="/hero.jpg" alt="no image" srcset="" style={{ height: "600px", width: "100%" }} />
                            <Carousel.Caption>
                                <h3 className=''><strong> Your Words Matter Here</strong></h3>
                               
                            </Carousel.Caption>
                        </Carousel.Item>

                        <Carousel.Item>
                            <img src="/A1.jpg" alt="no image" srcset="" style={{ height: "600px", width: "100%" }} />
                            <Carousel.Caption>
                                <h3><strong>Write Like It’s Just You and the Page</strong></h3>

                            </Carousel.Caption>
                        </Carousel.Item>

                        <Carousel.Item>
                            <img src="/A2.jpg" alt="no image" srcset="" style={{ height: "600px", width: "100%" }} />
                            <Carousel.Caption>
                                <h3><strong>Real Stories, Real People</strong></h3>

                            </Carousel.Caption>
                        </Carousel.Item>
                    </Carousel>

                    {/* About Us Section */}
                    <div className="mt-5 p-4 text-justify">
                        <h2 className="text-center fw-bold">About Us</h2>

                        {/* Decorative Divider */}
                        <div style={{
                            height: "3px",
                            backgroundColor: "red",
                            margin: "1rem auto",
                            width: "100px"
                        }}></div>

                        {/* Paragraphs */}
                        <p className="fs-5">
                            <em>Writevio </em>is a space for real voices, raw thoughts, and meaningful writing. In a world increasingly dominated by AI-generated content, we’re taking a different path—one that honors the human touch. Writevio is built for bloggers, thinkers, storytellers, and everyday writers who want to express themselves authentically, without algorithms shaping their words.

                            Our platform is designed to feel like a modern typewriter—clean, focused, and distraction-free. Whether you're journaling your thoughts, crafting a personal essay, or building a blog, Writevio gives you the tools to write with clarity and intention. We’ve blended classic writing sensibilities with responsive design, so your words look beautiful on any screen.
                        </p>

                        <p className="fs-5">
                            At Writevio, we believe in the power of human data—real experiences, emotions, and perspectives. Every article written here is a reflection of someone’s truth, not a machine’s prediction. We’re creating a community where writing is personal again, where stories are shaped by lived moments, not synthetic models.



                            This is writing the way it used to be—simple, soulful, and yours. Whether you're typing out your thoughts late at night or publishing your latest blog post, Writevio is here to support your creative journey. No AI shortcuts. Just you, your words, and a platform that respects them.
                        </p>

                        <p className="fs-5">
                            We’re inspired by the simplicity of old-school typing, where every word was chosen, every sentence crafted. Writevio brings that spirit into the digital age, offering a clean, focused environment where your ideas can flow freely. No distractions. No artificial filters. Just you and the page.



                            Writevio is built for those who write not just to inform, but to feel. We understand that behind every article is a person—someone with a story, a perspective, a reason to share. That’s why our platform is designed to be more than just a tool; it’s a canvas for your thoughts, a quiet space where your words can breathe.
                        </p>
                    </div>
                </div>
            </section>

            <section aria-label="Hero Section">

             <div className="d-flex justify-content-center  my-4">
                    
                   <Link to={'/article'}> <Button className='bg-dark' >Create a Article</Button></Link>
             </div>

              <div className='text-center my-5'>
                    <h2 className=''><i>What Makes Writevio Different</i></h2>
                      <div style={{
                                height: "3px",
                                backgroundColor: "red",
                                margin: "1rem auto",
                                width: "100px"
                            }}></div>
    
              </div>
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>
                            <FaPenAlt />
                            <b className='ms-2'>Human-first writing</b>
                        </Accordion.Header>
                        <Accordion.Body>
                           <p className='p-1'> Every article is written by real people, not machines. We celebrate originality, emotion, and personal voice.</p>

                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header><HiMiniBars3BottomLeft /> <b className='ms-2'>Minimalist design</b>
                        </Accordion.Header>
                        <Accordion.Body>
                           <p className='p-1'> Our interface is inspired by classic typewriters—elegant, distraction-free, and built for deep focus.</p>
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header><FaHandshake /> <b className='ms-2'>Blogging made personal</b>
                        </Accordion.Header>
                        <Accordion.Body>
                         <p className='p-1'>   Whether you're sharing a story, an opinion, or a reflection, Writevio helps you present it beautifully</p>
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header> <FaRobot /><b className='ms-2'>No AI shortcuts</b>
                        </Accordion.Header>
                        <Accordion.Body>
                           <p className='p-1'> We respect the craft of writing. That means no auto-generated content—just tools that help you write better, not faster.</p>
                        </Accordion.Body>
                    </Accordion.Item>

                </Accordion>

            </section>
        </>

    );
}

export default Hero;
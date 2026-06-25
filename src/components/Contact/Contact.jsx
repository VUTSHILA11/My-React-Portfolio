import emailjs from '@emailjs/browser';
import { useRef } from 'react';
import React from 'react'
import Arrow from './images/Arrow.png';
import Email from './images/Email.png';
import GitHub from './images/GitHub.png';
import LinkedIn from './images/LinkedIn.png';
import Insta from './images/Insta.png';
import './contact.css'

function Contact() {

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                'service_b3fgzyl',
                'template_1dscbmf',
                form.current,
                'xi7rRH5bg7lUa_aVOa2sK'
            )
            .then(
                () => {
                    alert('Message sent successfully!');
                    form.current.reset();
                },
                (error) => {
                    alert('Failed to send message, please try again.');
                    console.log(error.text);
                }
            );
    };

  return (
    <div >
        <div className="contact">
            <section className="details">
            <h1>Get in touch with me</h1>
            <p>If you have any questions. Feel Free to reach out to

                Email:
            </p>
            <h2>wvutshila@gmail.com</h2>
            <p>Phone:</p>
            <h2>+2773 537 4946</h2>

            <p>Available Monday to Friday, 8AM - 5PM (UTC+2)</p>

            <div className="socialsContact">
                <a href="https://github.com/" target='blank'><img className="ImgContact" src={GitHub} alt="githubIcon" style={{width: "30px", height:"30px"}}/></a>
                <a href="https://www.instagram.com/wayne.zaba" target='blank'><img className="ImgContact" src={Insta} alt="instaIcon" style={{width: "30px", height:"30px"}}/></a>
                <a href="https://www.linkedin.com/mynetwork/grow/" target='blank'><img className="ImgContact" src={LinkedIn} alt="linkedInIcon" style={{width: "30px", height:"30px"}}/></a>
          </div>
        </section>

        <form ref={form} onSubmit={sendEmail} className="emailForm">
            <div className="fullName">
                <div className="nameDetails">
                    <h4>First Name:</h4>
                    <input type="text" name="first_name" className="fname" placeholder='Enter your first name...'/>
                </div>
                <div className="nameDetails">
                    <h4>Last Name:</h4>
                    <input type="text" name="last_name" className="lname" placeholder='Enter your last name...'/>
                </div>
            </div>
            <h4>Email:</h4>
            <input type="email" name="user_email" className="email" placeholder='Enter your email address' />
            <h4>Message:</h4>
            <textarea type="message" name="message" className="message" placeholder='Enter your message...' />

            <button className="sendMessage" type="submit">
                Send Message
            </button>
        </form>
        </div>

        <div className="footerContainer">
            <footer className='footer'>
                <div className="footerTop">Copyright @2026,<div className="style">Wayne Zaba. </div> All Rights Reserved</div>
            </footer>
        </div>


    </div>
  )
}

export default Contact
import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <h2>Let's Connect</h2>
        <p>I'm always open to discussing new opportunities and interesting projects.</p>
        <p>Email: yijun.ye36@gmail.com</p>
        <p>
          LinkedIn:{' '}
          <a
            className="contact-link"
            href="https://www.linkedin.com/in/june-ye-173173259"
            target="_blank"
            rel="noreferrer"
          >
            www.linkedin.com/in/june-ye-173173259
          </a>
        </p>
        <a
          className="contact-btn"
          href="mailto:yijun.ye36@gmail.com?subject=Let's Connect"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};

export default Contact;
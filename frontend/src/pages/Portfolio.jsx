import React from 'react';

const Portfolio = () => {
  return (
    <div style={{ paddingBottom: '3rem' }}>
      <div className="card text-center" style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary-color)' }}>Murari Rama Naga Durga Sri Saikumar</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>Full Stack Web Developer</p>
        <p>I build modern, responsive, and dynamic web applications using the MERN stack.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* About Section */}
        <div className="card">
          <h2>About Me</h2>
          <p>
            Hello! I am a passionate beginner developer learning how to build full-stack web applications.
            This project showcases my ability to integrate React.js with Node.js and MongoDB.
          </p>
        </div>

        {/* Skills Section */}
        <div className="card">
          <h2>Technical Skills</h2>
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'].map((skill, index) => (
              <li key={index} style={{ 
                background: 'var(--bg-color)', 
                padding: '0.5rem 1rem', 
                borderRadius: 'var(--border-radius)',
                border: '1px solid var(--border-color)'
              }}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Projects Section */}
      <h2 style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>My Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card">
          <h3>Task Management Dashboard</h3>
          <p>A full-stack application for managing tasks with user authentication and protected routes.</p>
          <p style={{ marginTop: '0.5rem', fontWeight: '600', color: 'var(--primary-color)' }}>No. of tasks: 1</p>
          <div style={{ marginTop: '1rem', color: 'var(--success)' }}>React, Node, Express, MongoDB</div>
        </div>
        <div className="card">
          <h3>E-commerce Store</h3>
          <p>A responsive online store template with a shopping cart and product filtering.</p>
          <div style={{ marginTop: '1rem', color: 'var(--success)' }}>React, CSS Grid</div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="card text-center" style={{ marginTop: '3rem' }}>
        <h2>Contact Me</h2>
        <p>Feel free to reach out for collaborations or job opportunities.</p>
        <div style={{ marginBottom: '1.5rem', marginTop: '1rem' }}>
          <p style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}><strong>Email:</strong> saikumar.murari04@gmail.com</p>
          <p style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}><strong>Phone:</strong> +91 9100665204</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a href="mailto:saikumar.murari04@gmail.com" className="btn">Email Me</a>
          <a href="https://github.com/Sai172004" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
            GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

import React from 'react';

// Main App component
export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [selectedTechnology, setSelectedTechnology] = React.useState(null);

  // Function to toggle the mobile menu state
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Handle click on a technology card
  const handleTechnologyClick = (technologyName) => {
    setSelectedTechnology(technologyName);
  };

  // Component to display details for a specific technology
  const TechnologyDetails = ({ technologyName, onBack }) => {
    let title = '';
    let description = '';
    let codeExample = '';

    switch (technologyName) {
      case 'HTML':
        title = 'HTML: The Structure of the Web';
        description = 'HTML (HyperText Markup Language) is the foundation of all web pages. It defines the structure and layout using a system of tags and elements. Think of it as the skeleton of a website.';
        codeExample = `<!DOCTYPE html>
<html>
<head>
    <title>My First HTML Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is a simple paragraph.</p>
</body>
</html>`;
        break;
      case 'CSS':
        title = 'CSS: The Style of the Web';
        description = 'CSS (Cascading Style Sheets) is used to style the elements created with HTML. It controls the colors, fonts, spacing, and overall visual presentation of a web page. CSS brings the skeleton to life with colors and flair.';
        codeExample = `/* CSS Example */
h1 {
    color: #1a73e8;
    font-size: 2.5rem;
    text-align: center;
}
p {
    font-family: Arial, sans-serif;
    line-height: 1.6;
}
`;
        break;
      case 'JavaScript':
        title = 'JavaScript: The Interactivity of the Web';
        description = 'JavaScript is a programming language that enables interactive features on websites. It allows developers to create dynamic content, handle user input, and manipulate the structure of the page after it has loaded.';
        codeExample = `// JavaScript Example
function changeText() {
    document.getElementById('myElement').innerHTML = 'Text has changed!';
}
`;
        break;
      case 'React':
        title = 'React: Building Modern User Interfaces';
        description = 'React is a JavaScript library for building user interfaces, especially for single-page applications where the UI needs to be highly dynamic and efficient. It uses a component-based architecture, allowing you to build reusable UI elements.';
        codeExample = `// React Example
import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>You clicked {count} times</p>
            <button onClick={() => setCount(count + 1)}>
                Click me
            </button>
        </div>
    );
}
`;
        break;
      default:
        return null;
    }

    return (
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-md mb-12">
        <button 
          onClick={onBack} 
          className="mb-6 inline-flex items-center text-blue-600 hover:underline font-medium transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Back to Technologies
        </button>
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">{title}</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">{description}</p>
        <div className="bg-gray-800 text-white p-4 rounded-xl overflow-x-auto">
          <pre><code className="text-sm">{codeExample}</code></pre>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-100 antialiased min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-blue-600">EA-CODING</h1>
          <nav className="hidden md:flex space-x-6">
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium">About</a>
            <a href="#technologies" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium">Technologies</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium">Contact</a>
          </nav>
          <button onClick={toggleMobileMenu} className="md:hidden text-gray-600 hover:text-blue-600 transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
        {/* Mobile Menu */}
        <div id="mobile-menu" className={`md:hidden bg-white shadow-lg py-4 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
          <div className="flex flex-col space-y-4 px-4">
            <a href="#about" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium" onClick={toggleMobileMenu}>About</a>
            <a href="#technologies" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium" onClick={toggleMobileMenu}>Technologies</a>
            <a href="#contact" className="block text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium" onClick={toggleMobileMenu}>Contact</a>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 flex-grow">
        {selectedTechnology ? (
          <TechnologyDetails 
            technologyName={selectedTechnology}
            onBack={() => setSelectedTechnology(null)}
          />
        ) : (
          <>
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center justify-between bg-blue-600 text-white rounded-3xl p-8 md:p-12 shadow-lg mb-12">
              <div className="max-w-xl md:pr-8 text-center md:text-left">
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">Mastering the Art of Frontend Development</h2>
                <p className="text-lg md:text-xl opacity-90 mb-6">
                  We empower you with the knowledge and skills to build beautiful, functional, and responsive websites. Your journey into the world of web development starts here.
                </p>
                <a href="#technologies" className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300">
                  Explore Technologies
                </a>
              </div>
              <div className="mt-8 md:mt-0 flex-shrink-0">
                {/* Placeholder for a relevant illustration or icon */}
                <svg className="w-48 h-48 md:w-64 md:h-64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 18L22 12L16 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 6L2 12L8 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 4L10 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="bg-white rounded-3xl p-8 md:p-12 shadow-md mb-12">
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">What is a Frontend Developer?</h3>
              <p className="text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
                A **frontend developer** is a programmer who codes and creates the visual elements of a website or application that a user interacts with directly. They are responsible for the look, feel, and functionality of everything you see on a web page, from buttons and menus to layouts and animations. They build the "client-side" of a web application using a combination of foundational technologies.
              </p>
            </section>

            {/* Technologies Section */}
            <section id="technologies" className="bg-white rounded-3xl p-8 md:p-12 shadow-md mb-12">
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">Core Technologies</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* HTML Card */}
                <div 
                  onClick={() => handleTechnologyClick('HTML')} 
                  className="bg-gray-50 rounded-2xl p-6 text-center shadow-md border border-gray-200 cursor-pointer transition-transform duration-300 hover:scale-105"
                >
                  <svg className="h-16 w-16 mx-auto mb-4 text-orange-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 3L5.78 18.78L12 21L18.22 18.78L20 3H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M17.5 7H6.5L7 11.5H16.5L16 16.5L12 18L8 16.5L7.75 14.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h4 className="text-2xl font-semibold mb-2 text-gray-800">HTML</h4>
                  <p className="text-gray-600">The standard markup language for creating the structure of web pages.</p>
                </div>
                {/* CSS Card */}
                <div 
                  onClick={() => handleTechnologyClick('CSS')} 
                  className="bg-gray-50 rounded-2xl p-6 text-center shadow-md border border-gray-200 cursor-pointer transition-transform duration-300 hover:scale-105"
                >
                  <svg className="h-16 w-16 mx-auto mb-4 text-blue-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 3L5.78 18.78L12 21L18.22 18.78L20 3H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M17 6.5H7L7.5 11H16.5L16 16.5L12 18L8 16.5L7.75 14.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h4 className="text-2xl font-semibold mb-2 text-gray-800">CSS</h4>
                  <p className="text-gray-600">Used for styling the web page, making it visually appealing and responsive.</p>
                </div>
                {/* JavaScript Card */}
                <div 
                  onClick={() => handleTechnologyClick('JavaScript')} 
                  className="bg-gray-50 rounded-2xl p-6 text-center shadow-md border border-gray-200 cursor-pointer transition-transform duration-300 hover:scale-105"
                >
                  <svg className="h-16 w-16 mx-auto mb-4 text-yellow-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 21L19 21L19 3L5 3L5 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 17L12 7L17 7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M15 12L12 17" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h4 className="text-2xl font-semibold mb-2 text-gray-800">JavaScript</h4>
                  <p className="text-gray-600">The programming language that adds interactivity and dynamic behavior to websites.</p>
                </div>
                {/* React Card */}
                <div 
                  onClick={() => handleTechnologyClick('React')} 
                  className="bg-gray-50 rounded-2xl p-6 text-center shadow-md border border-gray-200 cursor-pointer transition-transform duration-300 hover:scale-105"
                >
                  <svg className="h-16 w-16 mx-auto mb-4 text-sky-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="2.5"></circle>
                    <path d="M22.5 12a10.5 10.5 0 01-10.5 10.5A10.5 10.5 0 011.5 12c0-5.8 4.7-10.5 10.5-10.5"></path>
                    <path d="M22.5 12a10.5 10.5 0 00-10.5-10.5c-5.8 0-10.5 4.7-10.5 10.5"></path>
                    <path d="M12 22.5a10.5 10.5 0 0010.5-10.5A10.5 10.5 0 001.5 12"></path>
                  </svg>
                  <h4 className="text-2xl font-semibold mb-2 text-gray-800">React</h4>
                  <p className="text-gray-600">A JavaScript library for building user interfaces, especially single-page applications.</p>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="bg-white rounded-3xl p-8 md:p-12 shadow-md">
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">Get in Touch</h3>
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8 text-lg text-gray-700">
                <a href="mailto:abikoye79@gmail.com" className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors duration-300">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <path d="M22 6l-10 7L2 6"></path>
                  </svg>
                  <span>abikoye79@gmail.com</span>
                </a>
                <a href="tel:+2347084474625" className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors duration-300">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2 2A2 2 0 0118.88 20.12l-2.54-2.54a2 2 0 00-2.28-.48A10 10 0 015 8.74a2 2 0 00-.48-2.28L2.08 4.54A2 2 0 012 2.5a2 2 0 012-2c1.76 0 3.52.48 5.2 1.44a10.96 10.96 0 016.36 6.36c.96 1.68 1.44 3.44 1.44 5.2z"></path>
                  </svg>
                  <span>+2347084474625</span>
                </a>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6">
        <p>&copy; 2024 EA-CODING. All rights reserved.</p>
      </footer>
    </div>
  );
}

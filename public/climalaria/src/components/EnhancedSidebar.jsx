import React, { useState, useEffect } from "react";
import KenyaIndication from '../assets/KenyaIndication.jpg';
import LabPhoto from '../assets/LabPhoto.jpg';
import Mosquito from '../assets/mosquito.jpg';
import Distribution from '../assets/distribution.jpg';
// This component can be imported into both login and signup pages
const EnhancedSidebar = ({ pageName = "login" }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const content = {
    login: {
      heading: "Welcome to Climalaria",
      subtext: "Access ML-powered insights on malaria predictions customized for Kenyan counties.",
      testimonial: "Climalaria provides accurate predictions that help us better prepare and respond to malaria outbreaks across Kenya."
    },
    signup: {
      heading: "Join Climalaria Today",
      subtext: "Create your account to access predictive insights on malaria trends across Kenyan counties.",
      testimonial: "Climalaria's predictive analytics have revolutionized how we plan and implement malaria prevention strategies."
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % 4);
    }, 3000); // Change image every 3 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden md:flex md:w-1/2 relative overflow-hidden">
      {/* Base gradient background that's always visible */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-900 z-0"></div>
      
      {/* Overlay pattern for texture */}
      <div className="absolute inset-0 opacity-10 z-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="pattern-circles" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
            <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="#fff"></circle>
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
        </svg>
      </div>
      
    {/* Slideshow Background Images */}
    { 
        /*
        <div className="absolute inset-0 z-5">
  <div 
    className={`absolute inset-0 transition-opacity duration-1000 bg-cover bg-center ${currentImageIndex === 0 ? 'opacity-30' : 'opacity-0'}`} 
    style={{backgroundImage: `url(${Distribution})`}}
  ></div>
  
  <div 
    className={`absolute inset-0 transition-opacity duration-1000 bg-cover bg-center ${currentImageIndex === 1 ? 'opacity-30' : 'opacity-0'}`} 
    style={{backgroundImage: `url(${KenyaIndication})`}}
  ></div>
  <div 
    className={`absolute inset-0 transition-opacity duration-1000 bg-cover bg-center ${currentImageIndex === 2 ? 'opacity-30' : 'opacity-0'}`} 
    style={{backgroundImage: `url(${LabPhoto})`}}
  ></div>
  
  <div 
    className={`absolute inset-0 transition-opacity duration-1000 bg-cover bg-center ${currentImageIndex === 3 ? 'opacity-30' : 'opacity-0'}`} 
    style={{backgroundImage: `url(${Mosquito})`}}
  ></div>
</div>
        */
    }


      {/* Floating Mosquito Icons - Decorative Elements */}
      <div className="absolute z-20 top-1/4 left-1/4 animate-pulse">
        <svg className="w-6 h-6 text-red-300" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.56 12.5c0-2.22-1.2-4.15-3-5.19.29-.63.63-1.31.96-1.81.02-.03.03-.06.04-.09.37-.75.25-1.57-.43-2.31-1.09-1.18-2.87-1.32-3.95-.25-.95.94-1.09 2.67-.34 4.38.7 1.59 1.13 2.23 1.13 2.98 0 .81-.67 1.48-1.5 1.48s-1.5-.67-1.5-1.48c0-.12.02-.23.04-.35l-.01-.01c.01-.02.03-.03.04-.05 1.61-2.49.8-4.57.6-5.06-.57-1.38-1.53-2.29-2.54-2.74-.92-.41-1.89-.5-2.86-.27l-.01-.01C4.53 1.95 3.2 3.05 2.94 5.07c-.15 1.21.53 2.91 3.16 3.58.04.01.09.02.14.04.06.18.12.35.19.52L8 11.5c.26.52.08 1.1-.36 1.41-.44.31-1.06.23-1.41-.17l-.25-.34v.01C5.46 11.61 4.5 10.19 4.1 9c-1.3.93-2.1 2.44-2.1 4 0 2.75 2.23 5 4.97 5h.03c.17 0 .33-.02.5-.05.07-.01.15-.01.22-.02.27-.04.52-.11.77-.2.32-.12.61-.29.87-.49.42.49 1.03.81 1.72.81.52 0 1.01-.18 1.39-.5.38.32.87.5 1.39.5.69 0 1.3-.32 1.72-.81.26.2.55.37.87.49.25.09.5.16.77.2.07.01.15.01.22.02.17.03.33.05.5.05h.03c2.74 0 4.97-2.25 4.97-5zM16 18c-1.8 0-3.24-.96-4-2.4-.76 1.44-2.2 2.4-4 2.4v-1c1.46 0 2.67-.95 3.07-2.27.15-.51.83-.51.98 0 .4 1.32 1.61 2.27 3.07 2.27.55 0 1 .45 1 1s-.45 1-1 1z"/>
        </svg>
      </div>
      <div className="absolute z-20 top-2/3 right-1/3 animate-pulse delay-300">
        <svg className="w-8 h-8 text-red-300" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.56 12.5c0-2.22-1.2-4.15-3-5.19.29-.63.63-1.31.96-1.81.02-.03.03-.06.04-.09.37-.75.25-1.57-.43-2.31-1.09-1.18-2.87-1.32-3.95-.25-.95.94-1.09 2.67-.34 4.38.7 1.59 1.13 2.23 1.13 2.98 0 .81-.67 1.48-1.5 1.48s-1.5-.67-1.5-1.48c0-.12.02-.23.04-.35l-.01-.01c.01-.02.03-.03.04-.05 1.61-2.49.8-4.57.6-5.06-.57-1.38-1.53-2.29-2.54-2.74-.92-.41-1.89-.5-2.86-.27l-.01-.01C4.53 1.95 3.2 3.05 2.94 5.07c-.15 1.21.53 2.91 3.16 3.58.04.01.09.02.14.04.06.18.12.35.19.52L8 11.5c.26.52.08 1.1-.36 1.41-.44.31-1.06.23-1.41-.17l-.25-.34v.01C5.46 11.61 4.5 10.19 4.1 9c-1.3.93-2.1 2.44-2.1 4 0 2.75 2.23 5 4.97 5h.03c.17 0 .33-.02.5-.05.07-.01.15-.01.22-.02.27-.04.52-.11.77-.2.32-.12.61-.29.87-.49.42.49 1.03.81 1.72.81.52 0 1.01-.18 1.39-.5.38.32.87.5 1.39.5.69 0 1.3-.32 1.72-.81.26.2.55.37.87.49.25.09.5.16.77.2.07.01.15.01.22.02.17.03.33.05.5.05h.03c2.74 0 4.97-2.25 4.97-5zM16 18c-1.8 0-3.24-.96-4-2.4-.76 1.44-2.2 2.4-4 2.4v-1c1.46 0 2.67-.95 3.07-2.27.15-.51.83-.51.98 0 .4 1.32 1.61 2.27 3.07 2.27.55 0 1 .45 1 1s-.45 1-1 1z"/>
        </svg>
      </div>
      
      {/* Logo */}
      <div className="absolute top-8 left-8 z-30">
        <div className="flex items-center">
          <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3L4 9V21H20V9L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="ml-2 text-xl font-semibold text-white">Climalaria</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full z-30">
        <div className="max-w-md px-8 text-center">
          <h1 className="text-3xl font-bold mb-6 text-white">{content[pageName].heading}</h1>
          <p className="text-lg text-blue-100">
            {content[pageName].subtext}
          </p>
        </div>
        
        {/* Weather/Climate related icon */}
        <div className="absolute bottom-1/3 right-8 z-30">
          <svg className="w-16 h-16 text-white opacity-20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 5V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 21V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.36365 6.36365L4.94971 4.94971" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19.0503 19.0503L17.6364 17.6364" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.36365 17.6364L4.94971 19.0503" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19.0503 4.94971L17.6364 6.36365" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      
      {/* Testimonial */}
      <div className="absolute bottom-8 left-8 right-8 z-30">
        <div className="bg-blue-500/30 p-6 rounded-lg backdrop-blur-sm">
          <p className="text-blue-100">
            "{content[pageName].testimonial}"
          </p>
          <div className="mt-4 flex items-center">
            <div className="w-10 h-10 bg-blue-300 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-800" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3">
              <p className="font-medium text-white">Gachiri Mwangi</p>
              <p className="text-blue-200 text-sm">Software Developer, JKUAT Inc</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedSidebar;
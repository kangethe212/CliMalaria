import React from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, Mail, } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { FaLinkedin } from "react-icons/fa"
import { FaTwitter } from "react-icons/fa"
import { Button } from "@/components/ui/button"

const TeamPage = () => {
  const teamMembers = [
    {
      id: "elvis",
      name: "Elvis Wanjohi",
      role: "ML Engineer",
      description:
        "Leads our machine learning efforts with expertise in predictive modeling and epidemiological patterns. Developed our core prediction algorithm that analyzes climate variables to forecast malaria outbreaks.",
      image: "/api/placeholder/400/400",
      social: {
        twitter: "#",
        github: "#",
        linkedin: "#",
        email: "elvis@climalaria.com"
      }
    },
    {
      id: "daniel",
      name: "Daniel Mwangi",
      role: "Frontend Developer",
      description:
        "The creative mind behind Climalaria's user interface. His expertise in modern frontend technologies and UX design has made our complex predictive tools accessible and intuitive for users.",
      image: "/api/placeholder/400/400",
      social: {
        twitter: "#",
        github: "#",
        linkedin: "#",
        email: "daniel@climalaria.com"
      }
    },
    {
      id: "akoch",
      name: "Akoch Manhiem",
      role: "Data Scientist",
      description:
        "Bridges the gap between data collection and meaningful insights. With a background in public health and data analytics, he ensures our predictions align with real-world epidemiological patterns.",
      image: "/api/placeholder/400/400",
      social: {
        twitter: "#",
        github: "#",
        linkedin: "#",
        email: "akoch@climalaria.com"
      }
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center text-white hover:opacity-90 transition-opacity">
              <ChevronLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
          </div>
          <div className="mt-10 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Our Team</h1>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
              Meet the dedicated professionals behind Climalaria who are passionate about leveraging technology to
              combat malaria in Kenya.
            </p>
          </div>
        </div>
      </header>

      {/* Team Members Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {teamMembers.map((member) => (
              <div key={member.id} className="group">
                <Link to={`/team/${member.id}`} className="block">
                  <div className="bg-white rounded-lg shadow-blue overflow-hidden transition-all duration-300 group-hover:shadow-blue-lg">
                    <div className="aspect-w-1 aspect-h-1 relative">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="object-cover w-full h-80" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <div className="p-6 text-white">
                          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                            View Profile
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-text group-hover:text-primary transition-colors">{member.name}</h3>
                      <p className="text-primary font-medium mt-1 mb-3">{member.role}</p>
                      <p className="text-text-secondary">{member.description}</p>
                      
                      <div className="flex space-x-4 mt-6">
                        <a
                          href={member.social.twitter}
                          className="text-text-secondary hover:text-primary transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaTwitter size={18} />
                        </a>
                        <a
                          href={member.social.github}
                          className="text-text-secondary hover:text-primary transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaGithub size={18} />
                        </a>
                        <a
                          href={member.social.linkedin}
                          className="text-text-secondary hover:text-primary transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaLinkedin size={18} />
                        </a>
                        <a
                          href={`mailto:${member.social.email}`}
                          className="text-text-secondary hover:text-primary transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Mail size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values Section */}
      <section className="py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-text mb-6">Our Values</h2>
            <p className="text-lg text-text-secondary">
              At Climalaria, we're united by a shared mission to combat malaria through innovative technology and data-driven approaches. Our work is guided by these core principles.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-blue">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text mb-3 text-center">Innovation</h3>
              <p className="text-text-secondary text-center">
                We continuously explore new methods and technologies to improve our predictions and create more effective tools for malaria prevention.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-blue">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text mb-3 text-center">Collaboration</h3>
              <p className="text-text-secondary text-center">
                We work closely with health authorities, community leaders, and researchers to ensure our solutions address real-world needs and challenges.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-blue">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text mb-3 text-center">Impact</h3>
              <p className="text-text-secondary text-center">
                We measure our success by the tangible difference we make in reducing malaria burden in communities across Kenya through earlier detection and prevention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-lg p-10 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Join Our Mission</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              We're always looking for passionate individuals to join our team in the fight against malaria.
              If you're interested in using technology to make a difference, we'd love to hear from you.
            </p>
            
            <Link to="/careers">
              <Button size="lg" className="bg-white text-primary hover:bg-blue-50">
                View Open Positions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-white/80">© {new Date().getFullYear()} Climalaria. All rights reserved.</p>
            <p className="text-white/60 mt-2">
              <Link to="/" className="hover:text-white transition-colors">
                Back to Home
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default TeamPage
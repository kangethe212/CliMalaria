import React, { useState} from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  BarChart3,
  Brain,
  MapPin,
  MessageCircle,
  ShieldAlert,
  ThermometerSun,
  Umbrella,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button"
import { HashLink } from 'react-router-hash-link'
import elvisImage from "../assets/emwanjohi-nobg.png";
import danielImage from "../assets/gmwangi.png";
import akochImage from "../assets/akocachuil.png";

const messageSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(1, "Message is required")
});

const LandingPage = () =>  {
 const [message, setMessage] = useState("")

 const [buttonLabel, setButtonLabel] = useState("Send Message");

 const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting },
  reset
} = useForm({
  resolver: zodResolver(messageSchema),
  defaultValues: {
    name, 
    email: "",
    message: ""
  }
});

const onSubmit = async (data) => {
  // console.log(data);

  setButtonLabel("Sending...");

  // Simulate sending process
  await new Promise((resolve) => setTimeout(resolve, 3000));

  setButtonLabel("Message Sent!");
  console.log("Message sent successfully");

  // Wait another 2 seconds before resetting
  setTimeout(() => {
    setButtonLabel("Send Message");
    reset(); // Reset form fields
  }, 2000);
};
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <ShieldAlert className="h-5 w-5 text-white" />
                </div>
                <span className="ml-2 text-xl font-bold text-text">Climalaria</span>
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {/* Using HashLink for smooth scrolling to page sections */}
              <HashLink smooth to="#features" className="text-text-secondary hover:text-primary transition-colors">
                Features
              </HashLink>
              <HashLink smooth to="#how-it-works" className="text-text-secondary hover:text-primary transition-colors">
                How It Works
              </HashLink>
              <HashLink smooth to="#about" className="text-text-secondary hover:text-primary transition-colors">
                About
              </HashLink>
              <HashLink smooth to="#team" className="text-text-secondary hover:text-primary transition-colors">
                Team
              </HashLink>
              <HashLink smooth to="#contact" className="text-text-secondary hover:text-primary transition-colors">
                Contact
              </HashLink>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Log in
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-primary text-white hover:bg-primary-dark">Sign up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background-secondary py-10 md:py-18">
        <div className="absolute inset-0 bg-wave-pattern bg-no-repeat bg-bottom bg-contain opacity-20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight mb-6">
                Predict Malaria Cases in various Kenyan Counties with Climalaria
              </h1>
              <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-lg">
                Climalaria uses machine learning to forecast malaria cases across Kenyan counties based on climate data,
                empowering communities and health workers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button size="lg" className="bg-primary text-white hover:bg-primary-dark w-full sm:w-auto">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <HashLink smooth to="#how-it-works">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-white w-full sm:w-auto"
                  >
                    Learn More
                  </Button>
                </HashLink>
              </div>
            </div>
            {/* <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1 bg-gradient-blue rounded-lg blur-lg opacity-30 animate-pulse"></div>
                <div className="relative bg-white rounded-lg shadow-blue-lg overflow-hidden">
                  <img
                    src="/api/placeholder/500/400"
                    alt="Climalaria dashboard preview"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background-tertiary rounded-lg p-6 text-center shadow-blue">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">3+ Years</div>
              <p className="text-text-secondary">of historical data used for training</p>
            </div>
            <div className="bg-background-tertiary rounded-lg p-6 text-center shadow-blue">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">47</div>
              <p className="text-text-secondary">Kenyan counties covered</p>
            </div>
            <div className="bg-background-tertiary rounded-lg p-6 text-center shadow-blue">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">Real-time</div>
              <p className="text-text-secondary">malaria case predictions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-10 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Key Features</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Discover how Climalaria helps predict, prevent, and protect against malaria outbreaks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-blue hover:shadow-blue-lg transition-shadow">
              <div className="w-12 h-12 bg-background-tertiary rounded-full flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">ML-Powered Predictions</h3>
              <p className="text-text-secondary">
                Our machine learning model analyzes climate data and historical cases to predict malaria outbreaks.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue hover:shadow-blue-lg transition-shadow">
              <div className="w-12 h-12 bg-background-tertiary rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Smart Chatbot</h3>
              <p className="text-text-secondary">
                Get instant answers to malaria-related questions and guidance through our intelligent chatbot.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue hover:shadow-blue-lg transition-shadow">
              <div className="w-12 h-12 bg-background-tertiary rounded-full flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">County-Level Insights</h3>
              <p className="text-text-secondary">
                Access detailed predictions for all 47 Kenyan counties to target prevention efforts effectively.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue hover:shadow-blue-lg transition-shadow">
              <div className="w-12 h-12 bg-background-tertiary rounded-full flex items-center justify-center mb-4">
                <ThermometerSun className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Climate Data Integration</h3>
              <p className="text-text-secondary">
                Input temperature and rainfall data to generate accurate predictions based on current conditions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue hover:shadow-blue-lg transition-shadow">
              <div className="w-12 h-12 bg-background-tertiary rounded-full flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Visual Analytics</h3>
              <p className="text-text-secondary">
                View intuitive charts and visualizations to understand malaria trends and risk factors.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue hover:shadow-blue-lg transition-shadow">
              <div className="w-12 h-12 bg-background-tertiary rounded-full flex items-center justify-center mb-4">
                <Umbrella className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Prevention Resources</h3>
              <p className="text-text-secondary">
                Access comprehensive information about malaria symptoms, prevention, and treatment options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">How It Works</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Climalaria makes malaria prediction simple and accessible for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-blue text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-text mb-3">Sign Up</h3>
              <p className="text-text-secondary">
                Create your account to access the full range of Climalaria's prediction capabilities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-text mb-3">Input Data</h3>
              <p className="text-text-secondary">
                Select a county, month, and enter temperature and rainfall data for your prediction.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-blue text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-text mb-3">Get Predictions</h3>
              <p className="text-text-secondary">
                Receive instant, accurate malaria case forecasts to support health planning and resource allocation.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/signup">
              <Button size="lg" className="bg-primary text-white hover:bg-primary-dark">
                Try It Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">About Climalaria</h2>
            <p className="text-lg text-text-secondary">
              Climalaria is an intelligent malaria prediction platform designed to assist in the early detection and
              proactive management of malaria outbreaks across Kenyan counties. This innovative application harnesses
              the power of machine learning, trained on three years of historical data—including monthly malaria case
              reports, temperature trends, and rainfall patterns—for all counties in Kenya.
            </p>
          </div>

          <div className="bg-background-tertiary rounded-lg p-8 shadow-blue">
            <h3 className="text-2xl font-semibold text-text mb-4 text-center">Our Mission</h3>
            <p className="text-text-secondary text-center mb-8">
              To empower communities and health workers with actionable insights for predicting, preventing, and
              protecting against malaria outbreaks.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-lg">
                <h4 className="text-xl font-semibold text-primary mb-2">Predict</h4>
                <p className="text-text-secondary">
                  Leverage machine learning to forecast malaria outbreaks with precision.
                </p>
              </div>

              <div className="bg-white p-5 rounded-lg">
                <h4 className="text-xl font-semibold text-primary mb-2">Prevent</h4>
                <p className="text-text-secondary">
                  Enable proactive resource allocation and targeted prevention efforts.
                </p>
              </div>

              <div className="bg-white p-5 rounded-lg">
                <h4 className="text-xl font-semibold text-primary mb-2">Protect</h4>
                <p className="text-text-secondary">Safeguard communities through early warning and education.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - New Addition */}
      <section id="team" className="py-10 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Meet Our Team</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              The brilliant minds behind Climalaria working to combat malaria through technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white p-6 rounded-lg shadow-blue text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2">
                <img
                  src={elvisImage}
                  alt="Elvis Wanjohi"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Elvis Wanjohi</h3>
              <p className="text-primary font-medium mb-3">ML Engineer</p>
              <p className="text-text-secondary mb-4">
                Responsible for developing and optimizing the machine learning models that power our predictions.
              </p>
              <div className="flex justify-center space-x-4">
                <a target="_blank" href="https://x.com/emwanjohi" className="text-primary hover:text-primary-dark">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a target="_blank" href="https://github.com/WElvis87" className="text-primary hover:text-primary-dark">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
                <a target="_blank" href="https://www.linkedin.com/in/wanjohi-elvis-66353227a/" className="text-primary hover:text-primary-dark" rel="noopener noreferrer">
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11.75 20h-2.5v-9h2.5v9zm-1.25-10.29c-.83 0-1.5-.68-1.5-1.51s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.68 1.51-1.5 1.51zm13 10.29h-2.5v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.38v4.59h-2.5v-9h2.4v1.23h.03c.33-.63 1.13-1.3 2.33-1.3 2.49 0 2.95 1.64 2.95 3.78v5.29z" />
  </svg>
</a>

              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white p-6 rounded-lg shadow-blue text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2">
                <img
                  src={danielImage}
                  alt="Daniel Mwangi"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Daniel Mwangi</h3>
              <p className="text-primary font-medium mb-3">Frontend Developer</p>
              <p className="text-text-secondary mb-4">
                Creates intuitive user interfaces and ensures a seamless experience across all devices.
              </p>
              <div className="flex justify-center space-x-4">
                <a href="https://x.com/gdaniels_ke" className="text-primary hover:text-primary-dark" target="_blank">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a target="_blank" href="https://github.com/gachirimwangi" className="text-primary hover:text-primary-dark">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/gachiri-mwangi" className="text-primary hover:text-primary-dark" target="_blank" rel="noopener noreferrer">
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11.75 20h-2.5v-9h2.5v9zm-1.25-10.29c-.83 0-1.5-.68-1.5-1.51s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.68 1.51-1.5 1.51zm13 10.29h-2.5v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.38v4.59h-2.5v-9h2.4v1.23h.03c.33-.63 1.13-1.3 2.33-1.3 2.49 0 2.95 1.64 2.95 3.78v5.29z" />
  </svg>
</a>

              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white p-6 rounded-lg shadow-blue text-center">
  <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2">
    <img
      src={akochImage}
      alt="Akoch Manhiem"
      className="w-full h-full object-cover"
    />
  </div>
  <h3 className="text-xl font-semibold text-text mb-2">Akoch Manhiem</h3>
  <p className="text-primary font-medium mb-3">NLP Engineer</p>
  <p className="text-text-secondary mb-4">
    Designs and optimizes the chatbot's natural language processing pipeline.
  </p>
  <div className="flex justify-center space-x-4">
                <a href="#" className="text-primary hover:text-primary-dark" target="_blank">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a target="_blank" href="#" className="text-primary hover:text-primary-dark">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-primary hover:text-primary-dark" target="_blank" rel="noopener noreferrer">
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11.75 20h-2.5v-9h2.5v9zm-1.25-10.29c-.83 0-1.5-.68-1.5-1.51s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.68 1.51-1.5 1.51zm13 10.29h-2.5v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.38v4.59h-2.5v-9h2.4v1.23h.03c.33-.63 1.13-1.3 2.33-1.3 2.49 0 2.95 1.64 2.95 3.78v5.29z" />
  </svg>
</a>

              </div>
</div>


            </div>
          
          {/* <div className="mt-12 text-center">
            <Link to="/team">
              <Button size="lg" className="bg-primary text-white hover:bg-primary-dark">
                Learn More About Our Team
              </Button>
            </Link>
          </div> */}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Find answers to common questions about Climalaria.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-blue">
                <h3 className="text-xl font-semibold text-text mb-2">How accurate are the predictions?</h3>
                <p className="text-text-secondary">
                  Our machine learning model has been trained on three years of historical data and continuously
                  improves with new data. The predictions typically achieve high accuracy rates for county-level
                  forecasting.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-blue">
                <h3 className="text-xl font-semibold text-text mb-2">What data do I need to make a prediction?</h3>
                <p className="text-text-secondary">
                  You'll need to select a county, month, and input temperature and rainfall data. The platform will
                  guide you through the process to ensure accurate predictions.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-blue">
                <h3 className="text-xl font-semibold text-text mb-2">Is my data secure?</h3>
                <p className="text-text-secondary">
                  Yes, we take data security seriously. All user data is encrypted and stored securely. We do not share
                  your personal information with third parties.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-blue">
                <h3 className="text-xl font-semibold text-text mb-2">Can I use Climalaria on mobile devices?</h3>
                <p className="text-text-secondary">
                  Yes, Climalaria is fully responsive and works on all devices, including smartphones and tablets,
                  allowing you to access predictions on the go.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to predict malaria outbreaks?</h2>
            <p className="text-xl text-white/90 mb-8">
              Join Climalaria today and help protect communities across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-white text-primary hover:bg-blue-200 w-full sm:w-auto">
                  Sign Up Now
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-primary hover:bg-blue-200 w-full sm:w-auto"
                >
                  Log In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Contact Us</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-blue p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-text mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-background-tertiary flex items-center justify-center mr-3 mt-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-text">Email</p>
                        <p className="text-text-secondary">info@climalaria.com</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-background-tertiary flex items-center justify-center mr-3 mt-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-text">Phone</p>
                        <p className="text-text-secondary">+254 112 211 691</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-text mb-4">Send a Message</h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        {...register("name")}
                        className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                    <div>
                    <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email")}
                  className={`w-full px-4 py-3 bg-white rounded-lg border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                               />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
                    </div>
                    <div>
                      <textarea
                        placeholder="Your Message"
                        rows={4}
                        {...register("message")}
                        className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      ></textarea>
                        {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
                    </div>
                    <Button
  type="submit"
  className="w-full bg-primary text-white hover:bg-primary-dark"
  disabled={buttonLabel === "Sending..."}
>
  {buttonLabel}
</Button>

                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <ShieldAlert className="h-5 w-5 text-primary" />
                </div>
                <span className="ml-2 text-xl font-bold text-white">Climalaria</span>
              </div>
              <p className="text-white/80 mb-4">
                Predict, prevent, and protect against malaria outbreaks with data-driven insights.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <HashLink smooth to="#features" className="text-white/80 hover:text-white transition-colors">
                    Features
                  </HashLink>
                </li>
                <li>
                  <HashLink smooth to="#how-it-works" className="text-white/80 hover:text-white transition-colors">
                    How It Works
                  </HashLink>
                </li>
                <li>
                  <HashLink smooth to="#about" className="text-white/80 hover:text-white transition-colors">
                    About
                  </HashLink>
                </li>
                <li>
                  <HashLink smooth to="#team" className="text-white/80 hover:text-white transition-colors">
                    Team
                  </HashLink>
                </li>
                <li>
                  <HashLink smooth to="#contact" className="text-white/80 hover:text-white transition-colors">
                    Contact
                  </HashLink>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/resources/malaria-info" className="text-white/80 hover:text-white transition-colors">
                    Malaria Information
                  </Link>
                </li>
                <li>
                  <Link to="/resources/prevention" className="text-white/80 hover:text-white transition-colors">
                    Prevention Tips
                  </Link>
                </li>
                <li>
                  <Link to="/resources/research" className="text-white/80 hover:text-white transition-colors">
                    Research Papers
                  </Link>
                </li>
                <li>
                  <Link to="/api-docs" className="text-white/80 hover:text-white transition-colors">
                    API Documentation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy-policy" className="text-white/80 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-of-service" className="text-white/80 hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/data-policy" className="text-white/80 hover:text-white transition-colors">
                    Data Policy
                  </Link>
                </li>
                <li>
                  <Link to="/cookie-policy" className="text-white/80 hover:text-white transition-colors">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center">
            <p className="text-white/80">© {new Date().getFullYear()} Climalaria. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
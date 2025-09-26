import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import { FaPaperPlane, FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";

const InputField = ({ onSendMessage, disabled = false, transition = true }) => {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const { isDarkMode } = useTheme();
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const speechTranscriptRef = useRef("")
  

  // Rotating placeholders
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const placeholders = [
    "What's the expected number of malaria cases in Kisumu next year?",
    "Why are malaria cases higher in Lamu compared to Turkana?",
    "How does the rainy season affect malaria in Nairobi?",
    "What measures are being taken to reduce malaria in Siaya County?",
    "Is there a malaria vaccine available in Kenya?",
    "Which counties in Kenya have the highest malaria prevalence?",
    "How effective are malaria prevention programs in Homa Bay?",
    "What role do community health workers play in combating malaria in Kakamega?",
    "Can climate change increase malaria cases in coastal regions like Mombasa?",
    "What's the impact of insecticide resistance on malaria control in Kenya?"
  ];

  // Check for speech recognition support on component mount
useEffect(() => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    setSpeechSupported(true);
    
    // Initialize speech recognition
    recognitionRef.current = new SpeechRecognition();
    const recognition = recognitionRef.current;
    
    // Configure recognition settings
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US,sw-TZ'; // English and Swahili (both variants)
    
    // Handle speech recognition results
    recognition.onresult = (event) => {
      let currentTranscript = '';
      
      // Get all final results from the current session
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          currentTranscript += event.results[i][0].transcript;
        }
      }
      
      // Only update if we have a complete final transcript
      if (currentTranscript && currentTranscript !== speechTranscriptRef.current) {
        speechTranscriptRef.current = currentTranscript;
        // Replace the entire message with the accumulated speech
        setMessage(prev => {
          // Remove any previous speech content and add the new complete transcript
          const nonSpeechContent = prev.replace(speechTranscriptRef.current, '');
          return nonSpeechContent + currentTranscript;
        });
      }
    };
    
    // Handle speech recognition start
    recognition.onstart = () => {
      setIsListening(true);
      // Reset transcript when starting new session
      speechTranscriptRef.current = '';
    };
    
    // Handle speech recognition end
    recognition.onend = () => {
      setIsListening(false);
      // Keep the final transcript but reset the ref for next session
      speechTranscriptRef.current = '';
    };
    
    // Handle speech recognition errors
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      speechTranscriptRef.current = '';
      
      switch (event.error) {
        case 'network':
          alert('Network error. Please check your internet connection and try again.');
          break;
        case 'no-speech':
          console.log('No speech detected');
          break;
        case 'audio-capture':
          alert('No microphone found. Please check your microphone setup.');
          break;
        case 'not-allowed':
          alert('Microphone access denied. Please allow microphone access and try again.');
          break;
        default:
          alert('Speech recognition error: ' + event.error);
      }
    };
  }
  
  // Cleanup on unmount
  return () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };
}, []);

  // Rotate placeholders when input is empty
  useEffect(() => {
    if (message === '' && !disabled) {
      const interval = setInterval(() => {
        setPlaceholderIndex((current) => 
          (current + 1) % placeholders.length
        );
      }, 4000); // Change message every 4 seconds
      
      return () => clearInterval(interval);
    }
  }, [message, disabled]);

  // Initial setup useEffect (runs once)
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Set initial height to be taller
      textarea.style.height = "96px";
    }
  }, []);

  // Auto-resize useEffect (runs when message changes)
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Reset height to auto to get the correct scrollHeight
      textarea.style.height = "auto";
      // Calculate new height, with minimum of 96px (roughly 4 rows)
      const newHeight = Math.min(Math.max(textarea.scrollHeight, 96), 150);
      textarea.style.height = `${newHeight}px`;
    }
  }, [message]);
  
  // Auto-focus when disabled state changes
  useEffect(() => {
    if (!disabled && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [disabled]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage("");
      
      // Reset textarea height after sending
      if (textareaRef.current) {
        textareaRef.current.style.height = "96px";
      }
    }
  };
  
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !disabled) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

 const handleMicrophoneClick = () => {
  if (!speechSupported) {
    alert('Speech recognition is not supported in your browser. Please use Chrome, Safari, or Edge.');
    return;
  }

  if (!recognitionRef.current) {
    alert('Speech recognition not initialized. Please refresh the page and try again.');
    return;
  }

  if (isListening) {
    // Stop listening
    recognitionRef.current.stop();
    setIsListening(false);
    // Clear the transcript ref when manually stopping
    speechTranscriptRef.current = '';
  } else {
    // Start listening
    try {
      // Reset transcript when starting
      speechTranscriptRef.current = '';
      recognitionRef.current.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      alert('Failed to start speech recognition. Please try again.');
    }
  }
};
  // Choose placeholder text based on disabled state
  const placeholderText = disabled 
    ? "Please wait..." 
    : isListening
    ? "Listening... Speak now"
    : (transition ? placeholders[placeholderIndex] : "Type your message...");

  return (
    <div className={`p-4 sticky bottom-0 transition-colors duration-300`}>
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className={`flex items-end rounded-xl shadow-md ${
          isDarkMode 
            ? "bg-dark-background-tertiary border border-slate-700" 
            : "bg-white border border-blue-200"
        } overflow-hidden focus-within:ring-2 ${
          isDarkMode 
            ? "focus-within:ring-blue-500 focus-within:border-blue-500" 
            : "focus-within:ring-blue-400 focus-within:border-blue-400"
        } transition-all duration-200
          ${disabled ? 'opacity-75' : ''}`}>
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholderText}
            rows="4"
            disabled={disabled}
            className={`
              flex-1 p-4 max-h-[150px] outline-none resize-none rounded-l-xl
              ${isDarkMode 
                ? "bg-dark-background-tertiary text-white placeholder-slate-400"
                : "bg-white text-slate-800 placeholder-slate-500"
              }
              ${disabled ? 'cursor-not-allowed' : ''}
              transition-colors duration-200
            `}
          />
          
          <div className="flex items-center px-3 space-x-2">
            <button 
              type="button"
              disabled={disabled}
              onClick={handleMicrophoneClick}
              className={`p-3 rounded-full relative overflow-hidden ${
                isListening
                  ? isDarkMode 
                    ? "bg-red-900/30 text-red-400 border-2 border-red-500" 
                    : "bg-red-50 text-red-600 border-2 border-red-400"
                  : isDarkMode 
                    ? "bg-dark-background-accent text-slate-300 hover:bg-blue-900/30 hover:text-blue-400" 
                    : "bg-blue-50 text-blue-600 hover:bg-blue-100"
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              transition-all duration-200 transform hover:scale-105`}
              aria-label={isListening ? "Stop listening" : "Start voice input"}
              title={!speechSupported ? "Speech recognition not supported" : isListening ? "Click to stop listening" : "Click to start voice input"}
            >
              {isListening && (
                <div className="absolute inset-0 bg-current opacity-20 animate-ping rounded-full"></div>
              )}
              {isListening ? (
                <FaMicrophoneSlash size={16} />
              ) : (
                <FaMicrophone size={16} />
              )}
              {isListening && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              )}
            </button>
            
            <button 
              type="submit"
              disabled={!message.trim() || disabled}
              className={`p-3 rounded-full ${
                !message.trim() || disabled
                  ? isDarkMode
                    ? "bg-slate-700 text-slate-400" 
                    : "bg-slate-200 text-slate-400"
                  : isDarkMode
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600" 
                    : "bg-gradient-to-r from-blue-700 to-blue-500 text-white hover:from-blue-800 hover:to-blue-600"
              } transition-all duration-200 transform hover:scale-105 ${disabled ? 'cursor-not-allowed' : ''}`}
              aria-label="Send message"
            >
              {disabled ? (
                <div className="animate-spin h-4 w-4">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </div>
              ) : (
                <FaPaperPlane size={16} />
              )}
            </button>
          </div>
        </div>
        
        <div className={`text-xs text-center mt-2 ${
          isDarkMode ? "text-slate-400" : "text-slate-500"
        }`}>
          {disabled ? 
            "Processing your request..." : 
            isListening ?
            "Listening... Click the microphone again to stop" :
            "Press Enter to send, Shift+Enter for a new line"}
        </div>
      </form>
    </div>
  );
};

export default InputField;
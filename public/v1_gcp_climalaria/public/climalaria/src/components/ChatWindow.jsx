import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeContext";
import { FaRobot, FaUser, FaLanguage } from "react-icons/fa";
import { FaVolumeUp, FaSpinner } from "react-icons/fa";

const ChatWindow = ({ messages, isThinking = false }) => {
  const { isDarkMode } = useTheme();
  const messagesEndRef = useRef(null);
  const [translatedMessages, setTranslatedMessages] = useState({});
  const [translatingMessages, setTranslatingMessages] = useState({});
  const [playingMessages, setPlayingMessages] = useState({});

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const translateMessage = async (messageId, content, targetLanguage) => {
    setTranslatingMessages((prev) => ({ ...prev, [messageId]: true }));

    try {
      const API_KEY = import.meta.env.VITE_GOOGLE_TRANSLATION_API_KEY;
      // Determine source language (opposite of target)
      const sourceLanguage = targetLanguage === "sw" ? "en" : "sw";

      const response = await fetch(
        `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            q: content,
            source: sourceLanguage,
            target: targetLanguage,
            format: "text",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Translation failed: ${response.status}`);
      }

      const data = await response.json();
      const translatedContent = data.data.translations[0].translatedText;

      setTranslatedMessages((prev) => ({
        ...prev,
        [messageId]: {
          content: translatedContent,
          language: targetLanguage,
          original: content,
        },
      }));
    } catch (error) {
      console.error("Translation failed:", error);
      // You might want to show an error message to the user
      alert("Translation failed. Please try again.");
    } finally {
      setTranslatingMessages((prev) => ({ ...prev, [messageId]: false }));
    }
  };

  const speakMessage = async (messageId, content) => {
    setPlayingMessages((prev) => ({ ...prev, [messageId]: true }));

    try {
      const API_KEY = import.meta.env.VITE_GOOGLE_TTS_API_KEY;

      // Simple language detection
      const detectLanguage = (text) => {
        const swahiliWords = [
          "habari",
          "nini",
          "hali",
          "pole",
          "asante",
          "karibu",
          "ndiyo",
          "hapana",
          "kwa",
          "na",
          "ni",
        ];
        const words = text.toLowerCase().split(" ");
        const swahiliCount = words.filter((word) =>
          swahiliWords.some((sw) => word.includes(sw))
        ).length;
        return swahiliCount > words.length * 0.2 ? "sw" : "en-US";
      };

      const languageCode = detectLanguage(content);
      const voiceName =
        languageCode === "sw" ? "en-US-Standard-A" : "en-US-Standard-A";

      const response = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            input: { text: content },
            voice: {
              languageCode: languageCode,
              name: voiceName,
              ssmlGender: "FEMALE",
            },
            audioConfig: {
              audioEncoding: "MP3",
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`TTS failed: ${response.status}`);
      }

      const data = await response.json();
      const audio = new Audio(`data:audio/mp3;base64,${data.audioContent}`);

      audio.onended = () => {
        setPlayingMessages((prev) => ({ ...prev, [messageId]: false }));
      };

      await audio.play();
    } catch (error) {
      console.error("Text-to-speech failed:", error);
      alert("Voice playback failed. Please try again.");
      setPlayingMessages((prev) => ({ ...prev, [messageId]: false }));
    }
  };

  const toggleTranslation = (messageId, originalContent) => {
    const currentTranslation = translatedMessages[messageId];

    if (currentTranslation) {
      // If already translated, toggle back to original
      setTranslatedMessages((prev) => {
        const newState = { ...prev };
        delete newState[messageId];
        return newState;
      });
    } else {
      // Translate to Swahili (assuming original is English)
      translateMessage(messageId, originalContent, "sw");
    }
  };

  // Group messages by consecutive sender
  const groupedMessages = [];
  let currentGroup = null;

  messages.forEach((message) => {
    // Is this a new sender or the first message?
    if (!currentGroup || currentGroup.role !== message.role) {
      // Start a new group
      currentGroup = {
        role: message.role,
        messages: [message],
        timestamp: message.timestamp,
      };
      groupedMessages.push(currentGroup);
    } else {
      // Add to existing group
      currentGroup.messages.push(message);
      // Update timestamp to the latest message's timestamp
      currentGroup.timestamp = message.timestamp;
    }
  });

  // Format timestamp
  const formatTime = (timestamp) => {
    if (!timestamp) return "";

    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="flex-1 p-4 overflow-y-auto sm:mt-20 custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        {groupedMessages.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-6">
            {/* Message group with avatar and content */}
            <div
              className={`flex ${
                group.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {/* Avatar for assistant (left side) */}
              {group.role === "assistant" && (
                <div className="flex-shrink-0 mr-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                      isDarkMode
                        ? "bg-blue-700"
                        : "bg-gradient-to-r from-blue-600 to-blue-500"
                    }`}
                  >
                    <FaRobot className="text-white text-lg" />
                  </div>
                </div>
              )}

              {/* Message content */}
              <div className="flex flex-col max-w-[75%]">
                {/* Sender name */}
                <span
                  className={`text-sm mb-1 font-medium ${
                    isDarkMode ? "text-slate-300" : "text-blue-700"
                  } ${group.role === "user" ? "text-right" : "text-left"}`}
                >
                  {group.role === "user" ? "You" : "CliMalaria Bot"}
                </span>

                {/* Message bubbles */}
                <div className="flex flex-col">
                  {group.messages.map((message, messageIndex) => {
                    const messageId =
                      message.id || `${groupIndex}-${messageIndex}`;
                    const translatedData = translatedMessages[messageId];
                    const isTranslating = translatingMessages[messageId];
                    const displayContent = translatedData
                      ? translatedData.content
                      : message.content;

                    return (
                      <div key={messageId} className="mb-2">
                        <div
                          className={`p-3 shadow-sm ${
                            group.role === "user"
                              ? "message-bubble-user ml-auto"
                              : "message-bubble-bot"
                          } ${
                            messageIndex === group.messages.length - 1
                              ? ""
                              : "mb-1"
                          } ${
                            group.role === "user"
                              ? isDarkMode
                                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                                : "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                              : isDarkMode
                              ? "bg-dark-background-tertiary text-white border border-slate-700"
                              : "bg-white text-slate-800 border border-blue-100"
                          }`}
                        >
                          {displayContent}
                        </div>

                        {/* Translate button for assistant messages only */}
                        {/* Translate and Voice buttons for assistant messages only */}
                        {group.role === "assistant" && (
                          <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center space-x-2">
                              {/* Translate Button */}
                              <button
                                onClick={() =>
                                  toggleTranslation(messageId, message.content)
                                }
                                disabled={isTranslating}
                                className={`flex items-center space-x-1 text-xs px-2 py-1 rounded transition-colors ${
                                  isDarkMode
                                    ? "text-slate-400 hover:text-blue-400 hover:bg-slate-800"
                                    : "text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                                } ${
                                  isTranslating
                                    ? "cursor-not-allowed opacity-50"
                                    : "cursor-pointer"
                                }`}
                              >
                                <FaLanguage size={10} />
                                <span>
                                  {isTranslating
                                    ? "Translating..."
                                    : translatedData
                                    ? "Show Original"
                                    : "Translate to Swahili"}
                                </span>
                              </button>

                              {/* Voice Button */}
                              <button
                                onClick={() =>
                                  speakMessage(messageId, displayContent)
                                }
                                disabled={playingMessages[messageId]}
                                className={`flex items-center justify-center w-6 h-6 rounded-full transition-colors ${
                                  isDarkMode
                                    ? "bg-gray-700 text-slate-300 hover:bg-gray-600 hover:text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800"
                                } ${
                                  playingMessages[messageId]
                                    ? "cursor-not-allowed opacity-50"
                                    : "cursor-pointer"
                                }`}
                                title="Read aloud"
                              >
                                {playingMessages[messageId] ? (
                                  <FaSpinner
                                    className="animate-spin"
                                    size={10}
                                  />
                                ) : (
                                  <FaVolumeUp size={10} />
                                )}
                              </button>
                            </div>

                            <div
                              className={`text-xs ${
                                isDarkMode ? "text-slate-400" : "text-slate-500"
                              }`}
                            >
                              {formatTime(message.timestamp || group.timestamp)}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Timestamp for user messages (no translate button) */}
                  {group.role === "user" && (
                    <div
                      className={`text-xs mt-1 text-right ${
                        isDarkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {formatTime(group.timestamp)}
                    </div>
                  )}
                </div>
              </div>

              {/* Avatar for user (right side) */}
              {group.role === "user" && (
                <div className="flex-shrink-0 ml-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                      isDarkMode ? "bg-blue-900" : "bg-blue-700"
                    }`}
                  >
                    <FaUser className="text-white text-lg" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Thinking indicator */}
        {isThinking && (
          <div className="flex justify-start mb-4">
            <div className="flex-shrink-0 mr-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                  isDarkMode
                    ? "bg-blue-700"
                    : "bg-gradient-to-r from-blue-600 to-blue-500"
                }`}
              >
                <FaRobot className="text-white text-lg" />
              </div>
            </div>
            <div
              className={`p-3 rounded-lg message-bubble-bot ${
                isDarkMode
                  ? "bg-dark-background-tertiary text-white border border-slate-700"
                  : "bg-white text-slate-800 border border-blue-100 shadow-sm"
              }`}
            >
              <div className="flex items-center">
                <span>Thinking</span>
                <span className="typing-animation ml-1">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* This element is used to scroll to the bottom */}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatWindow;

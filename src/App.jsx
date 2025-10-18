import React, { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Start camera feed
  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing the camera: ", err);
        alert("Could not access the camera. Please allow camera access.");
      }
    }
    startCamera();
  }, []);

  // Questions data
  const questions = [
  {
    question: "Which language is primarily used for web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    correct: "JavaScript",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language"
    ],
    correct: "Hyper Text Markup Language",
  },
  {
    question: "Which company developed the Java programming language?",
    options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
    correct: "Sun Microsystems",
  },
  {
    question: "Which of the following is a front-end framework?",
    options: ["React", "Django", "Flask", "Laravel"],
    correct: "React",
  },
  {
    question: "What is the correct way to declare a variable in JavaScript?",
    options: ["var myVar;", "int myVar;", "variable myVar;", "let myVar;"],
    correct: "let myVar;",
  },
];


  const current = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion] || "";

  const handleAnswerChange = (value) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: value });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let total = 0;
    questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.correct) total++;
    });
    setScore(total);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="exam-finish">
        <h2>Exam Completed ✅</h2>
        <p>
          You scored <strong>{score}</strong> out of {questions.length}
        </p>
        <p>Well done!</p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* ====== Exam Section ====== */}
      <div className="exam-section">
        <h2>Online Exam</h2>
        <p>
          Question {currentQuestion + 1} of {questions.length}
        </p>
        <div className="question">
          <strong>{current.question}</strong>
        </div>

        <div className="options">
          {current.options.map((option, i) => (
            <label key={i} className="option">
              <input
                type="radio"
                name={`q${currentQuestion}`}
                value={option}
                checked={selectedAnswer === option}
                onChange={(e) => handleAnswerChange(e.target.value)}
              />
              {option}
            </label>
          ))}
        </div>

        <div className="buttons">
          <button onClick={prevQuestion} disabled={currentQuestion === 0}>
            Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button onClick={nextQuestion}>Next</button>
          ) : (
            <button className="submit-btn" onClick={handleSubmit}>
              Submit Exam
            </button>
          )}
        </div>
      </div>

      {/* ====== Camera Section ====== */}
      <div className="camera-section">
        <h3>Camera Monitoring</h3>
        <video ref={videoRef} autoPlay playsInline />
        <p>Live camera feed (for supervision)</p>
      </div>
    </div>
  );
}

export default App;

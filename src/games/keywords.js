import React, { useState, useEffect } from 'react';
import axios from 'axios';

const QuizGame = () => {
    const [keywords,setKeywords] = useState([])
  const [quizData, setQuizData] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(null);
  const [currentWord,setCurrentWord] = useState(null)
  const [answers,setAnswers] = useState([])
  const fetchKeywords = async ()=>{

    try{
      const response = await axios.get('https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing/keywords', {
        
        method: 'GET', 
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      const keywords = response['data']['data']
      setKeywords(keywords)
    } catch(err){
      console.log(err)
    }
  }
// Function to shuffle an array
const shuffleArray = (array) => {
    let shuffledArray = [...array]; // Create a copy of the array
    for (let i = shuffledArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]]; // Swap elements
    }
    return shuffledArray;
};
const fetchQuizData = async () => {
    try{
        const response = await axios.get('https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing/keywords', {
          
          method: 'GET', 
          headers: {
            'Content-Type': 'application/json'
          }
        });
        const keywords = response['data']['data']
        const data= shuffleArray(keywords)
        setQuizData(data);
      } catch(err){
        console.log(err)
      }

  
};

  // Load the quiz data from the JSON file when the component mounts
  useEffect(() => {

    
    
    fetchQuizData();
    
    console.log('Rendering')
  }, []);

  // Shuffle the answers to ensure random incorrect answers
  const getAnswers = () => {
    if (quizData.length === 0) return [];
    console.log("Changing answer!")
    const currentWord = quizData[currentQuestionIndex];
    const correctAnswer = currentWord.italian;
    const wrongAnswers = quizData
      .filter(word => word.german !== currentWord.german)
      .map(word => word.italian);
    const shuffledWrongAnswers = wrongAnswers.sort(() => Math.random() - 0.5).slice(0, 2);
    
    return [correctAnswer, ...shuffledWrongAnswers].sort(() => Math.random() - 0.5);
  };

  // Handle the selection of an answer
  const handleAnswerSelection = (answer) => {
 
    setSelectedAnswer(answer);
    setIsAnswerCorrect(answer === currentWord.italian);
  };

  // Proceed to the next question
  const nextQuestion = () => {
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setCurrentQuestionIndex((prevIndex) => (prevIndex + 1) % quizData.length);
    const currentWord = quizData[currentQuestionIndex];
    setCurrentWord(currentWord)
    
    const answers = getAnswers();
    setAnswers(answers)
  };

  // Display the current question and answer choices
  if (quizData.length === 0) {
    return <div>Loading quiz data...</div>;
  }

  return (
    <div className="container">
        {!currentWord && (<button className='btn btn-success' onClick={nextQuestion}>Start</button>)}

        {currentWord && (

            <>
              <h2>Translate the word:</h2>
              <p><strong>{currentWord.german}</strong></p>
            
            </>
        )}
    

      <div className="answers">
        {answers.map((answer, index) => (
          <button
            key={index}
            className={`btn btn-outline-primary m-2 ${selectedAnswer === answer ? 'selected' : ''}`}
            onClick={() => handleAnswerSelection(answer)}
          >
            {answer}
          </button>
        ))}
      </div>

      {isAnswerCorrect !== null && (
        <div className="mt-3">
          {isAnswerCorrect ? (
            <p className="text-success">Correct!</p>
          ) : (
            <p className="text-danger">Wrong! The correct answer is: {currentWord.italian}</p>
          )}
        </div>
      )}

      <button
        className="btn btn-secondary mt-3"
        onClick={nextQuestion}
        disabled={selectedAnswer === null}
      >
        Next Question
      </button>
    </div>
  );
};

export default QuizGame;

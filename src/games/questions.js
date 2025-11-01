import React, { useState, useEffect } from 'react';

import axios from 'axios'
import SingleQuestion from './single-question';
function Questions() {
  const [allQuestions,setAllQuestions]=useState([])
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({}); // To store the user's answers
  const [showSummary, setShowSummary] = useState(false); // Flag to show summary
  const [correctCount, setCorrectCount] = useState(0); // To count the correct answers
  const [answer,setAnswer] = useState(null)
  const [numberOfQuestions, setNumberOfQuestions] = useState(12)
  const [loading,setLoading] = useState(false)
  const categories = ['Special fish science','Hydrology','General Fish Science','Equipment knowledge','Fishing Law']
  const [summary,setSummary]=useState({})
  const [selectedCategoties,setSelectedCategories] =  useState([categories[0]])
  const [difficulty,setDifficulty] = useState(0)
  const [onlyGerman,setOnlyGerman] = useState(false)
  const fetchQuestions = async ()=>{

    try{
      const response = await axios.get('API_GATEWAY_ENDPOINT_BEDROCK', {
        
        method: 'GET', 
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      const questions = response['data']['data']
      setAllQuestions(questions)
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
 const askDetails = async (index)=>{
  try{
    setLoading(true)
    const questObject = questions[index]
    
    const question = questObject['Frage']
    const answer=questObject['Antwort ' + questObject['Richtige Antwort']]
    
      const response = await axios.get('https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing', {
        
        method: 'GET', 
        headers: {
          'Content-Type': 'application/json'
        },
        params:{
          question: question,  
          answer: answer 
        }
      });
  
      const info = response['data']['response']
      
      const newQuestions = JSON.parse(JSON.stringify(questions))
      newQuestions[index]['info']=info
      setQuestions(newQuestions)


  } catch(err){
    console.log(err)
  } finally{
    setLoading(false)
  }
 }


  const handleAnswerChange = (questionID, selectedAnswer,question) => {
    // Update the user's answer for a specific question
    const newAnswers = JSON.parse(JSON.stringify(userAnswers))
    newAnswers[questionID] = selectedAnswer;

    setUserAnswers(newAnswers);

    Object.keys(allQuestions).forEach((category)=>{

      var items = allQuestions[category]
      items.forEach((item,index)=>{
        if (item['ID'] == questionID){
          if (selectedAnswer === question['Richtige Antwort']){
            allQuestions[category][index]['Correct'] = allQuestions[category][index]['Correct']+1
       
          } else {
            allQuestions[category][index]['Failed'] = allQuestions[category][index]['Failed']+1
           
          }
          
        }
      })


    })

    setAllQuestions(JSON.parse(JSON.stringify(allQuestions)))
    summary[questionID]  = (selectedAnswer === question['Richtige Antwort'])

    // Recalculate correct answers
    let correct =  Object.values(summary).filter(value => value === true).length;
    
    setSummary(summary)
  
    setCorrectCount(correct);
  };

  const handleSubmit = async() => {

    try{
      const  response = await axios.post("https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing/quiz",summary)
    } catch(err){
      console.log(err)
    }
    setShowSummary(true);
  };

  const startQuiz = ()=>{

    var questions = []
    if (numberOfQuestions <1 | selectedCategoties.length<1){
      alert("Invalid params")
      return
    }

    if (numberOfQuestions % selectedCategoties.length != 0) {
      alert("Invalid params")
      return  
  }
    selectedCategoties.forEach((cat)=>{
      var shuffledQuestions = shuffleArray(allQuestions[cat])
      shuffledQuestions = shuffledQuestions.filter((item)=>item.Failed >=difficulty)
      shuffledQuestions = shuffledQuestions.slice(0,numberOfQuestions/selectedCategoties.length)
      console.log(shuffledQuestions)
      questions = [...questions,...shuffledQuestions]
    })

    

    setQuestions(questions);
    setShowSummary(false)
    setUserAnswers([])
    setSummary({})
  }

  const handleCategoryChange = (cat)=>{

    if (selectedCategoties.includes(cat)){
        setSelectedCategories((selectedCategoties) => selectedCategoties.filter((item) => item !== cat))
    } else {
      setSelectedCategories((selectedCategoties) => [...selectedCategoties, cat])
    }
  }

  useEffect(()=>{
    fetchQuestions()
  },[])
  return (
    <div  className="container py-2">
      <h1 className="mb-4 text-center">Questions</h1>
      {correctCount+"/"+numberOfQuestions}
      <div className="border d-flex align-items-center mx-auto p-1 rounded w-full gap-2 flex-wrap">
        <div className="d-flex gap-1 flex-column flex-sm-row flex-grow-1  w-100 ">
          {categories.map((cat)=>{
            return (
              <button className={`btn flex-grow-1 ${selectedCategoties.includes(cat) ? "btn-success":"btn-outline-primary"}`} onClick={() => handleCategoryChange(cat)}>{cat}</button>
            )
          })}
        </div>


        {/* Label and Input field for Number of Questions */}
        <label htmlFor="exampleFormControlInput1" className="form-label  flex-grow-1flex-grow-1 mx-2">
          Questions
        </label>

        <div className="flex-grow-1">
          <input
            type="number"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="5"
            value={numberOfQuestions}
            onChange={(event) => setNumberOfQuestions(event.target.value)}
          />
        </div>
        <label htmlFor="exampleFormControlInput1" className="form-label  flex-grow-1flex-grow-1 mx-2">
          Difficulty
        </label>
        <div className="flex-grow-1">
          <input
            type="number"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="0"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
          ></input>

         
        </div>

        <div className="flex-grow-1">
          <input
            type="checkbox"
            className="form-check-input"
            
            checked={onlyGerman?true:false}
            onChange={(event) => setOnlyGerman(!onlyGerman)}
          ></input>
<label class="form-check-label" for="flexCheckDefault">
    Only German
  </label>
         
        </div>
        

        {/* Start Quiz Button */}
        <button type="button" className="btn btn-success  flex-grow-1" onClick={startQuiz}>
          Start Exam
        </button>
     
    </div>


      <div className="row">
        
        {questions.map((question, index) => (
         <SingleQuestion onlyGerman={onlyGerman} setOnlyGerman={setOnlyGerman} index={index} question={question} showSummary={showSummary} userAnswers={userAnswers} handleAnswerChange={handleAnswerChange} askDetails={askDetails} loading={loading}/>
        ))}
      </div>

      {!showSummary ? (
        Object.keys(summary).length == numberOfQuestions &&(
<button onClick={handleSubmit} className='btn btn-success px-5 w-100'>
          Submit Answers
        </button>
        )
        
      ) : (
        <div className={`border rounded-md p-3 ${correctCount> questions.length*0.75 ? 'bg-success':'bg-danger'}`}>
          <h2>Score</h2>
          <p>{correctCount} / {questions.length}</p>
         
        </div>
      )}
    </div>
  );
}

export default Questions;

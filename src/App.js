import React, { useState, useEffect } from 'react';
import questionsData from './questions.json'; // Import the JSON data
import axios from 'axios'
import Questions from './games/questions';
import TranslationGame from './games/keywords';
import Reviews from './games/saved_questions';
function App() {
  const [task,setTask] = useState("Questions")



  return (
   <div className='container-fluid text-center py-3 flex justify-center gap-5'>

    <h1>Fishing Exam Training Hub</h1>

   <div className='d-flex justify-content-around   py-3 flex-column flex-sm-row'>
    <button className='btn btn-primary my-1' onClick={()=>setTask("Questions")}>Questions</button>
    <button className='btn btn-primary my-1' onClick={()=>setTask("Translation")}>Translation</button>
    <button className='btn btn-primary my-1' onClick={()=>setTask("Review")}>Questions Review</button>
   </div>
 
   {task == "Questions" && (
    <Questions/>
   )}

{task == "Translation" && (
    <TranslationGame/>
   )}

{task == "Review" && (
    <Reviews/>
   )}
   </div>
  );
}

export default App;

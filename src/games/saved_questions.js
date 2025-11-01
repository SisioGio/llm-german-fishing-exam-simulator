import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Reviews = () => {
   const [questions,setQuestions] = useState([])

   const fetchData = async()=>{
    try{
      const response = await axios.get('https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing/review', {
        
        method: 'GET', 
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      const data = response['data']['data']
      console.log(data)
      setQuestions(data)
    } catch(err){
      console.log(err)
    }
  }

  


  // Load the quiz data from the JSON file when the component mounts
  useEffect(() => {

    fetchData()
    
    

  }, []);

  return (
    <div className="container">
      Reviews
    <p>{questions.length}</p>
      {questions.map((question,index)=>{

return(

  question.Frage && (

    <div key={index} className="col-12 my-2">
        <div className="card shadow-sm text-start">
                     <div className="card-body">
                     <h3>{question.Questions} <span style={{ fontStyle: 'italic' }}>({question.Frage})</span></h3>
                     
                     <div className='mb-3'>
                     <div className="form-check">
                      
                         <input
                           type="checkbox"
                           name={`question-${index}`}
                           value="A"
                           className={`form-check-input` }
                           checked={question['Richtige Antwort'] =='A'}
                          
                           
                         />
                          <label class="form-check-label lead">
                         {question['Risposta A']} ({question['Antwort A']})
                       </label>
                     </div>
                     <div className="form-check">
                       
                         <input
                           type="checkbox"
                           name={`question-${index}`}
                           value="B"
                           className={`form-check-input` }
                           checked={question['Richtige Antwort'] =='B'}
                         />
                         <label class="form-check-label  lead">
                         {question['Risposta B']} ({question['Antwort B']} )
                       </label>
                     </div>
                     <div className="form-check">
                     
                         <input
                           type="checkbox"
                           name={`question-${index}`}
                           value="C"
                           className={`form-check-input` }
                           checked={question['Richtige Antwort'] =='C'}
                         />
                         <label class="form-check-label  lead">
                         {question['Riposta C']} ({question['Antwort C']})
                       </label>
                     </div>
       
                   </div>
       
                   
                     </div>
                   </div>
       
                 </div> 
  )

)
          

       
        
      })}
    </div>
       
  );
};

export default Reviews;

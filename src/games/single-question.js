import React, { useState, useEffect } from 'react';
import axios from 'axios';
function SingleQuestion({onlyGerman,setOnlyGerman,index,question,showSummary,userAnswers,handleAnswerChange,askDetails,loading}) {
  
    const [showAnwer,setShowAnswer] = useState(false)
    const [updating,setUpdating] = useState(false)
    const submitForReview = async ()=>{
        try{
            const response = await axios.post("https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing/questions",
              question,
              {
                headers: {
                  'Content-Type': 'application/json'
                }
              }
              
            )
        } catch(err){
            console.log(err)
        }
    }
    const [formData,setFormData] = useState({})

    // Function to update form field
  const updateFormField = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));

  };

  // Example usage
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    
    updateFormField(name, value);
    
  };

  const updateQuestion =async ()=>{
    try{

      formData['ID'] = question['ID']

      console.log(formData)
      const response = await axios.put("https://q3oazozow7.execute-api.eu-central-1.amazonaws.com/prod/fishing/questions",
        formData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
        
      )
  } catch(err){
      console.log(err)
  }
  setUpdating(false)
  }


    useEffect(()=>{
     
      setFormData({
        'Questions':question['Questions'],
        'Risposta A':question['Risposta A'],
        'Risposta B':question['Risposta B'],
        'Riposta C':question['Riposta C'],
      })
      setShowAnswer(false)
    },[question])
  return (
    
          <div key={index} className="col-12 my-2">
 <div className="card shadow-sm text-start">
              <div className="card-body">
            {onlyGerman?
            
            <h3>{question.Frage}</h3>:
            !updating ? (
              <h3>{question.Questions} <span style={{ fontStyle: 'italic' }}>({question.Frage})</span></h3>
            ):(
              <input value={formData.Questions} name='Questions' className='form-control mb-2' onChange={(event=>handleInputChange(event))}></input> 
            )
            }
                

              {/* <input value={formData.Questions} name='Questions' className='form-control mb-2' onChange={(event=>handleInputChange(event))}></input> */}
              {/* <input value={formData.Frage} disabled name='Question' className='form-control mb-2'></input> */}
             {/* <small>{userAnswers[question['ID']]}</small> */}
              <div className='mb-3'>
              <div className="form-check">
               
                  <input
                    type="checkbox"
                    name={`question-${index}`}
                    value="A"
                    className={`form-check-input ${showSummary &&(  userAnswers[question['ID']] === question['Richtige Antwort'] ? userAnswers[question['ID']] === "A" ? "bg-success":"":userAnswers[question['ID']] === "A" ? "bg-danger":question['Richtige Antwort']=="A"?"bg-primary":"")} ` }
                    checked={userAnswers[question['ID']] === "A"}
                    onChange={() => handleAnswerChange(question['ID'], "A",question)}
                  />
                   <label class="form-check-label lead">

                    {onlyGerman ? question['Antwort A']:
                    !updating? (
                        <>
                        {question['Risposta A']}
                        <small> ({question['Antwort A']})</small></>
                    ):
                    
                    <input value={formData['Risposta A']}  name='Risposta A' className='form-control p-0'  onChange={(event=>handleInputChange(event))}></input> 
                    

                  }
                   
                  
                </label>
              </div>



              <div className="form-check">
                
                  <input
                    type="checkbox"
                    name={`question-${index}`}
                    value="B"
                    className={`form-check-input ${showSummary &&(userAnswers[question['ID']] === question['Richtige Antwort'] ?userAnswers[question['ID']] === "B" ? "bg-success":"":userAnswers[question['ID']] === "B" ? "bg-danger":question['Richtige Antwort']=="B"?"bg-primary":"")} ` }
                    checked={userAnswers[question['ID']]  === "B"}
                    onChange={() => handleAnswerChange(question['ID'], "B",question)}
                  />
                  <label class="form-check-label  lead">
                    {onlyGerman ? question['Antwort B'] :
                    !updating?(
                      <>
                       {question['Risposta B']}
                       <small className='tiny-text' > ({question['Antwort B']})</small>
                       </>
                    ):
                    (
                      <input value={formData['Risposta B']}  name='Risposta B' className='form-control p-0'  onChange={(event=>handleInputChange(event))}></input>
                    )
                  }
                  
                 
                </label>
              </div>
              <div className="form-check">
              
                  <input
                    type="checkbox"
                    name={`question-${index}`}
                    value="C"
                    className={`form-check-input ${showSummary  &&(userAnswers[question['ID']] === question['Richtige Antwort'] ? userAnswers[question['ID']] === "C" ? "bg-success":"": userAnswers[question['ID']] === "C" ? "bg-danger":question['Richtige Antwort']=="C"?"bg-primary":"")} ` }
                    checked={userAnswers[question['ID']]  === "C"}
                    onChange={() => handleAnswerChange(question['ID'], "C",question)}
                  />
                  <label class="form-check-label  lead">
{onlyGerman?question['Antwort C']: 
                    !updating?(
<>
{question['Riposta C']}
<small> ({question['Antwort C']})</small>
</>
                    ):
                    (
<input value={formData['Riposta C']}  name='Riposta C' className='form-control p-0'  onChange={(event=>handleInputChange(event))}></input>
                    )}
                 
                  
                   
                   
                </label>
              </div>

            </div>

            <div>
                <div className='d-flex gap-2 flex-wrap'>
                <button type="button" class="btn btn-outline-primary " onClick={(event)=>askDetails(index)} disabled={loading?true:false}>More Info?</button>
                <button className='btn  btn-outline-success' onClick={()=>setShowAnswer(!showAnwer)}>{showAnwer?"Hide Answer":"Show Answer"}</button>
                <button className='btn btn-outline-warning ' onClick={submitForReview}>Submit for Review</button>
                
                {updating? (
   <button className='btn btn-outline-primary ' onClick={updateQuestion}>Save Changes</button>
                ):(
                  <button className='btn btn-outline-primary ' onClick={() =>setUpdating(true)}>Update Question</button>
                )}
             
                </div>

                <div className='d-flex gap-2  p-1 my-1 '>
                <span className='text-success font-bold tiny-text'>{question['Correct']}</span>
                <span className='text-danger font-bold tiny-text '>{question['Failed']}</span>
                </div>
               
           {}
           {showAnwer && ( <span>The correct answer is <strong>{question['Richtige Antwort']}</strong></span>)}


           
            <small>{loading? "Loading additional info...": question['info']? question['info']:""}</small>

            </div>
              </div>
            </div>

          </div>
       
  );
}

export default SingleQuestion;

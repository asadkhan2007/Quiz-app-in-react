import React, { useState , useRef } from 'react'
import './Quiz.css'
import { data } from '../../assets/data'



function Quiz() {

    const [index, setIndex] = useState(0)
    const [questions, setQuestions] = useState(data[index])
    const [lock, setLock] = useState(false)
    const [score, setScore] = useState(0)
    const [result, setResult] = useState(false)

    let Option1 = useRef(null)
    let Option2 = useRef(null)
    let Option3 = useRef(null)
    let Option4 = useRef(null)

    let option_array = [Option1, Option2, Option3, Option4]

    const checkAnswer = (e,ans) => {
        if (lock === false) {
             if (questions.ans === ans) {
            e.target.classList.add('correct')
            setLock(true)
            setScore(prev => prev + 1)


        }
        else {
            e.target.classList.add('wrong')
            setLock(true)
            option_array[questions.ans - 1].current.classList.add('correct')
        }
        }
    }

   const next = () => {
  if (lock === true) {

    if (index === data.length - 1) {
      setResult(true);
      return;
    }

    setIndex(prev => prev + 1);
    setQuestions(data[index + 1]);
    setLock(false);

    option_array.forEach((option) => {
      option.current.classList.remove('correct');
      option.current.classList.remove('wrong');
    });
  }
};


    const reset = () => {
        setQuestions(data[index + 1])
        setQuestions(data[0])
        setLock(false)
        setScore(0)
        setResult(false)
    }
  return (
    <div className='container'>
        <h1>Quiz App</h1>
        <hr />
        {result?<></>:<><h2>{index + 1}.{questions.question}</h2>
        <ul>
            <li ref={Option1} onClick={(e)=>{checkAnswer(e, 1)}}>{questions.option1}</li>
            <li ref={Option2} onClick={(e)=>{checkAnswer(e, 2)}}>{questions.option2}</li>
            <li ref={Option3} onClick={(e)=>{checkAnswer(e, 3)}}>{questions.option3}</li>
            <li ref={Option4} onClick={(e)=>{checkAnswer(e, 4)}}>{questions.option4}</li>
        </ul>
        <button onClick={next}>Next</button>
        <div className="index">{index + 1} of {data.length} question</div></>}
        {result?<>
        <h2>You Scored {score} out of {data.length}</h2>
        <button onClick={reset}>Reset</button>
        </>:<></>}
    </div>
  )
}

export default Quiz
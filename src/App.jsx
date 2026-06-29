import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import GeneralInfo from './GeneralInfo'
import EduInfo from './Edu';
import WorkInfo from './Work';

function App() {
  // props
  const [currentStep, setCurrentStep] = useState(0);
  const [eduHistory, setEduHistory] = useState([]);
  const [workHistory, setWorkHistory] = useState([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const[userPhone, setUserPhone] = useState('');
  
  // function handleNextStep() {
  //   if (currentStep < 3) {
  //     setCurrentStep((prevStep) => prevStep + 1);
  //   }
  // };

  function toggleCurrentStep(step) {
    setCurrentStep(step);
  }

  const displayEduHistory = eduHistory.map(item =>
    <li key={item.id} className='listItem'>
      <h4>{item.schoolName}</h4>
      <p>{item.title}</p>
      <p>{item.yearStart} - {item.yearEnd}</p>
    </li>
  )

  const displayWorkHistory = workHistory.map(item =>
    <li key={item.id} className='listItem'>
      <h4>{item.companyName}</h4>
      <p>{item.positionTitle}</p>
      <p>{item.jobStartDate} - {item.jobEndDate}</p>
      <p>{item.responsibilities}</p>
    </li>
  )

  return (
    <>
      <header><h1>CV Generator</h1></header>
      <main>
        <div className='sidebar'>
          <div className='buttons'>
            <button onClick={() => toggleCurrentStep(0)}>General Info</button>
            <button onClick={() => toggleCurrentStep(1)}>Education</button>
            <button onClick={() => toggleCurrentStep(2)}>Work History</button>
          </div>
          {currentStep === 0 && <GeneralInfo firstName={firstName} setFirstName={setFirstName} lastName={lastName} setLastName={setLastName} userEmail={userEmail} setUserEmail={setUserEmail} userPhone={userPhone} setUserPhone={setUserPhone}/>}
          {currentStep === 1 && <EduInfo eduHistory={eduHistory} setEduHistory={setEduHistory} />}
          {currentStep === 2 && <WorkInfo workHistory={workHistory} setWorkHistory={setWorkHistory} />}
          {/* <button onClick={handleNextStep}>Submit</button> */}
        </div>
        <div className="CV">
          <section>
            <h2>{firstName} {lastName}</h2>
            <p>e: {userEmail}</p>
            <p>ph: {userPhone}</p>
          </section>
          <section>
            <h3>Education</h3>
            <ul>{displayEduHistory}</ul>
          </section>
          <section>
            <h3>Work Experience</h3>
            <ul>{displayWorkHistory}</ul>
          </section>
        </div>
      </main>
    </>
  )
}

export default App

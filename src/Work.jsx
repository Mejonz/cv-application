import { useState } from "react";

function WorkInfo({workHistory, setWorkHistory}) {
    // const [workHistory, setWorkHistory] = useState([]);
    const [companyName, setCompanyName] = useState('');
    const [positionTitle, setPositionTitle] = useState('');
    const [responsibilities, setResponsibilities] = useState('');
    const [jobStartDate, setJobStartDate] = useState('');
    const [jobEndDate, setJobEndDate] = useState('');

    function handleCompanyNameChange(e) {
        setCompanyName(e.target.value);
    }

    function handlePositionTitleChange(e) {
        setPositionTitle(e.target.value);
    }

    function handleJobStartDateChange(e) {
        setJobStartDate(e.target.value);
    }

    function handleJobEndDateChange(e) {
        setJobEndDate(e.target.value);
    }

    function handleResponsibilitesChange(e) {
        setResponsibilities(e.target.value);
    }

    function handleJobHistoryChange() {
        const newJobItem = {id: crypto.randomUUID(), companyName: companyName, positionTitle: positionTitle, responsibilities: responsibilities, jobStartDate: jobStartDate, jobEndDate: jobEndDate}
        setWorkHistory(prevWorkHistory => [...prevWorkHistory, newJobItem]);
        resetFields();
    }

    function resetFields() {
        setCompanyName('');
        setPositionTitle('');
        setResponsibilities('');
        setJobStartDate('');
        setJobEndDate('');
    }

    function handleUpdateJobItem(id, newCompanyName, newPositionTitle, newStartDate, newEndDate, newResponsibilities) {
        setWorkHistory(prevWorkHistory =>
            prevWorkHistory.map(item => {
                if (item.id === id) {
                    return {...item, companyName: newCompanyName, positionTitle: newPositionTitle, jobStartDate: newStartDate, jobEndDate: newEndDate, responsibilities: newResponsibilities};
                }
                else {
                    return item;
                }
            })
        )
    }

    function handleDeleteWorkItem(id) {
        const updatedWorkItems = workHistory.filter(item => item.id !== id);
        setWorkHistory(updatedWorkItems);
    }

    const workFormSubmit = (e, id) => {
        e.preventDefault();
        const workFormData = new FormData(e.target);
        const newCompanyName = workFormData.get("newCompanyName");
        const newPositionTitle = workFormData.get("newPositionTitle");
        const newStartDate = workFormData.get("newStartDate");
        const newEndDate = workFormData.get("newEndDate");
        const newResponsibilities = workFormData.get("newResponsibilities");
        handleUpdateJobItem(id, newCompanyName, newPositionTitle, newStartDate, newEndDate, newResponsibilities);
        console.log(workHistory);
    }

    const workHistoryList = workHistory.map(item =>
        <li key={item.id} className="card">
            <form onSubmit={(e) => workFormSubmit(e, item.id)}>
                <fieldset>
                    <label>Company: </label>
                    <input type="text" name="newCompanyName" defaultValue={item.companyName}></input>
                </fieldset>
                <fieldset>Position: 
                    <input type="text" name="newPositionTitle" defaultValue={item.positionTitle}></input>
                </fieldset>
                <fieldset>
                    <label>Start Date: </label>
                    <input type="text" name="newStartDate" defaultValue={item.jobStartDate}></input>
                    <label>End Date: </label>
                    <input type="text" name="newEndDate" defaultValue={item.jobEndDate}></input>
                </fieldset>
                <fieldset>
                    <label>Responsibilities: </label>
                    <textarea name="newResponsibilities" defaultValue={item.responsibilities}></textarea>
                </fieldset>
                <button type="submit">Update</button>
            </form>
            <button onClick={() => handleDeleteWorkItem(item.id)}>Delete</button>
        </li>
    )

    // const workHistoryList = workHistory.map(item =>
    //     <li key={item.id}>
    //         <h3>{item.companyName}</h3>
    //         <p>{item.positionTitle}</p>
    //         <p>{item.jobStartDate} - {item.jobEndDate}</p>
    //         <p>Responsibilities:</p>
    //         <p>{item.responsibilities}</p>
    //         <button onClick={() => handleDeleteWorkItem(item.id)}>Delete</button>
    //     </li>
    // )



    return (
        <>
            <h2>Work Experience</h2>
            <fieldset>
                <label>Company Name: </label>
                <input type="text" id="companyName" value={companyName} onChange={handleCompanyNameChange}></input>
            </fieldset>
            <fieldset>
                <label>Postion Title: </label>
                <input type="text" id="positionTitle" value={positionTitle} onChange={handlePositionTitleChange}></input>
            </fieldset>
            <fieldset>
                <label>Start Date: </label>
                <input type="text" id="jobStartDate" value={jobStartDate} onChange={handleJobStartDateChange}></input>
                <label>End Date: </label>
                <input type="text" id="jobEndDate" value={jobEndDate} onChange={handleJobEndDateChange}></input>
            </fieldset>
            <fieldset>
                <label>Responsibilities: </label>
                <textarea id="responsibilities" value={responsibilities} onChange={handleResponsibilitesChange}></textarea>
            </fieldset>
            <button onClick={handleJobHistoryChange}>Add Job</button>
            <ul>{workHistoryList}</ul>
        </>
    )
}

export default WorkInfo;
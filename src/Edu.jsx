import { useState } from "react";

function EduInfo({ eduHistory, setEduHistory }) {
    // const [eduHistory, setEduHistory] = useState([]); 
    const [schoolName, setSchoolName] = useState('');
    const [title, setTitle] = useState('');
    const [yearStart, setYearStart] = useState('');
    const [yearEnd, setYearEnd] = useState('');

    function handleChangeSchoolName(e) {
        setSchoolName(e.target.value);
    }

    function handleTitleChange(e) {
        setTitle(e.target.value);
    }

    function handleYearStartChange(e) {
        setYearStart(e.target.value);
    }

    function handleYearEndChange(e) {
        setYearEnd(e.target.value);
    }

    function handleEduHistoryChange() {
        const newEduItem = {id: crypto.randomUUID(), schoolName: schoolName, title: title, yearStart: yearStart, yearEnd: yearEnd};
        setEduHistory(prevEduHistory => [...prevEduHistory, newEduItem]);
        console.log(eduHistory);
        resetFields();
    }

    function resetFields() {
        setSchoolName('');
        setTitle('');
        setYearStart('');
        setYearEnd('');
    };

    function handleDeleteEduItem(id) {
        const updatedEduItems = eduHistory.filter(item => item.id !== id);
        setEduHistory(updatedEduItems);
    }

    function handleUpdateEduItem(id, newSchoolName, newTitle, newYearStart, newYearEnd) {
        setEduHistory(prevEduHistory =>
            prevEduHistory.map(item => {
                if (item.id === id) {
                    return { ...item, schoolName: newSchoolName, title: newTitle, yearStart: newYearStart, yearEnd: newYearEnd };
                }
                else {
                    return item;
                }
            })
        )
    }

    const formSubmit = (e ,id) => {
        e.preventDefault();
        const formData = new FormData(e.target)
        const newSchoolName = formData.get("newSchoolName");
        const newTitle = formData.get("newTitle");
        const newYearStart = formData.get("newYearStart");
        const newYearEnd = formData.get("newYearEnd");
        handleUpdateEduItem(id, newSchoolName, newTitle, newYearStart, newYearEnd);
        console.log(eduHistory);
    }

    const eduHistoryList = eduHistory.map(item =>
    <li key={item.id} className="card">
        <form onSubmit={(e) => formSubmit(e, item.id)}>
            <fieldset>
                <label>School Name: </label>
                <input type="text" name="newSchoolName" defaultValue={item.schoolName}></input>
            </fieldset>
            <fieldset>
                <label>Qualification Title: </label>
                <input type="text" name="newTitle" defaultValue={item.title}></input>
            </fieldset>
            <fieldset>
                <label>Year Start: </label>
                <input type="text" name="newYearStart" defaultValue={item.yearStart}></input>
                <label>Year End: </label>
                <input type="text" name="newYearEnd" defaultValue={item.yearEnd}></input>
            </fieldset>
            <button type="submit">Update</button>            
        </form>
        <button onClick={() => handleDeleteEduItem(item.id)}>Delete</button>
    </li>
    )

    return (
        <>
            <h2>Education</h2>
            <fieldset>
                <label>School Name: </label>
                <input type="text" id="schoolName" value={schoolName} onChange={handleChangeSchoolName}></input>
            </fieldset>
            <fieldset>
                <label>Qualification title: </label>
                <input type="text" id="title" value={title} onChange={handleTitleChange}></input>
            </fieldset>
            <fieldset>
                <label>Year Start: </label>
                <input type="text" id="yearStart" value={yearStart} onChange={handleYearStartChange}></input>
                <label>Year End: </label>
                <input type="text" id="yearEnd" value={yearEnd} onChange={handleYearEndChange}></input>
            </fieldset>
            <button onClick={handleEduHistoryChange}>Add Qualifications</button>
            <ul>{eduHistoryList}</ul>
        </>
    )
}

export default EduInfo;
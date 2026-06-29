// import { useState } from "react";

function GeneralInfo(props) {
    // firstname, lastname, email, phone number
    // const [firstName, setFirstName] = useState('');
    // const [lastName, setLastName] = useState('');
    // const [userEmail, setUserEmail] = useState('');
    // const[userPhone, setUserPhone] = useState('');
    // const [userInfo, setUserInfo] = useState({ firstName: '', lastName: '', userEmail: '', userPhone: '' });
    
    function handleFirstNameChange(e) {
        props.setFirstName(e.target.value);
        console.log(props.firstName);
    }

    function handleLastNameChange(e) {
        props.setLastName(e.target.value);
        console.log(props.lastName);
    }

    function handleChangeUserEmail(e) {
        props.setUserEmail(e.target.value);
        console.log(props.userEmail);
    }

    function handleChangeUserPhone(e) {
        props.setUserPhone(e.target.value);
        console.log(props.userPhone);
    }

    // function logValues() {
    //     console.log(firstName)
    //     console.log(lastName)
    //     console.log(userEmail)
    //     console.log(userPhone)
    // }

    // function submitUserInfo() {
    //     const newUser = {...userInfo, firstName: firstName, lastName}
    //     setUserInfo({firstName: firstName, lastName: lastName, userEmail: userEmail, userPhone: userPhone});
    //     console.log(userInfo);
    // }

    return (
        <>
            <h2>General Info</h2>
            <fieldset>
                <label>First Name: </label>
                <input type="text" id="firstName" value={props.firstName} placeholder="John" onChange={handleFirstNameChange}></input>
            </fieldset>
            <fieldset>
                <label>Last Name: </label>
                <input type="text" id="lastName" value={props.lastName} placeholder="Doe" onChange={handleLastNameChange}></input>
            </fieldset>
            <fieldset>
                <label>Email: </label>
                <input type="text" id="userEmail" value={props.userEmail} placeholder="user@email.com" onChange={handleChangeUserEmail}></input>
            </fieldset>
            <fieldset>
                <label>Phone Number: </label>
                <input type="text" id="userPhone"value={props.userPhone} placeholder="111111"onChange={handleChangeUserPhone}></input>
            </fieldset>
            {/* <button onClick={logValues}>Submit</button> */}
            {/* <div>{firstName}</div>
            <div>{lastName}</div>
            <div>{userEmail}</div>
            <div>{userPhone}</div> */}
        </>
    )
}

export default GeneralInfo;
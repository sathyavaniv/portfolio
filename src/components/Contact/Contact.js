import { useState } from "react";
import React from "react";
import ContactList from "../ContactList/ContactList";
import {useDispatch} from "react-redux";
import { addContact as addContactAction } from "../../slices/contactSlice";
function Contact() {
    const dispatch = useDispatch();
    const [contact, setContact] = useState({
        name: "",
        email: "",
        phone: ""
    });
    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Form submitted!");
        dispatch(addContactAction({
            name: event.target.name.value,
            email: event.target.email.value,
            phone: event.target.phone.value
        }));
        console.log("Contact added to store");
        // setContact({
        //     name: event.target.name.value,
        //     email: event.target.email.value,
        //     phone: event.target.phone.value
        // });

        console.log("Name:", event.target.name.value);
        console.log("Email:", event.target.email.value);
        console.log("Phone:", event.target.phone.value);
    }
    return (
        <div>
            <h1>Contact me</h1>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type="text" name="name" />
                <br />
                <label>Email:</label>
                <input type="email" name="email" />
                <br />
                <label>Phone Number:</label>
                <input type="tel" name="phone" />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <ContactList />
        </div>
    )
}
export default Contact;
import React from "react";
import { useSelector } from "react-redux";

function ContactList() {
    const contact = useSelector((state)=>state.contact);
    console.log(contact, 'contact');
    return (
        <div>
            <h1>Contact List</h1>
            <p>Name: {contact.name}</p>
            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone}</p>
        </div>
    )
}
export default ContactList;
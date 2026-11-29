import { useState, createContext , useRef} from "react";
import { useDispatch, useSelector } from "react-redux";
import { addContact , editContact as editContactSlice} from "./redux/contactSlice";
import { selectorContacts } from "./redux/select";

export const ContactContext = createContext();

export function ContactProvider({ children }) {
  const [editContact, setEditContact] = useState(null)
    const [name , setName] = useState('')
    const [number , setNumber] = useState('')


  const dispatch = useDispatch()
  const contacts = useSelector(selectorContacts)

  const inputId = useRef(null)

  const [filter, setFilter] = useState("");

  const hendelSend = (e) => {
    e.preventDefault();

    const itemFil = contacts.filter(
      (item) => item.name === e.currentTarget.elements.name.value,
    );

    if (itemFil.length >= 1) {
      alert("Не можно додавати однакова імя");
      e.currentTarget.reset();
      return;
    }

    const item = {
      name: e.currentTarget.elements.name.value,
      number: e.currentTarget.elements.number.value,  
    };

    if(editContact) {
      dispatch(editContactSlice({
        id: editContact.id, 
        name: name.trim(), 
        number: number.trim(), 
      }))
    } else {
      dispatch(addContact(item))
    }

    setName('')
    setNumber('')
    setEditContact(null)
    e.currentTarget.reset();
    inputId.current.focus()
  };

  const hedlelInput = (e) => {
    setFilter(e.currentTarget.value);
  };

  return (
    <ContactContext.Provider
      value={{ contacts, hendelSend, hedlelInput, inputId, setEditContact, editContact, setName, setNumber, name, number }}
    >
      {children}
    </ContactContext.Provider>
  );
}

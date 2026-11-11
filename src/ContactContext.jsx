import { useState, useEffect, createContext , useRef} from "react";
import { nanoid } from "nanoid";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./redux/contactSlice";


export const ContactContext = createContext();

export function ContactProvider({ children }) {
  const dispatch = useDispatch()
  const contacts = useSelector((state) => state.contacts.contacts)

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
      id: nanoid(),
    };

    dispatch(addItem(item))


    

    e.currentTarget.reset();

    inputId.current.focus()
  };

  const hedlelInput = (e) => {
    setFilter(e.currentTarget.value);
  };

  const itemFilter = contacts.filter((item) =>
    item.name.toLocaleLowerCase().includes(filter.toLocaleLowerCase()),
  );

  return (
    <ContactContext.Provider
      value={{ contacts, hendelSend, hedlelInput, itemFilter, inputId }}
    >
      {children}
    </ContactContext.Provider>
  );
}



import "./App.css";
import ContactForm from "./components/ContactForm/ContactForm";
import Filter from "./components/Filter/Filter";
import ContactList from "./components/  ContactList/  ContactList";
import { useDispatch } from "react-redux";
import { fetchUrl } from "./redux/contactSlice";
import { useEffect } from "react";

function App() {

  const dispatch = useDispatch()


  useEffect(() => {
     dispatch(fetchUrl())
  }, [dispatch])

  



  return (
    <>
      <h1>Phonebook</h1>
      <ContactForm  />

      <h2>Contacts</h2>

      <Filter />
      <ContactList />
    </>
  );
}

export default App;

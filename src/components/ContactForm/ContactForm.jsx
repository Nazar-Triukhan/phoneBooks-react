import { useContext, useEffect, useState  } from 'react'
import style from './ContactForm.module.css'
import { ContactContext } from '../../ContactContext'

function ContactForm () {

  const {hendelSend, inputId, setEditContact, editContact, setName, setNumber, name, number} = useContext(ContactContext)



        useEffect(() => {
          if(editContact) {
            setName(editContact.name)
            setNumber(editContact.number)
          }
        }, [editContact])



        return (
        <form onSubmit={hendelSend} className={style.form}>
          <p>Name:</p>
          <input
          className={style.inp}
          ref={inputId}
            type="text"
            name="name"
            // pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
            title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p>Phone:</p>
          <input
          className={style.inp}
            type="tel"
            name="number"
            // pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
            title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
            required
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
          <button type="submit" className={style.btn}>{editContact? 'Edit contact': 'Add contact'}</button>
        </form>
        )
    
}

export default ContactForm
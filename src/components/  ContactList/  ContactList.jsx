import { useContext } from 'react';
import style from './ContactList.module.css'
import { ContactContext } from '../../ContactContext';
import { useDispatch } from "react-redux";
import { deleteContact } from '../../redux/contactSlice';

function ContactList ( ){

  const {contacts } = useContext(ContactContext)

  const dispatch = useDispatch()

        return (
             <ul className={style.list}>
          {contacts.map(({ name, number, id }) => {
            return (
              <li className={style.item} key={id}>
                <p>{name}: {number}</p>
                <button type="button" onClick={() => dispatch(deleteContact(id))}>delete</button>
              </li>
            );
          })}
        </ul>
        )
    
}



export default ContactList
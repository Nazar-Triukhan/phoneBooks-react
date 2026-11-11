import { useContext } from 'react';
import style from './ContactList.module.css'
import { ContactContext } from '../../ContactContext';
import { useDispatch } from "react-redux";
import { deleteItem } from "../../redux/contactSlice";

function ContactList ( ){

  const {itemFilter } = useContext(ContactContext)

  const dispatch = useDispatch()

        return (
             <ul className={style.list}>
          {itemFilter.map(({ name, number, id }) => {
            return (
              <li className={style.item} key={id}>
                <p>{name}: {number}</p>
                <button type="button" onClick={() => dispatch(deleteItem(id))}>delete</button>
              </li>
            );
          })}
        </ul>
        )
    
}



export default ContactList
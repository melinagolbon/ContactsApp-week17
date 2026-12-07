import { useState } from "react";
import styles from "./ContactsItem.module.css";
import { ACTIONS } from "../../context/contactsReducer";
import { useContactsDispatch } from "../../hooks/useContacts";
import SelectContacts from "./SelectContacts";

function ContactsItem({ contact: { id, name, email } }) {
  const dispatch = useContactsDispatch();
  const [menuOpen, setMenuOpen] = useState(false);

  const deleteHandler = () => {
    dispatch({ type: ACTIONS.REQUEST_DELETE, payload: id });
    setMenuOpen(false);
  };

  const editHandler = () => {
    dispatch({ type: ACTIONS.START_EDIT, payload: id });
    setMenuOpen(false);
  };

  return (
    <>
      <p>{name}</p>
      <p>{email}</p>
      <div className={styles.changeContact}>
        <button onClick={() => setMenuOpen((open) => !open)}>...</button>

        {menuOpen && (
          <>
            <div>
              <button onClick={deleteHandler}>حذف</button>
            </div>
            <button onClick={editHandler}>ویرایش</button>
          </>
        )}
      </div>
      <SelectContacts id={id} />
    </>
  );
}
export default ContactsItem;

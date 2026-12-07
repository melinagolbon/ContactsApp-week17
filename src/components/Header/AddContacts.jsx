import { v4 } from "uuid";
import { useState } from "react";
import { validation, emptyContact } from "../../constants/form";
import { ACTIONS } from "../../context/contactsReducer";
import { useContactsState, useContactsDispatch } from "../../hooks/useContacts";
import ContactForm from "./ContactForm";

function AddContacts() {
  const { showForm, editingId, contacts } = useContactsState();
  if (!showForm && !editingId) return null;

  const editingContact = contacts.find((c) => c.id === editingId);
  return (
    <AddContactsForm
      key={editingId ?? "new"}
      initialContact={editingContact ?? emptyContact}
      isEditing={Boolean(editingContact)}
    />
  );
}

function AddContactsForm({ initialContact, isEditing }) {
  const dispatch = useContactsDispatch();
  const [contact, setContact] = useState(initialContact);
  const [errors, setErrors] = useState({});

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setContact((contact) => ({ ...contact, [name]: value }));
    setErrors((errors) => ({ ...errors, [name]: "" }));
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const newErrors = validation(contact);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (isEditing) {
      dispatch({ type: ACTIONS.UPDATE_CONTACT, payload: contact });
      dispatch({ type: ACTIONS.SHOW_ALERT, payload: "کاربر ویرایش شد." });
    } else {
      dispatch({
        type: ACTIONS.ADD_CONTACT,
        payload: { ...contact, id: v4() },
      });
      dispatch({ type: ACTIONS.SHOW_ALERT, payload: "کاربر جدید اضافه شد." });
    }
  };

  const closeFormHandler = () => dispatch({ type: ACTIONS.CLOSE_FORM });

  return (
    <ContactForm
      isEditing={isEditing}
      contact={contact}
      errors={errors}
      changeHandler={changeHandler}
      submitHandler={submitHandler}
      closeFormHandler={closeFormHandler}
    />
  );
}

export default AddContacts;

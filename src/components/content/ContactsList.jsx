import { useMemo } from "react";
import styles from "./ContactsList.module.css";
import { useContactsState } from "../../hooks/useContacts";

function ContactsList({ children }) {
  const { contacts, searchTerm } = useContactsState();

  const filteredContacts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(term) ||
        contact.email.toLowerCase().includes(term),
    );
  }, [contacts, searchTerm]);

  return (
    <div className={styles.contactsList}>
      {filteredContacts.length === 0 ? (
        <p>مخاطبی وجود ندارد!</p>
      ) : (
        <ul>
          {filteredContacts.map((contact) => (
            <li key={contact.id}>{children(contact)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default ContactsList;

import "./global.css";
import Header from "./components/Header/Header";
import AddContacts from "./components/Header/AddContacts";
import ContactsList from "./components/content/ContactsList";
import ContactsItem from "./components/content/ContactsItem";
import Confirm from "./components/content/Confirm";
import { useContactsState } from "./hooks/useContacts";

function App() {
  const { alert } = useContactsState();

  return (
    <>
      <div>{alert && <p>{alert}</p>}</div>
      <Header>
        <AddContacts />
      </Header>
      <ContactsList>
        {(contact) => <ContactsItem contact={contact} />}
      </ContactsList>
      <Confirm />
    </>
  );
}

export default App;

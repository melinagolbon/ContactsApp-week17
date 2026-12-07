import { useEffect, useReducer } from "react";
import {
  ACTIONS,
  contactsReducer,
  initState,
  saveContacts,
} from "./contactsReducer";
import {
  ContactsStateContext,
  ContactsDispatchContext,
} from "./contactsContext";

function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, undefined, initState);

  useEffect(() => {
    saveContacts(state.contacts);
  }, [state.contacts]);

  useEffect(() => {
    if (!state.alert) return;
    const timer = setTimeout(
      () => dispatch({ type: ACTIONS.CLEAR_ALERT }),
      3000,
    );
    return () => clearTimeout(timer);
  }, [state.alert]);

  return (
    <ContactsStateContext.Provider value={state}>
      <ContactsDispatchContext.Provider value={dispatch}>
        {children}
      </ContactsDispatchContext.Provider>
    </ContactsStateContext.Provider>
  );
}

export default ContactsProvider;

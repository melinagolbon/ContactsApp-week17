import { useContext } from "react";
import {
  ContactsStateContext,
  ContactsDispatchContext,
} from "../context/contactsContext";

export const useContactsState = () => {
  const state = useContext(ContactsStateContext);
  if (!state)
    throw new Error("useContactsState باید داخل ContactsProvider باشد.");
  return state;
};

export const useContactsDispatch = () => {
  const dispatch = useContext(ContactsDispatchContext);
  if (!dispatch)
    throw new Error("useContactsDispatch باید داخل ContactsProvider باشد.");
  return dispatch;
};

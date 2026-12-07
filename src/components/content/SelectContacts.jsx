import { ACTIONS } from "../../context/contactsReducer";
import { useContactsState, useContactsDispatch } from "../../hooks/useContacts";

function SelectContacts({ id }) {
  const { selectMode, selectedIds } = useContactsState();
  const dispatch = useContactsDispatch();

  if (!selectMode) return null;

  return (
    <input
      type="checkbox"
      checked={selectedIds.includes(id)}
      onChange={() => dispatch({ type: ACTIONS.TOGGLE_SELECTED, payload: id })}
    />
  );
}

export default SelectContacts;

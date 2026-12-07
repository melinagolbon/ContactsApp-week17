export const STORAGE_KEY = "contacts";

export const ACTIONS = {
  ADD_CONTACT: "ADD_CONTACT",
  UPDATE_CONTACT: "UPDATE_CONTACT",
  DELETE_CONTACTS: "DELETE_CONTACTS",
  SET_SEARCH: "SET_SEARCH",
  TOGGLE_FORM: "TOGGLE_FORM",
  CLOSE_FORM: "CLOSE_FORM",
  START_EDIT: "START_EDIT",
  TOGGLE_SELECT_MODE: "TOGGLE_SELECT_MODE",
  EXIT_SELECT_MODE: "EXIT_SELECT_MODE",
  TOGGLE_SELECTED: "TOGGLE_SELECTED",
  REQUEST_DELETE: "REQUEST_DELETE",
  REQUEST_DELETE_SELECTED: "REQUEST_DELETE_SELECTED",
  CANCEL_DELETE: "CANCEL_DELETE",
  SHOW_ALERT: "SHOW_ALERT",
  CLEAR_ALERT: "CLEAR_ALERT",
};

const loadContacts = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const saveContacts = (contacts) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  } catch {}
};

export const initState = () => ({
  contacts: loadContacts(),
  searchTerm: "",
  showForm: false,
  editingId: null,
  selectMode: false,
  selectedIds: [],
  pendingDeleteIds: null,
  alert: "",
});

export function contactsReducer(state, { type, payload }) {
  switch (type) {
    case ACTIONS.ADD_CONTACT:
      return {
        ...state,
        contacts: [...state.contacts, payload],
        showForm: false,
      };

    case ACTIONS.UPDATE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === payload.id ? payload : c,
        ),
        editingId: null,
        showForm: false,
      };

    case ACTIONS.DELETE_CONTACTS:
      return {
        ...state,
        contacts: state.contacts.filter((c) => !payload.includes(c.id)),
        pendingDeleteIds: null,
        selectedIds: [],
      };

    case ACTIONS.SET_SEARCH:
      return { ...state, searchTerm: payload };

    case ACTIONS.TOGGLE_FORM:
      return { ...state, showForm: !state.showForm, editingId: null };

    case ACTIONS.CLOSE_FORM:
      return { ...state, showForm: false, editingId: null };

    case ACTIONS.START_EDIT:
      return { ...state, editingId: payload, showForm: false };

    case ACTIONS.TOGGLE_SELECT_MODE:
      return { ...state, selectMode: !state.selectMode };

    case ACTIONS.EXIT_SELECT_MODE:
      return { ...state, selectMode: false, selectedIds: [] };

    case ACTIONS.TOGGLE_SELECTED:
      return {
        ...state,
        selectedIds: state.selectedIds.includes(payload)
          ? state.selectedIds.filter((id) => id !== payload)
          : [...state.selectedIds, payload],
      };

    case ACTIONS.REQUEST_DELETE:
      return { ...state, pendingDeleteIds: [payload] };

    case ACTIONS.REQUEST_DELETE_SELECTED:
      if (state.selectedIds.length === 0) return state;
      return {
        ...state,
        pendingDeleteIds: state.selectedIds,
        selectMode: false,
      };

    case ACTIONS.CANCEL_DELETE:
      return { ...state, pendingDeleteIds: null, selectedIds: [] };

    case ACTIONS.SHOW_ALERT:
      return { ...state, alert: payload };

    case ACTIONS.CLEAR_ALERT:
      return { ...state, alert: "" };

    default:
      return state;
  }
}

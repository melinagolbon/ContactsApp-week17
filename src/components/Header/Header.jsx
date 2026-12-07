import styles from "./Header.module.css";
import { MdGroupRemove, MdOutlineCheckBox } from "react-icons/md";
import { IoMdReturnLeft } from "react-icons/io";
import { IoPersonAddSharp } from "react-icons/io5";
import { ACTIONS } from "../../context/contactsReducer";
import { useContactsState, useContactsDispatch } from "../../hooks/useContacts";

function Header({ children }) {
  const { selectMode, searchTerm } = useContactsState();
  const dispatch = useContactsDispatch();

  return (
    <div className={styles.header}>
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="جستجوی مخاطب"
          value={searchTerm}
          onChange={(e) =>
            dispatch({ type: ACTIONS.SET_SEARCH, payload: e.target.value })
          }
        />
      </div>
      <div className={styles.icons}>
        <div>
          {selectMode ? (
            <div className={styles.selectContacts}>
              <button
                onClick={() => dispatch({ type: ACTIONS.REQUEST_DELETE_SELECTED })}
              >
                <MdGroupRemove className={styles.icon} />
              </button>
              <button
                onClick={() => dispatch({ type: ACTIONS.EXIT_SELECT_MODE })}
              >
                <IoMdReturnLeft className={styles.icon} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => dispatch({ type: ACTIONS.TOGGLE_SELECT_MODE })}
            >
              <MdOutlineCheckBox className={styles.icon} />
            </button>
          )}
        </div>
        <div>
          <button onClick={() => dispatch({ type: ACTIONS.TOGGLE_FORM })}>
            <IoPersonAddSharp className={styles.icon} />
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
export default Header;

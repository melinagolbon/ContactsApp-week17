import styles from "./Confirm.module.css";
import { ACTIONS } from "../../context/contactsReducer";
import { useContactsState, useContactsDispatch } from "../../hooks/useContacts";

function Confirm() {
  const { pendingDeleteIds } = useContactsState();
  const dispatch = useContactsDispatch();

  if (!pendingDeleteIds) return null;

  const confirmDeleteHandler = () => {
    dispatch({ type: ACTIONS.DELETE_CONTACTS, payload: pendingDeleteIds });
    dispatch({ type: ACTIONS.SHOW_ALERT, payload: "کاربر حذف شد." });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <p>آیا از حذف مخاطب اطمینان دارید؟</p>
        <div className={styles.FormButton}>
          <button onClick={confirmDeleteHandler}>حذف</button>
          <button onClick={() => dispatch({ type: ACTIONS.CANCEL_DELETE })}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
export default Confirm;

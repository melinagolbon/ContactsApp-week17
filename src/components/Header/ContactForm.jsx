import styles from "./ContactForm.module.css";
import { inputs } from "../../constants/form";

function ContactForm({
  isEditing,
  contact,
  errors,
  changeHandler,
  submitHandler,
  closeFormHandler,
}) {
  return (
    <div className={styles.overlay}>
      <form className={styles.modal} onSubmit={submitHandler}>
        {inputs.map((input) => (
          <div key={input.name}>
            <input
              type={input.type}
              name={input.name}
              placeholder={input.text}
              value={contact[input.name]}
              onChange={changeHandler}
            />
            {errors[input.name] && (
              <p className={styles.error}>{errors[input.name]}</p>
            )}
          </div>
        ))}
        <div className={styles.formButton}>
          <button type="submit">{isEditing ? "تایید" : "افزودن"}</button>
          <button type="button" onClick={closeFormHandler}>
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}
export default ContactForm;

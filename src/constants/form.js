const inputs = [
  { text: "نام و نام خانوادگی", type: "text", name: "name" },
  { text: "ایمیل", type: "text", name: "email" },
  { text: "شغل", type: "text", name: "job" },
  { text: "تلفن همراه", type: "text", name: "phone" },
];

const emailRegex = /^\S+@\S+\.\S+$/;
const phoneRegex = /^09\d{9}$/;

const validation = (contact) => {
  const newErrors = {};

  if (contact.name.trim().length < 7) {
    newErrors.name = "لطفا حداقل 7 کاراکتر وارد کنید.";
  }

  if (!emailRegex.test(contact.email.trim())) {
    newErrors.email = "لطفا ایمیل معتبر وارد کنید.";
  }

  if (!contact.job.trim()) {
    newErrors.job = "لطفا شغل را وارد کنید.";
  }

  if (!phoneRegex.test(contact.phone.trim())) {
    newErrors.phone = "لطفا شماره معتبر وارد کنید.";
  }

  return newErrors;
};

const emptyContact = {
  id: "",
  name: "",
  email: "",
  job: "",
  phone: "",
};

export { inputs, validation, emptyContact };

import * as Yup from "yup";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ValidationErrors {
  [key: string]: string;
}

const ValidationContactForm = async (
  data: ContactFormData,
): Promise<ValidationErrors> => {
  const ValidationSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().required("Email is required").email("Invalid email"),
    subject: Yup.string().required("Subject is required"),
    message: Yup.string().required("Message is required"),
  });

  try {
    await ValidationSchema.validate(data, { abortEarly: false });
    return {};
  } catch (error) {
    const newErr: ValidationErrors = {};
    if (error instanceof Yup.ValidationError) {
      error.inner.forEach((err) => {
        if (err.path) {
          newErr[err.path] = err.message;
        }
      });
    }
    return newErr;
  }
};

export default ValidationContactForm;

// features/contact/contactService.ts
import { api } from "./../api/api";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export const submitContactForm = async (data: ContactFormData) => {
  console.log("Submitting contact form with data:", data);
  const response = await api.post("/protfolio/contacts", data);
  // const response = "going to send data to api";
  console.log("Received response from API:", response);
  return response;
};

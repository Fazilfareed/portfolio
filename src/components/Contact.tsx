import React, { ChangeEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Github,
  Linkedin,
} from "lucide-react";
import validationContactForm from "../../utils/validationContactForm";
import { submitContactForm } from "../../services/ContactServices";

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    console.log("checking validation");
    const validatedformError = await validationContactForm(formData);
    console.log("validation success")
    
    if (Object.keys(validatedformError).length > 0) {
      console.log(validatedformError);
      setErrors(validatedformError);
      // showToast("Please fix the errors in the form", "error");
      return;
    }
    try {
      const res = await submitContactForm(formData);
    } catch (err) {}
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Reset after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  // Handle form input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    //only works for input fields, need to add(added) textarea separately(HTMLTextAreaElement)
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const CONTACT_INFO = [
    {
      icon: Mail,
      label: "Email",
      value: "fazilfrd9@gmail.com",
      href: "mailto:fazilfrd9@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+94 72 975 5982",
      href: "tel:+94729755982",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Badulla, Sri Lanka",
      href: null,
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "Within 24 hours",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary mb-4">
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-violet">
              Connect
            </span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Whether you have a question, a project proposal, or just want to say
            hi, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            {CONTACT_INFO.map((info, index) => {
              const Icon = info.icon;
              const CardContent = (
                <motion.div
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-bg-card border border-border hover:border-accent-cyan/50 hover:shadow-glow transition-all group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full bg-bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-accent-cyan/10">
                    <Icon
                      className="text-text-secondary group-hover:text-accent-cyan transition-colors"
                      size={24}
                    />
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary mb-1">
                      {info.label}
                    </div>
                    <div className="font-medium text-text-primary group-hover:text-accent-cyan transition-colors">
                      {info.value}
                    </div>
                  </div>
                </motion.div>
              );

              return info.href ? (
                <a key={index} href={info.href} className="block">
                  {CardContent}
                </a>
              ) : (
                <div key={index}>{CardContent}</div>
              );
            })}

            {/* Social Links */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.5,
              }}
              className="flex gap-4 pt-6"
            >
              {[
                {
                  icon: Github,
                  href: "https://github.com/Fazilfareed",
                },
                {
                  icon: Linkedin,
                  href: "https://linkedin.com/in/mohomad-fazil",
                },
              ].map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-accent-cyan hover:border-accent-cyan hover:shadow-glow transition-all hover:-translate-y-1"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-bg-card/50 backdrop-blur-xl border border-border shadow-2xl relative overflow-hidden"
            >
              {/* Decorative background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-violet/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-all text-text-primary"
                      placeholder="Fazil Fareed"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-all text-text-primary"
                      placeholder="Fazil@example.com"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-text-secondary"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-all text-text-primary appearance-none"
                  >
                    <option value="">Select a subject</option>

                    <option value="Collaboration">Collaboration</option>

                    <option value="Internship Opportunity">
                      Internship Opportunity
                    </option>

                    <option value="Research">Research</option>

                    <option value="General">General</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-all text-text-primary resize-none"
                    placeholder="Your message here..."
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${submitted ? "bg-green-500/20 text-green-500 border border-green-500/50" : "bg-accent-cyan text-bg-primary hover:shadow-[0_0_20px_var(--accent-cyan)] hover:-translate-y-1"}`}
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-bg-primary border-t-transparent rounded-full animate-spin" />
                  ) : submitted ? (
                    "Message Sent Successfully!"
                  ) : (
                    <>
                      Send Message
                      <Send size={20} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React, { ChangeEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import validationContactForm from '../../utils/validationContactForm';
import { submitContactForm } from '../../services/ContactServices';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setStatusMessage('');

    const validatedFormErrors = await validationContactForm(formData);
    if (Object.keys(validatedFormErrors).length > 0) {
      setErrors(validatedFormErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await submitContactForm(formData);
      setStatus('success');
      setStatusMessage("Thanks for reaching out! I'll respond within 24 hours.");
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setStatusMessage(
        `Could not reach the mail server right now. Please email me directly at ${PROFILE.email}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
    },
    {
      icon: MapPin,
      label: 'Address',
      value: PROFILE.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's Work Together"
          description="Open to software engineering internships, AI/ML research collaborations, and full-stack product builds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            {contactMethods.map((item, idx) => {
              const Icon = item.icon;
              const inner = (
                <SpotlightCard delay={idx * 0.06} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-subtle border border-accent-primary/25 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-accent-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-text-muted">
                        {item.label}
                      </div>
                      <div className="text-sm font-medium text-text-primary mt-0.5 break-words">
                        {item.value}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {inner}
                </a>
              ) : (
                <div key={item.label}>{inner}</div>
              );
            })}

            <SpotlightCard delay={0.18} className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-secondary">
                  Connect on socials
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-9 h-9 rounded-lg bg-bg-secondary border border-border flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-colors"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-lg bg-bg-secondary border border-border flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-colors"
                  >
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard delay={0.1} className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-medium text-text-secondary"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-sm text-text-primary focus:outline-none focus:border-accent-primary transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="Internship Opportunity">
                      Internship Opportunity
                    </option>
                    <option value="Research">Research Collaboration</option>
                    <option value="Collaboration">Project / Engineering</option>
                    <option value="General">General Inquiry</option>
                  </select>
                  {errors.subject && (
                    <p className="text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                {status !== 'idle' && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                      status === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    )}
                    <span>{statusMessage}</span>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-accent-primary/20 hover:opacity-95 disabled:opacity-60 transition-opacity"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <Send size={15} />
                    </>
                  )}
                </motion.button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

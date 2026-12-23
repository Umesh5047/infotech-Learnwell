import React, { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ContactPage() {
  const { addContactMessage, contactMessages } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Course Recommendations');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include at least 10 characters in your message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    addContactMessage({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 animate-fade-up">
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-medium text-blue-700 mb-2">Contact Us</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
          How can we help?
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Reach out with questions about courses, certificates, team licensing, or technical issues.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto mb-3" aria-hidden="true" />
              <h2 className="text-xl font-bold text-slate-900 mb-2">Message received</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                Thank you for reaching out. Your message has been saved locally in this demo, and our support team typically responds within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Rivera"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.name ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.email ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:border-blue-700 focus:outline-none"
                >
                  <option>Course Recommendations</option>
                  <option>Quizzes & Certificates</option>
                  <option>Account & Progress</option>
                  <option>Teams & Organizations</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are trying to accomplish or any issue you ran into..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                    errors.message ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h2 className="text-base font-semibold text-slate-900">Support details</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">Email</p>
                  <p className="text-slate-600">support@learnwell.edu</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">Support hours</p>
                  <p className="text-slate-600">Monday – Friday, 9:00 AM – 6:00 PM PT</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">Office</p>
                  <p className="text-slate-600">420 Pine Street, Suite 310, Seattle, WA</p>
                </div>
              </div>
            </div>
          </div>

          {contactMessages.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                Your recent messages ({contactMessages.length})
              </h2>
              <ul className="space-y-3 divide-y divide-slate-100">
                {contactMessages.slice(0, 3).map((m) => (
                  <li key={m.id} className="pt-3 first:pt-0 text-xs">
                    <p className="font-medium text-slate-900">{m.topic}</p>
                    <p className="text-slate-600 line-clamp-2 mt-0.5">{m.message}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

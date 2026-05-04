import { useState, useEffect } from 'react';
import { ArrowLeft, Mail, User, MessageSquare, Send, CheckCircle } from 'lucide-react';

interface ContactUsProps {
  onBack: () => void;
}

export function ContactUs({ onBack }: ContactUsProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // In a real implementation, this would:
    // 1. Send to admin dashboard
    // 2. Send email to aspire-for-more admin email
    // 3. Send confirmation email to user

    console.log('Contact form submitted:', formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="pb-20 bg-gray-50 relative min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 text-center max-w-md w-full shadow-lg">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for reaching out. Our team will review your message and respond within 24-48 hours.
          </p>
          <button
            onClick={onBack}
            className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold"
          >
            Back to Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 bg-gray-50 relative min-h-screen">
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 border-b border-gray-100">
        <div className="px-4 py-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
        <div className="px-4 pb-4">
          <h1 className="text-2xl font-bold mb-2">Contact Us</h1>
          <p className="text-sm text-gray-600">
            Have a question or need support? Send us a message and we'll get back to you soon.
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h2 className="font-semibold mb-4">Get in Touch</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#330E0B] mt-0.5" />
            <div>
              <p className="font-medium text-sm">Email</p>
              <a href="mailto:hello@aspire-for-more.com" className="text-sm text-[#330E0B] hover:underline">
                hello@aspire-for-more.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-[#330E0B] mt-0.5" />
            <div>
              <p className="font-medium text-sm">Response Time</p>
              <p className="text-sm text-gray-600">We typically respond within 24-48 hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white px-4 py-5 relative z-10">
        <h2 className="font-semibold mb-4">Send a Message</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Your Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#330E0B]"
                placeholder="Enter your name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#330E0B]"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium mb-2">
              Subject *
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#330E0B]"
            >
              <option value="">Select a subject</option>
              <option value="general">General Inquiry</option>
              <option value="membership">Membership Question</option>
              <option value="events">Event Information</option>
              <option value="directory">Directory Listing</option>
              <option value="technical">Technical Support</option>
              <option value="feedback">Feedback & Suggestions</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#330E0B] resize-none"
              placeholder="Tell us how we can help..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#4a1410] transition-colors"
          >
            <Send className="w-5 h-5" />
            Send Message
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          By submitting this form, you agree that our team may contact you regarding your inquiry.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="bg-white px-4 py-5 relative z-10 mt-2">
        <h2 className="font-semibold mb-4">Quick Help</h2>
        <div className="space-y-3">
          <div className="bg-[#faf7f7] rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-1">Membership Questions?</h3>
            <p className="text-xs text-gray-600">
              Visit our Profile section to manage your membership settings and benefits.
            </p>
          </div>
          <div className="bg-[#faf7f7] rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-1">Event Inquiries?</h3>
            <p className="text-xs text-gray-600">
              Check the Community tab for upcoming events and detailed information.
            </p>
          </div>
          <div className="bg-[#faf7f7] rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-1">Business Directory?</h3>
            <p className="text-xs text-gray-600">
              To add your business to our directory, please use the contact form above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

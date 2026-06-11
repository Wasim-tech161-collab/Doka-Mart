import React, { useState } from "react";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";

const ContactPage = () => {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        // Replace with your ID
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("SUCCESS");
        form.reset();
      } else {
        setStatus("ERROR");
      }
    } catch {
      setStatus("ERROR");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white p-6 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Get in Touch</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-[#0d0d10] p-8 rounded-3xl border border-[#1a1a1f]">
              <h2 className="text-xl font-semibold mb-6 text-orange-500">
                Our Details
              </h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-gray-300">
                  <MapPin className="w-5 h-5 text-orange-500" /> Masangalli,
                  Kathmandu, Nepal
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                  <Phone className="w-5 h-5 text-orange-500" /> +977 1-4240000
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                  <Mail className="w-5 h-5 text-orange-500" />{" "}
                  hello@dokomart.com
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#0d0d10] p-8 rounded-3xl border border-[#1a1a1f] space-y-4"
          >
            <h2 className="text-xl font-semibold mb-4">Send a Message</h2>

            <input
              required
              name="name"
              placeholder="Full Name"
              className="w-full bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500"
            />
            <input
              required
              name="email"
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500"
            />

            <select
              name="subject"
              className="w-full bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500 text-gray-400"
            >
              <option value="general">General Inquiry</option>
              <option value="order">Order Status</option>
              <option value="refund">Returns & Refunds</option>
              <option value="delivery">Shipping & Delivery</option>
              <option value="feedback">Website Feedback</option>
            </select>

            <textarea
              required
              name="message"
              placeholder="Your Message"
              rows="4"
              className="w-full bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500"
            />

            <button
              disabled={isSubmitting}
              className="w-full bg-orange-600 py-4 rounded-xl font-bold hover:bg-orange-500 transition flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" /> Sending...
                </>
              ) : (
                "Submit"
              )}
            </button>

            {status === "SUCCESS" && (
              <p className="text-green-500 text-center font-medium">
                Message sent successfully!
              </p>
            )}
            {status === "ERROR" && (
              <p className="text-red-500 text-center font-medium">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

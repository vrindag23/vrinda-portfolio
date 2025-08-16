import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        alert("Message sent successfully!");
        form.current.reset();
        setLoading(false);
      })
      .catch((error) => {
        console.log("EmailJS error:", error);
        alert("Failed to send message. Try again!");
        setLoading(false);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-xl mx-auto my-16 p-8 rounded-2xl 
                 bg-white/10 backdrop-blur-3xl shadow-xl
                 border border-white/20 text-center text-text"
    >
      <h2 className="text-3xl font-bold text-primary mb-2">Contact Me</h2>
      <p className="text-textSecondary mb-8">
        Have a question or want to work together? Send me a message!
      </p>

      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6">
        {/* Name */}
        <div className="relative">
          <input
            type="text"
            name="user_name"
            required
            placeholder=" "
            className="peer w-full p-4 rounded-xl border border-white/30 bg-white/20 text-text placeholder-transparent backdrop-blur-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
          />
          <label className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary bg-white/10 px-1">
            Name
          </label>
        </div>

        {/* Email */}
        <div className="relative">
          <input
            type="email"
            name="user_email"
            required
            placeholder=" "
            className="peer w-full p-4 rounded-xl border border-white/30 bg-white/20 text-text placeholder-transparent backdrop-blur-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
          />
          <label className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary bg-white/10 px-1">
            Email
          </label>
        </div>

        {/* Message */}
        <div className="relative">
          <textarea
            name="message"
            required
            placeholder=" "
            rows="5"
            className="peer w-full p-4 rounded-xl border border-white/30 bg-white/20 text-text placeholder-transparent backdrop-blur-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 resize-none"
          />
          <label className="absolute left-4 top-4 text-textSecondary transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary bg-white/10 px-1">
            Message
          </label>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full py-3 rounded-xl font-semibold text-navbar transition-all duration-300 ${
            loading
              ? "bg-primary/60 cursor-not-allowed"
              : "bg-gradient-to-r from-primary to-hover hover:shadow-lg hover:shadow-primary/40"
          }`}
        >
          {loading ? "Sending..." : "Send Message"}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default Contact;

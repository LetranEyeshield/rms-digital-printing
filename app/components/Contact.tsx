"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "@/app/lib/axios";

interface BuyerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<BuyerInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await api.post("/contact", formData);

      if (res.status === 200) {
        setStatus("✅ Message sent successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      } else if (res.status === 400 && res.data.errors) {
        // Show Zod validation errors
        const messages = res.data.errors
          .map((err: any) => `${err.path.join(".")}: ${err.message}`)
          .join(", ");
        setStatus("⚠️ Validation error: " + messages);
      } else {
        setStatus("❌ Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("API request failed:", err);
      setStatus("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-section">
      <div className="row">
        <form
          onSubmit={handleSubmit}
          className="contact-form rounded"
        >
          <h2 className="text-4xl  poppins-bold text-center">Contact Us</h2>

          <div className="name-fields">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              className="w-full border rounded text-black bg-white"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              className="w-full border rounded text-black bg-white"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded text-black bg-white"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="w-full border rounded text-black bg-white"
            value={formData.phone || ""}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows={4}
            className="w-full border rounded text-black bg-white"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={`rounded text-white ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-500"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p
              className={`text-sm ${
                status.startsWith("✅")
                  ? "text-green-400"
                  : status.startsWith("⚠️")
                    ? "text-yellow-400"
                    : "text-red-400"
              }`}
            >
              {status}
            </p>
          )}
        </form>

        {/* Contact icons */}
        <div className="contact-icons text-white">
          <Link
            href="https://web.facebook.com/profile.php?id=100064256584472"
            target="_blank"
            className="fb-link"
          >
            <i className="fab fa-facebook-f"></i> Facebook
          </Link>
          <Link
            href="tel:+639959341631"
            target="_blank"
            className="mobile-link"
          >
            <i className="fas fa-phone"></i> +639959341631
          </Link>
          <Link
            href="https://maps.app.goo.gl/ipj1kwjXmZdd5YT88"
            target="_blank"
            className="gmap-link"
          >
            <i className="fas fa-map-marker-alt"></i> Brgy. Inamotan, Manaoag,
            Pangasinan, Philippines
          </Link>
          <Link
            href="mailto:rmmugprinting@gmail.com"
            target="_blank"
            className="gmail-link"
          >
            <i className="fas fa-envelope"></i> rmmugprinting@gmail.com
          </Link>
        </div>
      </div>
    </div>
  );
}

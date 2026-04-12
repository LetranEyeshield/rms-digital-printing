"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/app/lib/axios";
import toast from "react-hot-toast";
// import Banner from "../components/Banner";

interface BuyerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}

export default function ContactForm() {
  // useEffect(() => {
  //   const section = document.getElementById("contact-h2");
  //   if (section) {
  //     section.scrollIntoView({
  //       behavior: "smooth",
  //     });
  //   }
  // }, []);

  const [formData, setFormData] = useState<BuyerInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/contact", formData);

      toast.success("Message sent successfully!", {
        duration: 3000,
        style: {
          padding: "12px 20px",
          borderRadius: "8px",
          textAlign: "center",
        },
      });

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err: any) {
      console.error("API request failed:", err);

      // ✅ Handle Zod validation errors
      if (err.response?.status === 400 && err.response.data?.errors) {
        const errors = err.response.data.errors;

        errors.forEach((error: any) => {
          //toast.error(`${error.path.join(".")}: ${error.message}`);
          toast.error(`${error.message}`, {
            duration: 5000,
            style: {
              padding: "12px 20px",
              borderRadius: "8px",
              textAlign: "center",
            },
          });
        });

        return;
      }

      // ❌ Other errors
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* <Banner /> */}
      <div className="contact-page">
        <div className="row">
          <form onSubmit={handleSubmit} className="contact-form rounded">
            <h2 id="contact-h2" className="text-4xl  poppins-bold text-center">
              Contact Us
            </h2>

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
                  : "bg-blue-600 hover:bg-blue-500 hover:cursor-pointer"
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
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
    </>
  );
}

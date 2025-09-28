import React from "react";
import Footer from "./shared/Footer";
import Navbar from "./shared/Navbar";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 flex flex-col">
      <main className="flex-grow max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="text-gray-700 mb-2">
          We'd love to hear from you! If you have any questions, suggestions, or
          feedback, feel free to reach out.
        </p>
        <p className="text-gray-700">
          📧 Email:{" "}
          <a
            href="mailto:support@jobportal.com"
            className="text-blue-600 hover:underline"
          >
            support@jobportal.com
          </a>
        </p>
        <p className="text-gray-700 mt-2">
          📍 Address: Job Portal Pvt. Ltd, New Delhi, India
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;

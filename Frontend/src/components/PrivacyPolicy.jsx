import React from "react";
import Footer from "./shared/Footer";   // adjust path if needed

const PrivacyPolicy = () => {
  return (
    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-gray-600 mb-4">
          At JobPortal, your privacy is very important to us. This policy explains how we collect, use, and protect your personal information.
        </p>
        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>We only collect necessary information such as name, email, and resume.</li>
          <li>Your data is not shared with third parties without your consent.</li>
          <li>We use cookies to improve your browsing experience.</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

import React from "react";
import Footer from "./shared/Footer";  // adjust the path if needed

const TermsConditions = () => {
  return (
    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
        <p className="text-gray-600 mb-4">
          By using JobPortal, you agree to the following terms and conditions:
        </p>
        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>Users must provide accurate information while registering.</li>
          <li>Recruiters are responsible for the accuracy of job postings.</li>
          <li>JobPortal is not liable for any external job offers or scams.</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default TermsConditions;

import React from "react";
import Footer from "./shared/Footer";  // adjust path if needed

const Faq = () => {
  return (
    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">1. How do I apply for jobs?</h2>
            <p className="text-gray-600">
              Simply sign up, complete your profile, and browse jobs. You can apply directly from the job details page.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">2. How can recruiters post jobs?</h2>
            <p className="text-gray-600">
              Recruiters can create an account, choose a plan, and post job openings from their dashboard.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">3. Is JobPortal free?</h2>
            <p className="text-gray-600">
              Yes, students can apply for jobs for free. Recruiters may choose paid plans for more features.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Faq;

import React from "react";
import Footer from "./shared/Footer";

const About = () => {
  return (
    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="text-gray-700 leading-relaxed">
          Welcome to our Job Portal! Our mission is to connect job seekers with
          top employers and provide a smooth hiring process. Whether you are an
          experienced professional or just starting your career, we aim to help
          you find the right opportunity.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default About;

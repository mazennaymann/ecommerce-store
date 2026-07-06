"use client";

import React from "react";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4 animate-fadeIn">
      <h1 className="text-sm font-bold tracking-[3px] uppercase mb-8 text-center">Contact Us</h1>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-xs">
        
        <div className="flex flex-col gap-2">
          <label className="font-bold tracking-wider uppercase text-neutral-700">Name</label>
          <input type="text" className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors duration-300" placeholder="Your name" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold tracking-wider uppercase text-neutral-700">Email *</label>
          <input type="email" required className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors duration-300" placeholder="Your email address" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold tracking-wider uppercase text-neutral-700">Phone</label>
          <input type="tel" className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors duration-300" placeholder="Your phone number" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold tracking-wider uppercase text-neutral-700">Comment</label>
          <textarea rows={4} className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors duration-300 resize-none" placeholder="Write your message here..."></textarea>
        </div>

        <button type="submit" className="w-full bg-black text-white p-3 font-bold tracking-[2px] uppercase mt-2 hover:bg-neutral-800 transition-colors duration-300">
          Submit
        </button>

      </form>
    </div>
  );
}
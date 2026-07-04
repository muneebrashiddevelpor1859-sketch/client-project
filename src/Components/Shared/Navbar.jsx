import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("gymUser", JSON.stringify(formData));
    alert("Welcome to GYM PRO! Your details saved.");
    setIsModalOpen(false);
    setFormData({ name: "", email: "" });
  };

  const navLinks = [
    { name: "Home", url: "/" },
    { name: "Programs", url: "/About" },
    { name: "Trainers", url: "/Services" },
  ];

  return (
    <>
      {/* Header with Glassmorphism */}
      <header className="fixed w-full z-50 bg-[#050505]/50 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
          {/* LOGO */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-black shadow-[0_0_20px_rgba(236,72,153,0.3)]">
              G
            </div>
            <span className="text-2xl font-black text-white italic tracking-tighter">
              GYM<span className="text-pink-500">PRO</span>
            </span>
          </a>

          {/* NAV LINKS */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.url}
                className="text-[10px] font-black text-white/50 hover:text-white uppercase tracking-[0.25em] transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* JOIN BUTTON */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-3 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-white hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Join Now
          </button>
        </div>
      </header>

      {/* MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md px-6"
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={handleSave}
              className="bg-[#050505] p-10 rounded-[2rem] border border-white/10 shadow-[0_0_50px_rgba(236,72,153,0.2)] w-full max-w-sm"
            >
              <h2 className="text-white text-2xl font-black mb-8 italic text-center">
                JOIN THE <span className="text-pink-500">ELITE</span>
              </h2>
              
              <input
                required
                placeholder="FULL NAME"
                className="w-full bg-white/5 p-4 mb-4 rounded-2xl text-white border border-white/10 focus:border-pink-500 outline-none transition-colors"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                required
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-white/5 p-4 mb-8 rounded-2xl text-white border border-white/10 focus:border-pink-500 outline-none transition-colors"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              
              <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-black py-4 rounded-2xl hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(236,72,153,0.4)]">
                SUBMIT DATA
              </button>
              
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-full mt-6 text-gray-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
              >
                Cancel
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;

import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Powerlifter",
    quote: "The facility and the training protocols are elite. This is not just a gym; it's a temple for performance.",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSilBu3j68QFygflrCC9bV9Ly2fRM6a5MYYTyDURQm_0g&s=10"
  },
  {
    name: "Sarah Jenkins",
    role: "CrossFit Athlete",
    quote: "I've trained everywhere, but the community and the tech-driven equipment here are absolutely unmatched.",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTez872fOd4YqfehKacfoXdi2BeF5_W6SR5zRfCphSz5SZvRd5tsH1-Tpwp&s=10"
  }
];

function Testimonials() {
  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-red-600 font-bold tracking-[0.3em] uppercase text-sm mb-4">Real Results</h2>
          <h1 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter">Athletes Speak</h1>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              className="relative group h-[450px] rounded-[2rem] overflow-hidden border border-zinc-800"
            >
              {/* High-Impact Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.bgImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

              {/* Content Layer */}
              <div className="absolute bottom-0 left-0 p-10">
                <p className="text-zinc-200 text-xl font-light italic mb-6 leading-snug">
                  "{item.quote}"
                </p>
                <div className="border-l-4 border-red-600 pl-4">
                  <h3 className="font-bold text-2xl tracking-wide">{item.name}</h3>
                  <p className="text-red-500 font-bold uppercase text-sm tracking-widest">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
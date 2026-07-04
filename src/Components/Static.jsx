import React from 'react';
import { motion } from 'framer-motion';

const gridItems = [
  { title: "POWER", span: "md:col-span-2 md:row-span-2", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200" },
  { title: "CORE", span: "md:col-span-1 md:row-span-1", img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=600" },
  { title: "RECOVERY", span: "md:col-span-1 md:row-span-2", img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?q=80&w=600" },
  { title: "NUTRITION", span: "md:col-span-1 md:row-span-1", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600" },
];

function NewLayout() {
  return (
    <section className="bg-[#050505] py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-pink-500 font-bold uppercase tracking-[0.3em]">Signature Programs</h2>
          <h1 className="text-7xl font-black text-white italic tracking-tighter">ELITE MODULES</h1>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {gridItems.map((item, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden rounded-[2rem] group ${item.span} h-[300px] md:h-auto`}
              whileHover={{ scale: 0.98 }}
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-pink-500/20 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-4xl font-black text-white italic tracking-tighter">{item.title}</h3>
                <div className="w-8 h-1 bg-pink-500 mt-2" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default NewLayout;
import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

function Footer() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(event) {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  }

  return (
    <footer 
      onMouseMove={handleMouseMove}
      className="relative bg-[#050505] py-20 border-t border-white/5 overflow-hidden group"
    >
      {/* Neon Pink Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(236, 72, 153, 0.08), transparent 80%)
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-16">
          <div className="space-y-4">
            <h2 className="text-8xl font-black italic tracking-tighter text-white">
              GYM<span className="text-pink-500">PRO</span>
            </h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Performance Architecture</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            {['Services', 'Company', 'Legal'].map((group) => (
              <div key={group} className="space-y-6">
                <h4 className="text-white font-black text-xs uppercase tracking-[0.3em]">{group}</h4>
                <ul className="space-y-4">
                  {['Train', 'Fuel', 'Recover', 'Elite'].map((link) => (
                    <li key={link}>
                      <motion.a
                        whileHover={{ x: 10, color: "#ec4899" }}
                        className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em] cursor-pointer transition-colors"
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[9px] text-gray-600 font-black uppercase tracking-[0.4em]">© 2026 GYM PRO // ELITE SYSTEMS</div>
          
          <div className="flex gap-4">
            {['IG', 'X', 'YT'].map((s) => (
              <motion.button
                key={s}
                whileHover={{ scale: 1.1, backgroundColor: "#ec4899", borderColor: "#ec4899", color: "#fff" }}
                className="w-12 h-12 rounded-full border border-white/10 text-[10px] font-black text-white transition-all uppercase"
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
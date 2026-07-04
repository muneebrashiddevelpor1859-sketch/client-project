// import React from 'react';
// import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
// import { useRef, useEffect } from 'react';

// function CounterItem({ target, label, color }) {
//   const nodeRef = useRef(null);
//   const isInView = useInView(nodeRef, { once: true, amount: 0.5 });
//   const count = useMotionValue(0);
//   const rounded = useTransform(count, (latest) => Math.floor(latest));

//   useEffect(() => {
//     if (isInView) {
//       const animation = animate(0, target, {
//         duration: 1.2,
//         ease: "circOut",
//         onUpdate: (latest) => count.set(latest)
//       });
//       return () => animation.stop();
//     }
//   }, [isInView, target, count]);

//   return (
//     <motion.div 
//       ref={nodeRef}
//       whileHover={{ y: -8, scale: 1.02 }}
//       className="relative p-[1px] rounded-[2rem] bg-white/5 hover:bg-white/10 transition-colors duration-500 overflow-hidden group"
//     >
//       {/* Inner Glow Effect */}
//       <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700`} />
      
//       <div className="bg-[#050505] p-10 rounded-[2rem] flex flex-col items-center justify-center relative z-10">
//         <motion.h2 className={`text-6xl font-black italic bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500`}>
//           <motion.span>{rounded}</motion.span>
//           {target < 100 ? "+" : "K+"}
//         </motion.h2>
        
//         <div className="w-12 h-[2px] bg-white/10 my-6 group-hover:bg-yellow-500 transition-colors duration-500" />
        
//         <p className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-500 group-hover:text-white transition-colors duration-300">
//           {label}
//         </p>
//       </div>
//     </motion.div>
//   );
// }

// function StatsSection() {
//   return (
//     <section className="bg-[#050505] py-32 px-6">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <CounterItem target={6.7} label="Active Users" color="from-yellow-400 to-orange-600" />
//         <CounterItem target={400} label="Subscribers" color="from-blue-400 to-cyan-600" />
//         <CounterItem target={230} label="Projects" color="from-purple-400 to-pink-600" />
//         <CounterItem target={20} label="Awards" color="from-emerald-400 to-green-600" />
//       </div>
//     </section>
//   );
// }

// export default StatsSection;




import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

function CounterItem({ target, label, color }) {
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    if (isInView) {
      const animation = animate(0, target, {
        duration: 2,
        ease: "circOut",
        onUpdate: (latest) => count.set(latest)
      });
      return () => animation.stop();
    }
  }, [isInView, target, count]);

  return (
    <motion.div 
      ref={nodeRef}
      whileHover={{ y: -8, scale: 1.02 }}
      // Yahan humne group-hover ke sath shadow ka glow add kiya hai
      className="relative p-[1px] rounded-[2rem] bg-white/5 hover:bg-white/10 transition-all duration-500 overflow-hidden group shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
    >
      {/* Dynamic Glow Shadow Effect based on color prop */}
      {/* CSS class mein custom shadow effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-700`} />
      
      {/* Card Container with Glow Border effect */}
      <div className="bg-[#050505] p-10 rounded-[2rem] flex flex-col items-center justify-center relative z-10 border border-white/5 group-hover:border-white/20 transition-colors">
        <motion.h2 className="text-5xl font-black italic text-white">
          <motion.span>{rounded}</motion.span>
          <span className="text-pink-500">{target > 100 ? "K+" : "+"}</span>
        </motion.h2>
        
        <div className="w-12 h-[2px] bg-white/10 my-6 group-hover:bg-pink-500 transition-colors duration-500" />
        
        <p className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-500 group-hover:text-white transition-colors duration-300">
          {label}
        </p>
      </div>
    </motion.div>
  );
}

function StatsSection() {
  return (
    <section className="bg-[#050505] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CounterItem target={12} label="Expert Trainers" color="from-pink-400 to-purple-600" />
        <CounterItem target={500} label="Happy Members" color="from-blue-400 to-cyan-600" />
        <CounterItem target={24} label="Hours Open" color="from-purple-400 to-pink-600" />
        <CounterItem target={15} label="Global Awards" color="from-emerald-400 to-green-600" />
      </div>
    </section>
  );
}

export default StatsSection;
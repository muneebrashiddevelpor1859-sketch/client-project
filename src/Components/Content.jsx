// import React from 'react';
// import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

// const programs = [
//   { title: "Power Lifting", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800" },
//   { title: "HIIT Cardio", img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=800" },
//   { title: "Yoga & Flow", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800" },
//   { title: "Pro Coaching", img: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800" },
//   { title: "Crossfit", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800" },
//   { title: "Muscle Rehab", img: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?q=80&w=800" }
// ];

// function Card({ title, img }) {
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const rotateX = useSpring(0, { stiffness: 100, damping: 20 });
//   const rotateY = useSpring(0, { stiffness: 100, damping: 20 });

//   function handleMouseMove({ currentTarget, clientX, clientY }) {
//     const { left, top, width, height } = currentTarget.getBoundingClientRect();
//     const x = clientX - left;
//     const y = clientY - top;
    
//     mouseX.set(x);
//     mouseY.set(y);
    
//     // 3D Tilt Logic
//     rotateX.set((y - height / 2) / 10);
//     rotateY.set((width / 2 - x) / 10);
//   }

//   return (
//     <motion.div
//       onMouseMove={handleMouseMove}
//       onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
//       style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
//       className="group relative h-[380px] w-full rounded-[2.5rem] border border-white/10 bg-[#0d0d0d] p-1 shadow-2xl cursor-pointer"
//     >
//       {/* Glow Effect */}
//       <motion.div
//         className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-500 group-hover:opacity-100"
//         style={{ background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(234, 179, 8, 0.2), transparent 80%)` }}
//       />
      
//       <div className="h-full w-full overflow-hidden rounded-[2.3rem] relative">
//         <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
//         <div className="absolute bottom-8 left-8">
//           <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">{title}</h3>
//           <div className="h-1 w-12 bg-yellow-500 mt-2 rounded-full" />
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// function Content() {
//   return (
//     <section className="bg-[#050505] py-32 px-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-20">
//           <h2 className="text-yellow-500 font-bold uppercase tracking-[0.3em] mb-4">Program Selection</h2>
//           <h1 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter">OUR EXPERTISE</h1>
//         </div>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {programs.map((p, i) => (
//             <Card key={i} title={p.title} img={p.img} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Content;






import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

// Parent container ke liye variants (staggered animation)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

// Har card ke liye animation
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const programs = [
  { title: "Power Lifting", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800" },
  { title: "HIIT Cardio", img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=800" },
  { title: "Yoga & Flow", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800" },
  { title: "Pro Coaching", img: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800" },
  { title: "Crossfit", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800" },
  { title: "Muscle Rehab", img: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?q=80&w=800" }
];

function Card({ title, img }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(0, { stiffness: 100, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 100, damping: 20 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
    rotateX.set((clientY - top - height / 2) / 10);
    rotateY.set((width / 2 - (clientX - left)) / 10);
  }

  return (
    <motion.div
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-[380px] w-full rounded-[2.5rem] border border-white/10 bg-[#050505] p-1 shadow-2xl cursor-pointer hover:shadow-[0_0_40px_rgba(236,72,153,0.2)] transition-shadow duration-500"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-500 group-hover:opacity-100"
        style={{ background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(236, 72, 153, 0.3), transparent 80%)` }}
      />
      
      <div className="h-full w-full overflow-hidden rounded-[2.3rem] relative">
        <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <div className="absolute bottom-8 left-8">
          <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">{title}</h3>
          <div className="h-1 w-12 bg-pink-500 mt-2 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
        </div>
      </div>
    </motion.div>
  );
}

function Content() {
  return (
    <section className="bg-[#050505] py-32 px-6">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-20">
          <motion.h2 variants={cardVariants} className="text-pink-500 font-bold uppercase tracking-[0.3em] mb-4">Program Selection</motion.h2>
          <motion.h1 variants={cardVariants} className="text-6xl md:text-8xl font-black text-white italic tracking-tighter">OUR EXPERTISE</motion.h1>
        </div>
        
        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <Card key={i} title={p.title} img={p.img} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Content;
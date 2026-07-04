import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const blogPosts = [
  { title: "Peak Performance", category: "Training", desc: "Unlock raw power with precision-based heavy lifting protocols.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800" },
  { title: "Metabolic Reset", category: "Nutrition", desc: "Scientific nutrition strategies to strip fat and build density.", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800" },
  { title: "Mental Edge", category: "Mindset", desc: "The psychological discipline required for physical domination.", img: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800" },
  { title: "Peak Focus", category: "Mindset", desc: "The psychological discipline required for physical domination.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjkgQyunMwRT4-yKqIGtnzIg410a505JBp88ZS_4H11Q&s=10" },
  { title: "Anatomical Mastery", category: "Science", desc: "Mastering biomechanics for flawless execution of every set.", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800" },
  { title: "The Elite Habit", category: "Lifestyle", desc: "Evolving your daily routine into a professional training cycle.", img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=800" }
];

function Card({ post }) {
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
    <motion.a
      variants={cardVariants}
      href="#"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-[420px] w-full rounded-[2.5rem] border border-white/10 bg-[#050505] p-1 shadow-2xl transition-all duration-300 hover:border-pink-500/50 block hover:shadow-[0_0_40px_rgba(236,72,153,0.2)]"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-500 group-hover:opacity-100"
        style={{ background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(236, 72, 153, 0.2), transparent 80%)` }}
      />
      
      <div className="h-full w-full overflow-hidden rounded-[2.3rem] relative">
        <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        <div className="absolute bottom-8 left-8 pr-4">
          <span className="text-pink-500 text-[10px] font-black uppercase tracking-[0.3em]">{post.category}</span>
          <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mt-2">{post.title}</h3>
          <p className="text-gray-400 text-xs mt-3 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">{post.desc}</p>
        </div>
      </div>
    </motion.a>
  );
}

function Blogs() {
  return (
    <section className="bg-[#050505] py-32 px-6">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-20 text-center md:text-left">
          <motion.h2 variants={cardVariants} className="text-pink-500 font-bold uppercase tracking-[0.3em] mb-4">The Knowledge Hub</motion.h2>
          <motion.h1 variants={cardVariants} className="text-6xl md:text-8xl font-black text-white italic tracking-tighter">ELITE INSIGHTS</motion.h1>
        </div>
        
        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <Card key={i} post={post} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Blogs;
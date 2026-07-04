


  // import React, { useState } from 'react'
  // import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion'

  // // Counter component jo numbers ko animate karega
  // function Counter({ value, direction = 1 }) {
  //   const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
    
  //   React.useEffect(() => {
  //     spring.set(value);
  //   }, [value, spring]);

  //   const display = useTransform(spring, (current) => Math.round(current));

  //   return <motion.span>{display}</motion.span>;
  // }

  // function Hero() {
  //   const [isModalOpen, setIsModalOpen] = useState(false)
  //   const [formData, setFormData] = useState({ name: '', email: '' })

  //   const handleSubmit = (e) => {
  //     e.preventDefault()
  //     const existingData = JSON.parse(localStorage.getItem('gymMembers') || '[]')
  //     existingData.push(formData)
  //     localStorage.setItem('gymMembers', JSON.stringify(existingData))
      
  //     alert('Successfully Joined!')
  //     setIsModalOpen(false)
  //     setFormData({ name: '', email: '' })
  //   }

  //   return (
  //     <section className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
  //       {/* Background and Grid */}
  //       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ff008055,transparent_45%),radial-gradient(circle_at_bottom_left,#7c3aed55,transparent_40%)]" />
  //       <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#ffffff15_1px,transparent_1px),linear-gradient(to_right,#ffffff15_1px,transparent_1px)] bg-[size:50px_50px]" />

  //       <div className="relative z-10 max-w-8xl mx-auto px-6 lg:px-10 py-24 grid lg:grid-cols-2  items-center">
  //         {/* LEFT */}
  //         <div>
  //           <motion.span initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="inline-block px-5 py-2 rounded-full border border-pink-500/50 bg-pink-500/10 text-pink-400 uppercase tracking-[5px] text-xs">
  //             Elite Fitness Club
  //           </motion.span>
            
  //           <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="mt-8 text-6xl lg:text-8xl font-black leading-none">
  //             <span className="bg-gradient-to-r from-white via-pink-300 to-purple-500 bg-clip-text text-transparent">WELCOME TO </span><br />
  //             <span className="text-white text-8xl">BODYBUILDER</span><br />
  //             <span className="text-pink-500 drop-shadow-[0_0_20px_#ff0080]"> WORLD</span>
  //           </motion.h1>

  //           <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}} className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
  //             Push beyond your limits with world-class equipment, elite trainers, and an atmosphere designed to unlock your strongest self.
  //           </motion.p>

  //           <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.6}} className="flex gap-5 mt-10">
  //             <button onClick={()=>setIsModalOpen(true)} className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 duration-300 font-bold shadow-[0_0_35px_#ff0080]">
  //               JOIN NOW
  //             </button>
              
  //           </motion.div>

  //           {/* Stats with Counters */}
  //           <div className="grid grid-cols-3 gap-5 mt-16">
  //             <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
  //               <h2 className="text-3xl font-black text-pink-500"><Counter value={12} />+</h2>
  //               <p className="text-gray-400 text-sm mt-2">Trainers</p>
  //             </div>
  //             <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
  //               <h2 className="text-3xl font-black text-pink-500"><Counter value={5000} />+</h2>
  //               <p className="text-gray-400 text-sm mt-2">Members</p>
  //             </div>
  //             <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
  //               <h2 className="text-3xl font-black text-pink-500">24/7</h2>
  //               <p className="text-gray-400 text-sm mt-2">Open</p>
  //             </div>
  //           </div>
  //         </div>

  //         {/* RIGHT */}
  //         <motion.div animate={{ y:[0,-20,0] }} transition={{ repeat:Infinity, duration:5 }} className="relative">
  //           <div className="absolute -inset-6 bg-pink-500 blur-[120px] opacity-30 rounded-full"></div>
  //           <div className="relative rounded-[40px] overflow-hidden border border-pink-500/20 bg-white/5 backdrop-blur-xl">
  //             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw00wQlYc1lGQlJ70KxGXWMQ4R-9BIK1P44otQbwBFUQ&s=10" className="w-full h-[700px] object-cover hover:scale-110 duration-700" alt="" />
  //           </div>
  //         </motion.div>
  //       </div>

  //       {/* Modal */}
  //       <AnimatePresence>
  //         {isModalOpen && (
  //           <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
  //             <motion.form initial={{scale:0.8}} animate={{scale:1}} exit={{scale:0.8}} onSubmit={handleSubmit} className="bg-[#111] p-8 rounded-3xl border border-white/10 w-full max-w-md">
  //               <h2 className="text-2xl font-bold mb-6">Join Elite Fitness</h2>
  //               <input type="text" placeholder="Name" required className="w-full p-3 mb-4 rounded-xl bg-white/5 border border-white/10 text-white" onChange={(e) => setFormData({...formData, name: e.target.value})} />
  //               <input type="email" placeholder="Email" required className="w-full p-3 mb-6 rounded-xl bg-white/5 border border-white/10 text-white" onChange={(e) => setFormData({...formData, email: e.target.value})} />
  //               <div className="flex gap-4">
  //                 <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-full border border-white/20">Cancel</button>
  //                 <button type="submit" className="flex-1 py-3 rounded-full bg-pink-500 font-bold">Submit</button>
  //               </div>
  //             </motion.form>
  //           </motion.div>
  //         )}
  //       </AnimatePresence>
  //     </section>
  //   )
  // }

  // export default Hero




  





  import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';

// Counter component
function Counter({ value }) {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  const display = useTransform(spring, (current) => Math.round(current));

  return <motion.span>{display}</motion.span>;
}

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingData = JSON.parse(localStorage.getItem('gymMembers') || '[]');
    existingData.push(formData);
    localStorage.setItem('gymMembers', JSON.stringify(existingData));
    
    alert('Successfully Joined!');
    setIsModalOpen(false);
    setFormData({ name: '', email: '' });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] text-white py-12">
      {/* Background and Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ff008055,transparent_45%),radial-gradient(circle_at_bottom_left,#7c3aed55,transparent_40%)]" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#ffffff15_1px,transparent_1px),linear-gradient(to_right,#ffffff15_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div className="text-center lg:text-left">
          <motion.span initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="inline-block px-5 py-2 rounded-full border border-pink-500/50 bg-pink-500/10 text-pink-400 uppercase tracking-[5px] text-xs">
            Elite Fitness Club
          </motion.span>
          
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="mt-8 text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9]">
            <span className="bg-gradient-to-r from-white via-pink-300 to-purple-500 bg-clip-text text-transparent">WELCOME TO </span><br />
            <span className="text-white">BODYBUILDER</span><br />
            <span className="text-pink-500 drop-shadow-[0_0_20px_#ff0080]"> WORLD</span>
          </motion.h1>

          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}} className="mt-8 text-gray-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-8">
            Push beyond your limits with world-class equipment, elite trainers, and an atmosphere designed to unlock your strongest self.
          </motion.p>

          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.6}} className="flex justify-center lg:justify-start gap-5 mt-10">
            <button onClick={()=>setIsModalOpen(true)} className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 duration-300 font-bold shadow-[0_0_35px_#ff0080]">
              JOIN NOW
            </button>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 md:gap-5 mt-16">
            {[ {v:12, l:'Trainers'}, {v:5000, l:'Members'}, {v:'24/7', l:'Open'} ].map((item, i) => (
              <div key={i} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <h2 className="text-xl md:text-3xl font-black text-pink-500">
                  {typeof item.v === 'number' ? <Counter value={item.v} /> : item.v}+
                </h2>
                <p className="text-gray-400 text-[10px] md:text-sm mt-2">{item.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div animate={{ y:[0,-20,0] }} transition={{ repeat:Infinity, duration:5 }} className="relative order-first lg:order-last">
          <div className="relative rounded-[40px] overflow-hidden border border-pink-500/20 bg-white/5 backdrop-blur-xl aspect-[3/4] lg:aspect-auto lg:h-[600px]">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw00wQlYc1lGQlJ70KxGXWMQ4R-9BIK1P44otQbwBFUQ&s=10" className="w-full h-full object-cover" alt="Gym" />
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <motion.form initial={{scale:0.8}} animate={{scale:1}} exit={{scale:0.8}} onSubmit={handleSubmit} className="bg-[#111] p-8 rounded-3xl border border-white/10 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-6">Join Elite Fitness</h2>
              <input type="text" placeholder="Name" required className="w-full p-3 mb-4 rounded-xl bg-white/5 border border-white/10 text-white" onChange={(e) => setFormData({...formData, name: e.target.value})} />
              <input type="email" placeholder="Email" required className="w-full p-3 mb-6 rounded-xl bg-white/5 border border-white/10 text-white" onChange={(e) => setFormData({...formData, email: e.target.value})} />
              <div className="flex gap-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-full border border-white/20">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-full bg-pink-500 font-bold">Submit</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
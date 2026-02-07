import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Globe } from 'lucide-react';

const instructors = [
  {
    name: 'Alex "Crow" V.',
    role: 'Lead Data Engineer',
    image: 'https://picsum.photos/400/500?random=10',
    bio: 'Ex-Google Cloud architect. Built the custom OCR engine that reads Brawl Stars fonts.'
  },
  {
    name: 'Sarah Thorne',
    role: 'Meta Analyst',
    image: 'https://picsum.photos/400/500?random=11',
    bio: 'Professional esports coach. Defines the tier lists based on statistical significance.'
  },
  {
    name: 'J. Chen',
    role: 'Backend Architect',
    image: 'https://picsum.photos/400/500?random=12',
    bio: 'Ensures the API processes 50 million requests per day with zero latency.'
  }
];

const Instructors: React.FC = () => {
  return (
    <section className="bg-white py-24 border-t-2 border-black" id="mentors">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end">
          <div>
             <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-4">
               The <span className="text-neon text-stroke-black">Dev Team</span>
             </h2>
             <div className="h-1 w-24 bg-black" />
          </div>
          <p className="font-mono text-sm uppercase tracking-widest mt-4 md:mt-0">
            Built by players, powered by data
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative h-[500px] border-2 border-black rounded-[2rem] overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <img 
                src={instructor.image} 
                alt={instructor.name}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <div className="overflow-hidden mb-2">
                   <h3 className="font-display text-3xl text-white uppercase translate-y-0 transition-transform">
                     {instructor.name}
                   </h3>
                </div>
                
                <p className="font-mono text-neon text-sm uppercase mb-4">
                  {instructor.role}
                </p>
                
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                    {instructor.bio}
                  </p>
                  <div className="flex gap-4 text-white">
                    <Linkedin size={20} className="hover:text-neon transition-colors" />
                    <Twitter size={20} className="hover:text-neon transition-colors" />
                    <Globe size={20} className="hover:text-neon transition-colors" />
                  </div>
                </div>
              </div>

              {/* Top Right Decoration */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center bg-black/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                 <div className="w-2 h-2 bg-neon rounded-full animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .text-stroke-black {
          -webkit-text-stroke: 1px black;
        }
      `}</style>
    </section>
  );
};

export default Instructors;
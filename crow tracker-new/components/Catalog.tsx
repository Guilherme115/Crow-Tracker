import React from 'react';
import { COURSES } from '../constants';
import { Clock, Tag, ArrowRight, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const Catalog: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="catalog">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <div className="h-[1px] bg-black flex-grow" />
          <h2 className="font-display text-4xl md:text-5xl uppercase text-black text-center mx-4">
            Analysis Suite
          </h2>
          <div className="h-[1px] bg-black flex-grow" />
        </div>

        <div className="flex flex-col gap-4">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative border-2 border-black rounded-[2rem] p-6 hover:bg-black hover:text-white transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Image Section with Mask */}
                <div className="w-full md:w-48 h-32 flex-shrink-0 overflow-hidden rounded-xl relative">
                  <div className="absolute inset-0 bg-neon opacity-0 group-hover:opacity-20 transition-opacity z-10 mix-blend-multiply" />
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>

                {/* Content */}
                <div className="flex-grow flex flex-col md:grid md:grid-cols-3 gap-6 items-center w-full">
                  
                  <div className="col-span-1 text-center md:text-left">
                    <div className="flex gap-2 justify-center md:justify-start mb-2">
                      {course.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-mono uppercase border border-black/20 group-hover:border-white/30 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-2xl uppercase leading-none">{course.title}</h3>
                  </div>

                  <div className="col-span-1">
                    <p className="text-sm font-medium text-gray-600 group-hover:text-gray-300 text-center md:text-left">
                      {course.description}
                    </p>
                  </div>

                  <div className="col-span-1 flex flex-col items-center md:items-end gap-2">
                    <div className="flex items-center gap-2 font-mono text-sm">
                      <Database size={14} />
                      <span>{course.duration}</span>
                    </div>
                    <div className="inline-block bg-neon text-black px-3 py-1 text-xs font-bold uppercase rounded-sm transform group-hover:-rotate-2 transition-transform">
                      {course.level}
                    </div>
                  </div>

                </div>

                {/* Action Arrow */}
                <div className="hidden md:flex w-12 h-12 rounded-full border border-black group-hover:border-white items-center justify-center group-hover:bg-neon group-hover:text-black transition-all">
                  <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;
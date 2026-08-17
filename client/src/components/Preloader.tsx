'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [stage, setStage] = useState<'preloader' | 'video' | 'done'>('preloader');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (stage === 'preloader') {
      const timer = setTimeout(() => setStage('video'), 1500);
      return () => clearTimeout(timer);
    }
    
    if (stage === 'video') {
      const timer = setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.pause(); // Pause video exactly as it starts sliding to ensure 60fps smooth slide
        }
        setStage('done');
      }, 6800);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="intro-master-container"
          className="fixed inset-0 z-[60] bg-[#0A192F] overflow-hidden"
          exit={{ y: "-100%", transition: { duration: 1.5, ease: 'easeInOut' } }}
        >
          {/* Stage 1: The Initial Text Preloader */}
          <AnimatePresence>
            {stage === 'preloader' && (
              <motion.div
                key="text-preloader"
                className="absolute inset-0 bg-[#0A192F] z-20 flex flex-col items-center justify-center"
                exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
              >
                <div className="flex flex-col items-center">
                  <motion.h1
                    className="text-[#F7F4EC] text-4xl md:text-5xl font-bold tracking-wider"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    Hire<span className="text-[#C6A057]">Grid</span>
                  </motion.h1>

                  <div className="w-48 h-[2px] bg-[#F7F4EC]/20 mt-4 overflow-hidden relative rounded-full">
                    <motion.div
                      className="absolute top-0 left-0 h-full bg-[#C6A057]"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.2, ease: 'easeInOut' }}
                    />
                  </div>

                  <motion.p
                    className="text-[#F7F4EC]/60 text-xs mt-2 tracking-widest uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    Connecting Talent
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stage 2: The Premium Intro Video Overlay */}
          {stage === 'video' && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A192F]">
              <video 
                ref={(el) => {
                  videoRef.current = el;
                  if (el) el.playbackRate = 1.45; // Speed up video 1.45x
                }}
                autoPlay 
                muted 
                playsInline 
                preload="auto"
                style={{ 
                  width: '90vw', 
                  maxWidth: '750px', // Reduced size so pixels remain crisp
                  height: 'auto', 
                  backgroundColor: 'black',
                  transform: 'translateZ(0)',
                  willChange: 'transform'
                }}
              >
                <source src="/intro.mp4" type="video/mp4" />
              </video>
              
              <p className="text-[#C6A057]/80 mt-8 tracking-[0.3em] text-xs font-bold uppercase">
                Experience Excellence
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

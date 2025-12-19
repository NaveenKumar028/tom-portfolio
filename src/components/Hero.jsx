import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="hero-section text-white d-flex align-items-center justify-content-center" id="home">
            <div className="container text-center">
                <motion.h1
                    className="display-2 fw-bold mb-3"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Hello, I'm <span className="gradient-text">Thamarai Nangai R</span>
                </motion.h1>
                <motion.h2
                    className="h2 mb-4 text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Human Resources
                </motion.h2>
                <motion.div
                    className="d-flex flex-column flex-md-row justify-content-center gap-3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                >
                    <a href="#experience" className="btn btn-primary btn-lg rounded-pill px-5 hover-scale w-100 w-md-auto">View Experience</a>
                    <a href="#contact" className="btn btn-outline-light btn-lg rounded-pill px-5 hover-scale w-100 w-md-auto">Contact Me</a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer bg-dark text-white py-4 mt-5">
            <div className="container text-center">
                <div className="mb-3">
                    <a href="#" className="text-white mx-3 fs-4 hover-scale"><FaGithub /></a>
                    <a href="#" className="text-white mx-3 fs-4 hover-scale"><FaLinkedin /></a>
                    <a href="#" className="text-white mx-3 fs-4 hover-scale"><FaTwitter /></a>
                </div>
                <p className="mb-0">&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

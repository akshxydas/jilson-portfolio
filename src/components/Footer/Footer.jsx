import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personal } from '../../data';
import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer section">
            <div className="container footer-container">
                <div className="footer-logo">
                    JSV<span>.</span>
                </div>

                <div className="footer-center">
                    <p>Built with <span className="heart">♥</span> using React & Vite</p>
                    <p className="copyright">© {year} Jilson Saji Varghese. All rights reserved.</p>
                </div>

                <div className="footer-socials">
                    <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                        <Github size={20} />
                    </a>
                    <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${personal.email}`} aria-label="Email">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

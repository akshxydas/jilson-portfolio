import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { personal } from '../../data';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Experience', to: 'experience' },
        { name: 'Contact', to: 'contact' },
    ];

    const closeMenu = () => setIsMobileMenuOpen(false);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container container">

                <div className="logo">
                    <Link to="hero" smooth={true} duration={500} offset={-80} onClick={closeMenu}>
                        JSV<span>.</span>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="nav-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            offset={-80}
                            spy={true}
                            activeClass="active"
                            className="nav-link"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Action Button Desktop */}
                <div className="nav-actions">
                    <a href={personal.cv} download="Jilson_Saji_CV.pdf" className="btn btn-primary">
                        Download CV
                    </a>
                </div>

                {/* Mobile Hamburger Icon */}
                <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        to={link.to}
                        smooth={true}
                        duration={500}
                        offset={-80}
                        spy={true}
                        activeClass="active"
                        className="mobile-nav-link"
                        onClick={closeMenu}
                    >
                        {link.name}
                    </Link>
                ))}
                <a href={personal.cv} download="Jilson_Saji_CV.pdf" className="btn btn-primary mobile-cv-btn" onClick={closeMenu}>
                    Download CV
                </a>
            </div>
        </nav>
    );
};

export default Navbar;

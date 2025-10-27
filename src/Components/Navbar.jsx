import React from "react";
import gsap from "gsap";
import { navLinks } from "../Constants/index.js";
import {useGSAP} from "@gsap/react";

const Navbar = () => {

    // Initialize GSAP animations only when nav exists to avoid "Element not found" warnings
    useGSAP(() => {
        const el = document.querySelector('nav');
        if (!el) return;

        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: el,
                start: 'bottom top',
            }
        });

        navTween.fromTo(el, {
            backgroundColor: 'transparent',
        }, {
            backgroundColor: '#00000050',
            backdropFilter: 'blur(0px)',
            ease: 'power1.inOut',
            duration: 1,
        });
    }, []);

    return (
        <nav>
            <div>
                <a href="#home" className="flex items-center gap-2">
                    <img src = "/images/logo.png" alt="logo" />
                    <p>valvate pour</p>
                </a>

                <ul>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`}>{link.title}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;

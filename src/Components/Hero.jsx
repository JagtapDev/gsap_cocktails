import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { useMediaQuery } from "react-responsive";
import { useRef } from "react";

const Hero = () => {
    const videoRef = useRef();

    const isMobile = useMediaQuery({ query: "(max-width: 767px)" });

    useGSAP(() => {
        // Defer SplitText until fonts are ready to avoid "SplitText called before fonts loaded"
        const runSplit = () => {
            try {
                const el = document.querySelector('.title');
                if (!el) return;
                const heroSplit = new SplitText(".title", { type: "chars, words" });
                const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

                heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

                gsap.from(heroSplit.chars, {
                    yPercent: 100,
                    duration: 1.5,
                    ease: "expo.out",
                    stagger: 0.06,
                });

                gsap.from(paragraphSplit.lines, {
                    opacity: 0,
                    y: 100,
                    duration: 1,
                    ease: "expo.out",
                    stagger: 0.1,
                    delay: 1,
                });
            } catch (err) {
                console.warn("SplitText skipped:", err);
            }
        };

        if (document && document.fonts && document.fonts.ready) {
            document.fonts.ready.then(runSplit).catch(runSplit);
        } else {
            setTimeout(runSplit, 300);
        }

        // Leaves parallax animation - run only if #hero exists
        const heroEl = document.querySelector('#hero');
        if (heroEl) {
            gsap.timeline({
                scrollTrigger: {
                    trigger: "#hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            })
                .to(".left-leaf", { x: -50, y: -200, rotation: -15, ease: "none" }, 0)
                .to(".right-leaf", { x: 50, y: 200, rotation: 15, ease: "none" }, 0);
        }

        // Video scrub timeline - guard video element
        const v = videoRef.current;
        if (v) {
            const startValue = isMobile ? 'top 50%' : 'center 60%';
            const endValue = isMobile ? '120% top' : 'bottom top';

            const attach = () => {
                if (v.duration && !isNaN(v.duration) && v.duration > 0) {
                    gsap.to(v, {
                        currentTime: v.duration,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: v, // use the video element as the trigger
                            start: startValue,
                            end: endValue,
                            scrub: true,
                            pin: true,
                        }
                    });
                }
            };

            if (v.readyState >= 1) {
                attach();
            } else {
                v.addEventListener('loadedmetadata', attach, { once: true });
            }
        }
    }, []);

    return (
        <>
            <section id="hero" className="noisy">
                <h1 className="title">Mojito</h1>

                <img src="/images/hero-left-leaf.png" alt="left-leaf" className="left-leaf" />
                <img src="/images/footer-right-leaf.png" alt="right-leaf" className="right-leaf" />

                <div className="body">
                    <div className="content">
                        <div className="-space-y-5 hidden md:block">
                            <p> </p>
                            <p className="subtitle">
                                A symphony of fresh mint zesty lime and smooth rum
                            </p>
                        </div>

                        <div className="view-cocktails">
                            <p className="subtitle">
                                Every cocktail in a menu tells a story of timeless recipes.
                                <br /> What's yours?
                            </p>
                            <a href="#cocktails">View Cocktails</a>
                        </div>
                    </div>
                </div>
            </section>

            <div className="video absolute inset-0">
                <video ref={videoRef} src="/videos/output.mp4" muted playsInline preload="auto" className="bg-transparent" />
            </div>
        </>
    )
}
export default Hero;

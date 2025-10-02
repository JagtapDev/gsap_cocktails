import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SplitText from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";

const About = () => {
    useGSAP(() => {
        const titleSplit = SplitText.create('#about h2',
            {type: 'words, chars'
            });
        const scrollTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: "#about",
                start: 'top center',
            }
        })
        scrollTimeline.from(titleSplit.words,{
            opacity: 0,
            y: 100,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.02,
        })
            .from('.top-grid div, .bottom-grid div',{
                opacity: 0,
                duration: 1,
                ease: 'power1.inOut',
                stagger: 0.04,
            })
    })
    return (
        <div id = "about">
            <div className ="mb-16 md:px-0 px-5">
                <div className ="content">
                    <div className= "md:col-span-8">
                        <p className = "badge">
                            Best Cocktails
                        </p>
                        <h2>
                            Where everydetails matters
                            <span className="text-white">-</span>
                            Crafting cocktails with passion
                        </h2>
                    </div>
                    <div className="sub-content">
                        <p>
                            At Valvate Pour, we believe that every detail matters when it comes to crafting the perfect cocktail. From the selection of premium ingredients to the artful presentation, we are dedicated to delivering an exceptional experience with every pour. Our passion for mixology drives us to innovate and create unique flavor combinations that tantalize the taste buds and leave a lasting impression. Whether you're a seasoned cocktail enthusiast or a casual sipper, we invite you to explore our curated collection and discover the magic that happens when passion meets precision.
                        </p>
                        <div>
                            <p className="md:text-3xl text-xl font-bold">
                                <span>
                                    4.5
                                </span>
                                /5
                            </p>
                            <p className="text-sm text-white-100">
                                Rated by 10k+ customers
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="top-grid">
                <div className="md:col-span-3">
                    <div className="noisy"/>
                        <img src ="/images/abt1.png" alt="grid-img-1"/>
                </div>
                <div className="md:col-span-6">
                    <div className="noisy"/>
                    <img src ="/images/abt2.png" alt="grid-img-2"/>
                </div>
                <div className="md:col-span-3">
                    <div className="noisy"/>
                    <img src ="/images/abt5.png" alt="grid-img-5"/>
                </div>
            </div>
            <div className="bottom-grid">
                <div className="md:col-span-8">
                    <div className="noisy"/>
                    <img src ="/images/abt3.png" alt="grid-img-3"/>
                </div>
                <div className="md:col-span-4">
                    <div className="noisy"/>
                    <img src ="/images/abt4.png" alt="grid-img-4"/>
                </div>
            </div>
        </div>
    );
}
export default About;
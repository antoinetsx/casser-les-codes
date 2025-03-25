import React, { useState, useEffect } from 'react';

const About = ({ breakPoint, content }) => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    console.log(content);

    return (
        <>
            {windowWidth < 1300 ? (
                <span></span>
            ) : (
                <div className="bubbles">
                    <div className="bubbleOne">
                        <svg width="188" height="427" viewBox="0 0 188 427" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="-50" cy="115" r="238" fill="#D86524" />
                            <circle cx="24" cy="353" r="74" fill="white" />
                        </svg>
                    </div>
                    <div className="bubbleTwo">
                        <svg width="254" height="415" viewBox="0 0 254 415" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="249.5" cy="207.5" r="207.5" fill="#D86524" />
                            <circle cx="65" cy="265" r="65" fill="white" />
                        </svg>
                    </div>
                </div>
            )}
            <div className="about">
                <h1>{content.titrePage}</h1>
                {windowWidth < breakPoint ? (
                    <div className="aboutTextMobile">
                        <p>
                            {content.pavlard1}
                            <br /><br />
                            {content.pavlard2}
                        </p>
                        <img src="/images/elizebeth.png" alt="Elizebeth Friedman" />
                        <p>
                            {content.pavlard3}
                            <br /><br />
                            {content.pavlard4_1}<a href="https://odyssee.thebault.butmmi.o2switch.site/" target='_blank' className="accent">{content.pavlard4_2}</a>{content.pavlard4_3}
                        </p>
                    </div>
                ) : (
                    <div className="aboutTextDesktop">
                        <p>
                            {content.pavlard1}
                            <br /><br />
                            {content.pavlard2}
                            <br /><br />
                            {content.pavlard3}
                            <br /><br />
                            {content.pavlard4_1}<a href="https://odyssee.thebault.butmmi.o2switch.site/" target='_blank' className="accent">{content.pavlard4_2}</a>{content.pavlard4_3}
                        </p>
                        <img src="/images/elizebeth.png" alt="Elizebeth Friedman" />
                    </div>
                )}
                <div className="trailer">
                    <iframe
                        src="https://www.youtube.com/embed/aBWw3IYxS6M"
                        title="Trailer"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                    </iframe>
                </div>
                <h2>
                    FAQ
                </h2>
                <div className="faq">
                    <span>
                        <details>
                            <summary>{content.faq1titre}</summary>
                            {content.faq1reponse}
                        </details>
                    </span>
                    <span>
                        <details>
                            <summary>{content.faq2titre}</summary>
                            {content.faq2reponse}
                        </details>
                    </span>
                    <span>
                        <details>
                            <summary>{content.faq3titre}</summary>
                            {content.faq3reponse}
                        </details>
                    </span>
                </div>
                <div className="contact">
                    {content.contactTitre}<br />
                    <a href="mailto:test@mail.fr" className="accent">{content.contactTexte}</a>
                </div>
            </div>
        </>
    );
};

export default About;
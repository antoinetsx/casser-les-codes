import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

export const Navbar = ({ language, setLanguage, currentPage, setCurrentPage, breakPoint }) => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const navbarMobileLinksRef = useRef(null); // Ref for navbarMobileLinks

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    let pagesjson = {
        fr: [
            { link: '', text: 'Accueil' },
            { link: 'booking', text: 'Réservation' },
            { link: 'about', text: 'À propos' }
        ],
        en: [
            { link: '', text: 'Home' },
            { link: 'booking', text: 'Booking' },
            { link: 'about', text: 'About' }
        ]
    };

    function changeLanguage() {
        switch (language) {
            case "fr":
                setLanguage("en");
                break;
            case "en":
                setLanguage("fr");
                break;
            default:
                setLanguage("fr");
        }
    }

    function changeCurrentPage() {
        setCurrentPage(window.location.pathname.slice(1));
    }

    changeCurrentPage();

    function printLinks() {
        const pages = pagesjson[language];
        return (
            <>
                {pages.map(({ link, text }) => (
                    <Link
                        key={link}
                        to={`/${link}`}
                        className={link === currentPage ? 'activePage' : ''}
                        onClick={() => setCurrentPage(link)}
                    >
                        {text}
                    </Link>
                ))}
            </>
        );
    }

    function printChangeLanguage() {
        return (
            <button id='changeLanguage' onClick={changeLanguage}>
                {language === 'fr' ? 'ENG' : 'FR'}
            </button>
        );
    }

    useEffect(() => {
        if (windowWidth < breakPoint) {
            const btnShowNavbar = document.getElementById('btnShowNavbar');
            const btnCloseNavbar = document.getElementById('btnCloseNavbar');
            const navbarMobileLinks = navbarMobileLinksRef.current;
            const navbarLinks = navbarMobileLinks.querySelectorAll('a'); // Select all links inside the navbar

            const toggleNavbar = () => {
                if (navbarMobileLinks.classList.contains('hidden')) {
                    navbarMobileLinks.classList.remove('hidden');
                    btnShowNavbar.classList.add('hidden');
                } else {
                    navbarMobileLinks.classList.add('hidden');
                    btnShowNavbar.classList.remove('hidden');
                }
            };

            const closeNavbar = () => {
                navbarMobileLinks.classList.add('hidden');
                btnShowNavbar.classList.remove('hidden');
            };

            const handleClickOutside = (event) => {
                if (navbarMobileLinks && !navbarMobileLinks.contains(event.target)) {
                    closeNavbar();
                }
            };

            btnShowNavbar.addEventListener('click', toggleNavbar);
            btnCloseNavbar.addEventListener('click', closeNavbar);

            // Add event listeners to each link to close the navbar when clicked
            navbarLinks.forEach((link) => {
                link.addEventListener('click', closeNavbar);
            });

            // Add event listener for clicks outside the navbar
            document.addEventListener('mousedown', handleClickOutside);

            return () => {
                btnShowNavbar.removeEventListener('click', toggleNavbar);
                btnCloseNavbar.removeEventListener('click', closeNavbar);

                // Remove event listeners from links
                navbarLinks.forEach((link) => {
                    link.removeEventListener('click', closeNavbar);
                });

                // Remove event listener for clicks outside the navbar
                document.removeEventListener('mousedown', handleClickOutside);
            };
        }
    }, [windowWidth]);

    return (
        <>
            {windowWidth >= breakPoint ? (
                <nav className='navbarDesktop'>
                    <span>
                        {printLinks()}
                    </span>
                    <span><img src="images/logo.svg" alt="Logo" /></span>
                    <span>
                        {printChangeLanguage()}
                    </span>
                </nav>
            ) : (
                <nav className='navbarMobile'>
                    <span id='btnShowNavbar'>
                        <svg width="26" height="18" viewBox="0 0 26 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1H25" stroke="white" stroke-width="2" stroke-linecap="round" />
                            <path d="M1 9H25" stroke="white" stroke-width="2" stroke-linecap="round" />
                            <path d="M1 17H25" stroke="white" stroke-width="2" stroke-linecap="round" />
                        </svg>
                    </span>
                    <div ref={navbarMobileLinksRef} className='navbarMobileLinks hidden'>
                        <span className='navbarMobileLinksHead'>
                            <img src="/images/logo.svg" />
                            <span id='btnCloseNavbar'>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="0.00231934" y="18.459" width="26.1059" height="2.17549" rx="1" transform="rotate(-45 0.00231934 18.459)" fill="white" />
                                    <rect x="1.54053" width="26.1059" height="2.17549" rx="1" transform="rotate(45 1.54053 0)" fill="white" />
                                </svg>
                            </span>
                        </span>
                        <div className='navbarMobileLinksBody'>
                            <div>
                                {printLinks()}
                            </div>
                            <div>
                                {printChangeLanguage()}
                            </div>
                        </div>
                    </div>
                </nav>
            )}
        </>
    );
}

export default Navbar;
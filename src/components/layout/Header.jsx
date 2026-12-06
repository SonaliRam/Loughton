import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { navLinks } from "../../data/site";
import { teamDoctors } from "../../data/team";
import { pricingGroups } from "../../data/pricing";
import { bookingOptions, bookingPageLinks } from "../../data/booking";
import { mainServices, moreServices } from "../../data/services";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "../ui/Icons";

// capitalises each word for the dropdown labels, small joining words stay lowercase
const smallWords = ["and", "or", "of", "the", "with", "to", "in", "on"];
const toTitleCase = (text) =>
  text
    .split(" ")
    .map((word, index) =>
      index > 0 && smallWords.includes(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

const dropdownLinks = {
  "/services": [...mainServices, ...moreServices],
  "/our-team": teamDoctors.items.map(({ id, name }) => ({
    title: name,
    to: `/our-team?doctor=${id}#doctors-heading`,
  })),
  "/pricing": pricingGroups.map(({ id, title }) => ({ title: toTitleCase(title), to: `/pricing#${id}` })),
  "/booking": bookingOptions.map(({ id, title }) => ({ title, to: bookingPageLinks[id] })),
  // both links go to sections on the Contact page
  "/contact": [
    { title: "Contact Details", to: "/contact#contact-details" },
    { title: "Opening Hours", to: "/contact#opening-hours" },
  ],
};

const mobileDropdownLabels = {
  "/services": "Services categories",
  "/our-team": "Our Team profiles",
  "/pricing": "Pricing categories",
  "/booking": "Booking options",
  "/contact": "Contact details",
};

const desktopLinkClass = ({ isActive }) =>
  `whitespace-nowrap border-b-[1.5px] pb-1 text-ui transition-colors ${
    isActive
      ? "border-ink font-medium text-ink"
      : "border-transparent text-body hover:text-ink"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `block py-3 text-[1.0625rem] transition-colors ${
    isActive ? "font-medium text-ink" : "text-body hover:text-ink"
  }`;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const menuOpenRef = useRef(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown(null);
  };

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  // close on Escape, lock page scroll, close if the screen grows to desktop
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) closeMenu();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // page load animation and hide on scroll down, show on scroll up
  useLayoutEffect(() => {
    const header = headerRef.current;
    const mm = gsap.matchMedia(header);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-header-item]", {
        y: -16,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
      });

      const hideHeader = gsap.to(header, {
        yPercent: -100,
        duration: 0.35,
        ease: "power2.out",
        paused: true,
      });

      const trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const goingDown = self.direction === 1;
          if (goingDown && self.scroll() > 160 && !menuOpenRef.current && !header.contains(document.activeElement)) {
            hideHeader.play();
            setOpenDropdown(null);
          } else if (!goingDown) {
            hideHeader.reverse();
          }
        },
      });

      const showOnFocus = () => hideHeader.reverse();
      header.addEventListener("focusin", showOnFocus);

      return () => {
        header.removeEventListener("focusin", showOnFocus);
        trigger.kill();
        hideHeader.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // mobile menu open animation
  useLayoutEffect(() => {
    if (!menuOpen) return undefined;

    const mm = gsap.matchMedia(menuRef.current);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(menuRef.current, {
        opacity: 0,
        y: -12,
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.from("[data-menu-item]", {
        opacity: 0,
        y: 12,
        duration: 0.4,
        delay: 0.05,
        stagger: 0.05,
        ease: "power2.out",
      });
    });

    return () => mm.revert();
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white">
      <div className="page-width-small flex h-20 items-center justify-between gap-6 md:h-24 xl:h-[7.9375rem]">
        <div data-header-item>
          <Logo />
        </div>

        <nav aria-label="Main" className="hidden xl:block" data-header-item>
          <ul className="flex items-center gap-8 2xl:gap-16">
            {navLinks.map((link) =>
              dropdownLinks[link.to] ? (
                // dropdown opens on hover, and on keyboard focus so it also works without a mouse
                <li
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.to)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => setOpenDropdown(link.to)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") { event.currentTarget.querySelector("a")?.focus(); setOpenDropdown(null); }
                  }}
                >
                  <NavLink
                    to={link.to}
                    aria-expanded={openDropdown === link.to}
                    className={(state) => `${desktopLinkClass(state)} inline-flex items-center gap-1.5`}
                    onClick={() => setOpenDropdown(null)}
                  >
                    {link.label}
                    <ChevronDownIcon
                      className={`h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none ${openDropdown === link.to ? "rotate-180" : ""}`}
                    />
                  </NavLink>

                  <div
                    className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 transition-all duration-200 motion-reduce:transition-none ${
                      openDropdown === link.to ? "visible opacity-100" : "invisible opacity-0"
                    }`}
                  >
                    <ul className="w-72 rounded-box border-[1.5px] border-tan bg-white py-3 shadow-[0_16px_40px_rgba(42,37,34,0.12)]">
                      {dropdownLinks[link.to].map((service) => (
                        <li key={service.to}>
                          <Link
                            to={service.to}
                            // closes the dropdown and drops focus, so it does not stay open after choosing a service
                            onClick={(event) => {
                              setOpenDropdown(null);
                              event.currentTarget.blur();
                            }}
                            className="block px-5 py-2.5 text-ui text-body transition-colors hover:bg-cream hover:text-ink focus-visible:bg-cream focus-visible:text-ink"
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === "/"} className={desktopLinkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <div className="hidden md:block" data-header-item>
            <Button to="/booking">Book An Appointment</Button>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-box text-ink xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              if (menuOpen) closeMenu();
              else setMenuOpen(true);
            }}
            data-header-item
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t-[1.5px] border-tan/50 bg-white md:h-[calc(100dvh-6rem)] xl:hidden"
        >
          <nav aria-label="Mobile" className="page-width-small py-4">
            <ul>
              {navLinks.map((link) => (
                <li key={link.to} data-menu-item className="border-b-[1.5px] border-tan/50 last:border-b-0">
                  <div className="flex items-center justify-between gap-2">
                    <NavLink to={link.to} end={link.to === "/"} className={mobileLinkClass} onClick={closeMenu}>
                      {link.label}
                    </NavLink>
                    {dropdownLinks[link.to] && (
                      <button
                        type="button"
                        aria-label={mobileDropdownLabels[link.to]}
                        aria-expanded={mobileDropdown === link.to}
                        aria-controls={`mobile-${link.to.slice(1)}-links`}
                        onClick={() => setMobileDropdown((open) => open === link.to ? null : link.to)}
                        className="grid h-11 w-11 place-items-center rounded-box hover:bg-cream"
                      >
                        <ChevronDownIcon className={`h-4 w-4 ${mobileDropdown === link.to ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {dropdownLinks[link.to] && (
                    <ul id={`mobile-${link.to.slice(1)}-links`} hidden={mobileDropdown !== link.to} className="pb-3 pl-4">
                      {dropdownLinks[link.to].map((entry) => (
                        <li key={entry.to}>
                          <Link to={entry.to} className="block py-2 text-small text-body hover:text-ink" onClick={closeMenu}>
                            {entry.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;

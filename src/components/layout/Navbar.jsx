
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import Button from "../ui/Button.jsx";
import { NAV_LINKS } from "../../data/navigation.js";
import { ROUTES } from "../../config/routes.js";
import { cn } from "../../utils/cn.js";

// Services dropdown links
const SERVICES = [
  { label: "Branding & Identity", to: "/services/branding" },
  { label: "Web Design & Development", to: "/services/web-development" },
  { label: "Digital Marketing", to: "/services/digital-marketing" },
  { label: "Creative Solutions", to: "/services/creative-solutions" },
];

// Navigation link styling
const linkClass = ({ isActive }) =>
  cn(
    "relative py-2 text-sm font-semibold transition-colors duration-300",
    "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-teal after:transition-all after:duration-300 after:content-['']",
    isActive
      ? "text-teal after:w-full"
      : "text-navy hover:text-teal after:w-0 hover:after:w-full"
  );

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { pathname } = useLocation();

  const isServiceActive =
    pathname === ROUTES.services || pathname.startsWith("/services/");

  // Close menus after navigation
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Main navigation without Services
  const mainLinks = NAV_LINKS.filter(
    (link) => link.label !== "Services"
  );

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300",
        scrolled || mobileOpen
          ? "shadow-[0_4px_25px_rgba(0,0,0,0.08)]"
          : "shadow-none"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-6">

        {/* LOGO */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <Link
            to={ROUTES.home}
            className="flex shrink-0 items-center"
            aria-label="Amayra Studios Home"
          >
            <img
              src="finalLogo2.png"
              alt="Amayra Studios"
              className="h-12 w-auto object-contain"
            />
          </Link>
        </motion.div>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {mainLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === ROUTES.home}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}

          {/* SERVICES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() =>
                setServicesOpen((previous) => !previous)
              }
              aria-expanded={servicesOpen}
              className={cn(
                "flex items-center gap-1 py-2 text-sm font-semibold transition-colors duration-300",
                isServiceActive || servicesOpen
                  ? "text-teal"
                  : "text-navy hover:text-teal"
              )}
            >
              Services

              <motion.span
                animate={{
                  rotate: servicesOpen ? 180 : 0,
                }}
                transition={{ duration: 0.25 }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </button>

            {/* DROPDOWN CONTENT */}
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 12,
                    scale: 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: 12,
                    scale: 0.97,
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-full z-50 mt-3 w-72 origin-top rounded-xl border border-gray-100 bg-white p-3 shadow-xl"
                >
                  <div className="mb-2 px-4 py-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-teal">
                      What We Do
                    </p>
                  </div>

                  {SERVICES.map((service) => (
                    <NavLink
                      key={service.to}
                      to={service.to}
                      className={({ isActive }) =>
                        cn(
                          "group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-teal-50 text-teal"
                            : "text-navy hover:bg-teal-50 hover:text-teal"
                        )
                      }
                    >
                      {service.label}

                      <ArrowUpRight
                        size={16}
                        className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden lg:block">
          <Button to={ROUTES.contact}>
            Get a Quote
          </Button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          className="rounded-lg p-2 text-navy transition-colors hover:bg-teal-50 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.18 }}
              className="block"
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="overflow-hidden border-t border-gray-100 bg-white lg:hidden"
          >
            <nav
              className="container mx-auto flex max-h-[80vh] flex-col gap-1 overflow-y-auto px-4 py-5"
              aria-label="Mobile navigation"
            >
              {mainLinks.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.04,
                  }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === ROUTES.home}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-lg px-3 py-3 text-base font-semibold transition-colors",
                        isActive
                          ? "bg-teal-50 text-teal"
                          : "text-navy hover:bg-teal-50 hover:text-teal"
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              {/* MOBILE SERVICES */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileServicesOpen((previous) => !previous)
                  }
                  aria-expanded={mobileServicesOpen}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-semibold transition-colors",
                    isServiceActive
                      ? "text-teal"
                      : "text-navy hover:bg-teal-50"
                  )}
                >
                  Services

                  <motion.span
                    animate={{
                      rotate: mobileServicesOpen ? 180 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown size={19} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="ml-4 overflow-hidden border-l-2 border-teal-100 pl-3"
                    >
                      {SERVICES.map((service, index) => (
                        <motion.div
                          key={service.to}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: index * 0.04,
                          }}
                        >
                          <NavLink
                            to={service.to}
                            className={({ isActive }) =>
                              cn(
                                "block rounded-lg px-3 py-3 text-sm font-medium",
                                isActive
                                  ? "text-teal"
                                  : "text-gray-600 hover:text-teal"
                              )
                            }
                          >
                            {service.label}
                          </NavLink>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MOBILE CTA */}
              <div className="pt-3">
                <Button
                  to={ROUTES.contact}
                  className="w-full justify-center"
                >
                  Get a Quote
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

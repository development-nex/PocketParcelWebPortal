import { useEffect } from "react";

const useTheme = () => {
  useEffect(() => {
    // Utils
    const resize = (fn) => window.addEventListener("resize", fn);

    const getData = (el, data) => {
      try {
        return JSON.parse(
          el.dataset[data.replace(/-([a-z])/g, (g) => g[1].toUpperCase())]
        );
      } catch (e) {
        return el.dataset[data.replace(/-([a-z])/g, (g) => g[1].toUpperCase())];
      }
    };

    const hexToRgb = (hexValue) => {
      let hex;
      hexValue.indexOf("#") === 0
        ? (hex = hexValue.substring(1))
        : (hex = hexValue);
      const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(
        hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b)
      );
      return result
        ? [
            parseInt(result[1], 16),
            parseInt(result[2], 16),
            parseInt(result[3], 16),
          ]
        : null;
    };

    const colors = {
      primary: "#2c7be5",
      secondary: "#748194",
      success: "#00d27a",
      info: "#27bcfd",
      warning: "#f5803e",
      danger: "#e63757",
      light: "#f9fafd",
      dark: "#000",
    };
    const grays = {
      white: "#fff",
      100: "#f9fafd",
      200: "#edf2f9",
      300: "#d8e2ef",
      400: "#b6c1d2",
      500: "#9da9bb",
      600: "#748194",
      700: "#5e6e82",
      800: "#4d5969",
      900: "#344050",
      1000: "#232e3c",
      1100: "#0b1727",
      black: "#000",
    };

    const hasClass = (el, className) => el && el.classList.contains(className);

    const getBreakpoint = (el) => {
      const classes = el && el.classList.value;
      let breakpoint;
      if (classes) {
        const match = classes
          .split(" ")
          .filter((cls) => cls.includes("navbar-expand-"))
          .pop();
        if (match) {
          const size = match.split("-").pop();
          breakpoint = {
            xs: 0,
            sm: 576,
            md: 768,
            lg: 992,
            xl: 1200,
            xxl: 1540,
          }[size];
        }
      }
      return breakpoint || 0;
    };

    // Navbar Init
    const navbarInit = () => {
      const Selector = {
        NAVBAR: "[data-navbar-on-scroll]",
        NAVBAR_COLLAPSE: ".navbar-collapse",
        NAVBAR_TOGGLER: ".navbar-toggler",
      };
      const ClassNames = {
        COLLAPSED: "collapsed",
      };
      const Events = {
        SCROLL: "scroll",
        SHOW_BS_COLLAPSE: "show.bs.collapse",
        HIDE_BS_COLLAPSE: "hide.bs.collapse",
        HIDDEN_BS_COLLAPSE: "hidden.bs.collapse",
      };

      const navbar = document.querySelector(Selector.NAVBAR);
      if (navbar) {
        navbar.addEventListener("click", (e) => {
          if (
            e.target.classList.contains("nav-link") &&
            window.innerWidth < getBreakpoint(navbar)
          ) {
            navbar.querySelector(Selector.NAVBAR_TOGGLER).click();
          }
        });

        const windowHeight = window.innerHeight;
        const html = document.documentElement;
        const navbarCollapse = navbar.querySelector(Selector.NAVBAR_COLLAPSE);
        const allColors = { ...colors, ...grays };
        const name = getData(navbar, "navbar-on-scroll");
        const colorName = Object.keys(allColors).includes(name)
          ? name
          : "white";
        const color = allColors[colorName];
        const bgClassName = `bg-${colorName}`;
        const shadowName = "shadow-transition";
        const colorRgb = hexToRgb(color);
        const { backgroundImage } = window.getComputedStyle(navbar);
        const transition = "background-color 0.35s ease";

        navbar.style.backgroundImage = "none";

        window.addEventListener(Events.SCROLL, () => {
          const scrollTop = html.scrollTop;
          let alpha = (scrollTop / windowHeight) * 0.15;
          navbar.classList.add("backdrop");
          if (alpha === 0) {
            navbar.classList.remove("backdrop");
          }
          if (alpha >= 1) alpha = 1;
          navbar.style.backgroundColor = `rgba(${colorRgb[0]}, ${colorRgb[1]}, ${colorRgb[2]}, ${alpha})`;
          navbar.style.backgroundImage =
            alpha > 0 || hasClass(navbarCollapse, "show")
              ? backgroundImage
              : "none";
          alpha > 0 || hasClass(navbarCollapse, "show")
            ? navbar.classList.add(shadowName)
            : navbar.classList.remove(shadowName);
        });

        resize(() => {
          const breakPoint = getBreakpoint(navbar);
          if (window.innerWidth > breakPoint) {
            navbar.style.backgroundImage = html.scrollTop
              ? backgroundImage
              : "none";
            navbar.style.transition = "none";
          } else if (
            !hasClass(
              navbar.querySelector(Selector.NAVBAR_TOGGLER),
              ClassNames.COLLAPSED
            )
          ) {
            navbar.classList.add(bgClassName);
            navbar.classList.add(shadowName);
            navbar.style.backgroundImage = backgroundImage;
          }
          if (window.innerWidth <= breakPoint) {
            navbar.style.transition = hasClass(navbarCollapse, "show")
              ? transition
              : "none";
          }
        });

        navbarCollapse.addEventListener(Events.SHOW_BS_COLLAPSE, () => {
          navbar.classList.add(bgClassName);
          navbar.classList.add(shadowName);
          navbar.style.backgroundImage = backgroundImage;
          navbar.style.transition = transition;
        });
        navbarCollapse.addEventListener(Events.HIDE_BS_COLLAPSE, () => {
          navbar.classList.remove(bgClassName);
          navbar.classList.remove(shadowName);
          !html.scrollTop && (navbar.style.backgroundImage = "none");
        });
        navbarCollapse.addEventListener(Events.HIDDEN_BS_COLLAPSE, () => {
          navbar.style.transition = "none";
        });
      }
    };

    // Scroll To Top
    const scrollToTop = () => {
      document
        .querySelectorAll("[data-anchor] > a, [data-scroll-to]")
        .forEach((anchor) => {
          anchor.addEventListener("click", (e) => {
            e.preventDefault();
            const el = e.target;
            const id = el.getAttribute("href") || getData(el, "scroll-to");
            if (id && id !== "#") {
              const targetEl = document.querySelector(id);
              if (targetEl) {
                const offsetTop =
                  getData(el, "offset-top") ??
                  targetEl.getBoundingClientRect().top +
                    window.pageYOffset -
                    100;
                window.scroll({
                  top: offsetTop,
                  left: 0,
                  behavior: "smooth",
                });
                window.location.hash = id;
              }
            }
          });
        });
    };

    // Init
    navbarInit();
    scrollToTop();
  }, []);
};

export default useTheme;

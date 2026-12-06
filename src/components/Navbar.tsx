import { useEffect, useState } from "react";
import styled from "styled-components";
import { ChevronDown, Menu, X } from "lucide-react";
import { business } from "../data/business";
import { COURSE } from "../data/course";
import { ONLINE } from "../data/onlineProgram";
import { images } from "../data/images";
import { Link, useRouter } from "../router";
import { DemoLink } from "./DemoBooking";

export const NAV_LINKS: [label: string, path: string][] = [
  ["Calisthenics", "/training/calisthenics"],
  ["Kids", "/training/kids"],
  ["Personal Training", "/training/personal-training"],
  [ONLINE.shortName, ONLINE.path],
  ["About", "/about"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
  // Online course: shown in the menu once launched (COURSE.listed in src/data/course.ts)
  ...(COURSE.listed ? [[COURSE.shortName, COURSE.path] as [string, string]] : []),
];

/** Staff/trainer login for the CalisthenicsHQ attendance app (separate site). */
export const STAFF_LOGIN_URL = "https://staff.indiancalisthenicsschool.com";

// Solid white top bar: nothing on the page shows through it while scrolling.
const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #ffffff;
  border-bottom: 1px solid rgba(17, 17, 17, 0.08);
  /* Phones: name box centred, menu button on the right */
  @media (max-width: 767px) {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) 48px;
    gap: 8px;
    min-height: 64px;
    > a:first-child {
      grid-column: 2;
      justify-self: center;
    }
    > div:last-child {
      grid-column: 3;
      justify-self: end;
    }
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 10px 16px;
  }
`;
const Pill = styled.div`
  pointer-events: auto;
  border: 1px solid rgba(17, 17, 17, 0.12);
  border-radius: ${({ theme }) => theme.radius.pill};
  background: #ffffff;
`;
const Brand = styled(Link)`
  pointer-events: auto;
  /* Box hugs the logo + full name; on phones it sits left, menu button right */
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  width: max-content;
  max-width: 100%;
  gap: 7px;
  padding: 5px 12px 5px 5px;
  border: 1px solid rgba(17, 17, 17, 0.12);
  border-radius: ${({ theme }) => theme.radius.pill};
  background: #ffffff;
  color: #111111;
  img {
    width: 28px;
    height: 28px;
    flex: 0 0 28px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid rgba(255, 106, 0, 0.5);
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 10px;
    padding: 7px 18px 7px 7px;
    img {
      width: 34px;
      height: 34px;
      flex-basis: 34px;
    }
  }
`;
const Name = styled.span`
  /* Full name always visible ("Indian Calisthenics School"), shrinks on small phones */
  font-size: clamp(10px, calc((100vw - 200px) / 13), 14px);
  font-weight: 700;
  white-space: nowrap;
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 0.95rem;
  }
`;
const DesktopLinks = styled(Pill).attrs({ as: "nav" })`
  display: none;
  align-items: center;
  gap: 2px;
  padding: 5px;
  > a,
  > div > button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 9px 14px;
    border-radius: ${({ theme }) => theme.radius.pill};
    font-size: 0.85rem;
    font-weight: 600;
    color: rgba(17, 17, 17, 0.8);
    background: none;
    white-space: nowrap;
    &:hover,
    &[aria-current="page"] {
      color: ${({ theme }) => theme.colors.accent};
    }
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: flex;
  }
`;
const Dropdown = styled.div`
  position: relative;
  svg {
    transition: transform 0.2s;
  }
  &[data-open="true"] button svg {
    transform: rotate(180deg);
  }
`;
const DropdownPanel = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  min-width: 230px;
  display: grid;
  padding: 6px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid rgba(17, 17, 17, 0.12);
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(16px);
  box-shadow: 0 18px 40px rgba(17, 17, 17, 0.12);
  /* hover bridge so the menu doesn't close crossing the gap */
  &::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: -12px;
    height: 12px;
  }
  a {
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 0 14px;
    border-radius: ${({ theme }) => theme.radius.sm};
    font-size: 0.9rem;
    font-weight: 600;
    color: rgba(17, 17, 17, 0.85);
    &:hover,
    &[aria-current="page"] {
      color: ${({ theme }) => theme.colors.accent};
      background: rgba(17, 17, 17, 0.04);
    }
  }
`;
const HeaderCta = styled(DemoLink)`
  display: none;
  pointer-events: auto;
  align-items: center;
  min-height: 46px;
  padding: 0 20px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.gradients.fire};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 0.88rem;
  font-weight: 700;
  white-space: nowrap;
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: inline-flex;
  }
`;
const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;
const MenuButton = styled.button`
  pointer-events: auto;
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: #111111;
  border: 1px solid rgba(17, 17, 17, 0.12);
  background: #ffffff;
  backdrop-filter: blur(16px);
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;
const MobilePanel = styled.nav`
  position: fixed;
  top: 72px;
  left: 12px;
  right: 12px;
  z-index: 99;
  display: grid;
  padding: 8px;
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid rgba(17, 17, 17, 0.12);
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(16px);
  max-height: calc(100svh - 84px);
  overflow-y: auto;
  overscroll-behavior: contain;
  a {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0 16px;
    border-radius: ${({ theme }) => theme.radius.md};
    font-weight: 600;
    &[aria-current="page"],
    &:hover {
      color: ${({ theme }) => theme.colors.accent};
      background: rgba(17, 17, 17, 0.04);
    }
  }
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;
// Dim layer behind the open menu; tapping it closes the menu
const MenuBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 98;
  background: rgba(17, 17, 17, 0.35);
  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;
const GroupLabel = styled.p`
  padding: 12px 16px 4px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: ${({ theme }) => theme.colors.accent};
`;

export const Navbar = () => {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const current = (to: string) => (path === to ? ("page" as const) : undefined);
  // Programs = the /training/ pages plus online group classes
  const isProgram = (to: string) => to.startsWith("/training/") || to === ONLINE.path;
  const programs = NAV_LINKS.filter(([, to]) => isProgram(to));
  const others = NAV_LINKS.filter(([, to]) => !isProgram(to));

  // Close menus on navigation (state reset during render, no effect needed)
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
    setProgramsOpen(false);
  }

  // While the mobile menu is open, freeze the page behind it (no scrolling or shifting)
  useEffect(() => {
    if (!open) return;
    // Lock only <body>; also locking <html> turns <body> into its own scroll box,
    // which breaks sticky elements on scrolled pages.
    const { body } = document;
    const prev = body.style.overflow;
    body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <Header>
        <Brand to="/" aria-label={`${business.name}, home`}>
          <img
            src={images.logo.src}
            width={images.logo.width}
            height={images.logo.height}
            alt=""
          />
          <Name>{business.name}</Name>
        </Brand>
        <Right>
          <DesktopLinks aria-label="Main">
            <Dropdown
              data-open={programsOpen}
              onMouseEnter={() => setProgramsOpen(true)}
              onMouseLeave={() => setProgramsOpen(false)}
              onKeyDown={(e) => e.key === "Escape" && setProgramsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={programsOpen}
                aria-controls="programs-menu"
                aria-current={isProgram(path) ? "page" : undefined}
                onClick={() => setProgramsOpen((o) => !o)}
              >
                Programs <ChevronDown size={15} aria-hidden="true" />
              </button>
              {programsOpen && (
                <DropdownPanel id="programs-menu">
                  {programs.map(([label, to]) => (
                    <Link key={to} to={to} aria-current={current(to)}>
                      {label}
                    </Link>
                  ))}
                </DropdownPanel>
              )}
            </Dropdown>
            {others.map(([label, to]) => (
              <Link key={to} to={to} aria-current={current(to)}>
                {label}
              </Link>
            ))}
          </DesktopLinks>
          <HeaderCta>Book a demo</HeaderCta>
          <MenuButton
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </MenuButton>
        </Right>
      </Header>
      {open && <MenuBackdrop aria-hidden="true" onClick={() => setOpen(false)} />}
      {open && (
        <MobilePanel id="mobile-menu" aria-label="Main">
          <Link to="/" aria-current={current("/")}>
            Home
          </Link>
          <GroupLabel>PROGRAMS</GroupLabel>
          {programs.map(([label, to]) => (
            <Link key={to} to={to} aria-current={current(to)}>
              {label}
            </Link>
          ))}
          <GroupLabel>MORE</GroupLabel>
          {others.map(([label, to]) => (
            <Link key={to} to={to} aria-current={current(to)}>
              {label}
            </Link>
          ))}
          <a href={STAFF_LOGIN_URL} rel="nofollow noopener">
            Staff Login
          </a>
        </MobilePanel>
      )}
    </>
  );
};

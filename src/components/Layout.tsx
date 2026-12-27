import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";
import SiteBackground from "@/components/backgrounds/SiteBackground";

const BRAND_LOGO_SRC = "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798412439767-5t4j1h3f.png";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Cambria Concrete & Construction"
          logoSrc={BRAND_LOGO_SRC}
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "About Us",
              href: "#contact"
            },
            {
              name: "Portfolio",
              href: "#gallery"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get an Estimate",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
        <SiteBackground />
        <Outlet />
      </main>
      <footer className="relative z-[1]" data-webild-section="Footer" id="footer" data-section="footer">
        <FooterFieldWordmark
          brand="Cambria Concrete & Construction"
          logoSrc={BRAND_LOGO_SRC}
          offices={[
            "16826 Forest Drive, Lewes, DE 19958"
          ]}
          phone="703-898-9989"
          email="Cambriaconcreteandconstruction@outlook.com"
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Home Additions",
                  href: "#services"
                },
                {
                  text: "Bathroom Remodels",
                  href: "#services"
                },
                {
                  text: "Full Home Renovations",
                  href: "#services"
                },
                {
                  text: "Concrete Patios & Driveways",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#contact"
                },
                {
                  text: "Project Gallery",
                  href: "#gallery"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Project FAQ",
                  href: "#faq"
                },
                {
                  text: "Get an Estimate",
                  href: "#contact"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Cambria Concrete & Construction services. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/contrasting-outdoor-texture-design_23-2149756529.jpg?_wi=2"
          imageAlt="Concrete driveway and lawn edging built by residential specialists"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}

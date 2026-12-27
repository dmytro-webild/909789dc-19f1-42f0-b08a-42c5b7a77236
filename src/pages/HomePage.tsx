import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="1,200+ Projects"
        brand="Cambria Concrete & Construction"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Building Dreams, One Project at a Time"
          description="Expert bathroom remodels, seamless home additions, and precision concrete work for your residence."
          primaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
          readoutValue={10}
          readoutUnit="Years"
          readoutCaption="1,200+ projects done, 98% satisfied client rate"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Crafting Quality Since 2016"
          description="We deliver premier home additions, bathroom remodels, full renovations, and high-quality stamped concrete driveways."
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Our Work",
            href: "#gallery"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Renovations"
          title="Transforming Living Spaces"
          items={[
            {
              label: "Bathrooms",
              title: "Custom Bath Remodels",
              imageSrc: "https://img.b2bpic.net/free-photo/sink_74190-3600.jpg",
              imageAlt: "modern bathroom sink and faucet",
              description: "High-end bathroom transformations featuring custom vanities, walk-in showers, and modern tile work."
            },
            {
              label: "Additions",
              title: "Seamless Additions",
              imageSrc: "https://img.b2bpic.net/free-photo/image-engineering-objects-workplace-top-view-construction-concept-engineering-tools-vintage-tone-retro-filter-effect-soft-focus-selective-focus_1418-474.jpg",
              imageAlt: "Image of engineering objects on workplace top view.Construction concept. Engineering tools.Vintage tone retro filter effect,soft focus(selective focus)",
              description: "Expertly integrated home additions that blend seamlessly with your existing architecture, increasing space and value."
            },
            {
              label: "Renovations",
              title: "Full Home Renovations",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-kitchen-interior-design_23-2150976526.jpg",
              imageAlt: "Beautiful kitchen interior design",
              description: "Complete floor-to-ceiling home renovations tailored to your vision, updating every detail with precision."
            },
            {
              label: "Concrete",
              title: "Stamped Concrete & Patios",
              imageSrc: "https://img.b2bpic.net/free-photo/swimming-pool-top-view_1150-11005.jpg",
              imageAlt: "swimming pool top view",
              description: "Durable driveways and custom stamped concrete patios engineered for lasting durability and elegance."
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Completed Work"
          title="Showcasing Our Construction Craftsmanship"
          comparisons={[
            {
              title: "Exterior Remodel — Before & After",
              readout: "Before & After",
              beforeSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798400332999-7wkdae9f.jpg",
              afterSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798400332999-7wkdae9f.jpg",
              beforeAlt: "Wooded home exterior before remodel with weathered siding, older deck, and overgrown brush",
              afterAlt: "Wooded home exterior after remodel featuring new gray siding, deck, and concrete walkway",
              beforeCrop: { x0: 0.13, y0: 0.078, x1: 0.878, y1: 0.452, sourceAspect: 0.773 },
              afterCrop: { x0: 0.13, y0: 0.503, x1: 0.878, y1: 0.859, sourceAspect: 0.773 }
            },
            {
              title: "Split-Level Remodel — Before & After",
              readout: "Before & After",
              beforeSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798400333000-hubp5eb0.jpg",
              afterSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798400333000-hubp5eb0.jpg",
              beforeAlt: "Split-level home exterior before remodel with yellow siding, blue shutters, and overgrown landscaping",
              afterAlt: "Split-level home exterior after remodel with gray vertical siding, red front door, new steps, and concrete walkway",
              beforeCrop: { x0: 0.13, y0: 0.095, x1: 0.878, y1: 0.425, sourceAspect: 0.773 },
              afterCrop: { x0: 0.13, y0: 0.478, x1: 0.878, y1: 0.85, sourceAspect: 0.773 }
            }
          ]}
          items={[
            {
              title: "Custom Concrete Steps",
              readout: "Concrete Steps",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798400332997-vk1tyor6.jpg",
              imageAlt: "Freshly poured concrete steps set in wooden formwork",
              portrait: true,
              staticImage: true
            },
            {
              title: "Exterior Renovation & Siding Prep",
              readout: "Exterior Prep",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798400332999-hvu8ube9.jpg",
              imageAlt: "Worker on a ladder installing Tyvek house wrap on a two-story exterior renovation",
              portrait: true,
              staticImage: true
            },
            {
              title: "Modern Bathroom Renovation",
              readout: "120 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/sink_74190-1965.jpg",
              imageAlt: "Sink"
            },
            {
              title: "Custom Home Addition",
              readout: "650 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/drafting-tools-around-house-symbol_23-2147785571.jpg",
              imageAlt: "Drafting tools around house symbol"
            },
            {
              title: "Decorative Concrete Driveway",
              readout: "800 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/photo-wood-texture-pattern_58702-15525.jpg",
              imageAlt: "Photo of wood texture pattern"
            },
            {
              title: "Luxury Master Suite Bath",
              readout: "180 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-bathroom-green-glossy-tiles-minimalist-interior_169016-68857.jpg",
              imageAlt: "Modern bathroom green glossy tiles minimalist interior"
            },
            {
              title: "Full Interior Home Remodel",
              readout: "1,400 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interior-beautiful-kitchen-studio_651396-1984.jpg",
              imageAlt: "Modern interior beautiful kitchen studio"
            },
            {
              title: "Custom Bathroom Fixtures",
              readout: "95 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/shallow-shot-modern-sink-beside-bottle-bathroom_181624-37589.jpg",
              imageAlt: "Shallow shot of a modern sink beside the bottle in the bathroom"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Testimonials"
          title="What Homeowners Say"
          items={[
            {
              quote: "Cambria transformed our kitchen perfectly. Professional team.",
              role: "Homeowner",
              label: "Success Story",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O4IdS43aSTIdTayC00Wi8TbqyF/uploaded-1798404336253-m1hdd6ar.jpg",
              imageAlt: "Remodeled kitchen with exposed wood beam, white shaker cabinets, wood range hood, large quartz island, and light hardwood floors",
              imageCrop: { x0: 0.112, y0: 0.124, x1: 0.888, y1: 0.879, sourceAspect: 2000 / 1546 }
            },
            {
              quote: "The new addition looks like it was always part of the house.",
              role: "Homeowner",
              label: "Success Story",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interior-design-interior_23-2151929548.jpg",
              imageAlt: "tidy bathroom with marble vanity"
            },
            {
              quote: "Incredible stamped patio work. Highly recommended.",
              role: "Homeowner",
              label: "Success Story",
              imageSrc: "https://img.b2bpic.net/free-photo/tranquil-space-with-plants_1137-266.jpg",
              imageAlt: "Tranquil space with plants"
            },
            {
              quote: "Great driveway installation. Extremely smooth process.",
              role: "Homeowner",
              label: "Success Story",
              imageSrc: "https://img.b2bpic.net/free-photo/historic-rustic-architecture-dirt-road-ballarat-victoria-australia_1308-191340.jpg",
              imageAlt: "Historic Rustic Architecture and Dirt Road in Ballarat Victoria Australia"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Information"
          title="Common Project Questions"
          items={[
            {
              title: "What areas do you serve?",
              description: "We serve all metropolitan residential communities within a 50-mile radius."
            },
            {
              title: "Are you licensed?",
              description: "Yes, we are fully licensed and insured for residential construction work."
            },
            {
              title: "How long do remodels take?",
              description: "Timelines vary by scope; we provide detailed schedules before starting."
            },
            {
              title: "Do you offer quotes?",
              description: "Yes, we offer complimentary initial consultations and detailed project estimates."
            },
            {
              title: "Do you specialize in stamped concrete patios and driveways?",
              description: "Yes, we design and pour custom stamped concrete patios, driveways, and walkways with durable finishes."
            },
            {
              title: "What is involved in planning a home addition?",
              description: "We manage the full process from initial architectural planning and permit acquisition to foundation pouring, framing, and final inspection."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Request Your Free Estimate"
          submitText="Send Inquiry"
          successText="Thank you. We will contact you within one business day."
          readout="Lewes, DE 19958"
          contact={{
            phone: "703-898-9989",
            email: "cambriaconcreteandconstructionservices@outlook.com",
            address: "16826 Forest Drive, Lewes, DE 19958"
          }}
          sendingText="Sending..."
          errorText="Not sent, please try again"
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Project Type",
            message: "Project Details"
          }}
        />
      </div>
    </>
  );
}

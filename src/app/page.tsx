"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { DollarSign, Gauge, Grid, Headphones, Palette, Search, Smartphone, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="large"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Portfolio",
          id: "#portfolio",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="Nexvora"
      button={{
        text: "Get a Quote",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Grow Your Business with a Professional Website"
      description="We help businesses grow online with modern, mobile-friendly, and high-converting websites designed to attract more customers and build trust."
      tag="Trusted Partner"
      buttons={[
        {
          text: "Get Free Consultation",
          href: "#contact",
        },
        {
          text: "Chat on WhatsApp",
          href: "https://wa.me/03196531062",
        },
        {
          text: "View Portfolio",
          href: "#portfolio",
        },
      ]}
      carouselItems={[
        {
          id: "carousel-1",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-boardroom-space-within-enterprise-designed-productivity_482257-114714.jpg?_wi=1",
          imageAlt: "Modern digital agency workspace with website designs",
        },
        {
          id: "carousel-2",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-wearing-white-clothes-using-tablet-close-up_23-2148910217.jpg?_wi=1",
          imageAlt: "Designer interacting with a holographic website interface",
        },
        {
          id: "carousel-3",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphone-tablets-laptop-wooden-table_1232-918.jpg?_wi=1",
          imageAlt: "Multi-device mockup of a responsive business website",
        },
        {
          id: "carousel-4",
          imageSrc: "http://img.b2bpic.net/free-photo/curvy-blue-wave-lines-background-presentation-backdrop_1017-46750.jpg?_wi=1",
          imageAlt: "Abstract visual representing online growth and digital presence",
        },
        {
          id: "carousel-5",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=oy7bpc&_wi=1",
          imageAlt: "3D rendering of trust badges and Nexvora logo",
        },
        {
          id: "carousel-6",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-manager_1098-16099.jpg",
          imageAlt: "Business owner looking at a successful website on screen",
        },
      ]}
      autoPlay={true}
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardFour
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "service-1",
          name: "Business Website Design",
          price: "Starting from $XXX",
          variant: "Build Your Brand",
          imageSrc: "http://img.b2bpic.net/free-photo/judge-gavel-auction-law-court-concept_53876-133866.jpg",
          imageAlt: "Icon for Business Website Design",
        },
        {
          id: "service-2",
          name: "Clinic Website Design",
          price: "Starting from $XXX",
          variant: "Empower Healthcare",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-tablets-cup-with-laptop-stethoscope-green-desk_23-2148214059.jpg",
          imageAlt: "Icon for Clinic Website Design",
        },
        {
          id: "service-3",
          name: "Restaurant Website Design",
          price: "Starting from $XXX",
          variant: "Showcase Your Menu",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-smartphones-with-menu_23-2149357848.jpg",
          imageAlt: "Icon for Restaurant Website Design",
        },
        {
          id: "service-4",
          name: "E-commerce Website Development",
          price: "Starting from $XXX",
          variant: "Sell Online Seamlessly",
          imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-blank-screen-surrounded-by-shopping-cart-palm-tree-sheep_187299-47338.jpg",
          imageAlt: "Icon for E-commerce Website Development",
        },
        {
          id: "service-5",
          name: "Real Estate Website",
          price: "Starting from $XXX",
          variant: "Showcase Properties",
          imageSrc: "http://img.b2bpic.net/free-photo/construction-design-project-renovation-concept_53876-124114.jpg",
          imageAlt: "Icon for Real Estate Website",
        },
        {
          id: "service-6",
          name: "Portfolio Website",
          price: "Starting from $XXX",
          variant: "Highlight Your Work",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-paper-hand-with-crayons_23-2149001210.jpg",
          imageAlt: "Icon for Portfolio Website",
        },
        {
          id: "service-7",
          name: "Landing Page Design",
          price: "Starting from $XXX",
          variant: "Capture Leads Effectively",
          imageSrc: "http://img.b2bpic.net/free-photo/innovation-development-rocket-graphic-concept_53876-120019.jpg",
          imageAlt: "Icon for Landing Page Design",
        },
        {
          id: "service-8",
          name: "Website Redesign",
          price: "Starting from $XXX",
          variant: "Modernize Your Site",
          imageSrc: "http://img.b2bpic.net/free-vector/web-design-icon_1057-3947.jpg",
          imageAlt: "Icon for Website Redesign",
        },
        {
          id: "service-9",
          name: "Mobile Responsive Website",
          price: "Included",
          variant: "Optimal On Any Device",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-colorful-splash-3d-background-generative-ai-background_60438-2509.jpg",
          imageAlt: "Icon for Mobile Responsive Website",
        },
        {
          id: "service-10",
          name: "SEO-Friendly Website",
          price: "Included",
          variant: "Boost Online Visibility",
          imageSrc: "http://img.b2bpic.net/free-photo/business-chart-visual-graphics-report-concept_53876-132304.jpg",
          imageAlt: "Icon for SEO-Friendly Website",
        },
      ]}
      title="Our Expert Website Design & Development Services"
      description="From custom business sites to advanced e-commerce platforms, Nexvora delivers tailored web solutions designed to elevate your brand and drive your online success."
    />
  </div>

  <div id="industries" data-section="industries">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Clinics & Hospitals",
        "Restaurants & Cafes",
        "Salons & Beauty Brands",
        "Clothing Brands",
        "Gyms & Fitness Centers",
        "Real Estate Agencies",
        "Online Stores",
        "Local Businesses",
      ]}
      title="Industries We Proudly Serve"
      description="Nexvora specializes in crafting bespoke, high-converting websites for a diverse range of industries, understanding unique business needs to deliver outstanding digital solutions."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="Our Featured Projects & Transformations"
      description="Explore our recent work showcasing stunning website designs and impactful digital transformations across various industries. See the Nexvora difference firsthand."
      blogs={[
        {
          id: "project-1",
          category: "Healthcare",
          title: "Luxury Clinic Website",
          excerpt: "A serene and professional online presence designed for a high-end medical practice, enhancing patient trust and accessibility.",
          imageSrc: "http://img.b2bpic.net/free-photo/general-practitioner-pointing-green-screen-mockup-device_482257-124759.jpg",
          imageAlt: "Luxury Clinic Website Mockup",
        },
        {
          id: "project-2",
          category: "Fashion",
          title: "Dynamic E-commerce Store",
          excerpt: "A visually stunning and highly functional online store for a modern clothing brand, driving sales and brand engagement.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-clothes-laptop-bed-arrangement_23-2149726126.jpg",
          imageAlt: "E-commerce Website for a Clothing Brand",
        },
        {
          id: "project-3",
          category: "Hospitality",
          title: "Gourmet Restaurant Web",
          excerpt: "An elegant and user-friendly website for a fine dining restaurant, featuring online reservations and an immersive menu experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-business-executive-using-wireless-device-cafe_1098-19143.jpg",
          imageAlt: "Restaurant Website Mockup",
        },
        {
          id: "project-4",
          category: "Real Estate",
          title: "Intuitive Property Portal",
          excerpt: "A robust platform for a real estate agency, with advanced search, interactive maps, and captivating property showcases.",
          imageSrc: "http://img.b2bpic.net/free-photo/map-gps-location-direction-position-graphic_53876-21366.jpg",
          imageAlt: "Real Estate Website Mockup",
        },
        {
          id: "project-5",
          category: "Tech Startup",
          title: "Sleek SaaS Platform Site",
          excerpt: "A high-conversion website for a tech startup, effectively communicating value propositions and encouraging software demos.",
          imageSrc: "http://img.b2bpic.net/free-photo/cloud-computing-storage-loading_53876-21207.jpg",
          imageAlt: "Tech Startup Website Mockup",
        },
        {
          id: "project-6",
          category: "Creative",
          title: "Artist Portfolio Showcase",
          excerpt: "A minimalist yet impactful online portfolio for a freelance artist, allowing their work to shine with elegant design and smooth interactions.",
          imageSrc: "http://img.b2bpic.net/free-photo/construction-building-architecture-concept_53876-120128.jpg",
          imageAlt: "Artist Portfolio Website",
        },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "starter",
          title: "Starter Package",
          price: "$1,499",
          period: "one-time payment",
          features: [
            "Professional Website",
            "Mobile Responsive Design",
            "WhatsApp Integration",
            "Contact Form",
            "Fast Delivery",
          ],
          button: {
            text: "Get Started",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/design-artwork-logo-template_23-2149507406.jpg",
          imageAlt: "Starter Package Icon",
        },
        {
          id: "business",
          title: "Business Package",
          price: "$2,999",
          period: "one-time payment",
          features: [
            "Everything in Starter",
            "Premium UI/UX Design",
            "Google Maps Integration",
            "Advanced SEO Optimization",
            "Faster Loading Speed",
          ],
          button: {
            text: "Choose Business",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/structured-building-construction-design-plan-concept_53876-132321.jpg",
          imageAlt: "Business Package Icon",
        },
        {
          id: "premium",
          title: "Premium Package",
          price: "$4,999+",
          period: "one-time payment",
          features: [
            "Everything in Business",
            "E-commerce Features",
            "Online Booking System",
            "Advanced Custom Design",
            "Dedicated Premium Support",
          ],
          button: {
            text: "Go Premium",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-beautiful-crown-concept-with-copy-space_23-2148693210.jpg",
          imageAlt: "Premium Package Icon",
        },
      ]}
      title="Flexible Website Design Packages"
      description="Choose a plan that perfectly aligns with your business needs and budget. Nexvora offers tailored solutions to help your business thrive online."
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <MetricCardOne
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "metric-1",
          value: "24/7",
          title: "Fast Delivery",
          description: "Get your professional website launched swiftly.",
          icon: Gauge,
        },
        {
          id: "metric-2",
          value: "100%",
          title: "Professional Design",
          description: "Stunning, bespoke designs tailored for your brand.",
          icon: Palette,
        },
        {
          id: "metric-3",
          value: "Best",
          title: "Affordable Pricing",
          description: "Premium quality websites without breaking the bank.",
          icon: DollarSign,
        },
        {
          id: "metric-4",
          value: "Growth",
          title: "Business Growth Focus",
          description: "Websites built to attract customers and boost sales.",
          icon: TrendingUp,
        },
        {
          id: "metric-5",
          value: "All",
          title: "Mobile Friendly",
          description: "Flawless experience on any device, desktop to mobile.",
          icon: Smartphone,
        },
        {
          id: "metric-6",
          value: "Modern",
          title: "Modern UI/UX",
          description: "Intuitive and engaging user interfaces for your visitors.",
          icon: Grid,
        },
        {
          id: "metric-7",
          value: "Top",
          title: "SEO Optimized",
          description: "Designed for higher visibility in search engine results.",
          icon: Search,
        },
        {
          id: "metric-8",
          value: "Always",
          title: "Customer Support",
          description: "Dedicated assistance throughout your website journey.",
          icon: Headphones,
        },
      ]}
      title="Why Nexvora is Your Ideal Partner"
      description="Our commitment to quality, affordability, and client success makes us the preferred choice for businesses seeking impactful online solutions and tangible growth."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "test-1",
          name: "Sarah J.",
          date: "May 2024",
          title: "CEO, TechInnovate Solutions",
          quote: "Nexvora built us a stunning, high-converting website that instantly elevated our brand. Their professionalism and attention to detail are unmatched!",
          tag: "Tech Startup",
          avatarSrc: "http://img.b2bpic.net/free-photo/business-woman-walking-down-stairs-using-phone_1303-31362.jpg",
          avatarAlt: "Sarah J. Avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-boardroom-space-within-enterprise-designed-productivity_482257-114714.jpg?_wi=2",
          imageAlt: "female tech ceo headshot",
        },
        {
          id: "test-2",
          name: "Michael R.",
          date: "April 2024",
          title: "Owner, 'The Gourmet Bistro'",
          quote: "Our new restaurant website from Nexvora is beautiful and incredibly easy for our customers to navigate and book tables. Highly recommend!",
          tag: "Restaurant",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-asian-woman-shows-thumbs-up-approves-likes-smth-good-stands-near-cafe-entrance-give-her_1258-199002.jpg",
          avatarAlt: "Michael R. Avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-wearing-white-clothes-using-tablet-close-up_23-2148910217.jpg?_wi=2",
          imageAlt: "female tech ceo headshot",
        },
        {
          id: "test-3",
          name: "Dr. Emily W.",
          date: "March 2024",
          title: "Director, Serenity Health Clinic",
          quote: "The clinic website designed by Nexvora is exactly what we needed. It's professional, trustworthy, and patients find it very user-friendly.",
          tag: "Healthcare",
          avatarSrc: "http://img.b2bpic.net/free-photo/female-doctor-standing-with-arms-crossed_107420-84765.jpg",
          avatarAlt: "Dr. Emily W. Avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphone-tablets-laptop-wooden-table_1232-918.jpg?_wi=2",
          imageAlt: "female tech ceo headshot",
        },
        {
          id: "test-4",
          name: "David K.",
          date: "February 2024",
          title: "Broker, Elite Realty Group",
          quote: "Our real estate website now truly reflects our luxury brand. Nexvora delivered an elegant and functional platform that drives more leads.",
          tag: "Real Estate",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-as-real-estate-agent_23-2151064884.jpg",
          avatarAlt: "David K. Avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/curvy-blue-wave-lines-background-presentation-backdrop_1017-46750.jpg?_wi=2",
          imageAlt: "female tech ceo headshot",
        },
        {
          id: "test-5",
          name: "Jessica L.",
          date: "January 2024",
          title: "Founder, 'Chic Threads'",
          quote: "As a clothing brand, our online store is everything. Nexvora created a visually stunning e-commerce site that performs exceptionally well!",
          tag: "E-commerce",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-man-going-out-shopping-various-consumer-goods_23-2151669828.jpg",
          avatarAlt: "Jessica L. Avatar",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=oy7bpc&_wi=2",
          imageAlt: "female tech ceo headshot",
        },
      ]}
      title="What Our Clients Say"
      description="Hear directly from business owners who have experienced significant growth and success with their Nexvora-designed websites, transforming their online presence."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "Why does my business need a professional website?",
          content: "A professional website establishes credibility, showcases your services 24/7, reaches a wider audience, and serves as a powerful tool for lead generation and sales, driving business growth.",
        },
        {
          id: "faq-2",
          title: "How long does it take to build a website?",
          content: "The timeline varies based on complexity, but a standard business website can be completed within 2-4 weeks. E-commerce or highly customized sites may take longer, but we prioritize fast delivery.",
        },
        {
          id: "faq-3",
          title: "Can customers contact me directly through WhatsApp on the website?",
          content: "Yes! We integrate easy WhatsApp contact functionality, allowing your customers to connect with you instantly with a single click from your website, enhancing customer service.",
        },
        {
          id: "faq-4",
          title: "Will the website work perfectly on mobile devices?",
          content: "Absolutely. All websites designed by Nexvora are fully responsive and optimized for mobile-first experience, ensuring a seamless and visually appealing experience across all devices and screen sizes.",
        },
        {
          id: "faq-5",
          title: "Do you offer website redesign services for existing sites?",
          content: "Yes, we specialize in modernizing and redesigning outdated websites. We transform old sites into sleek, high-performing, and conversion-focused platforms that truly reflect your brand.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our website design and development services, our process, and how we help your business grow."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Let’s Build Your Business Website"
      description="Need a professional website for your business? Contact Nexvora today and take your business online with a premium, high-converting website designed for success."
      inputs={[
        {
          name: "fullName",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "businessName",
          type: "text",
          placeholder: "Business Name",
          required: true,
        },
        {
          name: "phoneNumber",
          type: "tel",
          placeholder: "Phone Number (e.g., 03196531062)",
          required: true,
        },
        {
          name: "emailAddress",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      multiSelect={{
        name: "websiteTypeNeeded",
        label: "Website Type Needed",
        options: [
          "Business Website",
          "Clinic Website",
          "Restaurant Website",
          "E-commerce Website",
          "Real Estate Website",
          "Portfolio Website",
          "Landing Page",
          "Website Redesign",
          "Other",
        ],
      }}
      textarea={{
        name: "message",
        placeholder: "Tell us about your project and needs...",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-pushpins-showing-destination-points-map_23-2147837128.jpg"
      imageAlt="Modern map illustration with Nexvora's business location"
      mediaAnimation="slide-up"
      mediaPosition="left"
      buttonText="Get Free Quote"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About Us",
              href: "#why-choose-us",
            },
            {
              label: "Portfolio",
              href: "#portfolio",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Business Websites",
              href: "#services",
            },
            {
              label: "E-commerce",
              href: "#services",
            },
            {
              label: "Website Redesign",
              href: "#services",
            },
            {
              label: "Landing Pages",
              href: "#services",
            },
          ],
        },
        {
          title: "Contact Us",
          items: [
            {
              label: "Phone: 03196531062",
              href: "tel:+923196531062",
            },
            {
              label: "Email: webnexvora@gmail.com",
              href: "mailto:webnexvora@gmail.com",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/03196531062",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Facebook",
              href: "#",
              imageSrc: "http://img.b2bpic.net/free-photo/flag-sign-right-side_187299-45945.jpg",
            },
            {
              label: "Twitter",
              href: "#",
              imageSrc: "http://img.b2bpic.net/free-vector/social-media-logo-collection_23-2148077778.jpg",
            },
            {
              label: "LinkedIn",
              href: "#",
              imageSrc: "http://img.b2bpic.net/free-photo/3d-felt-linkedin-logo_23-2152000277.jpg",
            },
            {
              label: "Instagram",
              href: "#",
              imageSrc: "http://img.b2bpic.net/free-vector/social-media-icons-pack-diamond-shape_1017-8518.jpg",
            },
          ],
        },
      ]}
      bottomLeftText="© 2026 Nexvora. All Rights Reserved."
      bottomRightText="Professional Website Design & Business Growth Solutions."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

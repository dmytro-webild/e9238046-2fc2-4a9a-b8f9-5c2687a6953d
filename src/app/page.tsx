"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactText from '@/components/sections/contact/ContactText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Coffee, MapPin, Mountain, Sun, Waves } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "Experience",          id: "features"},
        {
          name: "Testimonials",          id: "testimonials"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="AlpenItalia Retreat"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars"}}
      title="Italian Warmth, Alpine Majesty."
      description="Discover a unique sanctuary where Mediterranean hospitality meets the serene beauty of the Swiss Alps. Your ultimate retreat awaits."
      tag="Luxury Retreat"
      buttons={[
        {
          text: "Book Your Stay",          href: "#contact"},
        {
          text: "Discover Experiences",          href: "#features"},
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-interior-design-interior_23-2151929514.jpg",          imageAlt: "AlpenItalia Exterior"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/people-enjoying-glass-wine-vineyard-with-stunning-nature-landscape_23-2151514954.jpg",          imageAlt: "Luxurious Suite"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-tank-container-water-storage_23-2151748243.jpg",          imageAlt: "Mountain View"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rice-with-meat-red-sauce-mint-side-view_141793-4516.jpg",          imageAlt: "Gourmet Dining"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mesmerizing-view-mountains-covered-snow-sunrise_181624-15487.jpg",          imageAlt: "Alpine Gardens"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/interior-modern-bathroom-with-window-overlooking-city_169016-26294.jpg",          imageAlt: "Terrace View"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="A Legacy of Hospitality"
      metrics={[
        {
          icon: MapPin,
          label: "Locations",          value: "1"},
        {
          icon: Coffee,
          label: "Rooms",          value: "24"},
        {
          icon: Mountain,
          label: "Altitude",          value: "1800m"},
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="blur-reveal"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Sun,
          title: "Italian Culinary Delights",          description: "Authentic recipes crafted from locally sourced Swiss and Italian ingredients."},
        {
          icon: Waves,
          title: "Alpine Wellness Spa",          description: "Rejuvenate with treatments inspired by mountain botanicals and ancient rituals."},
        {
          icon: Mountain,
          title: "Breathtaking Trails",          description: "Private access to hiking and ski paths offering panoramic mountain views."},
      ]}
      title="The AlpenItalia Experience"
      description="Thoughtfully curated amenities designed to soothe your soul and elevate your senses."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="blur-reveal"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          name: "Sofia Rossi",          role: "Travel Blogger",          testimonial: "The perfect blend of Italian hospitality and Swiss tranquility. Unforgettable.",          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-with-cup-coffee-cafe_624325-55.jpg"},
        {
          id: "2",          name: "Markus Weber",          role: "Architect",          testimonial: "A masterclass in interior design and alpine comfort. Absolutely stunning.",          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-tropical-vacation-asia-summer-style-white-boho-dress-sneakers-digital-photo-camera-traveler-straw-hat-smiling-boho_285396-6223.jpg"},
        {
          id: "3",          name: "Elena Dumont",          role: "Wellness Coach",          testimonial: "The spa treatments are simply divine. I left feeling completely reborn.",          imageSrc: "http://img.b2bpic.net/free-photo/elegant-woman-waiting-restaurant_1140-520.jpg"},
        {
          id: "4",          name: "Luca Moretti",          role: "Chef",          testimonial: "The culinary journey here is authentic, fresh, and truly inspired.",          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-with-beard-posing-cafe-with-tropical-interior-talking-mobyle-phone_273443-5142.jpg"},
        {
          id: "5",          name: "Anna Schmidt",          role: "Traveler",          testimonial: "The views are etched in my memory. Can't wait to return to my second home.",          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-with-hat-posing_23-2148601989.jpg"},
      ]}
      title="Our Guests' Stories"
      description="Authentic experiences from those who have found their escape with us."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient"}}
      text="Are you ready to escape to the peaks? Contact us today to secure your slice of alpine paradise."
      buttons={[
        {
          text: "Contact Us",          href: "mailto:hello@alpenitalia.com"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="AlpenItalia"
      leftLink={{
        text: "Terms of Service",        href: "#"}}
      rightLink={{
        text: "Privacy Policy",        href: "#"}}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

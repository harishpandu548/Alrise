export interface TextSlide {
  heading: string;
  subheading: string;
  frameStart: number;
  frameEnd: number;
}

export interface ServiceGroup {
  id: string;
  imagePath: string;
  frameCount: number;
  ext: string;
  slides: TextSlide[];
}

export const services: ServiceGroup[] = [
  {
    id: "lift-installation",
    imagePath: "/images/alrise-lift-imgs-1",
    frameCount: 240,
    ext: "jpg",
    slides: [
      { heading: "Architectural Ascent.", subheading: "Engineering vertical journeys with aesthetic precision and structural integrity.", frameStart: 0, frameEnd: 60 },
      { heading: "Mastering Elevation.", subheading: "From complex civil foundations to advanced electronic command centers.", frameStart: 65, frameEnd: 120 },
      { heading: "Certified Safety.", subheading: "Zero-compromise engineering protocols for life-long vertical reliability.", frameStart: 125, frameEnd: 180 },
      { heading: "Future Ready.", subheading: "Smart IoT-enabled systems designed for the buildings of tomorrow.", frameStart: 185, frameEnd: 239 },
    ],
  },
  {
    id: "escalator-installation",
    imagePath: "/images/alrise-Escalator-imgs-2",
    frameCount: 240,
    ext: "jpg",
    slides: [
      { heading: "Continuous Flow.", subheading: "Optimizing urban movement through high-capacity, silent-drive engineering.", frameStart: 0, frameEnd: 60 },
      { heading: "Heavy-Duty Grace.", subheading: "Systems built for millions, designed to operate with frictionless elegance.", frameStart: 65, frameEnd: 120 },
      { heading: "Seamless Transit.", subheading: "Integrating smooth transitions into the pulse of commercial infrastructure.", frameStart: 125, frameEnd: 180 },
      { heading: "Silent Performance.", subheading: "Ultra-quiet drive technology ensuring a peaceful environment.", frameStart: 185, frameEnd: 239 },
    ],
  },
  {
    id: "travelator-installation",
    imagePath: "/images/alrise-Travelator-imgs-3",
    frameCount: 240,
    ext: "jpg",
    slides: [
      { heading: "Infinite Horizon.", subheading: "Bridging architectural distances with effortless horizontal mobility.", frameStart: 0, frameEnd: 60 },
      { heading: "Smart Propulsion.", subheading: "Intelligent drive systems that adapt to traffic patterns in real-time.", frameStart: 65, frameEnd: 120 },
      { heading: "Endless Efficiency.", subheading: "Low-energy, high-durability solutions for airports and major hubs.", frameStart: 125, frameEnd: 180 },
      { heading: "Global Standards.", subheading: "Meeting international safety codes for high-density public spaces.", frameStart: 185, frameEnd: 239 },
    ],
  },
  {
    id: "elevator-modifications",
    imagePath: "/images/alrise-ElevatorModifications-imgs-4",
    frameCount: 180,
    ext: "jpg",
    slides: [
      { heading: "Next-Gen Legacy.", subheading: "Transforming heritage infrastructure with cutting-edge modernization tech.", frameStart: 0, frameEnd: 45 },
      { heading: "Drive Evolution.", subheading: "Replacing aging mechanics with high-efficiency V3F drive intelligence.", frameStart: 50, frameEnd: 90 },
      { heading: "Design Rebirth.", subheading: "Renewing luxury aesthetics to match the speed of modern architecture.", frameStart: 95, frameEnd: 135 },
      { heading: "Eco Retrofit.", subheading: "Reducing energy consumption by up to 40% with smart power modules.", frameStart: 140, frameEnd: 179 },
    ],
  },
  {
    id: "elevator-maintenance",
    imagePath: "/images/alrise-elevator_maintainance-imgs-5",
    frameCount: 240,
    ext: "jpg",
    slides: [
      { heading: "Proactive Vigilance.", subheading: "Predicting maintenance needs before they interrupt your daily flow.", frameStart: 0, frameEnd: 60 },
      { heading: "Universal Expertise.", subheading: "Mastery across all global brands with genuine engineering standards.", frameStart: 65, frameEnd: 120 },
      { heading: "Absolute Uptime.", subheading: "Ensuring your vertical lifeline never stops. Reliable. Certified. Expert.", frameStart: 125, frameEnd: 180 },
      { heading: "Instant Response.", subheading: "Rapid support network ensuring help is always just a call away.", frameStart: 185, frameEnd: 239 },
    ],
  },
];

"use client";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import comclarkIconDark from "@/public/images/waveXLogo.png";
import chaos from "@/public/images/chaos.svg";
import quickStartImage from "@/public/images/quick-start-image.png";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import services from "@/public/images/services.png";
import office from "@/public/images/office.png";
import port from "@/public/images/port.png";
import system from "@/public/images/system.png";
import plant from "@/public/images/plant.png";
import desert from "@/public/images/desert.png";
import disaster from "@/public/images/disaster.png";
import government from "@/public/images/government.png";

import starlink from "@/public/images/starlink.png";
import kids from "@/public/images/kids.png";
import satcom from "@/public/images/move.jpg";

import {
  Box,
  Circle,
  Facebook,
  Linkedin,
  Twitter,
  Snail,
  X,
  Orbit,
  Waves,
} from "lucide-react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
import lottieAnimation from "@/public/lottiefiles/hero.json";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
// import ParallaxExperiences from "./components/parallax";
// import ParallaxExperts from "./components/parallax-experts";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
// import { useInView as divInView } from "react-intersection-observer";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import axios from "axios";
import toast from "react-hot-toast";
import { IOptions, RecursivePartial } from "@tsparticles/engine";
// import { useAuthStore } from "@/components/state-management/useAuthStore";

const formSchema = z.object({
  firstname: z.string().min(2, {
    message: "Firstname must be at least 2 characters long.",
  }),
  lastname: z.string().min(2, {
    message: "Lastname must be at least 2 characters long.",
  }),
  email: z.string().email().min(5).max(50),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters long.",
  }),
});

export default function Home() {
  const router = useRouter();
  // const { token } = useAuthStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [emailLoading, setEmailLoading] = useState(false);
  const localCoverageRef = useRef<HTMLDivElement | null>(null);
  const [current, setCurrent] = useState(0); // Current slide index
  const [hasMounted, setHasMounted] = useState(false);
  const [hasAnimatedOnce, setHasAnimatedOnce] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (hasMounted) {
      setHasAnimatedOnce(true);
    }
  }, [current, hasMounted]);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      message: "",
    },
  });

  const clientInquiryEmail = async (values: z.infer<typeof formSchema>) => {
    setEmailLoading(true);

    const payload = {
      first_name: values.firstname,
      last_name: values.lastname,
      email: values.email,
      message: values.message,
      terms: true, // required by checkbox
    };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}api/contact_us/`,
        payload
      );

      if(response.status === 200){
        toast.success(response.data.message);
      }
      form.reset();
    } catch (error) {
      console.error("Submission failed", error);
      toast.error("Submission failed. Please try again.");
    } finally {
      setEmailLoading(false);
    }
  };

  // const scrollToLocalCoverage = () => {
  //   if (localCoverageRef.current) {
  //     setPlan("localplan");
  //     localCoverageRef.current.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //     });
  //   }
  // };

  const globalCoverageRef = useRef<HTMLDivElement | null>(null);

  // const scrollToGlobalCoverage = () => {
  //   if (globalCoverageRef.current) {
  //     setPlan("globalplan");
  //     globalCoverageRef.current.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //     });
  //   }
  // };

  const callToActionRef = useRef<HTMLDivElement | null>(null);

  const scrollToCallToActionCoverage = () => {
    if (callToActionRef.current) {
      callToActionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // const Model1 = () => {
  //   const { scene } = useGLTF("/3dmodel/Standard_Open.glb");
  //   return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  // };

  // const Model2 = () => {
  //   const { scene } = useGLTF("/3dmodel/Starlink_G4_Enterprise_Dish.glb");
  //   return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  // };

  // const Model3 = () => {
  //   const { scene } = useGLTF("/3dmodel/Flat_High_Performance_Starlink.glb");
  //   return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  // };

  const Model4 = () => {
    const { scene } = useGLTF("/3dmodel/Standard_Open_1.glb");
    return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  };

  const Model5 = () => {
    const { scene } = useGLTF("/3dmodel/Starlink_G4_Enterprise_Dish_1.glb");
    return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  };

  const Model6 = () => {
    const { scene } = useGLTF("/3dmodel/Flat_High_Performance_Starlink_1.glb");
    return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  };

  const Model7 = () => {
    const { scene } = useGLTF("/3dmodel/Starlink_G4_Mini_Dish.glb");
    return <primitive object={scene} scale={0.005} position={[0.2, -0.5, 0]} />;
  };

  //   {
  //     title: "STANDARD KIT",
  //     description: "RELIABLE & EASY TO SET UP",
  //     items: [
  //       "Standard v4 Starlink Antenna",
  //       "Kickstand",
  //       "Router",
  //       "15m Starlink Cable",
  //       "1.5m AC Cable",
  //       "1.5m Power Supply Cable",
  //     ],
  //     model: Model1,
  //     perfectFor: "Community Wi-Fi, Remote Learning, Telemedicine",
  //     speed: "Up to 220 Mbps download",
  //     lowLatency: "Ideal for video calls, streaming & online collaboration",
  //     bestFor:
  //       "Schools, Rural communities, Small businesses, NGOs, Emergency response units",
  //     whyChooseThis:
  //       "Affordable and efficient for daily online activities with easy self-installation!",
  //   },
  //   {
  //     title: "ENTERPRISE KIT",
  //     description: "SECURE & SCALABLE",
  //     items: [
  //       "Standard v4 Starlink Antenna",
  //       "Power Supply",
  //       "Power Supply Mount",
  //       "50m Enterprise Cable",
  //       "1.8m AC Cable",
  //       "5m Power Supply Cable",
  //     ],
  //     model: Model2,
  //     perfectFor: "Banking, finance, utilities, police & military",
  //     speed: "Up to 220 Mbps download",
  //     lowLatency:
  //       "Superior performance for high-bandwidth applications & multi-user environments",
  //     bestFor:
  //       "High-security sectors, government agencies, remote office locations",
  //     whyChooseThis:
  //       "Designed for industries needing uninterrupted, secure, and high-capacity connections.",
  //   },
  //   {
  //     title: "FLAT HIGH-PERFORMANCE KIT",
  //     description: "SUPERIOR PERFORMANCE IN EXTREME CONDITIONS",
  //     items: [
  //       "Flat High Performance Starlink",
  //       "Power Supply, Power Supply Mount",
  //       "Router",
  //       "Router Mount",
  //       "8m Starlink Cable",
  //       "5m Ethernet Cable",
  //       "2m Router Cable",
  //       "two 1.8m AC Cables",
  //     ],
  //     model: Model3,
  //     perfectFor:
  //       "Commercial fishing, shipping & logistics, leisure & yachting",
  //     speed: "Up to 250 Mbps download",
  //     lowLatency:
  //       "Optimized for seamless real-time communication & high-demand applications",
  //     bestFor:
  //       "RVs & Off-Grid Vehicles, Maritime users, Emergency services, Military & defense operations, Extreme weather conditions",
  //     whyChooseThis:
  //       "Ideal for users who need uninterrupted high-speed internet even in motion or harsh environments!",
  //   },
  //   {
  //     title: "FasdasdLAT HIGH-PERFORMANCE KIT",
  //     description: "asdasdSUPERIOR PERFORMANCE IN EXTREME CONDITIONS",
  //     items: [
  //       "asdFlat High Performance Starlink",
  //       "asdPower Supply, Power Supply Mount",
  //       "asdRouter",
  //       "asdRouter Mount",
  //       "8asdm Starlink Cable",
  //       "5masd Ethernet Cable",
  //       "2asdm Router Cable",
  //       "twasdo 1.8m AC Cables",
  //     ],
  //     model: Model4,
  //     perfectFor:
  //       "Commercial fishing, shipping & logistics, leisure & yachting",
  //     speed: "Up to 250 Mbps download",
  //     lowLatency:
  //       "Optimized for seamless real-time communication & high-demand applications",
  //     bestFor:
  //       "RVs & Off-Grid Vehicles, Maritime users, Emergency services, Military & defense operations, Extreme weather conditions",
  //     whyChooseThis:
  //       "Ideal for users who need uninterrupted high-speed internet even in motion or harsh environments!",
  //   },
  // ];

  const localCoverage = [
    {
      plan: "Light Local Plan",
      data_allocation: "50GB WAVEX",
      description: "Ideal for light users and essential online tasks.",

      details: {
        data_allocation: "50GB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
    {
      plan: "Standard Local Plan",
      data_allocation: "500GB WAVEX",
      description: "For moderate usage by small businesses and remote workers.",

      details: {
        data_allocation: "500GB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
    {
      plan: "Plus Local Plan",
      data_allocation: "1TB WAVEX",
      description: "Great for large file transfers and multiple users..",

      details: {
        data_allocation: "1TB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
    {
      plan: "Premium Local Plan",
      data_allocation: "2TB WAVEX",
      description: "High-bandwidth operations and large teams.",

      details: {
        data_allocation: "2TB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
  ];

  const globalCoverage = [
    {
      plan: "Light Global Plan",
      data_allocation: "50GB WAVEX",
      description:
        "Essential data for navigation, updates, and light use at sea.",
      description1:
        " Best for small businesses or remote workers with minimal data needs.",
      details: {
        data_allocation: "50GB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
    {
      plan: "Standard Global Plan",
      data_allocation: "500GB WAVEX",
      description: "Reliable internet for crew comms and onboard systems.",
      description1:
        "Ideal for remote workers, small businesses, and travelers needing reliable data.",
      details: {
        data_allocation: "500GB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
    {
      plan: "Plus Global Plan",
      data_allocation: "1TB WAVEX",
      description:
        "Supports remote work, file transfers, and video calls offshore.",
      description1:
        "Recommended for businesses with multiple users and high-bandwidth applications.",
      details: {
        data_allocation: "1TB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
    {
      plan: "Premium Global Plan",
      data_allocation: "2TB WAVEX",
      description: "Enterprise-grade for large vessels",
      description1:
        "Recommended for businesses with multiple users and high-bandwidth applications.",
      details: {
        data_allocation: "2TB",
        MIR_down: "220MBPS",
        MIR_up: "220MBPS",
      },
      cta: "Talk to our Experts",
    },
  ];

  // const inViewMap = starlinkKits.map((_, index) => {
  //   const { ref, inView } = divInView({
  //     threshold: 0.5,
  //     triggerOnce: false,
  //   });

  //   return { ref, inView, index };
  // });

  // useEffect(() => {
  //   const firstVisibleKit = inViewMap.find(({ inView }) => inView);
  //   if (firstVisibleKit) {
  //     setActiveKit(firstVisibleKit.index);
  //   }
  // }, [inViewMap, setActiveKit]);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    });
  }, []);

  const options: RecursivePartial<IOptions> = useMemo(
    () => ({
      background: {
        color: {
          value:
            "linear-gradient(90deg, hsla(0, 0%, 0%, 1) 51%, hsla(179, 33%, 48%, 1) 100%, hsla(179, 33%, 48%, 1) 100%)",
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "repulse",
          },
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 200,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: "#ffffff",
        },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: true,
          opacity: 0.1,
          width: 1,
        },
        move: {
          direction: "none", // this is valid
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 2,
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 80,
        },
        opacity: {
          value: 0.1,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 5 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  const slides = [
    {
      title1: "CONNECTIVITY",
      title2: "BEYOND FIBER",
      valueProp:
        "Over 9,000+ users across the country are now enjoying seamless, reliable, and high-speed internet — and you could be next.",
      colorWord: "9,000+",

      lottie: lottieAnimation,
      image: null,
    },
    {
      title1: "EXPERIENCE ",
      title2: "NEXT-LEVEL CONNECTIVITY",
      valueProp:
        "Bringing High Speed, Low Latency internet to even the most remote locations",
      colorWord: "remote locations",
      lottie: null,
      image: starlink,
    },
    {
      title1: "EMPOWERING",
      title2: "EDUCATION",
      valueProp: "Bringing Learning in every corner",
      colorWord: "every corner",
      lottie: null,
      image: kids,
    },
    {
      title1: "CONNECTION",
      title2: "IN MOTION",
      valueProp: "Powering across every location",
      colorWord: "every location",
      lottie: null,
      image: satcom,
    },
  ];

  const interactionTimeout = useRef<NodeJS.Timeout | null>(null);
  const autoSlideInterval = useRef<NodeJS.Timeout | null>(null);

  const startAutoSlide = useCallback(() => {
    autoSlideInterval.current = setInterval(() => {
      setCurrent((prev: number) => (prev + 1) % slides.length);
    }, 5000);
  }, [slides.length]);

  const handleDotClick = (index: number) => {
    setCurrent(index);
    if (autoSlideInterval.current) clearInterval(autoSlideInterval.current);
    if (interactionTimeout.current) clearTimeout(interactionTimeout.current);

    interactionTimeout.current = setTimeout(() => {
      startAutoSlide();
    }, 8000);
  };

  useEffect(() => {
    startAutoSlide();
    return () => {
      if (autoSlideInterval.current) clearInterval(autoSlideInterval.current);
      if (interactionTimeout.current) clearTimeout(interactionTimeout.current);
    };
  }, [startAutoSlide]);

  const { title1, title2, valueProp, colorWord } = slides[current];

  const renderValueProp = () => {
    const parts = valueProp.split(colorWord);
    return (
      <>
        {parts[0]}
        <span className="font-bold text-[#53A4A3]">{colorWord}</span>
        {parts[1]}
      </>
    );
  };

  type FaqCategory =
    | "General"
    | "Plans & Pricing"
    | "Installation & Setup"
    | "Technical Support";

  const faqData: Record<FaqCategory, { question: string; answer: string }[]> = {
    General: [
      {
        question: "What is Comclark WaveX?",
        answer:
          "Comclark WaveX is a reliable high-speed internet solution designed for both urban and remote areas. It delivers stable connectivity via advanced fiber and satellite technologies.",
      },
      {
        question: "Who can use Comclark WaveX?",
        answer:
          "WaveX is ideal for households, businesses, farms, and institutions that require consistent internet access—even in underserved or geographically isolated locations.",
      },
    ],
    "Plans & Pricing": [
      {
        question: "What internet plans are available under WaveX?",
        answer:
          "WaveX offers flexible plans based on speed and data requirements. Residential, business, and enterprise packages are available, starting from basic 10Mbps plans up to 100Mbps+ for heavy users.",
      },
      {
        question: "Are there any installation fees?",
        answer:
          "Yes, a one-time installation fee may apply depending on the package and location. Special promos may waive these fees, so check with our sales team for current offers.",
      },
      {
        question: "Is there a contract or lock-in period?",
        answer:
          "Most WaveX plans come with a 24-month contract. However, prepaid and shorter-term packages may be available in select areas.",
      },
    ],
    "Installation & Setup": [
      {
        question: "How long does installation take?",
        answer:
          "Installation typically takes 3–7 working days after confirmation. Timing may vary depending on location, site readiness, and weather conditions (for satellite setup).",
      },
      {
        question: "What equipment is included?",
        answer:
          "Depending on the service type, your package may include a modem/router and a satellite dish or fiber terminal. All necessary equipment is provided by Comclark installers.",
      },
    ],
    "Technical Support": [
      {
        question: "What should I do if my connection is slow or down?",
        answer:
          "You can troubleshoot by restarting your modem/router. If the issue persists, contact our 24/7 support team through the hotline or WaveX portal for assistance.",
      },
      {
        question: "Is technical support available on weekends?",
        answer:
          "Yes! Our support team is available 24/7, including weekends and holidays, to ensure uninterrupted service.",
      },
    ],
  };

  const categories: FaqCategory[] = [
    "General",
    "Plans & Pricing",
    "Installation & Setup",
    "Technical Support",
  ];

  const [activeCategory, setActiveCategory] = useState<FaqCategory>("General");
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-x-hidden bg-black"
    >
      <Particles
        id="tsparticles"
        options={options}
        className="absolute top-0 left-0 h-full w-full z-0  pointer-events-none"
      />
      <div className="relative h-fit w-full flex flex-col">
        <div className="w-full p-4 lg:p-6 break-1500-1599:px-10  2xl:px-10 z-10">
          <div className="flex flex-row justify-between items-center ">
            <div className="flex flex-row gap-8 items-center">
              <p className="font-poppins-regular text-white text-xs 3xl:text-sm">
                Acclerating the ICT Revolution
              </p>
            </div>
            <div
              onClick={() => router.push("/admin")}
              className="z-10 bg-teal-500 font-poppins-regular text-white px-6 py-2 rounded-full cursor-pointer hover:scale-105 transition-all  "
            >
              LOGIN
            </div>
          </div>
        </div>

        {/* Landingv */}
        <div className="flex-1 flex flex-col w-full px-4 sm:px-6 lg:px-20 xl:px-4 2xl:px-0 h-screen transition-all duration-700  xl:-mt-20 	break-1500-1599:px-4 break-1500-1599:mt-6  break-1900-1999:-mt-64  	break-2000-2099:-mt-40 z-0 ">
          <div className="w-full flex flex-col lg:flex-row justify-between items-center  xl:-translate-y-4  2xl:-translate-y-20 break-1900-1999:-translate-y-0   ">
            {/* LEFT CONTENT */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-center text-center lg:text-center gap-4 2xl:gap-2 break-1500-1599:-mt-24  break-1900-1999:gap-6 px-0">
              <div className="w-48 h-48 lg:w-52 lg:h-52 xl:w-40 xl:h-40  break-1500-1599:lg:w-54  break-1500-1599:lg:h-54  break-1900-1999:lg:w-64 break-1900-1999:lg:h-64       flex justify-center lg:justify-center">
                <Image
                  src={comclarkIconDark}
                  className="object-contain"
                  alt="Comclark Logo"
                  priority
                  quality={100}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full flex flex-col items-center lg:items-center -mt-10"
              >
                <motion.p
                  key={`title1-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="font-anton italic text-3xl sm:text-4xl md:text-4xl lg:text-6xl xl:text-5xl 2xl:text-8xl text-white tracking-wider"
                >
                  {title1}
                </motion.p>
                <motion.p
                  key={`title2-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-anton italic text-2xl sm:text-3xl  md:text-3xl lg:text-4xl xl:text-4xl 2xl:text-7xl text-white tracking-wide"
                >
                  {title2}
                </motion.p>
              </motion.div>

              <motion.div
                key={`desc-${current}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="max-w-xl"
              >
                <p className="font-poppins-regular text-sm sm:text-base text-white text-center lg:text-center leading-relaxed">
                  {renderValueProp()}
                </p>
              </motion.div>

              {/* CTA Buttons + Pagination */}
              <div className="pt-6 flex flex-col items-center lg:items-center gap-4">
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <button
                    className="font-anton text-base sm:text-lg lg:text-xl text-white rounded-full bg-[#099c98] py-2 px-6"
                    onClick={() => {
                      document
                        .getElementById("form")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    GET CONNECTED TODAY
                  </button>
                  <button
                    className="font-anton text-base sm:text-lg lg:text-xl text-white rounded-full bg-[#099c98] py-2 px-6"
                    onClick={() => {
                      document
                        .getElementById("plans")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    EXPLORE PLANS
                  </button>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center lg:justify-center mt-2 space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleDotClick(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === current
                          ? "bg-[#53A4A3] scale-125"
                          : "bg-white/50 hover:bg-white"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="w-full lg:w-1/2 flex justify-center items-center -translate-y-10 md:mt-5 xl:pt-10 	 break-1500-1599:-mt-20 break-1900-1999:pt-52 relative z-20">
              <div className="relative w-[800px] h-[450px] md:w-[300px] md:h-[300px] lg:w-[500px] lg:h-[500px]  xl:lg:w-[800px]	 xl:lg:h-[550px]	break-1500-1599:lg:w-[700px] break-1500-1599:h-[840px]  break-1500-1599:pl-10  break-1900-1999:lg:w-[900px] break-1900-1999:h-[950px]   shadow-lg flex items-center justify-center overflow-hidden group">
                {slides[current].lottie ? (
                  <div
                    className="w-[800px] h-[450px] md:w-[300px] md:h-[300px] 
                   lg:w-[400px] lg:h-[400px] xl:w-[400px] xl:h-[400px]  break-1000-1099:h-[640px] break-1000-1099:lg:w-[300px]   break-1500-1599:h-[840px] 
                   break-1900-1999:lg:w-[500px] break-1900-1999:lg:h-[800px] 
                   flex items-center justify-center"
                  >
                    <Lottie
                      animationData={slides[current].lottie}
                      loop={true}
                      className="transform scale-[2.5] xl:scale-[2.0] break-1500-1599:scale-[2.5] 2xl:scale-[2.5] 2xl:-mt-20 mt-4 break-1500-1599:pr-10 "
                    />
                  </div>
                ) : slides[current].image ? (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={slides[current].image?.src || current}
                        initial={
                          hasAnimatedOnce ? { opacity: 0, x: -50 } : false
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="absolute inset-0 z-10 w-full h-full"
                      >
                        <Image
                          src={slides[current].image}
                          alt={`${slides[current].title1} image`}
                          className="object-cover h-full"
                          fill
                          priority
                        />
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute left-0 top-0 bottom-0 w-1/3 z-20 bg-gradient-to-r from-black via-black/10 to-transparent pointer-events-none hidden lg:block" />
                  </>
                ) : (
                  <div className="text-center text-sm text-gray-500">
                    No visual available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col gap-8 justify-center items-center xl:mt-40 break-1000-1099:mt-40 break-1900-1999:mt-60 break-1000-1099:px-36 text-white px-4 sm:px-6 md:px-20 lg:px-10 xl:px-40"
        >
          {/* Heading */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="font-anton text-2xl sm:text-3xl lg:text-5xl xl:text-4xl break-1900-1999:text-5xl text-center"
          >
            WHY CHOOSE COMCLARK <span className="text-teal-500">WAVEX</span>
          </motion.p>

          {/* Subtext */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center font-poppins-light text-sm sm:text-base max-w-md sm:max-w-lg lg:max-w-2xl"
          >
            <p>
              Reliable satellite internet backed by ComClark&apos;s managed
              services, local expertise, and enterprise-grade integration.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <div className="flex flex-col gap-10 sm:gap-14 lg:gap-20 mt-6 lg:flex-row justify-center items-center w-full px-2">
            {[services, government, system].map((icon, index) => {
              const titles = [
                "MANAGED-SERVICE EXPERIENCE",
                "LOCAL GOVERNMENT & ENTERPRISE INTEGRATION",
                "END-TO-END SYSTEMS INTEGRATION",
              ];
              const descriptions = [
                "ComClark offers end-to-end support — from setup and provisioning to ongoing maintenance — ensuring worry-free deployment.",
                "Specialized in serving LGUs and businesses, ComClark provides tailored onboarding, localized support, and sector-specific solutions.",
                "As a true systems integrator, ComClark ensures Starlink works harmoniously with your infrastructure, network security, and operational requirements.",
              ];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.3,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true }}
                  className="text-center flex flex-col gap-4 rounded-lg p-6 w-full max-w-xs sm:max-w-sm h-auto lg:h-[26rem] bg-white/5 backdrop-blur-md shadow-md"
                >
                  <Image
                    src={icon}
                    alt={titles[index]}
                    className="w-20 sm:w-24 mx-auto mb-4 mt-4"
                  />
                  <h3 className="font-anton text-lg sm:text-xl break-1900-1999:text-2xl mb-2">
                    {titles[index]}
                  </h3>
                  <p className="text-sm sm:text-base">{descriptions[index]}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Image Section */}
        <div className="relative w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 py-10 sm:py-12 md:py-16 mt-16 sm:mt-24 md:mt-32 lg:mt-40">
          <div className="flex flex-col lg:flex-row gap-10 sm:gap-12 p-4 sm:p-6 lg:p-10 z-50 rounded">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 text-white"
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="font-anton text-2xl sm:text-3xl lg:text-5xl text-white"
              >
                <span className="text-teal-500">QUICK</span> FROM THE START.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="font-poppins-regular text-xs sm:text-sm lg:text-lg mt-2 sm:mt-4"
              >
                No warmups. <span className="text-teal-500">No waiting</span>.
                Just <span className="text-teal-500">instant speed</span> from
                the very first second you connect.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="font-poppins-regular text-xs sm:text-sm lg:text-lg"
              >
                Our technology is built for performance that kicks in the moment
                you’re online —{" "}
                <span className="text-teal-500">
                  delivering blazing fast internet right from the start.
                </span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="font-poppins-regular text-xs sm:text-sm lg:text-lg"
              >
                Whether you’re <span className="text-teal-500">streaming</span>,{" "}
                <span className="text-teal-500">gaming</span>, or{" "}
                <span className="text-teal-500">working remotely</span>, you’ll
                experience a connection that’s always ready to go, no lag in
                sight. Why wait when you can fly? With us, you’re quick from the
                start.
              </motion.p>
            </motion.div>

            {/* Image & Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 flex flex-col items-center gap-6 sm:gap-8"
            >
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="relative w-full h-48 sm:h-64 md:h-80 lg:h-[450px]"
              >
                <Image
                  src={quickStartImage}
                  alt="quickStartImage"
                  fill
                  className="rounded"
                  style={{ objectFit: "cover" }}
                />
              </motion.div>

              {/* Icons */}
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                {/* Icon 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col items-center gap-1 sm:gap-2 w-20"
                >
                  <Snail className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-teal-500" />
                  <X className="absolute -top-5 h-14 w-14 sm:h-20 sm:w-20 lg:h-24 lg:w-24 text-white" />
                  <p className="font-poppins-lightItalic text-xs sm:text-sm text-center text-white">
                    Zero-Delay Launch
                  </p>
                </motion.div>

                {/* Icon 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center gap-1 sm:gap-2 w-20"
                >
                  <Orbit className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-teal-500" />
                  <p className="font-poppins-lightItalic text-xs sm:text-sm text-center text-white">
                    Orbit-Level Speed
                  </p>
                </motion.div>

                {/* Icon 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center gap-1 sm:gap-2 w-20"
                >
                  <Waves className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-teal-500" />
                  <p className="font-poppins-lightItalic text-xs sm:text-sm text-center text-white">
                    Always in Motion
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="w-full flex flex-col items-center mt-20 px-6 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                className="absolute top-[-50px] left-[30%] w-96 h-96 bg-teal-500 blur-3xl rounded-full"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                className="absolute bottom-[-50px] right-[20%] w-96 h-96 bg-white blur-2xl rounded-full"
              />
            </div>

            {/* Card Container */}
            <motion.div
              className="relative z-10 w-full bg-gradient-to-br from-white/5 to-white/10  border border-white/10 rounded-2xl shadow-xl p-8 sm:p-10 lg:p-16 overflow-hidden"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {/* Header */}
              <motion.h2
                className="font-anton text-center text-3xl sm:text-4xl lg:text-6xl text-white uppercase tracking-widest drop-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Get Online in{" "}
                <span className="text-teal-400 glow">Minutes</span>
              </motion.h2>

              {/* Subtext */}
              <motion.p
                className="text-center text-gray-300 font-poppins-light text-sm sm:text-base max-w-3xl mx-auto mt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Set up Starlink with just two steps. Instructions work in either
                order:
              </motion.p>

              {/* Steps */}
              <motion.div
                className="flex flex-col items-center mt-10 gap-6 relative"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  visible: { transition: { staggerChildren: 0.25 } },
                }}
              >
                {[
                  {
                    text: "1. PLUG IT IN",
                    bg: "bg-white/10",
                    glow: "hover:shadow-[0_0_30px_#ffffff44]",
                  },
                  {
                    text: "2. ACTIVATE",
                    bg: "bg-gradient-to-r from-teal-400 to-teal-600",
                    glow: "hover:shadow-[0_0_30px_#ffffff44]",
                  },
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    className={`w-fit px-8 py-4 rounded-full border border-white/20 shadow-md ${step.bg} ${step.glow} transition-all duration-300`}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                  >
                    <p className="font-anton text-xl sm:text-2xl lg:text-4xl text-white text-center tracking-wider">
                      {step.text}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Footer Text */}
              <motion.div
                className="mt-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="font-poppins-regular text-sm sm:text-base lg:text-lg text-teal-400 text-center italic">
                  Accelerating the ICT Revolution
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* 3D Models Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full flex flex-row justify-center px-2 lg:px-4 mt-20"
        >
          <div className="relative w-[98%] lg:w-[85%] rounded-lg p-4 lg:p-6 overflow-hidden">
            {/* Background Chaos Image */}
            <div className="absolute -top-10 -left-[25rem] will-change-transform z-0 opacity-50">
              <Image height={800} src={chaos} alt="Logo" priority />
            </div>

            {/* Content */}
            <div className="h-full w-full flex flex-col">
              <div className="flex flex-col gap-4 justify-center items-center z-50">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                  viewport={{ once: true }}
                  className="font-anton text-2xl xl:text-4xl break-1900-1999:text-5xl text-center text-white"
                >
                  FIND THE RIGHT SETUP FOR YOUR NEEDS
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex flex-col justify-center items-center font-poppins-light text-white text-xs lg:text-sm text-center"
                >
                  <p>
                    Bringing high-speed, low-latency internet to even the most
                    remote locations.
                  </p>
                  <p>
                    Stay connected, work efficiently, and explore boundless
                    possibilities.
                  </p>
                </motion.div>
              </div>

              {/* Card Grid */}
              <div className="grid grid-cols-12 w-full mt-10">
                <div className="col-span-12 w-full flex justify-center">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14 w-full">
                    {[
                      {
                        id: 1,
                        title: "WAVEX STANDARD V4",
                        model: <Model4 />,
                        description:
                          "Best for Small-medium enterprise in Moderate conditions",
                      },
                      {
                        id: 2,
                        title: "WAVEX ENTERPRISE KIT",
                        model: <Model5 />,
                        description:
                          "Built for mission-critical operations with robust hardware and enterprise-grade performance.",
                      },
                      {
                        id: 3,
                        title: "FLAT HIGH-PERFORMANCE KIT",
                        model: <Model6 />,
                        description:
                          "A cutting-edge flat panel antenna delivering high-speed satellite internet in mobile or space-constrained environments.",
                      },
                      {
                        id: 4,
                        title: "WAVEX MINI KIT",
                        model: <Model7 />,
                        description:
                          "An ultra-portable satellite kit for lightweight, quick deployment — perfect for tactical operations or emergency use.",
                      },
                    ].map(({ id, title, model, description }, index) => (
                      <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.6,
                          ease: "easeOut",
                          delay: index * 0.2,
                        }}
                        viewport={{ once: true }}
                        className="relative h-full flex flex-col justify-between text-center p-4 pb-8 bg-white/5 backdrop-blur-md rounded-lg shadow-md min-h-[500px]"
                      >
                        <div className="flex flex-col justify-start items-center h-full">
                          {/* Title and ID */}
                          <div className="flex flex-row gap-2 mb-2 justify-center items-center">
                            <div className="px-3.5 py-1 bg-[#2c2c2c] text-white font-poppins-regular rounded-md h-fit ">
                              {id}
                            </div>
                            <p className="font-anton text-lg xl:text-2xl break-1900-1999:text-2xl text-white">
                              {title}
                            </p>
                          </div>

                          {/* 3D Model */}
                          <div className="h-[200px] break-1900-1999:h-[250px] w-full z-40 mb-4">
                            <Canvas
                              style={{ height: "100%", width: "100%" }}
                              camera={{ position: [2.5, -2.5, 3], fov: 50 }}
                            >
                              <ambientLight intensity={0.5} />
                              <directionalLight
                                position={[5, 5, 5]}
                                intensity={1}
                              />
                              <OrbitControls enableZoom={false} />
                              {model}
                            </Canvas>
                          </div>

                          {/* Description */}
                          <p className="text-sm text-white font-poppins-regular leading-relaxed text-center px-2">
                            {description}
                          </p>
                        </div>

                        <div className="mt-auto pt-6 w-full flex justify-center">
                          <button
                            onClick={() => {
                              const formEl =
                                containerRef.current?.querySelector("#form");
                              if (formEl) {
                                formEl.scrollIntoView({
                                  behavior: "smooth",
                                  block: "start",
                                });
                              }
                            }}
                            className="font-anton text-base lg:text-xl text-white rounded-full bg-[#099c98] px-8 py-2"
                          >
                            Talk to our Experts
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* PLANS SECTION */}
        <div className="relative h-fit w-full pb-20 mt-60" id="plans">
          <div className="h-full w-full flex flex-col justify-center items-center gap-16 lg:px-20">
            <div className="h-full w-full flex flex-col justify-center items-center gap-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="font-anton text-2xl xl:text-4xl break-1900-1999:text-5xl text-white text-center"
              >
                WAVEX PRIORITY DATA PLANS
              </motion.p>
            </div>

            {/* LOCAL COVERAGE */}
            <div className="h-full w-[85%] flex flex-col gap-4 lg:gap-8">
              <div
                ref={localCoverageRef}
                id="localCoverage"
                className="flex flex-col gap-2"
              >
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="font-anton text-lg lg:text-3xl text-white"
                >
                  <span className="text-teal-500">LOCAL COVERAGE </span>(FIXED
                  AND LAND MOBILITY)
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="flex flex-row justify-between items-center"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="font-poppins-regular text-xs lg:text-sm text-white"
                  >
                    Reliable connectivity across the Philippines — ideal for
                    fixed sites, land-based vehicles, and mobile teams operating
                    in remote or underserved areas.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="font-poppins-regular text-xs lg:text-sm text-white"
                  >
                    Up to{" "}
                    <span className="text-teal-500">220MBPS Download</span> and{" "}
                    <span className="text-teal-500">25MBPS UPLOAD</span>
                  </motion.p>
                </motion.div>
              </div>

              {/* LOCAL COVERAGE CARDS */}
              <div className="grid grid-cols-4 gap-4 mt-4 z-50">
                {localCoverage.map((coverage, index) => {
                  const isMostPopular = coverage.plan === "Plus Local Plan";
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: index * 0.15,
                      }}
                      viewport={{ once: true }}
                      className={`relative col-span-4 md:col-span-2 lg:col-span-1 flex flex-col justify-between gap-4 h-96 p-6 rounded-xl transform transition-all duration-300
                hover:scale-105 hover:shadow-2xl cursor-pointer
                ${
                  isMostPopular
                    ? "bg-gradient-to-b from-teal-500/90 to-teal-600/90 text-white border-2 border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                    : "bg-white/5 backdrop-blur-md text-white hover:bg-white/10"
                }`}
                    >
                      {isMostPopular && (
                        <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
                          MOST POPULAR
                        </span>
                      )}
                      <Box className="text-white" />
                      <div className="space-y-1">
                        <p className="font-anton text-base lg:text-lg tracking-wide">
                          {coverage.plan}
                        </p>
                        <p className="font-anton text-3xl lg:text-4xl break-1900-1999:text-5xl">
                          {coverage.data_allocation}
                        </p>
                        <p className="font-poppins-light text-sm lg:text-base opacity-90">
                          {coverage.description}
                        </p>
                      </div>
                      <div>
                        <button
                          onClick={scrollToCallToActionCoverage}
                          className={`w-full font-anton text-sm py-2 rounded-lg shadow-lg transition-transform duration-200 active:scale-95
                  ${
                    isMostPopular
                      ? "bg-white text-teal-600 hover:bg-gray-100"
                      : "bg-teal-500 hover:bg-teal-600 text-white"
                  }`}
                        >
                          Talk to our Experts
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* GLOBAL COVERAGE */}
              <div
                ref={globalCoverageRef}
                id="globalCoverage"
                className="flex flex-col gap-2 mt-20"
              >
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="font-anton text-lg lg:text-3xl text-white"
                >
                  <span className="text-teal-500">GLOBAL COVERAGE </span>(FIXED
                  AND LAND MOBILITY)
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="flex flex-row justify-between items-center"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="font-poppins-regular text-xs lg:text-sm text-white"
                  >
                    Ideal for Maritime use, ensuring connectivity in territorial
                    waters.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="font-poppins-regular text-xs lg:text-sm text-white"
                  >
                    Up to{" "}
                    <span className="text-teal-500">220MBPS Download</span> and{" "}
                    <span className="text-teal-500">25MBPS UPLOAD</span>
                  </motion.p>
                </motion.div>
              </div>

              {/* GLOBAL COVERAGE CARDS */}
              <div className="grid grid-cols-4 gap-4 mt-4 z-50">
                {globalCoverage.map((coverage, index) => {
                  const isMostPopular = coverage.plan === "Plus Global Plan";
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: index * 0.15,
                      }}
                      viewport={{ once: true }}
                      className={`relative col-span-4 md:col-span-2 lg:col-span-1 flex flex-col justify-between gap-4 h-96 p-6 rounded-xl transform transition-all duration-300
                hover:scale-105 hover:shadow-2xl cursor-pointer
                ${
                  isMostPopular
                    ? "bg-gradient-to-b from-teal-500/90 to-teal-600/90 text-white border-2 border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                    : "bg-white/5 backdrop-blur-md text-white hover:bg-white/10"
                }`}
                    >
                      {isMostPopular && (
                        <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
                          MOST POPULAR
                        </span>
                      )}
                      <Circle className="text-white" />
                      <div className="space-y-1">
                        <p className="font-anton text-base lg:text-lg tracking-wide">
                          {coverage.plan}
                        </p>
                        <p className="font-anton text-3xl lg:text-4xl break-1900-1999:text-5xl">
                          {coverage.data_allocation}
                        </p>
                        <p className="font-poppins-light text-sm lg:text-base opacity-90">
                          {coverage.description}
                        </p>
                      </div>
                      <div>
                        <button
                          onClick={scrollToCallToActionCoverage}
                          className={`w-full font-anton text-sm py-2 rounded-lg shadow-lg transition-transform duration-200 active:scale-95
                  ${
                    isMostPopular
                      ? "bg-white text-teal-600 hover:bg-gray-100"
                      : "bg-teal-500 hover:bg-teal-600 text-white"
                  }`}
                        >
                          Talk to our Experts
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="font-poppins-regular text-xs lg:text-sm text-white"
              >
                • Speed may vary per{" "}
                <span className="text-teal-500">WaveXKit</span>
              </motion.p>
            </div>
          </div>

          {/* INDUSTRIES WE SERVE */}
          <div className="w-full px-10 xl:px-40 mt-40">
            <div className="mx-auto flex flex-col gap-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-center flex flex-col gap-4"
              >
                <h2 className="font-anton text-2xl sm:text-3xl xl:text-4xl break-1900-1999:text-5xl text-white leading-tight">
                  CONNECTING INDUSTRIES{" "}
                  <span className="text-teal-500">ACROSS NATION</span>
                </h2>
                <p className="text-center font-poppins-light text-sm sm:text-base sm:max-w-lg lg:max-w-2xl text-white max-w-3xl mx-auto">
                  Our solutions are designed for various sectors, ensuring that
                  connectivity is available where it’s needed most.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 w-full place-items-center"
              >
                {[
                  { img: government, label: "GOVERNMENT & LGUs" },
                  { img: office, label: "REMOTE OFFICES" },
                  { img: port, label: "MARITIME AND PORTS" },
                  { img: plant, label: "AGRICULTURE & RURAL AREAS" },
                  { img: desert, label: "TOURISM & RESORTS" },
                  { img: disaster, label: "DISASTER RESPONSE MANAGEMENT" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="w-full max-w-[400px] bg-white/5 backdrop-blur-md flex flex-col items-center gap-4 p-6 border border-white/10 rounded-lg shadow-md hover:shadow-lg transition-all"
                  >
                    <Image
                      src={item.img}
                      alt={item.label}
                      className="w-20 h-20 object-contain"
                    />
                    <p className="font-anton text-center text-sm sm:text-base lg:text-lg text-white">
                      {item.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* FAQS Section */}
        <motion.div
          className="w-full px-6 xl:px-48 mt-60 flex flex-col lg:flex-row gap-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Left Category Buttons */}
          <motion.div
            className="w-full lg:w-1/3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h1 className="font-anton text-2xl lg:text-5xl uppercase text-white mb-10">
              Frequently Asked Questions About{" "}
              <span className="text-teal-500">WaveX</span>
            </h1>
            <p className="text-white mb-6">
              Everything you need to know about features, membership, and
              troubleshooting.
            </p>
            <motion.div
              className="flex flex-wrap gap-3"
              initial="hidden"
              whileInView="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
              }}
              viewport={{ once: true }}
            >
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setExpanded(null);
                  }}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className={`px-4 py-2 rounded-full text-sm border ${
                    activeCategory === cat
                      ? "bg-white text-black"
                      : "bg-black text-white border-white"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Q&A Section */}
          <motion.div
            className="w-full lg:w-2/3 space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {faqData[activeCategory]?.length === 0 ? (
              <p className="text-gray-400">
                No FAQs available in this category yet.
              </p>
            ) : (
              faqData[activeCategory].map((item, index) => (
                <motion.div
                  key={index}
                  className="border-b border-white/20 pb-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <button
                    onClick={() =>
                      setExpanded(expanded === index ? null : index)
                    }
                    className="flex justify-between items-center w-full text-left text-lg font-medium text-white"
                  >
                    {item.question}
                    <span className="text-2xl text-white">
                      {expanded === index ? "−" : "+"}
                    </span>
                  </button>
                  {expanded === index && (
                    <p className="text-gray-300 mt-2 whitespace-pre-line">
                      {item.answer}
                    </p>
                  )}
                </motion.div>
              ))
            )}

            {/* Contact Support CTA */}
            <motion.div
              className="mt-10 bg-white/5 p-6 rounded-xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p className="text-white text-lg font-medium mb-2">
                Still have questions?
              </p>
              <p className="text-gray-300 mb-4">
                Contact our support team and we will make sure everything is
                clear and intuitive for you!
              </p>

              <a
                href="#form"
                onClick={() =>
                  containerRef.current?.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
              >
                <button
                  onClick={() => {
                    const formEl = containerRef.current?.querySelector("#form");
                    if (formEl) {
                      formEl.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }}
                  className="font-anton text-base lg:text-xl text-white rounded-full bg-[#099c98] px-8 py-2"
                >
                  Talk to our Experts
                </button>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Call to Action Section */}
        <div
          ref={callToActionRef}
          className="w-full px-6 xl:px-48 mt-60"
          id="form"
        >
          {/* Relative wrapper for glow blobs */}
          <div className="relative w-full flex flex-col lg:flex-row bg-white/5 p-6 rounded-xl border border-white/10 overflow-hidden shadow-lg">
            {/* ✨ Glow Blobs (animated once) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.08, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="absolute top-[-80px] left-[20%] w-96 h-96 bg-teal-500 blur-3xl rounded-full z-0 pointer-events-none"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.04, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
              className="absolute bottom-[-80px] right-[15%] w-96 h-96 bg-white blur-2xl rounded-full z-0 pointer-events-none"
            />

            {/* Left Info Panel */}
            <div className="relative z-10 w-full lg:w-1/2 text-white p-10 flex flex-col justify-between gap-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="font-anton text-2xl lg:text-5xl uppercase text-white"
                >
                  Start your journey now!
                </motion.h2>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-3xl lg:text-5xl font-anton uppercase text-teal-500"
                >
                  TALK TO OUR EXPERTS!
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-gray-300 text-sm leading-relaxed"
                >
                  Get personalized assistance from our experienced
                  professionals. Whether it’s for your home, farm, or business –
                  we’ll help you make the right choice.
                </motion.p>
              </motion.div>

              {/* Profile Info */}
              <div className="flex items-center gap-4 mt-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://www.nicepng.com/png/detail/128-1280406_view-user-icon-png-user-circle-icon-png.png"
                  alt="Sales Manager"
                  className="w-14 h-14 rounded-full border-2 border-teal-400"
                />
                <div>
                  <p className="font-semibold text-white">WaveX Experts</p>
                  <p className="text-sm text-gray-400">Inquiry@comclark.com</p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-col gap-2 text-sm text-gray-400 mt-4">
                <p>✔ Trusted by 500+ customers</p>
                <p>✔ 99.9% uptime</p>
                <p>✔ Real-time support</p>
              </div>

              {/* Testimonial */}
              <div className="mt-6 text-sm text-gray-300">
                <p>
                  Email us at{" "}
                  <span className="text-white">Inquiry@comclark.com</span>
                </p>
                <p className="italic mt-2">
                  “Excellent service and advice — got connected in no time!” –{" "}
                  <span className="not-italic">Clara G.</span>
                </p>
              </div>
            </div>

            {/* Form Panel */}
            <div className="relative z-10 w-full lg:w-1/2 rounded-xl p-10">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(clientInquiryEmail)}
                  className="flex flex-col gap-6"
                >
                  {/* First & Last Name */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    {/* First Name */}
                    <FormField
                      control={form.control}
                      name="firstname"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex flex-col gap-1">
                              <label className="text-sm text-white">
                                First Name *
                              </label>
                              <input
                                {...field}
                                type="text"
                                placeholder="John"
                                className="bg-transparent border border-white/30 text-white px-4 py-3 rounded-md focus:outline-none"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {/* Last Name */}
                    <FormField
                      control={form.control}
                      name="lastname"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex flex-col gap-1">
                              <label className="text-sm text-white">
                                Last Name *
                              </label>
                              <input
                                {...field}
                                type="text"
                                placeholder="Doe"
                                className="bg-transparent border border-white/30 text-white px-4 py-3 rounded-md focus:outline-none"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="flex flex-col gap-1">
                            <label className="text-sm text-white">
                              Email *
                            </label>
                            <input
                              {...field}
                              type="email"
                              placeholder="you@email.com"
                              className="bg-transparent border border-white/30 text-white px-4 py-3 rounded-md focus:outline-none"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Message */}
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="flex flex-col gap-1">
                            <label className="text-sm text-white">
                              Message *
                            </label>
                            <textarea
                              {...field}
                              placeholder="Tell us what you need help with..."
                              className="bg-transparent border border-white/30 text-white px-4 py-3 rounded-md focus:outline-none min-h-[100px]"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Checkbox */}
                  <label className="inline-flex items-start gap-2 text-sm text-gray-300 mt-2">
                    <input
                      type="checkbox"
                      className="mt-1 accent-teal-500"
                      required
                    />
                    I agree that my personal data will be processed in
                    accordance with the privacy policy.
                  </label>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={emailLoading}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="bg-teal-500 text-white font-semibold py-3 rounded-md hover:bg-teal-400 transition-all flex justify-center items-center"
                  >
                    {emailLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      "Send Message"
                    )}
                  </motion.button>
                </form>
              </Form>

              {/* Back to Top */}
              <div className="flex justify-end mt-4">
                <p
                  className="text-slate-400 underline cursor-pointer text-sm"
                  onClick={() =>
                    containerRef.current?.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                >
                  Back to top
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="w-full bg-teal-500 text-white mt-40 px-6 md:px-16 py-16 flex flex-col gap-12">
        <div className="text-center flex flex-col items-center gap-4">
          <h2 className="text-2xl md:text-5xl font-anton drop-shadow-2xl">
            SEE HOW EASY TO STAY CONNECTED
          </h2>
          <p className="text-sm md:text-base font-poppins-regular max-w-2xl text-white/90">
            Explore how WaveX is deployed, configured, and ready to go — before
            committing.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/60 pt-8">
          {/* Left Info */}
          <div className="flex flex-col gap-2 text-center md:text-left text-white/90">
            <p className="text-xs font-poppins-regular">
              inquiry@comclark.com.ph
            </p>
            <p className="text-xs font-poppins-regular">
              Accelerating the ICT Revolution
            </p>
            <div className="flex justify-center md:justify-start gap-4 mt-2">
              <Facebook />
              <Linkedin />
              <Twitter />
            </div>
          </div>

          {/* Center Text */}
          <p className="text-xs font-poppins-medium text-center text-white/80">
            2025 Comclark, All rights reserved.
          </p>

          {/* Logo */}
          <div className="w-[100px] md:w-[120px]">
            <Image
              src={comclarkIconDark}
              alt="Comclark Logo"
              priority
              quality={100}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

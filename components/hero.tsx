"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Download,
} from "lucide-react";
import Link from "next/link";
import ParticleBackground from "./particle-background";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center bg-background overflow-hidden"
    >
      <ParticleBackground />

      <div className="container relative z-10 max-w-5xl mx-auto px-6 py-24 text-center translate-y-16">

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
       <p className="text-primary font-medium tracking-widest uppercase text-lg sm:text-xl mb-8">
        Hi, I'm Sanjay Kumar
        </p>


         <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-10">Software Engineer <span className="text-primary">& AI Enthusiast</span></h1>
        

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-16">
            I build scalable web applications and intelligent AI-powered
            solutions. Passionate about turning complex ideas into
            impactful digital products through clean code, creativity,
            and continuous innovation.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10"
        >
          <Button asChild size="lg">
            <Link href="#projects">
              Explore My Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
          >
            <Link href="/resume.pdf" target="_blank">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Link>
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center items-center gap-5"
        >
          <Button asChild size="icon" variant="ghost">
            <Link
              href="https://github.com/sanjaykumar200599"
              target="_blank"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
          </Button>

          <Button asChild size="icon" variant="ghost">
            <Link
              href="https://www.linkedin.com/in/sanjay-kumar-b142992b0/"
              target="_blank"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
          </Button>

          <Button asChild size="icon" variant="ghost">
            <Link
              href="mailto:sanjaykumar200599@gmail.com"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </Link>
          </Button>

          <Button asChild size="icon" variant="ghost">
            <Link href="tel:+9448839537" aria-label="Phone">
              <Phone className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-muted-foreground text-sm"
        >
         
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
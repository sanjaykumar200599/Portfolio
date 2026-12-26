"use client";

import React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";

const projects = [
  {
    title: "SalesIntel AI",
    description:
      "An AI-powered sales research automation platform built with Python, FastAPI, LangGraph, Gemini API, and Treg API. Uses multi-agent workflows to automate research and generate actionable sales insights.",
    github: "https://github.com/sanjaykumar200599/Salesintel_agent",
    demo: "",
    image: "/salesintel.png",
  },
  {
    title: "ArecaBandhu",
    description:
      "An arecanut farming application built with a Flask API backend and a MobileNetV2-trained model for disease detection. Helps farmers identify arecanut diseases through image-based analysis.",
    github: "https://github.com/sanjaykumar200599/Areca-Farming",
    demo: "",
    image: "/arecabandhu.png",
  },
  {
    title: "CareerCart",
    description:
      "CareerCart is a modern, AI-powered platform that helps job seekers build professional resumes, create tailored CVs, and prepare for interviews with curated mock questions.",
    github: "https://github.com/sanjaykumar200599/Careercart",
    demo: "https://ai-career-coach-sage.vercel.app/",
    image: "/resume.png",
  },
  {
    title: "PixelScribe",
    description:
      "PixelScribe is an AI-powered web application that transforms natural language text into visually rich images using advanced text-to-image generation models. It is built with Spring Boot.",
    github: "https://github.com/sanjaykumar200599/Pixelscribe",
    demo: "https://pixelscribe-frontend.vercel.app/",
    image: "/creatify.png",
  },
];

export default function Projects() {
  return (
    <section
      className="py-16 px-4 md:px-12 w-full bg-muted/30"
      id="projects"
    >
      <h2 className="text-4xl text-center sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-10">
        Projects
      </h2>

      <div className="w-24 h-1 bg-neutral-300 mx-auto mb-12 rounded-full" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="h-full bg-[#111827] text-gray-300 rounded-xl shadow-md border border-gray-800 hover:border-cyan-400 transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-full h-[200px] mb-4 overflow-hidden rounded-md bg-gray-900">
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    width={600}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex gap-4 items-center">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <FaGithub className="text-xl hover:text-cyan-400 transition-colors" />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live demo of ${project.title}`}
                    >
                      <FiExternalLink className="text-xl hover:text-cyan-400 transition-colors" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
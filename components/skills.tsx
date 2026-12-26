"use client";

import {
FaReact,
FaNodeJs,
FaJava,
FaGitAlt,
FaDocker,
FaPython,
FaAws,
} from "react-icons/fa";

import {
  MdApi,
  MdTerminal,
  MdAutoAwesome,
  MdSmartToy,
  MdLibraryBooks,
} from "react-icons/md";

import {
SiNextdotjs,
SiJavascript,
  SiTypescript,
SiHtml5,
SiCss3,
SiTailwindcss,
SiMongodb,
SiMysql,
SiPostgresql,
SiPrisma,
SiFastapi,
SiKubernetes,
SiJira,
SiAnthropic,
SiSpringboot,
SiOpenai,
} from "react-icons/si";

import { JSX } from "react";
import ParticleBackground from "./particle-background";

const SkillSection = ({
title,
skills,
}: {
title: string;
skills: { icon: JSX.Element; name: string }[];
}) => (

  <div className="bg-[#0d1117] rounded-2xl p-6 shadow-md border border-[#1f2937] w-full md:w-[30%]">
    <h3 className="text-xl font-semibold text-white text-center mb-6">
      {title}
    </h3>

<div className="grid grid-cols-3 gap-6 place-items-center">
  {skills.map((skill, index) => (
    <div
      key={index}
      className="flex flex-col items-center space-y-2"
    >
      <div className="text-3xl">{skill.icon}</div>
      <span className="text-sm text-gray-300 text-center">
        {skill.name}
      </span>
    </div>
  ))}
</div>

  </div> );

const Skills = () => {
const languagesFrameworks = [
{ icon: <FaJava className="text-orange-400" />, name: "Java" },
{ icon: <FaPython className="text-blue-400" />, name: "Python" },
{ icon: <SiJavascript className="text-yellow-400" />, name: "JavaScript" },
{ icon: <SiTypescript className="text-blue-500" />, name: "TypeScript" },
{ icon: <FaReact className="text-cyan-400" />, name: "React.js" },
{ icon: <SiNextdotjs className="text-white" />, name: "Next.js" },
{ icon: <SiTailwindcss className="text-cyan-400" />, name: "Tailwind CSS" },
{ icon: <SiHtml5 className="text-orange-500" />, name: "HTML5" },
{ icon: <SiCss3 className="text-blue-400" />, name: "CSS3" },
];

const backendCloud = [
{ icon: <SiSpringboot className="text-green-500" />, name: "Spring Boot" },
{ icon: <SiFastapi className="text-teal-400" />, name: "FastAPI" },
{ icon: <FaNodeJs className="text-green-500" />, name: "Node.js" },
{ icon: <SiMongodb className="text-green-400" />, name: "MongoDB" },
{ icon: <SiMysql className="text-cyan-400" />, name: "MySQL" },
{ icon: <SiPostgresql className="text-blue-400" />, name: "PostgreSQL" },
{ icon: <FaAws className="text-orange-400" />, name: "AWS" },
{ icon: <SiKubernetes className="text-blue-400" />, name: "Kubernetes" },
{ icon: <FaDocker className="text-sky-400" />, name: "Docker" }
];

const toolsAI = [
{ icon: <FaGitAlt className="text-orange-500" />, name: "Git" },
{ icon: <SiJira className="text-blue-500" />, name: "Jira" },
{ icon: <SiAnthropic className="text-orange-300" />, name: "Claude Code" },
{ icon: <SiOpenai className="text-white" />, name: "Codex" },
{ icon: <MdApi className="text-gray-300" />, name: "REST APIs" },
{ icon: <MdTerminal className="text-green-400" />, name: "CLI Tools" },
{ icon: <MdAutoAwesome className="text-purple-400" />, name: "Generative AI" },
{ icon: <MdSmartToy className="text-cyan-400" />, name: "Agentic AI" },
{ icon: <MdLibraryBooks className="text-yellow-400" />, name: "RAG" },
];

return (
<section
   className="py-20 w-full bg-muted/30 relative"
   id="skills"
 >
<ParticleBackground />

  <div className="relative z-10 max-w-6xl mx-auto px-6">
    <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
      Technical Skills
    </h2>

    <div className="w-24 h-1 bg-blue-500 mx-auto mb-12 rounded-full" />

    <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 flex-wrap">
      <SkillSection
        title="Languages & Frameworks"
        skills={languagesFrameworks}
      />

      <SkillSection
        title="Cloud, Backend & Databases"
        skills={backendCloud}
      />

      <SkillSection
        title="Tools & AI Development"
        skills={toolsAI}
      />
    </div>
  </div>
</section>

);
};

export default Skills;
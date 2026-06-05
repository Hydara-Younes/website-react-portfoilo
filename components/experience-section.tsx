import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "work",
    title: "Senior Full-Stack Developer",
    company: "Tech Company Inc.",
    period: "2023 - Present",
    description:
      "Leading development of scalable web applications using MERN stack. Mentoring junior developers and implementing best practices.",
    skills: ["React", "Node.js", "MongoDB", "TypeScript"],
  },
  {
    type: "work",
    title: "Full-Stack Developer",
    company: "Digital Agency",
    period: "2021 - 2023",
    description:
      "Developed and maintained multiple client projects. Built mobile applications using React Native for iOS and Android.",
    skills: ["React Native", "Express", "Firebase", "Redux"],
  },
  {
    type: "education",
    title: "Bachelor of Computer Science",
    company: "University Name",
    period: "2017 - 2021",
    description:
      "Graduated with honors. Specialized in Software Engineering and Web Development. Completed capstone project on distributed systems.",
    skills: ["Algorithms", "Data Structures", "Software Engineering"],
  },
  {
    type: "work",
    title: "Junior Developer",
    company: "Startup Hub",
    period: "2020 - 2021",
    description:
      "Started as an intern and grew into a full-time role. Contributed to the development of a social networking platform.",
    skills: ["JavaScript", "React", "Node.js", "Git"],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative py-24 px-4">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-mono text-sm mb-2 text-center">
            {"MY JOURNEY"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            A timeline of my professional journey and educational background.
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.title}-${exp.period}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`relative mb-8 md:mb-12 ${
                  index % 2 === 0
                    ? "md:pr-[50%] md:text-right"
                    : "md:pl-[50%] md:text-left"
                } pl-8 md:pl-0`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute top-0 w-10 h-10 rounded-full glass flex items-center justify-center z-10 ${
                    index % 2 === 0
                      ? "left-[-20px] md:left-auto md:right-[-20px] md:-translate-x-1/2"
                      : "left-[-20px] md:left-1/2 md:-translate-x-1/2"
                  }`}
                  style={{
                    boxShadow:
                      exp.type === "work"
                        ? "0 0 20px rgba(100, 200, 255, 0.3)"
                        : "0 0 20px rgba(100, 255, 200, 0.3)",
                  }}
                >
                  {exp.type === "work" ? (
                    <Briefcase className="w-4 h-4 text-primary" />
                  ) : (
                    <GraduationCap className="w-4 h-4 text-accent" />
                  )}
                </div>

                {/* Content Card */}
                <div
                  className={`glass rounded-2xl p-6 ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  <span className="text-xs font-mono text-muted-foreground">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mt-1">
                    {exp.title}
                  </h3>
                  <p className="text-accent text-sm mb-3">{exp.company}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div
                    className={`flex flex-wrap gap-2 ${
                      index % 2 === 0 ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

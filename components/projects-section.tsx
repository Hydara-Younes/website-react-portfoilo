import { motion, px, useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with product management, shopping cart, payment integration, and admin dashboard.",
    image: "../public/Ecommerce.jpg",
    tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    type: "Web App",
  },
  {
    title: "Social Media App",
    description:
      "A mobile social media application with real-time messaging, post sharing, and user authentication.",
    image: "../public/social media app.jpg",
    tech: ["React Native", "Firebase", "Node.js", "Socket.io"],
    liveUrl: "#",
    githubUrl: "#",
    type: "Mobile App",
  },
  {
    title: "Task Management System",
    description:
      "A collaborative task management tool with team workspaces, real-time updates, and progress tracking.",
    image: "../public/task management system.jpg",
    tech: ["React", "Express", "MongoDB", "Redux", "JWT"],
    liveUrl: "#",
    githubUrl: "#",
    type: "Web App",
  },
  {
    title: "Fitness Tracker",
    description:
      "A cross-platform fitness tracking app with workout plans, progress analytics, and health metrics.",
    image: "../public/fitnesss.jpg",
    tech: ["React Native", "Node.js", "MongoDB", "Charts"],
    liveUrl: "#",
    githubUrl: "#",
    type: "Mobile App",
  },
  {
    title: "Real Estate Platform",
    description:
      "A property listing and management platform with advanced search, virtual tours, and agent portal.",
    image: "../public/Real Estate platform.jpg",
    tech: ["React", "Node.js", "MongoDB", "Mapbox", "AWS S3"],
    liveUrl: "#",
    githubUrl: "#",
    type: "Web App",
  },
  {
    title: "Learning Management System",
    description:
      "An online learning platform with course creation, video streaming, quizzes, and progress tracking.",
    image: "../public/learning management system.jpg",
    tech: ["React", "Express", "MongoDB", "WebRTC", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    type: "Web App",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-mono text-sm mb-2 text-center">
            {"MY WORK"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            A selection of projects that showcase my expertise in building full-stack web and mobile applications.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="glass rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(100,200,255,0.15)]">
                  {/* Project Image Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-secondary to-muted overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                          <img src ={project.image} style={{borderRadius:10}}/>
                        <Badge variant="secondary" className="text-xs">
                          {project.type}
                        </Badge>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-gradient transition-all">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs bg-secondary/50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <Button asChild variant="outline" size="sm" className="flex-1">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                      <Button asChild size="sm" className="flex-1">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live
                        </a>
                      </Button>
                    </div>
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

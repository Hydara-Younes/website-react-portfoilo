import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-mono text-sm mb-2">{"ABOUT ME"}</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">
            Get to <span className="text-gradient">Know Me</span>
          </h2>

          <div className="glass rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Who I Am
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I&apos;m a passionate Full-Stack Developer with expertise in the
                  MERN stack. I specialize in building scalable web applications
                  and cross-platform mobile apps using React Native.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  With a strong foundation in JavaScript and TypeScript, I create
                  robust backend systems with Node.js and Express, paired with
                  efficient MongoDB database architectures.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  What I Do
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">▹</span>
                    <span>Build responsive web applications with React</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">▹</span>
                    <span>Develop cross-platform mobile apps with React Native</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">▹</span>
                    <span>Design and implement RESTful APIs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">▹</span>
                    <span>Create scalable backend systems with Node.js</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">▹</span>
                    <span>Optimize database performance with MongoDB</span>
                  </li>
                </ul>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 pt-8 border-t border-border"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold text-gradient">3+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gradient">50+</p>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gradient">20+</p>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gradient">10+</p>
                  <p className="text-sm text-muted-foreground">Technologies</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

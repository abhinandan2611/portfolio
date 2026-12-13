import { motion } from "framer-motion";
import { User, MapPin, GraduationCap, Briefcase } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-heading">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am a detail-oriented and results-driven <strong className="text-white">Data Analyst</strong> with almost 2 years of experience in delivering actionable business intelligence solutions, primarily in the banking domain.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Currently pursuing my <strong className="text-white">MSc in Business Intelligence and Data Science</strong> in Hamburg, Germany, with an Erasmus semester at Corvinus University of Budapest. I specialize in building interactive dashboards, designing ETL pipelines, and translating complex datasets into strategic insights.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-white/5">
                <MapPin className="text-primary w-5 h-5" />
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-medium">Budapest (Erasmus) · Hamburg</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-white/5">
                <GraduationCap className="text-secondary w-5 h-5" />
                <div>
                  <p className="text-xs text-muted-foreground">Education</p>
                  <p className="font-medium">MSc BI & Data Science</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl blur-2xl -z-10" />
            <div className="glass p-8 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-primary/30 transition-colors">
              <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
                <Briefcase className="text-primary" /> Key Highlights
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Banking analytics · SLK Software, 2023–2025
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-muted-foreground">Reduced manual reporting effort by <span className="text-white">40%</span> through automation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-muted-foreground">Improved data accuracy by <span className="text-white">30%</span> by cleaning large-scale datasets.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-muted-foreground">Migrated legacy Tableau reports to Power BI, reducing refresh latency by <span className="text-white">25%</span>.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-muted-foreground">Built automated ETL pipelines aligned with data warehousing best practices.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.png";

const cvUrl = `${import.meta.env.BASE_URL}Abhinandan_Manohar_CV.pdf`;

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg}
          alt="Abstract Data Background" 
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background z-10" />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium mb-6">
              Available for Working Student Roles
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
              Hi, I'm <br />
              <span className="text-gradient">Abhinandan Manohar</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
              Data Analyst & BI Specialist transforming complex datasets into 
              <span className="text-white font-medium"> strategic actionable insights</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" className="bg-primary text-background hover:bg-primary/90 font-semibold" asChild>
              <a href="#projects">
                View My Work <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5" asChild>
              <a href={cvUrl} download="Abhinandan_Manohar_CV.pdf">
                Download CV <Download className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="ghost" className="hover:bg-white/5" asChild>
              <a href="#contact">
                Contact Me
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none" />
    </section>
  );
}

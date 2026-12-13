import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Get In <span className="text-secondary">Touch</span>
            </h2>
            <p className="text-muted-foreground">
              Currently open to Working Student & Analyst Roles in Germany.
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-8">
            <h3 className="text-xl font-semibold mb-6 text-center">Contact Information</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <a href="mailto:abhinandan.manohar@gmail.com" className="flex flex-col items-center text-center gap-4 p-6 rounded-xl glass hover:bg-white/5 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                  <p className="font-medium text-sm break-all">abhinandan.manohar@gmail.com</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/abhinandan-manohar" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center gap-4 p-6 rounded-xl glass hover:bg-white/5 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-[#0077b5]/20 flex items-center justify-center text-[#0077b5] group-hover:scale-110 transition-transform">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">LinkedIn</p>
                  <p className="font-medium text-sm">abhinandan-manohar</p>
                </div>
              </a>

              <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl glass hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                  <p className="font-medium text-sm">Budapest (Erasmus) · Hamburg, Germany</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
}

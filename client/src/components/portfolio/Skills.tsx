import { motion } from "framer-motion";
import { SiPython, SiTableau, SiSap, SiMongodb, SiSnowflake, SiPandas, SiNumpy, SiPostgresql } from "react-icons/si";
import { BarChart4, FileSpreadsheet, Database, Server } from "lucide-react";

const skills = [
  { name: "SQL", icon: Database, color: "#60A5FA" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#5B9BD5" },
  { name: "Power BI", icon: BarChart4, color: "#F2C811" },
  { name: "Python", icon: SiPython, color: "#4B8BBE" },
  { name: "SQL Server", icon: Server, color: "#E35D5B" },
  { name: "Tableau", icon: SiTableau, color: "#E97627" },
  { name: "SAP ERP", icon: SiSap, color: "#0FAAFF" },
  { name: "Excel", icon: FileSpreadsheet, color: "#33A867" },
  { name: "Pandas", icon: SiPandas, color: "#E70488" },
  { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
  { name: "Snowflake", icon: SiSnowflake, color: "#29B5E8" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tools and technologies I leverage to derive insights and build solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gap-4 group cursor-default"
            >
              <skill.icon className="w-12 h-12 opacity-80 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" style={{ color: skill.color }} />
              <span className="font-medium text-muted-foreground group-hover:text-white transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

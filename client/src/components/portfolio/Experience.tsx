import { motion } from "framer-motion";
import { Calendar, Building2, GraduationCap, CheckCircle2 } from "lucide-react";

const experience = [
  {
    company: "ECDB GMBH",
    role: "Working Student – Market Analyst",
    period: "April 2026 – Sept 2026",
    location: "Hamburg, Germany",
    type: "work",
    achievements: [
      "Conducted market analysis and demand forecasting for global e-commerce markets by leveraging multiple internal and external data sources to identify trends and business opportunities.",
      "Built and optimized data pipelines for collecting, cleaning, and integrating market data, enabling efficient and reliable analytical workflows.",
      "Performed data analysis and predictive modeling using Python to generate actionable insights and support strategic business decisions.",
      "Designed interactive Power BI dashboards and visualizations to communicate market trends, forecast outcomes, and key performance metrics to stakeholders.",
      "Collaborated with cross-functional teams to improve market intelligence processes, automate reporting, and enhance data-driven decision-making."
    ]
  },
  {
    company: "FETTE COMPACTING GMBH",
    role: "Student Consultant – Data Science",
    period: "April 2026 – Sept 2026",
    location: "Hamburg, Germany",
    type: "work",
    achievements: [
      "Performed exploratory data analysis on manufacturing and trial datasets to identify patterns, trends, and data quality issues.",
      "Analyzed tooling attributes, process parameters, and production outcomes using Python, SQL, and statistical techniques.",
      "Developed visualizations including correlation matrices, distribution plots, scatter plots, and dashboards to communicate analytical findings.",
      "Investigated relationships between tooling characteristics and operational parameters to support data-driven recommendations.",
      "Supported the enhancement of an AI-driven recommendation system through data preparation, validation, documentation, and analytical reporting."
    ]
  },
  {
    company: "SLK SOFTWARE PVT LTD",
    role: "Associate Software Engineer 2 – Data Analyst",
    period: "Sept 2023 - Sept 2025",
    location: "Bengaluru, India",
    type: "work",
    achievements: [
      "Supported the development and maintenance of analytical dashboards using SQL and Python-prepared datasets to enable data-informed decision-making for banking stakeholders.",
      "Executed SQL queries on large-scale relational databases (5M+ records) to perform ad hoc analyses, investigate reporting inconsistencies, and validate KPI calculations.",
      "Cleaned, transformed, and validated structured datasets using Python (Pandas, NumPy), contributing to measurable improvements in data accuracy and consistency.",
      "Assisted in maintaining automated ETL workflows and data pipelines, improving data refresh cycles from weekly to daily for reporting purposes.",
      "Collaborated with cross-functional business teams to translate requirements into structured SQL queries, KPIs, and dashboards, reducing manual reporting effort.",
      "Documented analytical processes, validation steps, and dashboard logic to support knowledge sharing and audit readiness in a regulated environment.",
      "Supported analytics use cases related to credit risk monitoring and operational performance tracking."
    ]
  }
];

const education = [
  {
    school: "International School of Management",
    degree: "Master of Science in Business Intelligence and Data Science",
    period: "Sept 2025 - Present",
    location: "Hamburg, Germany",
    description: "Master's program focused on business intelligence and data science.",
    type: "edu"
  },
  {
    school: "Corvinus University of Budapest",
    degree: "Business Intelligence, Erasmus Student / Study Abroad Student",
    period: "Sept 2026 - Present",
    location: "Budapest, Hungary",
    description: "Business intelligence studies.",
    type: "edu"
  },
  {
    school: "Presidency University",
    degree: "Bachelor of Technology in Electronics and Communication Engineering",
    period: "2019 - 2023",
    location: "Bangalore, India",
    description: "Bachelor's degree in Electronics and Communication Engineering.",
    type: "edu"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-16 text-center">
          Experience & <span className="text-primary">Education</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Building2 className="text-secondary" /> Detailed Work History
            </h3>
            {experience.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.2 }}
                className="glass p-6 rounded-xl border-l-4 border-l-secondary relative"
              >
                <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between mb-2">
                  <h4 className="text-xl font-bold">{item.role}</h4>
                  <span className="text-xs font-mono py-1 px-2 bg-secondary/10 text-secondary rounded whitespace-nowrap sm:ml-4 shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-primary font-medium mb-4">{item.company}</p>
                <ul className="space-y-3">
                  {item.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" /> Academic Journey
            </h3>
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.2 }}
                className="glass p-6 rounded-xl border-l-4 border-l-primary relative"
              >
                <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between mb-2">
                  <h4 className="text-xl font-bold">{item.degree}</h4>
                  <span className="text-xs font-mono py-1 px-2 bg-primary/10 text-primary rounded whitespace-nowrap sm:ml-4 shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-secondary font-medium mb-1">{item.school}</p>
                <p className="text-muted-foreground text-sm mb-2">{item.location}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { ExternalLink, Github, ShoppingCart, Users, TrendingUp, BarChart2, Car, Database, Lock, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-commerce Sales ETL Pipeline & Data Warehouse",
    category: "Data Engineering",
    icon: Database,
    description: "Production-style Python ETL that extracts, cleans, validates and incrementally loads sales data into SQL Server, feeding a star-schema warehouse and Power BI dashboard.",
    tech: ["Python", "Pandas", "SQL Server", "SQLAlchemy", "Pytest", "Power BI"],
    highlights: ["Incremental loads with bad-record quarantine", "Star schema: 1 fact + 6 dimensions", "98% test coverage, audit logging"],
    link: "https://github.com/abhinandan2611/Ecommerce-Sales-ETL-Pipeline"
  },
  {
    title: "Loan Default Hypothesis Testing",
    category: "Statistical Analysis · Banking",
    icon: FlaskConical,
    description: "Tested six hypotheses on what separates defaulters from good borrowers, using 682 loans and about 1M transactions from a Czech bank, with PostgreSQL views feeding the analysis in Python.",
    tech: ["Python", "PostgreSQL", "SciPy", "Pandas", "Jupyter"],
    highlights: ["Mann-Whitney, Welch's t, Fisher, Kruskal-Wallis, Wilcoxon, Spearman", "Effect sizes, 95% CIs and Holm correction", "Defaulters held ~6,800 CZK less before the loan"],
    link: "https://github.com/abhinandan2611/Loan_Default_Hypothesis_testing"
  },
  {
    title: "Customer Shopping Behavior Analysis",
    category: "Data Analysis",
    icon: ShoppingCart,
    description: "Analyzed 3,900+ transactions to identify revenue drivers. Implemented Python for cleaning and SQL for segmentation.",
    tech: ["Python", "Pandas", "SQL", "Power BI"],
    highlights: ["Processed 3,900+ records", "Revenue segmentation", "Interactive Dashboard"],
    link: "https://github.com/abhinandan2611/Customer-Behavior-Analysis"
  },
  {
    title: "Human Resource Analytics Dashboard",
    category: "Business Intelligence",
    icon: Users,
    description: "Interactive Power BI dashboard tracking attrition, satisfaction, and diversity. Enabled HR to identify high-risk segments.",
    tech: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    highlights: ["Attrition Analysis", "Diversity Metrics", "Strategic Planning Support"],
    link: "https://github.com/abhinandan2611/HR-Analytics-Dashboard"
  },
  {
    title: "Loan Default Risk Analysis",
    category: "Client Project · Banking (via SLK Software)",
    icon: TrendingUp,
    description: "Quantitative risk dashboard for a large banking client, analyzing default probabilities and computing risk metrics (VaR) with statistical modeling.",
    tech: ["Python", "Statistical Modeling", "Power BI", "ETL"],
    highlights: ["Risk Indicators", "18% Accuracy Improvement", "32M+ Records Processed"],
    link: "",
    confidential: true
  },
  {
    title: "Sales Employee Dashboard",
    category: "Sales Intelligence",
    icon: BarChart2,
    description: "A comprehensive dashboard for monitoring sales performance, individual employee metrics, and regional revenue targets.",
    tech: ["Power BI", "SQL", "Excel", "Data Visualization"],
    highlights: ["KPI Tracking", "Employee Performance Metrics", "Revenue Forecasting"],
    link: "https://github.com/abhinandan2611/Sales-Employee-Dashboard"
  },
  {
    title: "Uber Trip Analytics",
    category: "Data Engineering",
    icon: Car,
    description: "End-to-end data analytics project on Uber trip data using modern data stack to uncover travel patterns and peak demand hours.",
    tech: ["Python", "GCP", "Mage AI", "BigQuery", "Looker"],
    highlights: ["ETL Pipeline", "Cloud Architecture", "Travel Pattern Analysis"],
    link: "https://github.com/abhinandan2611/Uber-Trip-Analytics"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground">
            Solving real-world business problems through data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card h-full flex flex-col border-white/5">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <project.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{project.category}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-secondary/10 text-secondary border-none">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  {project.link ? (
                    <Button variant="ghost" className="w-full justify-between hover:bg-white/5 group" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        View on GitHub <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </a>
                    </Button>
                  ) : "confidential" in project && project.confidential ? (
                    <Button variant="ghost" className="w-full justify-between hover:bg-white/5 group" asChild>
                      <a href="#contact">
                        Confidential · Details on request <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </a>
                    </Button>
                  ) : (
                    <Button variant="ghost" className="w-full justify-between opacity-50 cursor-not-allowed" disabled>
                      Coming Soon <ExternalLink className="w-4 h-4" />
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

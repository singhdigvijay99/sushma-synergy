import "./ITDivision.css";
import { useScrollReveal } from "../utils/useScrollReveal";
import AIParticles from "../components/BackgroundParticles/AIParticles";
import { useNavigate } from "react-router-dom";

export default function ITDivision() {
  useScrollReveal();
  const navigate = useNavigate();

  const handleGetStarted = () => navigate("/contact");

  const handleTalkToUs = () => {
    const phone = "916397581978";
    const message = "Hi, I want to know more about your IT services.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleExploreServices = () => {
    const section = document.querySelector(".it-services");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="it-page">
      {/* 1. HERO (DARK) */}
      <section className="it-hero">
        <AIParticles />
        <div className="it-hero-content reveal">
          <span className="hero-badge">SushMa Synergy - IT Solutions Division</span>
          <h1>
            Empowering Businesses with
            <span> Innovative IT Solutions</span>
          </h1>
          <p>
            Technology is no longer just a support function - it is the foundation
            of business growth, operational excellence, and competitive advantage.
          </p>
          <p className="hero-description">
            At <strong>SushMa Synergy</strong>, we deliver secure, scalable, and
            intelligent IT solutions that help organizations modernize operations,
            automate workflows, strengthen their digital presence, and accelerate
            digital transformation.
          </p>
          <div className="it-hero-buttons">
            <button className="primary-btn" onClick={handleExploreServices}>
              Explore Services
            </button>
            <button className="secondary-btnit" onClick={handleGetStarted}>
              Schedule a Consultation
            </button>
          </div>
        </div>
      </section>

      {/* 2. ABOUT (DARK) */}
      <section className="it-about">
        <div className="it-about-container">
          <div className="it-about-text reveal reveal-left">
            <span className="section-tag">ABOUT OUR DIVISION</span>
            <h2>Delivering Technology That Drives Business Growth</h2>
            <p>
              The Information Technology Division of SushMa Synergy delivers
              comprehensive technology solutions that help organizations improve
              efficiency, strengthen digital capabilities, and accelerate business
              growth through modern, scalable, and secure IT infrastructure.
            </p>
            <p>
              Our expertise spans enterprise software, website development,
              automation, ERP systems, AI-powered solutions, cloud technologies,
              digital transformation, and industrial technology support for
              manufacturing organizations.
            </p>
            <p>
              Beyond software development, we also support manufacturing industries
              by supplying industrial automation components, electrical products,
              instrumentation, sensors, networking equipment, and other technology
              solutions through trusted OEM partners.
            </p>
          </div>

          <div className="it-about-highlight reveal reveal-right">
            <div className="glass-card it-stat">
              <h3>Custom IT Solutions</h3>
              <p>Designed specifically for your business processes, operational requirements, and future growth.</p>
            </div>
            <div className="glass-card it-stat">
              <h3>End-to-End Project Delivery</h3>
              <p>From consulting and planning to development, deployment, maintenance, and long-term support.</p>
            </div>
            <div className="glass-card it-stat">
              <h3>Industrial Technology Expertise</h3>
              <p>Supporting manufacturing companies with software, automation, instrumentation, networking, and OEM component supply.</p>
            </div>
            <div className="glass-card it-stat">
              <h3>Long-Term Technology Partner</h3>
              <p>Continuous optimization, maintenance, upgrades, and technical support to ensure sustainable business growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES (WHITE) */}
      <section className="it-services">
        <div className="section-heading reveal">
          <span className="section-tag">OUR SERVICES</span>
          <h2>Comprehensive IT Solutions for Modern Businesses</h2>
          <p className="it-services-subtext">
            We deliver end-to-end technology solutions that empower organizations
            to improve productivity, strengthen digital infrastructure, automate
            operations, and accelerate business growth.
          </p>
        </div>

        <div className="it-services-grid">
          {[
            { title: "Website Design & Development", items: ["Corporate Business Websites", "E-Commerce Platforms", "Responsive UI/UX Design", "SEO Ready Development"] },
            { title: "Website Maintenance & AMC", items: ["Security Updates", "Performance Optimization", "Regular Backups", "Technical Support"] },
            { title: "Custom Software Development", items: ["ERP Solutions", "CRM Development", "Inventory Management", "Business Applications"] },
            { title: "AI & Business Automation", items: ["AI Chatbots", "Workflow Automation", "Business Process Automation", "Lead Management Systems"] },
            { title: "Cloud & Server Solutions", items: ["Cloud Migration", "Server Deployment", "Business Email Setup", "Hosting Management"] },
            { title: "Mobile App Development", items: ["Android Applications", "iOS Applications", "Cross Platform Apps", "Enterprise Mobility Solutions"] },
            { title: "Cyber Security Solutions", items: ["Security Assessment", "Firewall Configuration", "Data Protection", "Network Security"] },
            { title: "Networking Infrastructure", items: ["LAN & WAN Solutions", "Wi-Fi Deployment", "VPN Configuration", "Network Monitoring"] },
            { title: "Industrial IT Solutions", items: ["Industrial Networking", "SCADA Integration", "Industrial Computers", "Edge Computing Solutions"] },
            { title: "Industrial Components Supply", items: ["PLC, HMI, VFD & Servo Systems", "Sensors, Instrumentation & Process Devices", "Industrial Networking Equipment", "Control Panels & Electrical Components", "Industrial IoT & Smart Factory Devices", "Authorized OEM & Distributor Procurement"] },
            { title: "IT Consulting Services", items: ["Digital Transformation", "Technology Planning", "Infrastructure Design", "IT Strategy Consulting"] },
            { title: "Annual Technical Support", items: ["Remote Assistance", "On-Site Support", "Preventive Maintenance", "24×7 Technical Assistance"] }
          ].map((service, index) => (
            <div className="it-service-card reveal" key={index}>
              <h3>{service.title}</h3>
              <ul>
                {service.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PROCESS (DARK) */}
      <section className="it-process">
        <div className="section-heading reveal">
          <span className="section-tag">OUR PROCESS</span>
          <h2>Our Proven Project Delivery Methodology</h2>
          <p className="it-process-subtext">
            Every project follows a structured approach to ensure quality,
            transparency, timely delivery, and long-term business value.
          </p>
        </div>

        <div className="it-process-grid">
          {[
            { num: "01", title: "Requirement Analysis", desc: "Understanding business objectives, operational challenges, project scope, and technical requirements." },
            { num: "02", title: "Planning & Solution Design", desc: "Designing the architecture, selecting technologies, preparing timelines, and defining project milestones." },
            { num: "03", title: "Development", desc: "Building secure, scalable, and high-performance solutions following industry best practices." },
            { num: "04", title: "Testing & Quality Assurance", desc: "Comprehensive testing to ensure functionality, security, reliability, and performance." },
            { num: "05", title: "Deployment", desc: "Smooth deployment with zero disruption, complete configuration, and production readiness." },
            { num: "06", title: "Support & Continuous Improvement", desc: "Continuous monitoring, optimization, maintenance, upgrades, and technical support." }
          ].map((step, index) => (
            <div className="process-card reveal" key={index}>
              <div className="process-number">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE US (WHITE) */}
      <section className="it-why">
        <div className="section-heading reveal">
          <span className="section-tag">WHY CHOOSE US</span>
          <h2>Your Trusted Technology Partner</h2>
          <p className="it-why-subtext">
            At SushMa Synergy, we don't simply deliver technology—we deliver
            reliable, scalable, and business-focused solutions that help
            organizations improve productivity, reduce operational complexity,
            and achieve long-term digital growth.
          </p>
        </div>

        <div className="it-why-grid">
          {[
            { num: "01", title: "Business-First Approach", desc: "Every solution is aligned with your business goals, operational challenges, industry requirements, and long-term growth strategy." },
            { num: "02", title: "Complete IT Services", desc: "From consulting and software development to infrastructure, automation, maintenance, and technical support—everything under one roof." },
            { num: "03", title: "Customized Solutions", desc: "Every website, ERP, automation workflow, dashboard, and software application is developed according to your unique requirements." },
            { num: "04", title: "Manufacturing Technology Expertise", desc: "Supporting manufacturing organizations with industrial automation solutions, OEM components, instrumentation, networking, and digital systems." },
            { num: "05", title: "Experienced Technical Team", desc: "Skilled professionals delivering modern, secure, scalable, and high-performance technology solutions using industry best practices." },
            { num: "06", title: "Quality & Reliability", desc: "We follow structured development processes, rigorous testing, documentation, and quality assurance throughout every project." },
            { num: "07", title: "Long-Term Technical Support", desc: "Our relationship continues beyond project delivery with maintenance, upgrades, optimization, monitoring, and ongoing technical assistance." },
            { num: "08", title: "Future-Ready Technologies", desc: "We continuously adopt emerging technologies, AI, cloud platforms, automation, and digital innovations to keep your business competitive." }
          ].map((item, index) => (
            <div className="why-card reveal" key={index}>
              <div className="why-icon">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CTA (DARK) */}
      <section className="it-cta">
        <div className="it-cta-container reveal">
          <span className="section-tag">LET'S BUILD THE FUTURE TOGETHER</span>
          <h2>Ready to Transform Your Business with Modern IT Solutions?</h2>
          <p>
            Whether you need a professional website, enterprise software,
            AI-powered automation, cloud infrastructure, industrial technology,
            or complete digital transformation, SushMa Synergy is your trusted
            technology partner. Let's build secure, scalable, and future-ready
            solutions that accelerate your business growth.
          </p>
          <div className="it-cta-buttons">
            <button className="cta-primary" onClick={handleGetStarted}>
              Get Started
            </button>
            <button className="cta-secondary" onClick={handleTalkToUs}>
              Talk to Our Experts
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
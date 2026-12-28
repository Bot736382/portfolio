import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Cooperative Manipulation Using Multi-Robot MPC",
      category: "Research Project",
      description:
        "Developed real-time Model Predictive Control strategies for cooperative object transport using two autonomous mobile manipulators. Built a physics-based simulation achieving less than 3% RMS trajectory tracking error. Currently exploring decentralized reinforcement learning for cooperative path planning.",
      technologies: [
        "MPC",
        "Robotics",
        "Reinforcement Learning",
        "Multi-Agent Systems",
      ],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "Maritime Vessel Detection Using YOLOv9",
      category: "Research Project",
      description:
        "Developed an end-to-end YOLOv9 object detection pipeline for maritime vessels at DTU. Applied transfer learning and containerized training environments to optimize detection performance. Conducted error analysis to identify limitations in small-vessel detection.",
      technologies: [
        "Python",
        "PyTorch",
        "YOLOv9",
        "Docker",
        "Computer Vision",
      ],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "Miniaturized 3-Axis CNC Milling Machine",
      category: "Research Project",
      description:
        "Co-built a 3-axis CNC milling machine within a ₹4,000 budget. Designed and fabricated linear motion stages, developed a custom G-Code parser, and implemented feedforward motor control on a Tiva C microcontroller to achieve sub-millimeter accuracy.",
      technologies: [
        "Fusion 360",
        "Embedded C",
        "G-Code",
        "CNC",
        "Rapid Prototyping",
      ],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "Electronic Control Unit for IITB Racing",
      category: "Team Project",
      description:
        "Developed control, communication, and data acquisition subsystems for a Formula Student electric racecar. Implemented torque vectoring, traction control, real-time state machines, and CAN communication. Part of the Formula Bharat 2024 overall winning EV team.",
      technologies: [
        "C++",
        "CAN Bus",
        "Embedded Systems",
        "Vehicle Dynamics",
        "Control Systems",
      ],
      links: {
        github: null,
        site: "https://www.iitbracing.org/",
      },
    },
    {
      title: "Pose Estimation and Control of TurtleBot",
      category: "Course Project",
      description:
        "Implemented Extended Kalman Filter (EKF) to estimate the 2D pose of a mobile robot. Used trilateration from three landmarks in Gazebo simulation and implemented closed-loop feedback control for tracking various reference trajectories.",
      technologies: ["Python", "ROS", "Gazebo", "EKF"],
      links: {
        github: "https://github.com/Bot736382/SC649_Turtlebot",
        site: null,
      },
    },
    {
      title: "Neural Network-Based Pressure Field Prediction",
      category: "Machine Learning Project",
      description:
        "Developed a multilayer perceptron to predict fluid pressure fields using over 15,000 velocity data points derived from RANS equations. Trained a neural network with five hidden layers and over 1,800 parameters, achieving 95% reported prediction accuracy.",
      technologies: [
        "Python",
        "TensorFlow",
        "NumPy",
        "Pandas",
        "CFD",
      ],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "Battery Management System Design",
      category: "Team Project",
      description:
        "Designed a modular Battery Management System PCB incorporating cell voltage and temperature monitoring, passive cell balancing, and over-discharge protection. Implemented SPI communication between multiple boards for synchronized measurement and control.",
      technologies: [
        "Autodesk EAGLE",
        "PCB Design",
        "SPI",
        "Embedded Systems",
      ],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "Microdroplet Generator",
      category: "Research Project",
      description:
        "Manufactured a PDMS master device using micro-milling to create a millipede-style microdroplet generator. Achieved generation of over 12,000 one-microliter droplets using immiscible fluids, water and HFE7500.",
      technologies: [
        "CAD",
        "FDM 3D Printing",
        "Micro-milling",
        "SLA",
      ],
      links: {
        github:
          "https://github.com/Bot736382/Microdroplet_Generator/tree/main",
        site: null,
      },
    },
    {
      title: "CFD Solver for Lid-Driven Cavity Flow",
      category: "Course Project",
      description:
        "Developed a 2D incompressible Navier-Stokes solver using the Finite Volume Method. Implemented a Central Difference Scheme for spatial discretization and optimized the pressure solver through LU factorization and forward/backward substitution.",
      technologies: ["MATLAB", "Python", "NumPy", "FVM"],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "UAV Design for Mars Operations",
      category: "Course Project",
      description:
        "Designed a conceptual UAV for Martian atmospheric conditions based on NASA's Ingenuity helicopter. Optimized airfoil and wing structures, increasing payload capacity by 173% and flight time by 124%. Achieved horizontal flight speeds of up to 12 m/s.",
      technologies: ["MATLAB", "CAD", "Aerodynamics"],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "AI and IoT in Smart Manufacturing",
      category: "Course Project",
      description:
        "Co-authored a technical term paper investigating the integration of artificial intelligence and IoT in Industry 4.0. Evaluated machine learning techniques, wireless sensor networks, cloud infrastructure, and automotive applications in smart manufacturing.",
      technologies: [
        "Artificial Intelligence",
        "IoT",
        "Industry 4.0",
        "Smart Manufacturing",
      ],
      links: {
        github: null,
        site: null,
      },
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const primaryLink = [
              project.links.github,
              project.links.demo,
              project.links.paper,
              project.links.report,
              project.links.site,
            ].find((link) => link && link !== "#");

            return (
              <div key={index} className="project-card">
                {/* Top-right external link icon */}
                {primaryLink && (
                  <a
                    className="project-link-icon"
                    href={primaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} link`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15 3h6v6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10 14L21 3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                )}

                <div className="project-category">
                  {project.category}
                </div>

                <h3 className="project-title">
                  {project.title}
                </h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.links.github &&
                    project.links.github !== "#" && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        GitHub
                      </a>
                    )}

                  {project.links.demo &&
                    project.links.demo !== "#" && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Demo
                      </a>
                    )}

                  {project.links.paper &&
                    project.links.paper !== "#" && (
                      <a
                        href={project.links.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Paper
                      </a>
                    )}

                  {project.links.report &&
                    project.links.report !== "#" && (
                      <a
                        href={project.links.report}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Report
                      </a>
                    )}

                  {project.links.site &&
                    project.links.site !== "#" && (
                      <a
                        href={project.links.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Site
                      </a>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
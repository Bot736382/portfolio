import { useRef, useState } from "react";

const linkLabels = { github: "GitHub", demo: "Demo", paper: "Paper", report: "Report", site: "Site" };

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {Object.entries(linkLabels).map(([key, label]) => {
        const href = project.links[key];
        return href && href !== "#" && (
          <a key={key} className="project-link" href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      })}
    </div>
  );
}

const Projects = () => {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  function openProject(project) {
    setSelected(project);
    dialog.current.showModal();
  }

  const projects = [
    {
      title: "Cooperative Manipulation Using Multi-Robot MPC",
      thumbnail: null,
      category: "Research Project",
      expandedDescription: (
        <>
          <h3>Coordinating two robots</h3>
          <p>I developed a real-time model predictive controller for two mobile manipulators carrying a shared object. The robots had to coordinate their motions to follow the same transport trajectory.</p>
          <h3>Simulation results</h3>
          <p>In a physics-based simulation, the system achieved less than 3% RMS trajectory tracking error. I’m now exploring how the robots could plan their paths using decentralized reinforcement learning.</p>
        </>
      ),
      description:
        "Developed real-time Model Predictive Control strategies for cooperative object transport using two autonomous mobile manipulators. Built a physics-based simulation achieving less than 3% RMS trajectory tracking error. Currently exploring decentralized reinforcement learning for cooperative path planning.",
      technologies: [
        "MPC",
        "Reinforcement Learning",
        "Robotics",
        "Multi-Agent Systems",
      ],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "Maritime Vessel Detection Using YOLOv9",
      thumbnail: null,
      category: "Research Project",
      expandedDescription: (
        <>
          <h3>Training the detector</h3>
          <p>At DTU, I built a YOLOv9 pipeline to detect vessels in maritime images. I used transfer learning to adapt the detector to this task and ran training in containers.</p>
          <h3>Small-vessel detection</h3>
          <p>I analyzed detection errors to identify where the model struggled with small vessels. These cases helped isolate a limitation that overall detection performance could obscure.</p>
        </>
      ),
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
      thumbnail: "projects/cnc.jpeg",
      category: "Research Project",
      expandedDescription: (
        <>
          <h3>Building the machine</h3>
          <p>I co-built a three-axis CNC mill on a ₹4,000 budget. I designed and fabricated the linear stages that move the machine along each axis.</p>
          <h3>From G-code to motion</h3>
          <p>I wrote a parser to translate G-code into motion commands and implemented feedforward motor control on a Tiva C microcontroller. The machine achieved sub-millimeter accuracy.</p>
        </>
      ),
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
      thumbnail: null,
      category: "Team Project",
      expandedDescription: (
        <>
          <h3>Racecar control</h3>
          <p>I worked on the electronic control unit for IITB Racing’s Formula Student electric car. I implemented torque vectoring and traction control to manage how the car delivers power to the wheels.</p>
          <h3>Communication and data acquisition</h3>
          <p>I implemented real-time state machines and CAN communication and developed data acquisition subsystems. Our team won the overall EV competition at Formula Bharat 2024.</p>
        </>
      ),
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
      thumbnail: "projects/turtlebot3.jpeg",
      category: "Course Project",
      expandedDescription: (
        <>
          <h3>Estimating the robot’s pose</h3>
          <p>In Gazebo, I used distances to three landmarks to locate the TurtleBot by trilateration. I implemented an extended Kalman filter to estimate its position and heading in the plane.</p>
          <h3>Closing the control loop</h3>
          <p>I used the pose estimate as feedback for a controller that steered the robot along different reference trajectories. The controller used the difference between the estimated and desired poses to correct the robot’s motion.</p>
        </>
      ),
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
      thumbnail: null,
      category: "Machine Learning Project",
      expandedDescription: (
        <>
          <h3>From velocity to pressure</h3>
          <p>I trained a multilayer perceptron to predict fluid pressure fields from velocity data. The dataset contained over 15,000 velocity data points derived from the Reynolds-averaged Navier–Stokes equations.</p>
          <h3>Model and performance</h3>
          <p>The network had five hidden layers and more than 1,800 parameters. The reported prediction accuracy was 95%.</p>
        </>
      ),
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
      thumbnail: null,
      category: "Team Project",
      expandedDescription: (
        <>
          <h3>Monitoring and protecting cells</h3>
          <p>I designed a modular battery management PCB to monitor cell voltages and temperatures. The board included passive balancing to reduce differences in cell charge and protection against over-discharge.</p>
          <h3>Coordinating multiple boards</h3>
          <p>I implemented SPI communication between boards so they could synchronize measurements and control actions across the battery pack.</p>
        </>
      ),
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
      thumbnail: null,
      category: "Research Project",
      expandedDescription: (
        <>
          <h3>Fabricating the generator</h3>
          <p>I used micro-milling to make a PDMS master for a millipede-style droplet generator. The design uses multiple channels to form droplets in parallel.</p>
          <h3>Droplet production</h3>
          <p>I used water and HFE7500, two immiscible fluids, to generate more than 12,000 droplets. Each droplet had a volume of one microliter.</p>
        </>
      ),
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
      thumbnail: null,
      category: "Course Project",
      expandedDescription: (
        <>
          <h3>Modeling cavity flow</h3>
          <p>I built a solver for a two-dimensional cavity where a moving lid drives the fluid inside. I used the finite volume method for the incompressible Navier–Stokes equations and central differences for spatial discretization.</p>
          <h3>Solving for pressure</h3>
          <p>I used LU factorization to split the pressure system into two triangular systems. The solver then computed pressure using forward and backward substitution.</p>
        </>
      ),
      description:
        "Developed a 2D incompressible Navier-Stokes solver using the Finite Volume Method. Implemented a Central Difference Scheme for spatial discretization and optimized the pressure solver through LU factorization and forward/backward substitution.",
      technologies: ["MATLAB", "Python", "NumPy", "FVM"],
      links: {
        github: null,
        site: null,
      },
    },
    {
      title: "UAV Airfoil Design for Mars Operations",
      thumbnail: null,
      category: "Course Project",
      expandedDescription: (
        <>
          <h3>Designing for the Martian atmosphere</h3>
          <p>I modeled rotor performance using blade element momentum theory and wing performance using lifting-line theory. I used these models to refine the UAV’s rotor and wing configurations for flight on Mars.</p>
          <h3>Design results</h3>
          <p>The optimized design increased payload capacity by 173% and flight time by 124%.</p>
        </>
      ),
      description:
        "Designed and optimized a UAV for Martian atmospheric conditions using Blade Element Momentum (BEM) and Lifting-Line Theory. Optimized rotor and wing configurations to improve aerodynamic efficiency, increasing payload capacity by 173% and flight time by 124%.",
      technologies: ["MATLAB", "CAD", "Aerodynamics"],
      links: {
        github: null,
        site: null,
      },
    },
    // {
    //   title: "AI and IoT in Smart Manufacturing",
    //   thumbnail: null,
    //   category: "Course Project",
    //   expandedDescription: null,
    //   description:
    //     "Co-authored a technical term paper investigating the integration of artificial intelligence and IoT in Industry 4.0. Evaluated machine learning techniques, wireless sensor networks, cloud infrastructure, and automotive applications in smart manufacturing.",
    //   technologies: [
    //     "Artificial Intelligence",
    //     "IoT",
    //     "Industry 4.0",
    //     "Smart Manufacturing",
    //   ],
    //   links: {
    //     github: null,
    //     site: null,
    //   },
    // },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-thumbnail">
                {project.thumbnail && <img src={project.thumbnail} alt="" loading="lazy" />}
              </div>
              {project.links.site && project.links.site !== "#" && (
                <a
                  className="project-site-link"
                  href={project.links.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open website for ${project.title} in a new tab`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
                  </svg>
                </a>
              )}
              <div className="project-category">
                {project.category}
              </div>

              <h3 className="project-title">
                <button type="button" className="project-open" aria-haspopup="dialog" onClick={() => openProject(project)}>
                  {project.title}
                </button>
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

                {project.links.github && project.links.github !== "#" && (
                  <a
                    className="project-github-link"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden="true">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                  </a>
                )}
              </div>
          ))}
        </div>
      </div>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby="project-detail-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="project-detail">
          <button type="button" className="project-close" onClick={() => dialog.current.close()} aria-label="Close project details">×</button>
          {selected && (
            <>
              <span className="project-category">{selected.category}</span>
              <h2 id="project-detail-title">{selected.title}</h2>
              {selected.expandedDescription ?? <p>{selected.description}</p>}
              <h3>Technologies</h3>
              <div className="project-tech">
                {selected.technologies.map(tech => <span key={tech} className="tech-tag">{tech}</span>)}
              </div>
              <ProjectLinks project={selected} />
            </>
          )}
        </div>
      </dialog>
    </section>
  );
};

export default Projects;

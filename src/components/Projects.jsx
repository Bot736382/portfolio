import { useRef, useState } from "react";

const linkLabels = {
  github: "GitHub",
  demo: "Demo",
  paper: "Paper",
  report: "Report",
  site: "Site",
};

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {Object.entries(linkLabels).map(([key, label]) => {
        const href = project.links[key];
        return (
          href &&
          href !== "#" && (
            <a
              key={key}
              className="project-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          )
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
          <h3>Problem and Research Context</h3>
          <p>
            I began this research at IIT Bombay under Prof. Arpita Sinha
            and the late Prof. Anirban Guha. The objective was to
            coordinate two autonomous mobile manipulators carrying a
            shared rigid object through a cluttered environment.
            Unlike independent navigation, cooperative manipulation
            requires the robots to move in a mutually consistent
            manner while maintaining continuous contact with the
            object and avoiding collisions.
          </p>

          <h3>Physics-Based Modeling and Model Predictive Control</h3>
          <p>
            I developed a full-stack physics-based simulation of the
            multi-robot system, modeling the R-P-R
            (revolute-prismatic-revolute) manipulation system with
            five state variables per robot. I integrated the system
            kinematics, dynamics, and joint-level control into the
            simulation.
          </p>
          <p>
            I designed a real-time Model Predictive Control (MPC)
            strategy for tracking the desired object trajectory.
            MPC predicts how control decisions affect future system
            motion, allowing coordinated trajectory tracking and
            motion constraints to be considered together.
          </p>

          <h3>Results and Ongoing Research</h3>
          <p>
            The coordinated object transport system achieved less
            than 3% RMS trajectory tracking error in simulation
            while maintaining contact and collision-free motion.
          </p>
          <p>
            I have also been investigating decentralized
            reinforcement learning for multi-robot path planning.
            The goal is for each robot to learn an independent
            navigation policy while preserving the cooperative
            behavior needed to transport the shared object efficiently.
          </p>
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
        github: "https://github.com/Bot736382/Honors",
        site: null,
      },
    },
    {
      title: "Maritime Vessel Detection Using YOLOv9",
      thumbnail: null,
      category: "Research Project",
      expandedDescription: (
        <>
          <h3>Research Objective</h3>
          <p>
            During my exchange semester at the Technical University
            of Denmark (DTU), I worked under Prof. Roberto Galeazzi
            from March to June 2025. The project investigated how
            deep learning could be used to automatically detect
            and classify vessels in maritime imagery, a perception
            capability relevant to autonomous marine systems.
          </p>

          <h3>Object Detection and Transfer Learning</h3>
          <p>
            I developed an end-to-end object detection pipeline
            using YOLOv9 and PyTorch. Rather than training a model
            entirely from scratch, I applied transfer learning to
            adapt a pretrained detector to maritime imagery.
            I explored the trade-offs between detection precision,
            recall, and inference speed.
          </p>

          <h3>Reproducible Training Infrastructure</h3>
          <p>
            I developed custom Docker containers to maintain
            reproducible training and deployment environments
            across different computing systems. I also resolved
            software dependencies and dataset integration issues,
            particularly those involving PyTorch and COCO-format
            annotations.
          </p>

          <h3>Error Analysis and Dataset Improvements</h3>
          <p>
            I conducted an error analysis to understand the
            limitations of the trained detector. The analysis
            identified a 7% drop in recall for small vessels,
            highlighting a limitation that aggregate detection
            metrics could obscure.
          </p>
          <p>
            These findings informed targeted dataset augmentation
            strategies intended to improve small-object detection
            and the robustness of maritime perception systems.
          </p>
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
          <h3>Project Overview</h3>
          <p>
            Under the guidance of Prof. Prasanna Gandhi at
            IIT Bombay, I co-built a three-axis CNC mini-milling
            machine from scratch, working within a strict budget
            cap of ₹4,000. The project involved integrating
            mechanical design, manufacturing, embedded systems,
            and motion control into a functional machining platform.
          </p>

          <h3>Mechanical Design and Fabrication</h3>
          <p>
            I worked on the mechanical design of the machine using
            Autodesk Fusion 360. Components were fabricated through
            a combination of 3D printing, laser cutting, and
            custom machining of aluminum parts. The central design
            challenge was to balance manufacturing cost, ease of
            assembly, mechanical rigidity, and machining accuracy.
          </p>

          <h3>Linear Motion and Backlash Reduction</h3>
          <p>
            I engineered three independently actuated linear
            motion stages using NEMA-17 stepper motors.
            Spring-loaded ball nuts and flexible couplings were
            incorporated into the motion assemblies to help
            reduce the effects of backlash and mechanical
            misalignment.
          </p>

          <h3>Embedded Control and Machining Firmware</h3>
          <p>
            I developed the end-to-end firmware required to execute
            machining operations. This included writing a custom
            G-code parser, converting programmed toolpaths into
            C code for a Tiva C microcontroller, and implementing
            feedforward motor control.
          </p>
          <p>
            The resulting machine achieved sub-millimeter accuracy,
            demonstrating the integration of mechanical design,
            rapid prototyping, embedded programming, and motion
            control within a low-cost manufacturing system.
          </p>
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
          <h3>Role within IITB Racing</h3>
          <p>
            From February 2023 to January 2024, I worked as a Junior
            Design Engineer with IITB Racing, a cross-functional
            Formula Student team comprising over 100 students
            involved in the design and fabrication of an electric
            racecar.
          </p>
          <p>
            My technical work focused on the Electronic Control
            Unit (ECU) of a two-wheel-drive electric vehicle,
            particularly its controls, communication, and data
            acquisition subsystems.
          </p>

          <h3>Vehicle Dynamics and Control Algorithms</h3>
          <p>
            I contributed to the implementation of advanced torque
            control algorithms, including torque vectoring and
            traction control. Torque vectoring manages the
            distribution of torque between the driven wheels,
            while traction control aims to limit excessive wheel
            slip.
          </p>
          <p>
            My work also involved developing real-time control
            logic, state machines, and fault-handling routines
            required to execute these strategies within the ECU.
          </p>

          <h3>CAN Communication and Data Acquisition</h3>
          <p>
            I designed the vehicle's Controller Area Network
            (CAN) communication system, enabling data exchange
            between sensors, microcontrollers, control nodes,
            and the central ECU across the distributed electrical
            architecture.
          </p>

          <h3>System Integration and Formula Bharat 2024</h3>
          <p>
            Ahead of Formula Bharat 2024, I assisted with vehicle
            assembly and electrical system integration. At the
            competition, I supported electrical bench testing,
            ECU and control-node testing, and documentation for
            electrical scrutineering.
          </p>
          <p>
            I was selected as part of the 36-member competition
            contingent that secured Overall Winners in the
            Electric Racecar category, competing against more
            than 30 teams.
          </p>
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
          <h3>Project Overview</h3>
          <p>
            I completed this project as part of the Embedded
            Control and Robotics course at IIT Bombay under
            Prof. Leena Vachchani. The objective was to develop
            an integrated localization and control pipeline for
            a simulated TurtleBot3 mobile robot, enabling it to
            autonomously follow predefined reference trajectories.
          </p>

          <h3>Landmark-Based Localization</h3>
          <p>
            I used three landmarks placed within the Gazebo
            simulation environment to obtain distance
            measurements. Using trilateration, I estimated the
            robot's position based on the distances to landmarks
            with known locations.
          </p>

          <h3>Extended Kalman Filter</h3>
          <p>
            I implemented an Extended Kalman Filter (EKF) to
            estimate the robot's two-dimensional pose, comprising
            its position and orientation.
          </p>
          <p>
            The EKF framework handles nonlinear motion and
            measurement relationships through prediction and
            correction steps, allowing the state estimate to
            be refined as new measurements become available.
          </p>

          <h3>Closed-Loop Trajectory Tracking</h3>
          <p>
            I implemented a feedback controller in Python and
            integrated it with the estimated robot pose within
            the ROS and Gazebo simulation environment.
            The controller used the discrepancy between the
            desired and estimated motion to generate corrective
            commands.
          </p>
          <p>
            I evaluated the integrated estimation and control
            pipeline by tracking various reference paths,
            connecting the localization problem directly to
            autonomous motion execution.
          </p>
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
          <h3>Problem Formulation</h3>
          <p>
            I completed this project as part of the Applied Data
            Science and Machine Learning course at IIT Bombay
            under Prof. Alankar Alankar. The objective was to
            investigate a data-driven approach to predicting
            fluid pressure fields using available velocity
            information.
          </p>
          <p>
            The dataset comprised more than 15,000 velocity
            data points derived from the Reynolds-Averaged
            Navier-Stokes (RANS) equations.
          </p>

          <h3>Data Preprocessing and Neural Network Architecture</h3>
          <p>
            I applied feature scaling to normalize the numerical
            ranges of the input variables before training.
            I formulated pressure prediction as a regression
            problem and developed a Multilayer Perceptron (MLP)
            with five hidden layers and over 1,800 parameters.
          </p>
          <p>
            The neural network learned a nonlinear mapping
            between the available velocity information and the
            corresponding pressure values.
          </p>

          <h3>Model Evaluation and Validation</h3>
          <p>
            I evaluated the trained model by comparing its
            predictions against reference pressure values
            using scatter plots and contour plots.
          </p>
          <p>
            Scatter plots provided a pointwise comparison
            between predicted and reference values, while
            contour plots allowed me to examine how well the
            model reproduced the spatial structure of the
            pressure field.
          </p>
          <p>
            The project reported 95% prediction accuracy,
            demonstrating the potential of machine learning
            as a complementary tool for computational fluid
            dynamics.
          </p>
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
          <h3>Project Overview</h3>
          <p>
            I developed a small-scale Battery Management System
            (BMS) as a trainee project with IITB Racing.
            The objective was to design a PCB capable of
            monitoring battery cell conditions and providing
            essential balancing and protection functions.
          </p>

          <h3>PCB Design and Battery Monitoring</h3>
          <p>
            I used Autodesk EAGLE to design the circuit and
            PCB, incorporating the following functionalities:
          </p>
          <ul>
            <li>Individual cell voltage monitoring</li>
            <li>Temperature monitoring</li>
            <li>Passive cell balancing</li>
            <li>Over-discharge protection</li>
          </ul>
          <p>
            Passive balancing helps reduce imbalances between
            cells by dissipating excess energy from higher-voltage
            cells. Over-discharge protection addresses the risk
            of individual cells operating below their allowable
            voltage range.
          </p>

          <h3>Inter-Board Communication</h3>
          <p>
            To enable multiple BMS boards to operate together,
            I developed and implemented a Serial Peripheral
            Interface (SPI) communication system. This allowed
            measurements and control actions to be synchronized
            between separate boards.
          </p>

          <h3>Engineering Experience</h3>
          <p>
            The project introduced me to the system-level
            considerations behind battery electronics, including
            how sensing, protection circuitry, PCB design,
            and inter-board communication interact.
            It also provided a foundation for my subsequent
            work on the distributed electronic control and
            communication architecture of IITB Racing's
            electric racecar.
          </p>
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
          <h3>Microfluidic Device Concept</h3>
          <p>
            This project focused on the fabrication of a
            millipede-style microdroplet generator, a microfluidic
            architecture utilizing multiple channels to generate
            droplets in parallel.
          </p>
          <p>
            In this type of device, two immiscible fluid phases
            interact to form discrete droplets. Parallelization
            allows a large number of droplets to be generated
            without relying on a single droplet formation
            channel.
          </p>

          <h3>Design and Fabrication</h3>
          <p>
            I worked on manufacturing the microfluidic master
            using micro-milling for the PDMS-based device.
            The project combined CAD and precision manufacturing
            techniques, with FDM and SLA 3D printing among
            the technologies used.
          </p>

          <h3>Experimental Droplet Generation</h3>
          <p>
            Water and HFE7500 fluorinated oil were used as
            the two immiscible fluid phases for droplet generation.
            The fabricated device successfully produced more
            than 12,000 microdroplets with a nominal volume of
            one microliter each.
          </p>
          <p>
            The project brought together micro-scale fabrication,
            fluid mechanics, and experimental device development
            to demonstrate droplet generation at scale.
          </p>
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
          <h3>Governing Equations and Benchmark Problem</h3>
          <p>
            I developed this solver as part of the Computational
            Fluid Dynamics course at the Technical University
            of Denmark under Prof. Harry Bingham.
            The objective was to numerically solve the
            two-dimensional incompressible Navier-Stokes equations
            for lid-driven cavity flow.
          </p>
          <p>
            Lid-driven cavity flow is a classical CFD benchmark
            in which a moving boundary drives fluid circulation
            inside a closed cavity. It provides a compact setting
            for studying numerical methods for viscous
            incompressible flows.
          </p>

          <h3>Finite Volume Discretization</h3>
          <p>
            I implemented a Finite Volume Method (FVM)
            formulation to discretize the governing equations
            over computational control volumes.
            The finite volume approach expresses the governing
            equations in terms of fluxes through control-volume
            boundaries, connecting the numerical formulation
            to the underlying conservation laws.
          </p>
          <p>
            I implemented the Central Difference Scheme (CDS)
            to approximate convective fluxes, diffusive fluxes,
            and the gradients required in the numerical formulation.
          </p>

          <h3>Pressure Solver Optimization</h3>
          <p>
            I optimized the pressure-solving stage through
            LU factorization of the discrete Laplacian matrix.
            Factoring the matrix into lower and upper triangular
            systems allows the pressure problem to be solved
            efficiently through forward and backward substitution.
          </p>
          <p>
            The project gave me practical experience in
            translating governing differential equations into
            numerical algorithms, implementing spatial
            discretization schemes, and improving the
            computational efficiency of a CFD solver.
          </p>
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
          <h3>Aerodynamic Design for Mars</h3>
          <p>
            As part of DTU course 46110, I investigated the
            aerodynamic design of an unmanned aerial vehicle
            intended for Martian atmospheric conditions,
            building on a conceptual design inspired by
            NASA's Ingenuity helicopter.
          </p>
          <p>
            The low atmospheric density of Mars makes lift
            generation and aerodynamic efficiency important
            design considerations, particularly when balancing
            payload capacity, flight endurance, and horizontal
            flight performance.
          </p>

          <h3>Blade Element Momentum Theory</h3>
          <p>
            I applied Blade Element Momentum (BEM) theory
            to analyze aerodynamic rotor performance.
            BEM combines blade element theory, which considers
            local aerodynamic forces acting on individual
            blade sections, with momentum theory, which
            describes the overall interaction between the rotor
            and surrounding airflow.
          </p>

          <h3>Lifting-Line Theory and Wing Design</h3>
          <p>
            I applied Lifting-Line Theory to investigate
            finite-wing aerodynamic performance.
            This framework describes the spanwise distribution
            of lift and the associated induced drag generated
            by a finite wing.
          </p>
          <p>
            I used these theoretical methods to evaluate
            and refine the rotor, airfoil, and wing configurations,
            with the primary focus being physics-based
            aerodynamic analysis and design optimization.
          </p>

          <h3>Conceptual Design Performance</h3>
          <p>
            The optimized conceptual design demonstrated the
            following improvements:
          </p>
          <ul>
            <li>173% increase in payload capacity</li>
            <li>124% increase in flight endurance</li>
            <li>Horizontal flight speeds of up to 12 m/s</li>
          </ul>
          <p>
            These results represent the performance of the
            conceptual aerodynamic design study rather than
            flight-tested hardware. The project strengthened
            my understanding of rotor aerodynamics,
            finite-wing analysis, and physics-based engineering
            design optimization.
          </p>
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
                {project.thumbnail && (
                  <img
                    src={project.thumbnail}
                    alt=""
                    loading="lazy"
                  />
                )}
              </div>

              {project.links.site &&
                project.links.site !== "#" && (
                  <a
                    className="project-site-link"
                    href={project.links.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open website for ${project.title} in a new tab`}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
                    </svg>
                  </a>
                )}

              <div className="project-category">
                {project.category}
              </div>

              <h3 className="project-title">
                <button
                  type="button"
                  className="project-open"
                  aria-haspopup="dialog"
                  onClick={() => openProject(project)}
                >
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

              {project.links.github &&
                project.links.github !== "#" && (
                  <a
                    className="project-github-link"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      width="24"
                      height="24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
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
          if (event.target === dialog.current)
            dialog.current.close();
        }}
      >
        <div className="project-detail">
          <button
            type="button"
            className="project-close"
            onClick={() => dialog.current.close()}
            aria-label="Close project details"
          >
            ×
          </button>

          {selected && (
            <>
              <span className="project-category">
                {selected.category}
              </span>

              <h2 id="project-detail-title">
                {selected.title}
              </h2>

              {selected.expandedDescription ?? (
                <p>{selected.description}</p>
              )}

              <h3>Skillsets developed / utilised</h3>

              <div className="project-tech">
                {selected.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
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
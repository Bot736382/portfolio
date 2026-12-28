import React from "react";
import cmuPhoto from "../../Education_images/CMU.jpeg";
import iitbPhoto from "../../Education_images/IITB-1.jpeg";
import dtuPhoto from "../../Education_images/DTU.jpg";

const Education = () => {
  const education = [
    {
      degree: "Masters in Mechanical Engineering (MSME-R)",
      institution: "Carnegie Mellon University",
      photo: cmuPhoto,
      location: "Pittsburgh, USA",
      period: "August 2026 - Present",
      description:
        "Pursuing the research track in Mechanical Engineering with a focus on robotics and autonomous systems",
      achievements: [],
    },
    {
      degree: "B.Tech in Mechanical Engineering, with Honors",
      institution: "Indian Institute of Technology Bombay",
      photo: iitbPhoto,
      location: "Mumbai, India",
      period: "Nov 2022 - Jun 2026",
      description:
        "Pursuing Honors in Mechanical Engineering in the field of Trajectory tracking for multi-actuated robots",
      achievements: [
        "Selected for semester exchange to Technical University of Denmark (DTU) for Spring '24-'25",
        "Part of Krittika (Astronomy Club), ELIT mentorship program, and E-Cell IIT Bombay",
        "Worked on electrical systems and control algorithms for IITB Racing",
      ],
    },
    {
      degree: "Exchange Semester",
      institution: "Technical University of Denmark (DTU)",
      photo: dtuPhoto,
      location: "Copenhagen, Denmark",
      period: "Jan 2025 - Jun 2025",
      description:
        "Semester exchange program focusing on advanced engineering and robotics",
      achievements: [
        "Completed coursework in CFD, UAV Design, Autonomous Marine Robotics, and Image Analysis",
        "Conducted research on maritime vessel classification using deep learning",
        "Collaborated with international research teams on autonomous systems",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC) - 12th Grade",
      institution: "Alpha Junior College of Science and Commerce",
      location: "Mumbai, India",
      period: "2020 - 2022",
      description: "Intermediate education with focus on Science stream",
      achievements: [
        "Secured 96.17% in HSC examinations",
        "Secured 99.20 percentile in JEE Advanced (top 0.16 million candidates)",
        "Earned AP Scholar with perfect scores (5/5) in 3 AP exams",
      ],
    },
    {
      degree: "Secondary School Certificate (SSC) - 10th Grade",
      institution: "The Somaiya School (CBSE)",
      location: "Mumbai, India",
      period: "2014 - 2020",
      description: "Matriculation with comprehensive academic foundation",
      achievements: [
        "Secured 96.40% in CBSE examinations",
        "Selected for Indian National Math Olympiad (INMO) from Mumbai Region",
        "Excelled in Mathematics and Sciences",
      ],
    },
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-timeline">
          {education.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                {edu.photo && <img className="campus-photo" src={edu.photo} alt="" loading="lazy" />}
                <div className="timeline-header">
                  <h3>{edu.degree}</h3>
                  <span className="timeline-period">{edu.period}</span>
                </div>
                <h4 className="institution">{edu.institution}</h4>
                <p className="location">{edu.location}</p>
                <p className="description">{edu.description}</p>
                <ul className="achievements">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

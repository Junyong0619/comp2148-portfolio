import React from "react";
import { faFileLines, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Card from "../common/card";

import INFO from "../../data/user";

import "./styles/resumeSection.css";

const ResumeSection = () => {
	const { resume } = INFO;

	return (
		<section id="resume" className="portfolio-anchor resume-section">
			<Card
				icon={faFileLines}
				title="Resume"
				body={
					<div className="resume-section-body">
						<div className="resume-pdf-row">
							<a
								className="resume-pdf-download"
								href={resume.pdfPath}
								download={resume.pdfDownloadFileName}
							>
								<FontAwesomeIcon
									icon={faFilePdf}
									className="resume-pdf-icon"
								/>
								Download PDF resume
							</a>
							<span className="resume-pdf-note">
								Same document as submitted for coursework and
								applications.
							</span>
						</div>

						<div className="resume-block">
							<div className="resume-block-title">Objective</div>
							<p className="resume-objective">{resume.objective}</p>
						</div>

						<div className="resume-block">
							<div className="resume-block-title">
								Highlights of Qualifications
							</div>
							<ul className="resume-list">
								{resume.highlights.map((item, i) => (
									<li key={i}>{item}</li>
								))}
							</ul>
						</div>

						<div className="resume-block">
							<div className="resume-block-title">Technical Skills</div>
							<div className="resume-skills-grid">
								<div className="resume-skill-group">
									<span className="resume-skill-label">Languages</span>
									<p>{resume.technicalSkills.languages.join(", ")}</p>
								</div>
								<div className="resume-skill-group">
									<span className="resume-skill-label">
										Frameworks &amp; Tools
									</span>
									<p>{resume.technicalSkills.frameworks.join(", ")}</p>
								</div>
								<div className="resume-skill-group">
									<span className="resume-skill-label">Concepts</span>
									<p>{resume.technicalSkills.concepts.join(", ")}</p>
								</div>
								<div className="resume-skill-group">
									<span className="resume-skill-label">Additional</span>
									<p>{resume.technicalSkills.additional.join(", ")}</p>
								</div>
							</div>
						</div>

						<div className="resume-block">
							<div className="resume-block-title">
								Student Project Experiences
							</div>
							{resume.experiences.map((job, index) => (
								<div className="resume-job" key={index}>
									<div className="resume-job-header">
										<span className="resume-job-title">{job.title}</span>
										<span className="resume-job-role">{job.role}</span>
									</div>
									<ul className="resume-list resume-job-bullets">
										{job.bullets.map((b, i) => (
											<li key={i}>{b}</li>
										))}
									</ul>
								</div>
							))}
						</div>

						<div className="resume-block">
							<div className="resume-block-title">Education</div>
							{resume.education.map((edu, i) => (
								<div className="resume-education" key={i}>
									<div className="resume-edu-school">{edu.school}</div>
									<div className="resume-edu-program">{edu.program}</div>
									<div className="resume-edu-dates">{edu.dates}</div>
								</div>
							))}
						</div>
					</div>
				}
			/>
		</section>
	);
};

export default ResumeSection;

import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/sectionPage.css";
import "./styles/workSamples.css";

const WorkSamplesPage = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "work-samples");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Work Samples | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar />
				<div className="content-wrapper">
					<div className="section-page-logo-container">
						<div className="section-page-logo">
							<Logo width={46} />
						</div>
					</div>
					<div className="section-page-inner">
						<section
							id="work-samples"
							className="portfolio-anchor work-samples-page"
							aria-label="Work samples"
						>
							<div className="title work-samples-title">
								Work Samples
							</div>
							<div className="subtitle work-samples-subtitle">
								Selected coursework and personal projects with
								code on GitHub. Each sample highlights backend
								logic, data handling, and structured delivery
								relevant to the Computer Programming &amp;
								Analysis program.
							</div>
							<p className="work-samples-showcase-link">
								<Link to="/articles">{INFO.articles.title}</Link>
								{" — "}
								visual walkthroughs with screenshots and
								implementation notes.
							</p>
							<div className="work-samples-list">
								<AllProjects />
							</div>
						</section>
						<div className="page-footer">
							<Footer />
						</div>
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default WorkSamplesPage;

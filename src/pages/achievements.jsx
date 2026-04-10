import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import AchievementsSection from "../components/homepage/achievementsSection";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/sectionPage.css";

const AchievementsPage = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "achievements");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Development & Achievements | ${INFO.main.title}`}</title>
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
						<AchievementsSection />
						<div className="page-footer">
							<Footer />
						</div>
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default AchievementsPage;

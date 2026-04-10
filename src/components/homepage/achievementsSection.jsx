import React from "react";
import { faAward } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import INFO from "../../data/user";

import "./styles/achievementsSection.css";

const AchievementsSection = () => {
	const { achievements } = INFO;

	return (
		<section id="achievements" className="portfolio-anchor achievements-section">
			<Card
				icon={faAward}
				title="Development & Achievements"
				body={
					<div className="achievements-body">
						<p className="achievements-intro">
							{achievements.intro}
						</p>
						<div className="achievements-list">
							{achievements.items.map((item, index) => (
								<div className="achievement-row" key={index}>
									<div className="achievement-text">
										<div className="achievement-title">{item.title}</div>
										<div className="achievement-subtitle">{item.subtitle}</div>
										<div className="achievement-dates">{item.dates}</div>
										<p className="achievement-detail">{item.detail}</p>
									</div>
									{item.logo ? (
										<img
											src={item.logo}
											alt=""
											className="achievement-logo"
										/>
									) : null}
								</div>
							))}
						</div>
						{achievements.academicHighlights?.length ? (
							<div className="achievements-highlights">
								<div className="achievements-highlights-title">
									Academic accomplishments
								</div>
								<ul className="achievements-highlights-list">
									{achievements.academicHighlights.map((line, i) => (
										<li key={i}>{line}</li>
									))}
								</ul>
							</div>
						) : null}
					</div>
				}
			/>
		</section>
	);
};

export default AchievementsSection;

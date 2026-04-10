import React from "react";
import { Link } from "react-router-dom";

import "./styles/footer.css";

const Footer = () => {
	return (
		<React.Fragment>
			<div className="footer">
				<div className="footer-links">
					<ul className="footer-nav-link-list">
						<li className="footer-nav-link-item">
							<Link to="/">Profile</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/resume">Resume</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/work-samples">Work Samples</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/achievements">Achievements</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/about">About</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/work-samples">Projects</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/articles">Showcase</Link>
						</li>
						<li className="footer-nav-link-item">
							<Link to="/contact">Contact</Link>
						</li>
					</ul>
				</div>

				<div className="footer-credits">
					<div className="footer-credits-text">
						© 2026 Junyong Choi. All Rights Reserved.
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default Footer;

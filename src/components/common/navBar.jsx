import React from "react";
import { Link, useLocation } from "react-router-dom";

import "./styles/navBar.css";

const NavBar = () => {
	const { pathname } = useLocation();

	const rubricActive =
		pathname === "/"
			? "profile"
			: pathname === "/resume"
				? "resume"
				: pathname === "/work-samples" || pathname === "/projects"
					? "work-samples"
					: pathname === "/achievements"
						? "achievements"
						: pathname === "/contact"
							? "contact"
							: null;

	return (
		<React.Fragment>
			<div className="nav-container">
				<nav className="navbar" aria-label="Primary portfolio sections">
					<div className="nav-background">
						<ul className="nav-list">
							<li
								className={
									rubricActive === "profile"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/">Profile</Link>
							</li>
							<li
								className={
									rubricActive === "resume"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/resume">Resume</Link>
							</li>
							<li
								className={
									rubricActive === "work-samples"
										? "nav-item active nav-item-long"
										: "nav-item nav-item-long"
								}
							>
								<Link to="/work-samples">Work Samples</Link>
							</li>
							<li
								className={
									rubricActive === "achievements"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/achievements">Achievements</Link>
							</li>
							<li
								className={
									rubricActive === "contact"
										? "nav-item active"
										: "nav-item"
								}
							>
								<Link to="/contact">Contact</Link>
							</li>
						</ul>
					</div>
				</nav>
			</div>
		</React.Fragment>
	);
};

export default NavBar;

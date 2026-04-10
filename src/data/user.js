const INFO = {
	main: {
		title: "Junyong Choi | Online Portfolio",
		name: "Junyong Choi",
		email: "junyongchoi6829@gmail.com",
		phone: "(437) 265-0652",
		location: "Mississauga, ON, Canada",
		portfolioUrl: "https://reactfolio-beta-two.vercel.app",
		logo: "../logo.png",
	},

	socials: {
		github: "https://github.com/Junyong0619",
		linkedin: "https://www.linkedin.com/in/junyong-choi/",
	},

	homepage: {
		title:
			"Computer Programming & Analysis | Backend, Full-Stack & Data-Focused Projects",
		description:
			"George Brown College student pursuing opportunities in DevOps and machine learning. Through coursework I build full-stack applications with ASP.NET Core MVC and PostgreSQL, practice Git-based collaboration, and focus on how data moves through systems—from validation and persistence to scalable backend design. I am strengthening Python and exploring automation and cloud-oriented workflows.",
	},

	about: {
		title:
			"I am Junyong Choi, a CPA student invested in backend quality, clear data flow, and dependable software delivery.",
		description:
			"My projects combine structured CRUD design, Entity Framework Core modeling, and relational databases such as PostgreSQL and MySQL. I am comfortable in team settings using Git for traceable changes, and I am motivated to grow in environments that blend infrastructure, data pipelines, and applied machine learning.",
	},

	articles: {
		title: "Project Showcase",
		description:
			"Visual walkthrough of selected projects with screenshots and notes on implementation details.",
	},

	resume: {
		pdfPath: "/JunyongChoi-Resume.pdf",
		pdfDownloadFileName: "JunyongChoi-Resume.pdf",
		objective:
			"Computer Programming & Analysis student seeking a DevOps and Machine Learning Internship position where I can apply backend development, data handling, and system design skills to support scalable and data-driven applications.",
		highlights: [
			"Experience developing full-stack web applications using ASP.NET Core MVC and relational databases",
			"Strong understanding of backend data flow, validation, and database integration",
			"Hands-on experience with Git for version control and collaborative development",
			"Ability to design and implement structured CRUD systems and multi-step workflows",
			"Knowledge of database systems including PostgreSQL and MySQL",
			"Strong problem-solving and debugging skills developed through team-based projects",
			"Currently learning Python and exploring basic DevOps concepts",
		],
		technicalSkills: {
			languages: [
				"PHP",
				"Java",
				"C#",
				"JavaScript",
				"SQL",
				"HTML",
				"CSS",
				"Python (learning)",
			],
			frameworks: [
				"ASP.NET MVC",
				"Entity Framework Core",
				"PostgreSQL (Npgsql)",
				"MySQL",
				"Git/GitHub",
			],
			concepts: [
				"OOP",
				"MVC architecture",
				"REST APIs",
				"CRUD design",
				"data processing",
				"backend development",
			],
			additional: [
				"Basic understanding of system design and backend development workflows",
			],
		},
		experiences: [
			{
				title: "Ticketing App",
				role: "Full-stack Developer (Student Project)",
				bullets: [
					"Developed a full-stack web application using ASP.NET Core MVC and PostgreSQL.",
					"Implemented CRUD functionality for events, categories, and purchases.",
					"Built a multi-step purchase flow from user input to validation and database storage.",
					"Designed Razor-based UI components including forms, tables, and detail pages.",
					"Configured Entity Framework Core models and handled database relationships.",
					"Used PostgreSQL for data storage, migrations, and schema updates.",
					"Applied LINQ queries to retrieve and manage related data.",
					"Managed version control using Git for project development.",
				],
			},
			{
				title: "PHP Quiz App",
				role: "Web Developer (Student Project)",
				bullets: [
					"Built a PHP and MySQL quiz application with a complete execution flow.",
					"Implemented category selection, randomized questions, scoring logic, and result output.",
					"Developed functions.php handling question loading, shuffling, validation, and array-based processing.",
					"Implemented session and cookie logic for state management.",
					"Structured pages with include/require and handled form data through GET/POST.",
					"Applied an MVC-like structure to organize page flow and server-side logic.",
				],
			},
			{
				title: "Java Payroll System",
				role: "Software Developer (Student Project)",
				bullets: [
					"Developed a payroll calculation system using Java OOP principles.",
					"Designed class structures for different employee types (salary, hourly, commission).",
					"Applied inheritance, encapsulation, constructor overloading, and method overriding.",
					"Managed employee data using arrays and ArrayLists.",
				],
			},
		],
		education: [
			{
				school: "George Brown College",
				program: "Computer Programming & Analysis",
				dates: "September 2024 – Present",
			},
		],
	},

	achievements: {
		intro:
			"Formal education and academic outcomes from the Computer Programming & Analysis program.",
		items: [
			{
				title: "George Brown College",
				subtitle: "Computer Programming & Analysis (diploma in progress)",
				dates: "September 2024 – Present",
				detail:
					"Two-year diploma program covering software engineering practices, relational databases, web and object-oriented application development, and collaborative delivery of term projects.",
				logo: "/gbc-logo.png",
			},
		],
		academicHighlights: [
			"Built and submitted major coursework deliverables across the stack: ASP.NET Core MVC with PostgreSQL and Entity Framework Core, PHP/MySQL web applications, and Java OOP systems.",
			"Applied version control with Git and GitHub on team-oriented and individual projects, with reproducible project history and structured repositories.",
			"Completed data-focused work including relational modeling, normalization, and ERD design for realistic domain scenarios.",
			"Maintained a public portfolio and GitHub profile documenting project scope, technologies, and links to source code for instructor and employer review.",
		],
	},

	projects: [
		{
			title: "Ticketing App",
			description:
				"Full-stack ASP.NET Core MVC app with PostgreSQL: CRUD for events, categories, and purchases; multi-step checkout; EF Core relationships, migrations, and LINQ; Git-based development.",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/csharp/csharp.png",
			linkText: "View on GitHub",
			link: "https://github.com/Junyong0619/COMP2139-TicketingApp-Portfolio",
		},
		{
			title: "PHP Quiz App",
			description:
				"PHP and MySQL quiz with category selection, randomized questions, scoring, sessions/cookies, and MVC-like structure using shared includes and server-side validation.",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/php/php.png",
			linkText: "View on GitHub",
			link: "https://github.com/Junyong0619/COMP1230-QuizApp",
		},
		{
			title: "Java Payroll System",
			description:
				"Java OOP payroll system with salary, hourly, and commission employee types; inheritance and encapsulation; payroll logic using arrays and ArrayLists.",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/java/java.png",
			linkText: "View on GitHub",
			link: "https://github.com/Junyong0619/COMP2130-JavaPayroll",
		},
		{
			title: "Clinical Management System – Data Modeling",
			description:
				"Data modeling for a clinic scenario: conceptual and physical ERDs, normalization, relationship mapping, and resolving many-to-many relationships between core entities.",
			logo: "https://cdn-icons-png.flaticon.com/512/4492/4492311.png",
			linkText: "View on GitHub",
			link: "https://github.com/Junyong0619/COMP2147-ClinicalManagement-DataModeling",
		},
		{
			title: "Student Management System",
			description:
				"Java console app for undergraduate and graduate records using arrays and ArrayList; inheritance, aggregation, and graduation eligibility checks.",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/java/java.png",
			linkText: "View on GitHub",
			link: "https://github.com/Junyong0619/COMP2130-StudentManagement",
		},
	],
};

export default INFO;

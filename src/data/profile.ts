// Everything about you that the site shows outside of the content collections.
// All values marked "Placeholder" are sample text: replace them with your own.

export const PROFILE = {
	name: 'Son Tran',
	role: 'Senior Data Scientist',
	// A few sentences shown on the home page.
	// Draft: review before publishing.
	intro:
		'Data scientist with more than five years of experience, focused on applying data science to business problems so that it creates real impact. I like owning work end to end, from the data pipeline to the model in production. I am a lifelong learner: I enjoy exploring new fields, pick up new methods and tools quickly, and do not shy away from complex problems.',
	// Paragraphs shown at the top of the About page.
	// Draft: review before publishing.
	bio: [
		'My work includes an experimentation platform, a predicted lifetime value (pLTV) model for marketing mobile game apps, and troubleshooting tools based on anomaly detection. I care about statistical rigor: sound A/B tests, and honest uncertainty around predictions, for example with conformal prediction.',
		"I came to data science from economics. After internships in import and export and in supply chain, I taught myself programming, probability, statistics and machine learning through online university courses, from MIT's courses on Python and probability to deep learning and generative AI. Complex problems still draw me in: I read the papers, work through the math and build a small version until I understand it.",
		'I learn by reading and writing things down. This site holds my notes on books about quant finance, machine learning and recommender systems. At the moment I am exploring how large language models (LLMs) can help me learn faster, and whether they can help trade Vietnamese stocks.',
	],
	experience: [
		{
			role: 'Senior Data Scientist',
			company: 'Amanotes',
			period: 'May 2021 — Present',
			summary:
				'Build data science products for mobile games: an experimentation (A/B testing) platform, a predicted lifetime value (pLTV) model for marketing, and troubleshooting tools based on anomaly detection.',
		},
		{
			// No company: the internships were at several companies.
			role: 'Internships',
			period: '2019 — 2020',
			summary:
				'Tried several roles in import and export (documentation, sales and field operations) and as a supply chain analyst. None of them felt like the right fit, so I moved into data.',
		},
	],
	education: [
		{
			degree: "Bachelor's degree, International Business Economics",
			school: 'Foreign Trade University',
			period: '2016 — 2020',
			note: 'Ranked 5th in Round 2 (Supply Chain Data Analytics) of the CEL Future Supply Chain Talent 2019 competition.',
		},
		{
			degree: 'Mathematics (specialized class)',
			school: 'Thoai Ngoc Hau High School for the Gifted',
			period: '2013 — 2016',
			note: 'Bronze medal in mathematics at the Traditional 30/4 Olympic Competition.',
		},
	],
	// Each item comes from a certificate, a project or a note.
	skills: [
		{
			group: 'Experimentation and causal inference',
			items: [
				'A/B testing',
				'Statistical power and sample size',
				'Sequential testing',
				'Variance reduction (CUPED)',
				'Delta method',
				'Causal inference',
			],
		},
		{
			group: 'Machine learning',
			items: [
				'Supervised learning',
				'Deep learning',
				'Time series',
				'Anomaly detection',
				'Conformal prediction',
				'Lifetime value (pLTV) modelling',
			],
		},
		{
			group: 'Generative AI and LLMs',
			items: [
				'Transformers',
				'Fine-tuning (PEFT, LoRA) and RLHF',
				'Prompt engineering',
				'LLM applications',
			],
		},
		{
			group: 'Mathematics and statistics',
			items: ['Probability', 'Statistical inference', 'Linear algebra', 'Calculus for optimization'],
		},
		{
			group: 'Data and programming',
			items: ['Python (pandas, NumPy, scikit-learn)', 'SQL', 'dbt', 'Data visualization', 'Git'],
		},
	],
	// Verified on each issuer's page on 2026-12-11, except the entries without a link.
	// Within a group, newest first.
	certifications: [
		{
			group: 'Machine learning and deep learning',
			items: [
				{
					title: 'Machine Learning with Python: from Linear Models to Deep Learning',
					issuer: 'MITx · edX',
					date: 'Dec 2025',
					link: 'https://courses.edx.org/certificates/21eb0bce29e549e392b64d96c8c78521',
				},
				{
					title: 'Sequence Models',
					issuer: 'DeepLearning.AI · Coursera',
					date: 'May 2024',
					link: 'https://www.coursera.org/account/accomplishments/verify/WWFT6L77JMD5',
				},
				{
					title: 'Time Series Analysis',
					issuer: 'Kaggle',
					date: 'Mar 2024',
				},
				{
					title: 'Structuring Machine Learning Projects',
					issuer: 'DeepLearning.AI · Coursera',
					date: 'Jun 2023',
					link: 'https://www.coursera.org/account/accomplishments/verify/37P58N5RQTMH',
				},
				{
					title: 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization',
					issuer: 'DeepLearning.AI · Coursera',
					date: 'Jan 2023',
					link: 'https://www.coursera.org/account/accomplishments/verify/PMC64PT7XF8U',
				},
				{
					title: 'Neural Networks and Deep Learning',
					issuer: 'DeepLearning.AI · Coursera',
					date: 'Aug 2022',
					link: 'https://www.coursera.org/account/accomplishments/verify/WMX3UU4QCZUK',
				},
				{
					title: 'Machine Learning',
					issuer: 'Stanford Online · Coursera',
					date: 'Oct 2021',
				},
				{
					title: 'Machine Learning with Python: A Practical Introduction',
					issuer: 'IBM · edX',
					date: 'May 2021',
					link: 'https://courses.edx.org/certificates/c123bfff0d7b4009bf515ffcd6e80256',
				},
			],
		},
		{
			group: 'Generative AI and LLMs',
			items: [
				{
					title: 'Technical Fundamentals of Generative AI',
					issuer: 'Stanford Online',
					date: 'Jul 2025',
				},
				{
					title: 'Generative AI with Large Language Models',
					issuer: 'DeepLearning.AI · Coursera',
					date: 'Aug 2024',
					link: 'https://www.coursera.org/account/accomplishments/verify/Z73LFOP7OPIZ',
				},
			],
		},
		{
			group: 'Mathematics and probability',
			items: [
				{
					title: 'Mathematics for Machine Learning and Data Science Specialization',
					issuer: 'DeepLearning.AI · Coursera',
					date: 'Apr 2024',
					link: 'https://www.coursera.org/account/accomplishments/specialization/ZGTL4KHEFPZQ',
					note: 'Three courses: linear algebra, calculus, and probability and statistics.',
				},
				{
					title: 'Probability - The Science of Uncertainty and Data',
					issuer: 'MITx · edX',
					date: 'May 2022',
					link: 'https://courses.edx.org/certificates/190d31d6302644d9aba7576c3040ab29',
				},
			],
		},
		{
			group: 'Programming and data',
			items: [
				{
					title: 'dbt Fundamentals',
					issuer: 'dbt Labs',
					date: 'Apr 2023',
					note: 'Expired Apr 2025.',
				},
				{
					title: 'Intermediate Importing Data in Python',
					issuer: 'DataCamp',
					date: 'Feb 2022',
				},
				{
					title: 'Introduction to Git',
					issuer: 'DataCamp',
					date: 'Jan 2022',
				},
				{
					title: 'Computational Thinking using Python (XSeries program)',
					issuer: 'MITx · edX',
					date: 'Dec 2021',
					link: 'https://credentials.edx.org/credentials/524866cfc2584d70afff8faee302201a/',
					note: 'Two courses, the next two entries.',
				},
				{
					title: 'Introduction to Computational Thinking and Data Science',
					issuer: 'MITx · edX',
					date: 'Dec 2021',
					link: 'https://courses.edx.org/certificates/70a089caf2ec488f954eb6c6779ec003',
				},
				{
					title: 'Introduction to Computer Science and Programming Using Python',
					issuer: 'MITx · edX',
					date: 'Oct 2021',
					link: 'https://courses.edx.org/certificates/7fb3ace0607c42eb9ec6e3cca3583c39',
				},
				{
					title: 'Visualizing Data with Python',
					issuer: 'IBM · edX',
					date: 'Dec 2020',
					link: 'https://courses.edx.org/certificates/b8bb54fa08c149e7b93ae96220fb8958',
				},
				{
					title: 'Analyzing Data with Python',
					issuer: 'IBM · edX',
					date: 'Dec 2020',
					link: 'https://courses.edx.org/certificates/97a8b2a2c1614481a51c80ade1d37542',
				},
				{
					title: 'Python Basics for Data Science',
					issuer: 'IBM · edX',
					date: 'Nov 2020',
					link: 'https://courses.edx.org/certificates/63b08d0356b04070a5593839fad2b45f',
				},
				{
					title: 'SQL for Data Science',
					issuer: 'IBM · edX',
					date: 'Nov 2020',
					link: 'https://courses.edx.org/certificates/070e8e8d6a7a44d0b13a04a3a2d9860e',
				},
			],
		},
		{
			group: 'Supply chain',
			items: [
				{
					title: 'Supply Chain Fundamentals',
					issuer: 'MITx · edX',
					date: 'Jun 2020',
					link: 'https://courses.edx.org/certificates/328b5765d3684351990072beb39ba83b',
				},
			],
		},
	],
	// Shown on the home page, the About page and in the footer.
	links: [
		{ label: 'GitHub', href: 'https://github.com/baoson1110' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/son-tran-bao/' },
		{ label: 'Email', href: 'mailto:you@example.com' },
	],
};

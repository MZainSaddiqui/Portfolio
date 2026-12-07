// Portfolio — React (UMD, no JSX build step): Projects section with filter
// This keeps the repo recruiter-friendly: real React, real state, no build needed for GitHub Pages.
const { useState } = React;

const PROJECTS = [
  { title: 'Iris Classification — Regression & ML', cat: 'Machine Learning', desc: 'Task 01: classification and regression on the Iris dataset in Jupyter Notebook, with EDA and model evaluation.', tags: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter'], link: 'https://github.com/MZainSaddiqui/Datheon_MachineLearning_Project' },
  { title: 'Housing Price Prediction', cat: 'Machine Learning', desc: 'Task 02: regression on housing data — feature analysis, model training and error measurement.', tags: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'], link: 'https://github.com/MZainSaddiqui/Datheon_MachineLearning_Project' },
  { title: 'Telco Customer Churn Prediction', cat: 'Machine Learning', desc: 'Task 03: classification to predict churn, with recall / precision focus — the kind of result recruiters look for.', tags: ['Python', 'Scikit-learn', 'Classification'], link: 'https://github.com/MZainSaddiqui/Datheon_MachineLearning_Project' },
  { title: 'Sentiment Analysis on Reviews', cat: 'Machine Learning', desc: 'Task 04: NLP sentiment classification on customer reviews, end-to-end in a notebook.', tags: ['Python', 'NLP', 'Pandas'], link: 'https://github.com/MZainSaddiqui/Datheon_MachineLearning_Project' },
  { title: 'AutoML Predictive Analytics Platform', cat: 'In Progress', desc: 'In progress: an AutoML platform for predictive analytics — automated model selection and evaluation.', tags: ['Python', 'AutoML', 'Data Mining'], link: 'https://github.com/MZainSaddiqui' },
  { title: 'Multiple Linear Regression in C#', cat: 'Programming', desc: 'Multiple linear regression implemented in C# — statistical learning from first principles, not just a library call.', tags: ['C#', 'Statistics', 'Regression'], link: 'https://github.com/MZainSaddiqui' },
  { title: 'Job Board Platform — ASP.NET Core Web API', cat: 'Web Development', desc: 'CodeAlpha internship project: a Job Board Platform built as an ASP.NET Core 8 Web API with Entity Framework Core and Docker — controllers, models, DbContext and EF Core migrations.', tags: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'Docker', 'Web API'], link: 'https://github.com/MZainSaddiqui/CodeAlpha_JobBoardPlatform' },
  { title: 'Restaurant Management System — ASP.NET Core Web API', cat: 'Web Development', desc: 'CodeAlpha internship project: a Restaurant Management System built as an ASP.NET Core 8 Web API with Entity Framework Core and Docker — controllers, models, DbContext and EF Core migrations.', tags: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'Docker', 'Web API'], link: 'https://github.com/MZainSaddiqui/CodeAlpha_ResturantManagementSystem' },
  { title: 'Event Registration System — ASP.NET Core Web API', cat: 'Web Development', desc: 'CodeAlpha internship project: an Event Registration System built as an ASP.NET Core 8 Web API with Entity Framework Core and Docker — controllers, models, DbContext and EF Core migrations.', tags: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'Docker', 'Web API'], link: 'https://github.com/MZainSaddiqui/CodeAlpha_EventRegistrationSystem' },
];

function ProjectCard(p) {
  return React.createElement('div', { className: 'col-md-6 col-lg-4 mb-4', key: p.title },
    React.createElement('div', { className: 'card h-100 p-4' },
      React.createElement('span', { className: 'tag' }, p.cat),
      React.createElement('h5', { className: 'mt-2' }, p.title),
      React.createElement('p', { className: 'text-muted' }, p.desc),
      React.createElement('div', null, p.tags.map(t => React.createElement('span', { className: 'tag', key: t }, t))),
      React.createElement('a', { href: p.link, target: '_blank', rel: 'noreferrer', className: 'mt-3 d-inline-block fw-bold' }, 'View on GitHub →')
    ));
}

function ProjectsApp() {
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Machine Learning', 'Web Development', 'Programming', 'In Progress'];
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);
  return React.createElement('div', null,
    React.createElement('div', { className: 'mb-3' },
      cats.map(c => React.createElement('button', {
        key: c, className: 'filter-btn' + (filter === c ? ' active' : ''),
        onClick: () => setFilter(c), type: 'button'
      }, c))),
    React.createElement('div', { className: 'row' }, shown.map(ProjectCard)),
    React.createElement('p', { className: 'text-muted small mt-2' }, shown.length + ' of ' + PROJECTS.length + ' projects shown.')
  );
}

ReactDOM.createRoot(document.getElementById('projects-root')).render(React.createElement(ProjectsApp));

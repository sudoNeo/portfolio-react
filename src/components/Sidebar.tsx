import { EmailIcon, GitHubIcon, LinkedInIcon } from './Icons';
import CircularHeadshot from './CircularHeadshot';

interface SkillCategory {
  name: string;
  skills: string[];
}

export default function Sidebar() {
  const skillCategories: SkillCategory[] = [
    {
      name: 'Languages',
      skills: ['C/C++', 'Python', 'TypeScript', 'VHDL'],  // ← TypeScript added
    },
    {
      name: 'Systems',
      skills: ['Embedded Systems', 'RTOS', 'Concurrency', 'Containers'],  // ← Embedded Systems added
    },
    {
      name: 'Applied Domains',
      skills: ['Network programming', 'Data Acquisition', 'Controls', 'Time-series Observability Stack'],  // ← Controls & VHDL added
    },
  ];
  return (
    <div
      className={
        [
          // Sticky only on large screens
          'w-full',
          'lg:sticky lg:top-[76px] lg:self-start',
          // Responsive flex layout
          'flex flex-col items-center', // default mobile: vertical, centered
          'sm:flex-row sm:items-start sm:justify-center', // small screens: side by side
          'lg:flex-col lg:items-center', // large screens: back to vertical
        ].join(' ')
      }
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow dark:border-slate-800 dark:bg-slate-900 w-full max-w-xs">
        <div className="flex justify-center">
          <CircularHeadshot />
        </div>
        <div className="mt-3">
          <h3 className="m-0 text-lg font-semibold">Marlon Lopez</h3>
          <div className="text-slate-500 dark:text-slate-400">Computer Engineering</div>
          <div className="mt-2">
            {skillCategories.map(category => (
              <div key={category.name} className="mb-2">
                <h4 className="text-sm font-semibold">{category.name}</h4>
                <div className="flex flex-wrap gap-2 text-sm">
                  {category.skills.map(skill => (
                    <span key={skill} className="rounded-full border border-slate-200 px-3 py-1 transition-all duration-300 ease-out hover:scale-110 hover:shadow-md dark:border-slate-700">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-slate-500 dark:text-slate-400">Passionate about problem-solving and building practical solutions. Physics enthusiast, Judoka, and amateur cook.</p>
          <p className="mt-2 flex flex-wrap gap-2">
            <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800" href="mailto:mlope589@ucr.edu">
              <EmailIcon />
              Email
            </a>
            <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800" href="https://github.com/sudoNeo" target="_blank" rel="noreferrer">
              <GitHubIcon />
              GitHub
            </a>
            <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800" href="https://www.linkedin.com/in/marlon-l" target="_blank" rel="noreferrer">
              <LinkedInIcon />
              LinkedIn
            </a>
            <a className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-110 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900" href="/assets/resume/Marlon_Lopez_Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
          </p>
        </div>
      </div>
    </div>
  );
}



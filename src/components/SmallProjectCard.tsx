import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';

export type SmallProjectCardProps = {
  slug: string;
  title: string;
  description: string;
  image: string;
  repo?: string;
};

export default function SmallProjectCard({ slug, title, description, image, repo }: SmallProjectCardProps) {
  return (
    <article className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow transition-all duration-300 ease-out hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="h-20 w-28 flex-shrink-0 overflow-hidden rounded-lg">
        <LazyImage src={image} alt={title} aspectRatio="video" className="h-full w-full" />
      </div>
      <div className="flex-1">
        <h3 className="mb-1 text-lg font-semibold transition-all duration-300 ease-out group-hover:tracking-tight">
          {title}
        </h3>
        <p className="m-0 text-sm text-slate-500 transition-all duration-300 ease-out dark:text-slate-400">
          {description}
        </p>
        <div className="mt-2 flex gap-2">
          <Link
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-110 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900"
            to={`/projects/${slug}`}
          >
            Learn more
          </Link>
          {repo && (
            <a
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
              href={repo}
              target="_blank"
              rel="noreferrer"
            >
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
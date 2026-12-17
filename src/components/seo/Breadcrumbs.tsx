import Link from "next/link";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-[1324px] px-4 pt-5 sm:px-6 lg:px-8"
    >
      <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
        {items.map((item, index) => (
          <li key={`${item.href}-${item.name}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-slate-900 dark:text-white">
                {item.name}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-blue-600 hover:underline dark:hover:text-blue-400">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

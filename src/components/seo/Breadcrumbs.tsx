import Link from "next/link";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function Breadcrumbs({ items: _items }: { items: BreadcrumbItem[] }) {
  return null;
}

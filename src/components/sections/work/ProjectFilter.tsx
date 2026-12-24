"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { projectFilterCategories, type ProjectFilterCategory } from "@/content/types";
import { duration, ease } from "@/lib/motion/tokens";

const ALL = "All Projects";
type Filter = typeof ALL | ProjectFilterCategory;
const filters: Filter[] = [ALL, ...projectFilterCategories];

type FilterItem = {
  slug: string;
  category: ProjectFilterCategory;
  /** Server-rendered card, so this island ships only the filter logic. */
  card: ReactNode;
};

/** Category buttons and project grid for /projects. Every project is in the server HTML. */
export function ProjectFilter({ items }: { items: FilterItem[] }) {
  const [active, setActive] = useState<Filter>(ALL);
  const matching = (filter: Filter) => items.filter((item) => filter === ALL || item.category === filter);
  const visible = matching(active);

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 border-t border-line pt-6">
        {filters.map((filter) => {
          const selected = filter === active;
          return (
            <Button
              key={filter}
              variant={selected ? "primary" : "secondary"}
              aria-pressed={selected}
              onClick={() => setActive(filter)}
            >
              {filter}
              <span aria-hidden className="font-mono text-xs">
                {matching(filter).length}
              </span>
            </Button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        {`${active}: ${visible.length} ${visible.length === 1 ? "project" : "projects"}`}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: duration.reveal, ease: ease.outExpo } }}
          exit={{ opacity: 0, transition: { duration: duration.micro } }}
        >
          {visible.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2">
              {visible.map((item) => (
                <li key={item.slug} className="min-w-0">
                  {item.card}
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-[1.75rem] border border-line p-8 text-lead text-fg-muted sm:p-12">
              No projects in {active} yet.
            </p>
          )}
        </m.div>
      </AnimatePresence>
    </div>
  );
}

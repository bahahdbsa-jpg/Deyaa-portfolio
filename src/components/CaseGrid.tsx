"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import CaseCard from "./CaseCard";
import {
  clinicalCases,
  caseCategories,
  matchesCategoryFilter,
} from "@/data/cases";

type SortOption = "newest" | "category" | "treatment";

export default function CaseGrid() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredCases = useMemo(() => {
    let result = clinicalCases.filter((c) => {
      const matchesFilter = matchesCategoryFilter(c.category, activeFilter);
      const matchesSearch =
        searchQuery === "" ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });

    if (sortBy === "newest") {
      result = [...result].sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    } else if (sortBy === "category") {
      result = [...result].sort((a, b) =>
        a.category.localeCompare(b.category)
      );
    } else if (sortBy === "treatment") {
      result = [...result].sort((a, b) =>
        (a.treatmentType || "").localeCompare(b.treatmentType || "")
      );
    }

    return result;
  }, [activeFilter, searchQuery, sortBy]);

  return (
    <SectionWrapper id="cases">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-cyan">
            Clinical Cases
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
            Featured Cases
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/60">
            Explore documented clinical cases across endodontics, restorative
            dentistry, and fixed prosthodontics.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {caseCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm transition-all ${
                activeFilter === cat
                  ? "border border-mint/50 bg-teal/30 text-mint shadow-[0_0_20px_rgba(93,248,216,0.2)]"
                  : "border border-white/10 bg-white/5 text-white/60 hover:border-cyan/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search and sort */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
              size={18}
            />
            <input
              type="text"
              placeholder="Search cases..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-cyan/40 focus:ring-1 focus:ring-cyan/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-white/40" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-cyan/40"
            >
              <option value="newest" className="bg-navy">
                Newest
              </option>
              <option value="category" className="bg-navy">
                Category
              </option>
              <option value="treatment" className="bg-navy">
                Treatment Type
              </option>
            </select>
          </div>
        </div>

        {/* Case grid */}
        {filteredCases.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((c, i) => (
              <CaseCard key={c.id} caseData={c} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-white/50">
            No cases found matching your criteria.
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}

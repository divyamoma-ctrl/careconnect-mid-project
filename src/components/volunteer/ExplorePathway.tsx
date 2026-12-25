import React, { useEffect, useState } from "react";
import { BriefcaseBusiness, Clock, CheckCircle2, Sparkles } from "lucide-react";

import OpportunityCard from "./OpportunityCard";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getOpportunitiesThunk } from "../../store/slice/opportunityCrud.slice";

export const ExplorePathway: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"volunteer" | "career">(
    "volunteer",
  );

  const dispatch = useAppDispatch();

  // Get opportunities from Redux
  const { opportunities, isLoading, isError } = useAppSelector(
    (state) => state.opportunityCrud,
  );

  // Fetch opportunities from Appwrite
  useEffect(() => {
    dispatch(getOpportunitiesThunk({ page: 1, limit: 10 }));
  }, [dispatch]);

  // Filter opportunities according to active tab
  const currentRoles = opportunities.filter(
    (role) => role.type === activeTab && role.status === true,
  );

  return (
    <section
      id="career-opportunities"
      className="relative overflow-hidden bg-linear-to-b from-amber-100/70 via-amber-50/50 to-orange-100/40 px-4 py-16 sm:px-6 sm:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-amber-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/80 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-neutral-900 shadow-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Grow With Us
            </span>

            <h2 className="font-[Fredoka] text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              Explore Your <span className="text-yellow-500">Pathway</span>
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-700">
              {activeTab === "volunteer"
                ? "Explore flexible volunteering opportunities and make a meaningful difference in your community."
                : "Explore career opportunities and grow professionally while creating lasting social impact. Career applications are coming soon."}
            </p>
          </div>

          {/* Volunteer / Career Toggle */}
          <div className="inline-flex self-start rounded-2xl border border-white/60 bg-white/60 p-1.5 shadow-xs backdrop-blur-md md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("volunteer")}
              className={`cursor-pointer rounded-xl px-5 py-2 text-xs font-bold transition-all duration-300 ${
                activeTab === "volunteer"
                  ? "bg-amber-400 text-neutral-950 shadow-md"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Volunteer Opportunities
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("career")}
              className={`cursor-pointer rounded-xl px-5 py-2 text-xs font-bold transition-all duration-300 ${
                activeTab === "career"
                  ? "bg-amber-400 text-neutral-950 shadow-md"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Careers & Fellowships
            </button>
          </div>
        </div>

        {/* Opportunities Grid + Information Panel */}
        {/* <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-10"> */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Opportunity Cards */}
          {/* <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2"> */}
          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:col-span-8">
            {isLoading ? (
              <p className="col-span-full py-10 text-center text-neutral-600">
                Loading opportunities...
              </p>
            ) : isError ? (
              <p className="col-span-full py-10 text-center text-red-600">
                Failed to load opportunities. Please try again.
              </p>
            ) : currentRoles.length > 0 ? (
              currentRoles.map((role) => (
                <OpportunityCard key={role.$id} role={role} />
              ))
            ) : (
              <p className="col-span-full py-10 text-center text-neutral-600">
                No {activeTab === "volunteer" ? "volunteer" : "career"}{" "}
                opportunities available right now.
              </p>
            )}
          </div>

          {/* Right: Information Panel */}
          {/* <aside className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800/80 bg-neutral-950/90 p-6 text-white shadow-xl backdrop-blur-xl">

            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lineaer-to-br from-amber-400/30 via-amber-500/10 to-transparent blur-2xl" />

            <div className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-neutral-950 shadow-md">
                <BriefcaseBusiness className="h-6 w-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Your Next Chapter
              </span>

              <h3 className="mt-2 font-[Fredoka] text-xl font-bold leading-snug">
                Make Your Work Matter.
              </h3>

              <p className="mt-3 text-xs leading-relaxed text-neutral-300">
                Bring your knowledge, experience, and passion to work that
                creates lasting social impact across communities.
              </p>

              <div className="mt-6 space-y-3.5">
                {[
                  "Purpose-driven work",
                  "Opportunities to learn",
                  "Collaborative teams",
                ].map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2.5 text-xs font-medium text-neutral-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 border-t border-white/10 pt-5">
              <div className="mb-4 flex items-center gap-2 text-xs text-neutral-300">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Roles vary by experience and location.</span>
              </div>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-neutral-400">
                Check eligibility criteria before submitting your application.
              </p>
            </div>
          </aside> */}

          <aside className="relative flex h-fit flex-col overflow-hidden rounded-2xl border border-neutral-800/80 bg-neutral-950/90 p-6 text-white shadow-xl backdrop-blur-xl lg:col-span-4">
            {/* Background Glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-linear-to-br from-amber-400/30 via-amber-500/10 to-transparent blur-2xl" />

            {/* Main Content */}
            <div className="relative">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-neutral-950 shadow-md">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Your Next Chapter
              </span>

              <h3 className="mt-2 font-[Fredoka] text-xl font-bold leading-snug">
                Make Your Work Matter.
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                Bring your knowledge, experience, and passion to work that
                creates lasting social impact across communities.
              </p>

              {/* Benefits */}
              <div className="mt-5 space-y-3">
                {[
                  "Purpose-driven work",
                  "Opportunities to learn",
                  "Collaborative teams",
                ].map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2.5 text-xs font-medium text-neutral-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Content */}
            <div className="relative mt-5 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-xs text-neutral-300">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Roles vary by experience and location.</span>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">
                Check eligibility criteria before submitting your application.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ExplorePathway;

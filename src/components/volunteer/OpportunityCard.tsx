
import React from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  BookOpen,
  Scale,
  Shield,
  Megaphone,
  Users,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Building2,
  HelpCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { RoleItem } from "../../types/interface/volunteerOpportunity.interface";
import { toast } from "sonner";
import useProtectedAction from "../../hooks/useProtectedAction";


interface RoleCardProps {
  role: RoleItem;
}

const icons = {
  BookOpen,
  Scale,
  Shield,
  Megaphone,
  Users,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Building2,
};

const OpportunityCard: React.FC<RoleCardProps> = ({ role }) => {
  const navigate = useNavigate();
  const checkAuthentication = useProtectedAction();

  const IconComponent =
    icons[role.iconName as keyof typeof icons] || HelpCircle;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/70 p-6 shadow-xs backdrop-blur-md transition-all hover:-translate-y-1.5 hover:border-amber-300 hover:bg-white/90 hover:shadow-xl">
      <div>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200/50 bg-amber-100/60 text-amber-900">
          <IconComponent className="h-5 w-5" />
        </div>

        <h3 className="font-[Fredoka] text-base font-bold text-neutral-900">
          {role.title}
        </h3>

        <p className="mt-3 min-h-[72px] text-xs leading-5 text-neutral-600 line-clamp-3">
  {role.description}
</p>
      </div>

      {/* <div className="mt-6 flex items-center justify-between border-t border-neutral-200/60 pt-3.5"> */}
      {/* <div className="mt-auto flex items-center justify-between border-t border-neutral-200/60 pt-3.5"> */}
      <div className="mt-5 flex items-center justify-between border-t border-neutral-200/60 pt-4">

        <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-700">
          <BriefcaseBusiness className="h-3.5 w-3.5 text-amber-600" />
          <span>{role.category}</span>
        </div>

        {/* {role.type === "volunteer" ? (
          <button
            type="button"
            onClick={() =>
              navigate(`/volunteerapplication/${role.$id}`)
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-500"
          >
            Apply
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
            Coming Soon
          </span>
        )} */}


        {role.type === "volunteer" ? (
  <button
    type="button"
    onClick={() => {
      if (!checkAuthentication()) {
        toast.info("Please login first to apply for this opportunity.");
        return;
      }

      navigate(`/volunteerapplication/${role.$id}`);
    }}
    className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-500"
  >
    Apply
    <ArrowRight className="h-3.5 w-3.5" />
  </button>
) : (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
    Coming Soon
  </span>
)}

      </div>
    </article>
  );
};

export default OpportunityCard;

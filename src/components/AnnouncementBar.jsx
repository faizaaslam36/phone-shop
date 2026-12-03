import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const AnnouncementBar = () => {
  return (
    <div className="flex flex-col items-center gap-1 bg-purple-100 px-8 py-2 text-xs font-medium text-purple-900 sm:flex-row sm:justify-between">
      <span>Great tech. Real people. A little more peace of mind.</span>
      <Link href="/repairs" className="flex items-center gap-2 hover:underline">
        Need a repair? We’re here to help
        <ArrowRight size={14} />
      </Link>
    </div>
  );
};

export default AnnouncementBar;
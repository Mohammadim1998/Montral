import ArrowDashRight from "@src/FrontHelpers/images/dashboardImages/ArrowDashRight";
import Link from "next/link";

export default function EntryLink({ href, title, description }) {
  return (
    <Link
      href={href}
      className="p-3 md:p-4 lg:p-6 bg-gray-50 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center group"
    >
      <div className="flex-grow">
        <h2 className="text-sm md:text-md lg:text-xl font-semibold text-gray-800 mb-1">
          {title}
        </h2>
        <p className="text-gray-600 text-xs lg:text-sm">{description}</p>
      </div>
      <ArrowDashRight
        width="25"
        height="25"
        stroke="#222E44"
        style={{ transform: 'rotate(180deg)' }}
      />
    </Link>
  )
}
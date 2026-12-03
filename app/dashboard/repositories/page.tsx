
import { Search } from "lucide-react";

export default function RepositoriesPage() {
  return (
    <div className="space-y-8 pt-10">

   
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white">
          My Repositories
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Manage and analyze your GitHub repositories.
        </p>
      </div>


      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center sm:space-x-10">

      
        <div className="relative w-full sm:max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />

          <input
            type="text"
            placeholder="Search repositories..."
            className="w-full rounded-lg border border-white/10 bg-[#11141C] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500"
          />
        </div>

        
        <button className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-500">
          Import from GitHub
        </button>

      </div>

    </div>
  );
}

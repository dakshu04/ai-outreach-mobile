import { SearchSettingsForm } from "./search-settings-form";


export default function Page() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-4 sm:px-6 py-8">
      <div className="w-full max-w-3xl mx-auto">
        <div className="mb-8 sm:mb-12 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Search Settings
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-300">
            Configure your inputs to trigger your automation
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <SearchSettingsForm />
        </div>
      </div>
    </div>
  );
}
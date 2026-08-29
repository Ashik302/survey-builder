import { ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <ClipboardList size={20} strokeWidth={2} />
          </div>

          <span className="text-lg font-semibold tracking-tight">
            SurveyFlow
          </span>
        </Link>

        <Link
          to="/login"
          className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
        >
          Sign in
        </Link>
      </nav>

      <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6">
        <div className="w-full max-w-3xl text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Create surveys.
            <br />
            <span className="text-blue-600">Collect insights.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            Build dynamic surveys, collect responses, and understand your
            audience with simple analytics.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/login"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Create Your Survey
            </Link>

            <Link
              to="/surveys"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              View Live Surveys
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

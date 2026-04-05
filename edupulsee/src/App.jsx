import { useState } from "react";
import { data } from "./data";
import {
  Activity,
  MapPin,
  Calendar,
  School,
  AlertTriangle,
  BookOpen,
  Calculator,
  Target,
  Search,
  BarChart3,
  ChevronDown
} from "lucide-react";

function getPriority(reading, math) {
  if (reading < 40 && math < 40) return "High";
  if (reading < 40 || math < 40) return "Medium";
  return "Low";
}

export default function App() {
  const states = [...new Set(data.map((d) => d.state))];
  const years = [...new Set(data.map((d) => d.year))];

  const [state, setState] = useState(states[0]);
  const [year, setYear] = useState(years[0]);
  const [selectedSchool, setSelectedSchool] = useState(null);

  const filtered = data.filter(
    (d) => d.state === state && d.year === year
  );

  const highCount = filtered.filter(
    (d) => getPriority(d.reading, d.math) === "High"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg shadow-sm">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                EduPulse<span className="text-indigo-600 font-medium">Dashboard</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm font-medium text-slate-500 hidden sm:block">
                Department of Education Officer
              </div>
              <div className="w-8 h-8 flex-shrink-0 rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200">
                <span className="text-indigo-700 font-bold text-xs">DE</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Page Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Overview</h2>
            <p className="text-slate-500 text-sm mt-1">
              Analyze school performance metrics across different regions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                className="pl-9 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none cursor-pointer relative z-10 bg-transparent"
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setSelectedSchool(null);
                }}
              >
                {states.map((s) => (
                  <option className="bg-white" key={s}>{s}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none bg-slate-50 border-y border-r border-slate-200 rounded-r-xl w-10 justify-end z-0">
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </div>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                className="pl-9 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none cursor-pointer relative z-10 bg-transparent"
                value={year}
                onChange={(e) => {
                  setYear(Number(e.target.value));
                  setSelectedSchool(null);
                }}
              >
                {years.map((y) => (
                  <option className="bg-white" key={y}>{y}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none bg-slate-50 border-y border-r border-slate-200 rounded-r-xl w-10 justify-end z-0">
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Schools</p>
              <p className="text-3xl font-bold text-slate-800">{filtered.length}</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
              <School className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">High Priority</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-slate-800">{highCount}</p>
                {highCount > 0 && <span className="text-xs font-semibold text-rose-600 bg-rose-100 px-2 py-0.5 rounded-full">Requires Attention</span>}
              </div>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Avg Reading Score</p>
              <div className="flex items-baseline gap-1">
                <p className="text-3xl font-bold text-slate-800">
                  {filtered.length > 0
                    ? Math.round(
                      filtered.reduce((sum, d) => sum + d.reading, 0) /
                      filtered.length
                    )
                    : 0}
                </p>
                <span className="text-xl font-semibold text-slate-400">%</span>
              </div>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Heatmap & Details Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                School Risk Heatmap
              </h2>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto">
                Select a school to view details
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {filtered.map((d, i) => {
                const priority = getPriority(d.reading, d.math);
                const isSelected = selectedSchool?.school === d.school;

                let colors = "";
                let dotColor = "";
                if (priority === "High") {
                  colors = isSelected ? "bg-rose-500 text-white shadow-md shadow-rose-200 border-rose-600" : "bg-rose-50/50 text-rose-800 border-rose-200 hover:bg-rose-100/80";
                  dotColor = isSelected ? "bg-white" : "bg-rose-500";
                } else if (priority === "Medium") {
                  colors = isSelected ? "bg-amber-500 text-white shadow-md shadow-amber-200 border-amber-600" : "bg-amber-50/50 text-amber-800 border-amber-200 hover:bg-amber-100/80";
                  dotColor = isSelected ? "bg-white" : "bg-amber-500";
                } else {
                  colors = isSelected ? "bg-emerald-500 text-white shadow-md shadow-emerald-200 border-emerald-600" : "bg-emerald-50/50 text-emerald-800 border-emerald-200 hover:bg-emerald-100/80";
                  dotColor = isSelected ? "bg-white" : "bg-emerald-500";
                }

                return (
                  <button
                    key={i}
                    onClick={() => setSelectedSchool(d)}
                    className={`p-4 text-left rounded-xl transition-all duration-200 border w-full flex flex-col gap-3 group ${colors} ${isSelected ? 'scale-[1.02] ring-2 ring-offset-2 ring-indigo-500' : 'hover:-translate-y-0.5'}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${dotColor} ${isSelected ? 'animate-pulse' : ''}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-white/90' : 'opacity-70'}`}>
                          {priority} Risk
                        </span>
                      </div>
                    </div>
                    <span className="font-semibold text-sm sm:text-base truncate w-full">{d.school}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-1">
            {selectedSchool ? (
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-800 h-full flex flex-col relative overflow-hidden">
                <div className="absolute -right-6 -top-6 text-slate-800">
                  <School className="w-40 h-40" />
                </div>

                <h2 className="text-xl font-bold mb-8 relative z-10 flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-400" />
                  School Insight
                </h2>

                <div className="space-y-6 relative z-10 flex-1 flex flex-col">
                  <div>
                    <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-semibold">Selected School</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">{selectedSchool.school}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-emerald-400" />
                        <p className="text-slate-300 text-sm font-medium">Reading</p>
                      </div>
                      <div className="flex items-end gap-1">
                        <p className="text-3xl font-bold">{selectedSchool.reading}</p>
                        <span className="text-sm font-medium text-slate-400 mb-1">%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1 mt-3">
                        <div className={`h-1 rounded-full ${selectedSchool.reading < 40 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${selectedSchool.reading}%` }}></div>
                      </div>
                    </div>
                    <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Calculator className="w-4 h-4 text-indigo-400" />
                        <p className="text-slate-300 text-sm font-medium">Math</p>
                      </div>
                      <div className="flex items-end gap-1">
                        <p className="text-3xl font-bold">{selectedSchool.math}</p>
                        <span className="text-sm font-medium text-slate-400 mb-1">%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1 mt-3">
                        <div className={`h-1 rounded-full ${selectedSchool.math < 40 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${selectedSchool.math}%` }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-500/10 border border-indigo-500/20 p-5 rounded-xl mt-auto backdrop-blur-sm">
                    <p className="text-indigo-300 text-sm mb-2 font-semibold flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Suggested Action Plan
                    </p>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      {selectedSchool.reading < 40
                        ? "Focus on implementing tier 2 reading interventions. Allocate additional resources for vocabulary building and comprehension drills."
                        : "Prioritize core arithmetic foundational practice. Consider peer tutoring programs and interactive math workshops."}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-2xl h-full min-h-[350px] flex flex-col items-center justify-center text-slate-400 p-8 text-center space-y-4">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Search className="w-10 h-10 text-slate-300" />
                </div>
                <div>
                  <p className="font-semibold text-slate-600 text-lg mb-1">No School Selected</p>
                  <p className="text-sm leading-relaxed max-w-[250px] mx-auto">
                    Click on any school card from the heatmap to view detailed insights, metrics, and recommended actions.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Table Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Priority Schools Action List
              </h2>
              <p className="text-sm text-slate-500 mt-1">Detailed list of schools requiring oversight based on performance metrics.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 whitespace-nowrap">School Name</th>
                  <th className="px-6 py-4 whitespace-nowrap">Reading Score</th>
                  <th className="px-6 py-4 whitespace-nowrap">Math Score</th>
                  <th className="px-6 py-4 whitespace-nowrap">Status / Priority</th>
                  <th className="px-6 py-4 whitespace-nowrap text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((d, i) => {
                  const priority = getPriority(d.reading, d.math);

                  let badgeColor = "";
                  if (priority === "High") badgeColor = "bg-rose-100 text-rose-700 border-rose-200";
                  else if (priority === "Medium") badgeColor = "bg-amber-100 text-amber-700 border-amber-200";
                  else badgeColor = "bg-emerald-100 text-emerald-700 border-emerald-200";

                  return (
                    <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-6 py-4 font-medium text-slate-800 whitespace-nowrap">{d.school}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <span className={`font-semibold w-8 ${d.reading < 40 ? 'text-rose-600' : 'text-slate-700'}`}>{d.reading}%</span>
                          <div className="w-24 bg-slate-100 rounded-full h-1.5 hidden sm:block">
                            <div className={`h-1.5 rounded-full ${d.reading < 40 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${d.reading}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <span className={`font-semibold w-8 ${d.math < 40 ? 'text-rose-600' : 'text-slate-700'}`}>{d.math}%</span>
                          <div className="w-24 bg-slate-100 rounded-full h-1.5 hidden sm:block">
                            <div className={`h-1.5 rounded-full ${d.math < 40 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${d.math}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${badgeColor}`}>
                          {priority} Risk
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button
                          onClick={() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setSelectedSchool(d);
                          }}
                          className="text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 sm:opacity-100"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}
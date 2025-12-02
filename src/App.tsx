import React, { useState } from "react";
import { Settings, Bot, Link, User, X, Wand2 } from "lucide-react";

// --- Types ---
type Tab = "overview" | "timeline" | "perspectives" | "learn";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [showSettings, setShowSettings] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [showCustomBuilder, setShowCustomBuilder] = useState(false);

  // Dummy Data
  const articleData = {
    title: "New Tech Regulation Bill Passes Senate Committee",
    source: "The Daily Tech",
    readTime: "12 min read",
    summary:
      "The Senate has advanced a bill requiring stricter data privacy for social media apps. Critics argue it may stifle innovation.",
    biasScore: "Leans Left",
  };

  return (
    <div
      className="w-full min-h-screen bg-slate-50 flex flex-col text-slate-700 font-sans"
      style={{ fontSize: `${fontSize}px` }}
    >
      {/* HEADER */}
      <div className="bg-white px-5 pt-5 pb-0 border-b border-gray-100 flex-shrink-0 relative z-10 sticky top-0">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2.5">
            <div className="bg-slate-900 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm">
              S
            </div>
            <span className="font-bold text-slate-800 text-lg tracking-tight">
              Spectrum
            </span>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="text-gray-400 hover:text-gray-600 transition p-2 rounded-full hover:bg-gray-50"
          >
            <Settings size={18} />
          </button>
        </div>

        {/* SETTINGS MODAL */}
        {showSettings && (
          <div className="absolute top-[60px] right-[20px] w-[200px] bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-3">
            <div className="mb-3">
              <label className="block text-xs font-bold text-gray-500 mb-1">
                Language
              </label>
              <select className="w-full text-xs border border-gray-200 rounded p-1 bg-gray-50">
                <option>English</option>
                <option>Spanish</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">
                Font Size
              </label>
              <input
                type="range"
                min="12"
                max="18"
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="w-full h-1 bg-gray-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* TABS */}
        <div className="flex justify-between text-xs font-medium pb-2">
          <TabButton
            id="overview"
            label="Overview"
            active={activeTab}
            onClick={setActiveTab}
          />
          <TabButton
            id="timeline"
            label="Timeline"
            active={activeTab}
            onClick={setActiveTab}
          />
          <TabButton
            id="perspectives"
            label="Perspectives"
            active={activeTab}
            onClick={setActiveTab}
          />
          <TabButton
            id="learn"
            label="Learn"
            active={activeTab}
            onClick={setActiveTab}
          />
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* VIEW: OVERVIEW */}
        {activeTab === "overview" && (
          <>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Current Article
              </h2>
              <h3 className="text-lg font-bold text-gray-800 leading-tight mb-1">
                {articleData.title}
              </h3>
              <p className="text-xs text-gray-500 mb-3">
                {articleData.source} • {articleData.readTime}
              </p>
              <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 flex items-start gap-2">
                <Bot size={16} className="text-indigo-500 mt-1 flex-shrink-0" />
                <p className="text-gray-700 leading-relaxed text-sm">
                  <strong>Summary:</strong> {articleData.summary}
                </p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xs font-bold text-gray-400 uppercase">
                  Analysis
                </h2>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {articleData.biasScore}
                </span>
              </div>
              <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-1 bg-gradient-to-r from-blue-500 via-slate-100 to-red-500">
                <div
                  className="absolute top-0 bottom-0 w-1 bg-slate-800 border-x border-white shadow"
                  style={{ left: "30%" }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                <span>Left</span>
                <span>Center</span>
                <span>Right</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-1">
                <Link size={12} /> Impact Chain
              </h2>

              {/* Chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Chip label="General" active />
                <Chip label="Investor" />
                <Chip label="Founder" />
                <Chip label="Student" />
                <button
                  onClick={() => setShowCustomBuilder(!showCustomBuilder)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-dashed border-gray-300 text-blue-600 hover:border-blue-500 hover:bg-blue-50 transition flex items-center gap-1"
                >
                  <User size={10} /> Add
                </button>
              </div>

              {/* Custom Builder */}
              {showCustomBuilder && (
                <div className="mb-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">
                      Create New Lens
                    </span>
                    <button
                      onClick={() => setShowCustomBuilder(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <input
                    type="text"
                    className="w-full text-xs border border-gray-300 rounded p-2 mb-2 focus:ring-2 focus:ring-blue-200 outline-none"
                    placeholder="e.g. Real Estate Agent..."
                  />
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 rounded transition flex justify-center items-center gap-1">
                    <Wand2 size={12} /> Generate Impact
                  </button>
                </div>
              )}

              {/* Chain Visualization */}
              <div className="relative pl-2">
                <div className="absolute left-[19px] top-2 bottom-4 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-30"></div>
                <ImpactNode
                  icon={<Bot size={12} />}
                  color="blue"
                  title="Event"
                  desc="Bill Passes"
                />
                <ImpactNode
                  icon="1st"
                  color="purple"
                  title="Direct Effect"
                  desc="Privacy policies update; Users get more control."
                />
                <ImpactNode
                  icon="2nd"
                  color="pink"
                  title="Ripple"
                  desc="Free apps may start charging subscription fees."
                />
              </div>
            </div>
          </>
        )}

        {/* Placeholders for other tabs */}
        {activeTab === "timeline" && (
          <div className="text-center text-gray-400 mt-10">
            Timeline View Loaded
          </div>
        )}
        {activeTab === "perspectives" && (
          <div className="text-center text-gray-400 mt-10">
            Perspectives View Loaded
          </div>
        )}
        {activeTab === "learn" && (
          <div className="text-center text-gray-400 mt-10">
            Learn View Loaded
          </div>
        )}
      </div>
    </div>
  );
}

// --- Sub Components ---
function TabButton({
  id,
  label,
  active,
  onClick,
}: {
  id: Tab;
  label: string;
  active: Tab;
  onClick: (t: Tab) => void;
}) {
  const isActive = active === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`pb-2 transition relative ${
        isActive
          ? "text-blue-600 font-bold"
          : "text-gray-400 hover:text-slate-700"
      }`}
    >
      {label}
      {isActive && (
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-600"></div>
      )}
    </button>
  );
}

function Chip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button
      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition ${
        active
          ? "bg-slate-800 text-white shadow"
          : "bg-slate-100 text-slate-500 hover:bg-slate-200"
      }`}
    >
      {label}
    </button>
  );
}

function ImpactNode({
  icon,
  color,
  title,
  desc,
}: {
  icon: React.ReactNode;
  color: string;
  title: string;
  desc: string;
}) {
  const borderColor =
    color === "blue"
      ? "border-blue-200"
      : color === "purple"
      ? "border-purple-200"
      : "border-pink-200";
  const textColor =
    color === "blue"
      ? "text-blue-500"
      : color === "purple"
      ? "text-purple-500"
      : "text-pink-500";

  return (
    <div className="flex gap-3 mb-4 relative">
      <div
        className={`w-8 h-8 rounded-full bg-white border ${borderColor} ${textColor} flex items-center justify-center text-xs font-bold z-10 shadow-sm`}
      >
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
  );
}

export default App;

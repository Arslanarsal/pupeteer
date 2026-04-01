module.exports = [
"[project]/frontend/app/scrape/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrapePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const ICP_OPTIONS = [
    {
        key: "saas",
        name: "Mid-Market SaaS Companies",
        queries: 6,
        locations: "US, UK, Germany, Netherlands"
    },
    {
        key: "legal",
        name: "Legal & Healthcare Firms",
        queries: 6,
        locations: "US, UK, UAE"
    },
    {
        key: "ecommerce",
        name: "E-Commerce & DTC Brands",
        queries: 5,
        locations: "US, UK, UAE"
    },
    {
        key: "startup",
        name: "Funded Startups Building AI",
        queries: 6,
        locations: "US, UK, Germany, Netherlands"
    },
    {
        key: "all",
        name: "Run ALL ICPs",
        queries: 23,
        locations: "All target countries"
    }
];
const LOCATIONS = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Netherlands",
    "UAE",
    "Singapore",
    "Ireland",
    "Sweden",
    "Switzerland",
    "Italy",
    "Spain",
    "Europe",
    "Pakistan"
];
const JOB_TITLES = [
    // C-Suite
    {
        label: "CEO",
        category: "C-Suite"
    },
    {
        label: "CTO",
        category: "C-Suite"
    },
    {
        label: "COO",
        category: "C-Suite"
    },
    {
        label: "Chief Product Officer",
        category: "C-Suite"
    },
    {
        label: "Chief Digital Officer",
        category: "C-Suite"
    },
    {
        label: "Chief Innovation Officer",
        category: "C-Suite"
    },
    {
        label: "Chief Revenue Officer",
        category: "C-Suite"
    },
    {
        label: "Chief Marketing Officer",
        category: "C-Suite"
    },
    // Founders
    {
        label: "Founder",
        category: "Founders"
    },
    {
        label: "Co-Founder",
        category: "Founders"
    },
    {
        label: "Technical Co-Founder",
        category: "Founders"
    },
    {
        label: "Managing Partner",
        category: "Founders"
    },
    {
        label: "Owner",
        category: "Founders"
    },
    // VP Level
    {
        label: "VP of Engineering",
        category: "VP Level"
    },
    {
        label: "VP of Product",
        category: "VP Level"
    },
    {
        label: "VP of Technology",
        category: "VP Level"
    },
    {
        label: "VP of Marketing",
        category: "VP Level"
    },
    {
        label: "VP of Sales",
        category: "VP Level"
    },
    {
        label: "VP of Operations",
        category: "VP Level"
    },
    // Directors
    {
        label: "Director of Engineering",
        category: "Directors"
    },
    {
        label: "Director of Technology",
        category: "Directors"
    },
    {
        label: "Director of AI",
        category: "Directors"
    },
    {
        label: "Director of Data Science",
        category: "Directors"
    },
    {
        label: "Director of Product",
        category: "Directors"
    },
    {
        label: "Director of Marketing",
        category: "Directors"
    },
    {
        label: "Director of Operations",
        category: "Directors"
    },
    // Heads
    {
        label: "Head of Engineering",
        category: "Heads"
    },
    {
        label: "Head of AI",
        category: "Heads"
    },
    {
        label: "Head of Machine Learning",
        category: "Heads"
    },
    {
        label: "Head of Data",
        category: "Heads"
    },
    {
        label: "Head of Product",
        category: "Heads"
    },
    {
        label: "Head of Growth",
        category: "Heads"
    },
    {
        label: "Head of Digital",
        category: "Heads"
    }
];
const INDUSTRY_KEYWORDS = [
    // From playbook
    {
        label: "digital agency",
        category: "Agency"
    },
    {
        label: "web development agency",
        category: "Agency"
    },
    {
        label: "marketing agency",
        category: "Agency"
    },
    {
        label: "creative agency",
        category: "Agency"
    },
    {
        label: "design agency",
        category: "Agency"
    },
    {
        label: "software agency",
        category: "Agency"
    },
    {
        label: "IT consulting",
        category: "Agency"
    },
    // Industry verticals
    {
        label: "SaaS",
        category: "Industry"
    },
    {
        label: "FinTech",
        category: "Industry"
    },
    {
        label: "HealthTech",
        category: "Industry"
    },
    {
        label: "LegalTech",
        category: "Industry"
    },
    {
        label: "ecommerce",
        category: "Industry"
    },
    {
        label: "startup",
        category: "Industry"
    },
    {
        label: "AI startup",
        category: "Industry"
    },
    {
        label: "EdTech",
        category: "Industry"
    },
    {
        label: "PropTech",
        category: "Industry"
    },
    {
        label: "InsurTech",
        category: "Industry"
    },
    // Business types
    {
        label: "DTC brand",
        category: "Business"
    },
    {
        label: "law firm",
        category: "Business"
    },
    {
        label: "healthcare",
        category: "Business"
    },
    {
        label: "real estate",
        category: "Business"
    },
    {
        label: "retail",
        category: "Business"
    }
];
function Chip({ label, selected, onClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: `px-3 py-1.5 rounded-full text-xs font-medium transition border ${selected ? "bg-teal-900/60 text-teal-300 border-teal-600" : "bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-500"}`,
        onClick: onClick,
        children: label
    }, void 0, false, {
        fileName: "[project]/frontend/app/scrape/page.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
function ChipGroup({ title, items, selected, onToggle }) {
    const categories = [
        ...new Set(items.map((i)=>i.category))
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                className: "text-xs text-gray-500 font-medium uppercase tracking-wider",
                children: title
            }, void 0, false, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[10px] text-gray-600 mb-1.5",
                            children: cat
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/scrape/page.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap gap-1.5",
                            children: items.filter((i)=>i.category === cat).map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chip, {
                                    label: item.label,
                                    selected: selected.has(item.label),
                                    onClick: ()=>onToggle(item.label)
                                }, item.label, false, {
                                    fileName: "[project]/frontend/app/scrape/page.tsx",
                                    lineNumber: 119,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/scrape/page.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    ]
                }, cat, true, {
                    fileName: "[project]/frontend/app/scrape/page.tsx",
                    lineNumber: 115,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/scrape/page.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
}
function ScrapePage() {
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("icp");
    const [selectedTitles, setSelectedTitles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [selectedKeywords, setSelectedKeywords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [selectedLocations, setSelectedLocations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set([
        "United States"
    ]));
    const [manualQuery, setManualQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggleSet = (set, value)=>{
        const next = new Set(set);
        if (next.has(value)) next.delete(value);
        else next.add(value);
        return next;
    };
    const buildQuery = ()=>{
        const parts = [];
        if (selectedTitles.size > 0) parts.push([
            ...selectedTitles
        ].join(" OR "));
        if (selectedKeywords.size > 0) parts.push([
            ...selectedKeywords
        ].join(" "));
        if (manualQuery.trim()) parts.push(manualQuery.trim());
        return parts.join(" ");
    };
    const finalQuery = buildQuery();
    const startIcp = async (icp)=>{
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch(`http://localhost:3000/scrape-icp?icp=${icp}`);
            const data = await res.json();
            setResult(data);
        } catch (err) {
            setResult({
                error: err.message
            });
        }
        setLoading(false);
    };
    const startCustom = async ()=>{
        if (!finalQuery.trim()) return;
        setLoading(true);
        setResult(null);
        const locations = selectedLocations.size > 0 ? [
            ...selectedLocations
        ] : [
            "United States"
        ];
        // Start scrape for each selected location
        const results = [];
        for (const loc of locations){
            try {
                const res = await fetch(`http://localhost:3000/scrape?query=${encodeURIComponent(finalQuery)}&location=${encodeURIComponent(loc)}`);
                const data = await res.json();
                results.push({
                    location: loc,
                    ...data
                });
            } catch (err) {
                results.push({
                    location: loc,
                    error: err.message
                });
            }
        }
        setResult(results.length === 1 ? results[0] : results);
        setLoading(false);
    };
    const stopScraping = async ()=>{
        try {
            const res = await fetch("http://localhost:3000/stop", {
                method: "POST"
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            setResult({
                error: err.message
            });
        }
    };
    const clearAll = ()=>{
        setSelectedTitles(new Set());
        setSelectedKeywords(new Set());
        setManualQuery("");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-bold",
                        children: "Start Scraping"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text-sm px-4 py-2 rounded-lg bg-red-900/50 text-red-400 border border-red-800 hover:bg-red-900 transition",
                        onClick: stopScraping,
                        children: "Stop Browser"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: `px-4 py-2 rounded-lg text-sm transition ${mode === "icp" ? "bg-teal-900/50 text-teal-400 border border-teal-700" : "bg-gray-800 text-gray-400 border border-gray-700"}`,
                        onClick: ()=>setMode("icp"),
                        children: "ICP Mode"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: `px-4 py-2 rounded-lg text-sm transition ${mode === "custom" ? "bg-teal-900/50 text-teal-400 border border-teal-700" : "bg-gray-800 text-gray-400 border border-gray-700"}`,
                        onClick: ()=>setMode("custom"),
                        children: "Custom Search"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            mode === "icp" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: ICP_OPTIONS.map((icp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-semibold text-white",
                                        children: icp.name
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/scrape/page.tsx",
                                        lineNumber: 247,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-gray-500 mt-1",
                                        children: [
                                            icp.queries,
                                            " queries | ",
                                            icp.locations
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/scrape/page.tsx",
                                        lineNumber: 248,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 246,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "w-full py-2 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition disabled:opacity-50",
                                onClick: ()=>startIcp(icp.key),
                                disabled: loading,
                                children: loading ? "Starting..." : `Start ${icp.key.toUpperCase()}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 250,
                                columnNumber: 15
                            }, this)
                        ]
                    }, icp.key, true, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 245,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 243,
                columnNumber: 9
            }, this),
            mode === "custom" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-900 rounded-lg border border-gray-800 p-5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ChipGroup, {
                            title: "Job Titles",
                            items: JOB_TITLES,
                            selected: selectedTitles,
                            onToggle: (t)=>setSelectedTitles(toggleSet(selectedTitles, t))
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/scrape/page.tsx",
                            lineNumber: 267,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 266,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-900 rounded-lg border border-gray-800 p-5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ChipGroup, {
                            title: "Industry / Keywords",
                            items: INDUSTRY_KEYWORDS,
                            selected: selectedKeywords,
                            onToggle: (k)=>setSelectedKeywords(toggleSet(selectedKeywords, k))
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/scrape/page.tsx",
                            lineNumber: 277,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 276,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-xs text-gray-500 font-medium uppercase tracking-wider",
                                children: "Additional Keywords"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 287,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: "Type anything extra, e.g. Series A, remote, B2B...",
                                className: "w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-teal-500",
                                value: manualQuery,
                                onChange: (e)=>setManualQuery(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 288,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 286,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-xs text-gray-500 font-medium uppercase tracking-wider",
                                children: "Locations"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 299,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[10px] text-gray-600",
                                children: "Select one or more. Each location runs as a separate scrape session."
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 300,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: LOCATIONS.map((loc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chip, {
                                        label: loc,
                                        selected: selectedLocations.has(loc),
                                        onClick: ()=>setSelectedLocations(toggleSet(selectedLocations, loc))
                                    }, loc, false, {
                                        fileName: "[project]/frontend/app/scrape/page.tsx",
                                        lineNumber: 303,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 301,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 298,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-xs text-gray-500 font-medium uppercase tracking-wider",
                                                children: "Generated Query"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                                lineNumber: 317,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "text-[10px] text-gray-500 hover:text-gray-300 transition",
                                                onClick: clearAll,
                                                children: "Clear All"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                                lineNumber: 318,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/scrape/page.tsx",
                                        lineNumber: 316,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 font-mono min-h-[40px]",
                                        children: finalQuery || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-600",
                                            children: "Select titles, keywords, or type manually..."
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/scrape/page.tsx",
                                            lineNumber: 326,
                                            columnNumber: 32
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/scrape/page.tsx",
                                        lineNumber: 325,
                                        columnNumber: 15
                                    }, this),
                                    selectedLocations.size > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] text-gray-600 mt-1.5",
                                        children: [
                                            "Locations: ",
                                            [
                                                ...selectedLocations
                                            ].join(", "),
                                            selectedLocations.size > 1 && ` (${selectedLocations.size} separate sessions)`
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/scrape/page.tsx",
                                        lineNumber: 329,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 315,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "w-full py-2.5 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition disabled:opacity-50",
                                onClick: startCustom,
                                disabled: loading || !finalQuery.trim() || selectedLocations.size === 0,
                                children: loading ? "Starting..." : `Start Scraping${selectedLocations.size > 1 ? ` (${selectedLocations.size} locations)` : ""}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 335,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 314,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 264,
                columnNumber: 9
            }, this),
            result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-900 rounded-lg border border-gray-800 p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-sm font-semibold text-gray-400 mb-2",
                        children: "Response"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 349,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                        className: "text-sm text-gray-300 font-mono whitespace-pre-wrap",
                        children: JSON.stringify(result, null, 2)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 350,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 348,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-900/50 rounded-lg border border-gray-800/50 p-4 text-xs text-gray-500 space-y-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Scraping runs in the background. Go to ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/",
                                className: "text-teal-400 hover:underline",
                                children: "Dashboard"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/scrape/page.tsx",
                                lineNumber: 356,
                                columnNumber: 51
                            }, this),
                            " to see live progress."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 356,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Session limits: 25 profiles/session, 80/day, 4-6.5 min between profiles."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 357,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The browser window will open automatically. Don't close it while scraping."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 358,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Multiple locations will queue scrapes sequentially — each respects session limits."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/scrape/page.tsx",
                        lineNumber: 359,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/scrape/page.tsx",
                lineNumber: 355,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/scrape/page.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
}),
"[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),
];

//# sourceMappingURL=frontend_0mdzoiy._.js.map
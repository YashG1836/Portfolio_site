/*
 * ---------------------------------------------------------------------------
 *  PROJECTS + OPEN SOURCE - the single source of truth for this site.
 * ---------------------------------------------------------------------------
 *  Both the home page and /projects/ read from this file.
 *  To add a project: copy a block below, paste it where you want it to appear,
 *  and edit the fields. Nothing else needs to change.
 *
 *  Full field reference lives in README.md. Quick version:
 *
 *    tier       "featured"  -> home page + top of /projects/ (big, detailed)
 *               "hackathon" -> home page + /projects/ "Hackathons" (cards)
 *               "course"    -> /projects/ "Course & team projects"
 *               "applied"   -> /projects/ "Applied ML & side builds"
 *               "early"     -> /projects/ collapsed "Early work"
 *    kind       small label above the title, e.g. "Research"
 *    timeline   the date shown to visitors, e.g. "Jan - Apr 2026"
 *    context    optional line for advisor / lab / course / team
 *    summary    one or two sentences: what it is and why it exists
 *    highlights bullet list (featured tier only)
 *    metric     optional headline number: { value, label }
 *    tech       list of technologies
 *    links      list of { label, href } - any number, any label
 *
 *  Order inside each tier is exactly the order of this array.
 *  Open-source contributions live in window.OPEN_SOURCE at the bottom.
 * ---------------------------------------------------------------------------
 */

window.PROJECTS = [
  {
    tier: "featured",
    kind: "Course research",
    title: "Coordinating Crowds with Correlated Equilibrium",
    context: "Foundations of AI (multi-agent systems) · Advisor: Prof. Manisha Padala · Project lead, team of 4",
    timeline: "Aug – Nov 2026",
    summary:
      "Everyone wants the same slot at the same bottleneck — a bridge, a network link, a gym, the hostel mess — and the queue that follows is a coordination failure, not a capacity one. This asks what each person should be told, privately, so that their own choices add up to short queues.",
    highlights: [
      "Modelled slot choice as a congestion game across five facilities: selfish (Nash) timing costs 3.3–8.0× the planner's schedule — 132 student-hours a day across IITGN's four messes (3,000 students, 393,747 synthetic QR scans).",
      "Solved correlated equilibria exactly for small crowds, where the best one closes 60% of the gap to the planner. For large crowds, proved the queue is monotone, which confines every CE to a small best-response face that column generation can search.",
      "Used the CE obedience constraints to price the smallest reward that makes the optimal schedule self-enforcing: every minute of reward saves 2.4–6.9 minutes of waiting, and nobody ends up worse off than under selfish timing.",
      "Led the project and its integration: a tested Python library (66 checks), eight experiments that regenerate every number in the 10-page report, a website with a guided demo, and a Streamlit lab."
    ],
    metric: { value: "2.24 → 0.36 min", label: "mess dinner wait, with priced advice" },
    tech: ["Python", "Game theory", "Linear programming", "Column generation", "Streamlit"],
    links: [
      { label: "Website", href: "https://yashg1836.github.io/crowd-congestion/" },
      { label: "Interactive lab", href: "https://crowd-congestion.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/crowd-congestion" },
      { label: "Report", href: "/assets/reports/Crowd_Congestion_Report.pdf" }
    ]
  },
  {
    tier: "featured",
    kind: "Research",
    title: "Under Vehicle Surveillance System",
    context: "CVIG Lab, IIT Gandhinagar · Advisor: Prof. Shanmuganathan Raman",
    timeline: "Aug – Nov 2025",
    summary:
      "A panoramic under-vehicle inspection pipeline. Fisheye cameras mounted below a ramp capture an undercarriage, and the system undistorts and stitches those frames into one continuous image an operator can actually inspect for contraband.",
    highlights: [
      "Calibrated fisheye and planar cameras with Scaramuzza's OCamCalib model, making undistortion accurate enough to reconstruct a flat undercarriage from curved lenses.",
      "Built the capture → undistort → stitch pipeline in C++ and Python on OpenCV and OpenPano, using SIFT feature matching with RANSAC homography estimation.",
      "Deployed the whole thing behind a Streamlit interface so an operator runs an inspection without touching the code."
    ],
    tech: ["C++", "Python", "OpenCV", "OpenPano", "SIFT / RANSAC", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://uvss-system.streamlit.app/" },
      { label: "Code", href: "https://github.com/BhavayGoyal/UVSS" },
      { label: "IEEE report", href: "/assets/reports/UVSS_IEEE_report.pdf" },
      { label: "Poster", href: "/assets/reports/UVSS_poster_final.pdf" },
      { label: "Full theory report", href: "/assets/reports/UVSS_Full_Theory_Report.pdf" }
    ]
  },
  {
    tier: "featured",
    kind: "Course research",
    title: "Fairness in Federated Learning",
    context: "Semester project · Advisor: Prof. Manisha Padala",
    timeline: "Jan – Apr 2026",
    summary:
      "A federated gender-classification framework that measures how unevenly a model performs across racial groups, then narrows that gap without centralising anyone's data or giving up accuracy.",
    highlights: [
      "Trained across 10 clients over 8 rounds on UTKFace (23K images) and FairFace (50K images), establishing baseline race-wise fairness gaps of 8.52% and 9.92%.",
      "Proposed Dynamic Client-Adaptive Fairness Weighting (DCA-FW), where designated fairness clients reweight per-group cross-entropy loss each round — cutting the UTKFace gap to 5.07% at ~87% accuracy, and the FairFace gap to 8.12%.",
      "Benchmarked four interventions (static weighting, fairness regularisation, race-adversarial training, attack-based) under SPD and EOD metrics, and showed label-flipping attacks harm minority groups disproportionately under FedAvg."
    ],
    metric: { value: "8.52% → 5.07%", label: "race-wise fairness gap, UTKFace" },
    tech: ["Python", "PyTorch", "Federated Learning", "CNNs", "SPD / EOD"],
    links: [
      { label: "Code", href: "https://github.com/YashG1836/Federated_Learning_Project_Course" },
      { label: "Report", href: "/assets/reports/Final_Report_FL.pdf" },
      { label: "Poster", href: "/assets/reports/FL_poster.pdf" },
      { label: "Extended write-up", href: "/assets/reports/Federated_Learning_Elaborated.pdf" }
    ]
  },
  {
    tier: "featured",
    kind: "Course project",
    title: "TLS & QUIC Fingerprinting",
    context: "Computer Networks (CS331) · Instructor: Prof. Sameer G. Kulkarni · Team of 4",
    timeline: "Aug – Nov 2026",
    summary:
      "The first message of every TLS connection travels in plaintext, and its structure gives away which program sent it. Part one builds a JA3 / JA3S / JA4 fingerprinting tool from raw packet bytes; part two takes the tools used in practice and finds exactly where they stop giving a correct answer.",
    highlights: [
      "Wrote a Python tool that parses ClientHello and ServerHello straight from packet captures — segmented handshakes, out-of-order delivery, concurrent flows — computes JA3, JA3S and JA4, matches a reference database, and flags clients that lie about their identity. 61 tests; output agrees with Wireshark on every capture.",
      "Stress-tested TShark and FoxIO's ja4 under seven controlled changes: QUIC, missing TLS keys, capture point and NIC offload, a post-quantum key share, extension shuffling, IPv6 and ECH. 50 Chromium connections gave 50 different JA3s, and JA4 gave 15 values or 1 depending on the tool version.",
      "Built a C++20 QUIC Initial extractor on OpenSSL 3, checked byte-for-byte against TShark, and found that a client's later Initial packets must be decrypted with keys from its first connection ID (RFC 9000 §7.2, RFC 9001 §5.2). The stateful mode that handles this decrypts all of them."
    ],
    metric: { value: "10 → 20 of 20", label: "client QUIC Initials decrypted, stateful mode" },
    tech: ["Python", "C++20", "OpenSSL 3", "TShark", "TLS 1.3 / QUIC", "Docker"],
    links: [
      { label: "Code · part 1", href: "https://github.com/YashG1836/CS331-T013-TLS_Fingerprint" },
      { label: "Code · part 2", href: "https://github.com/YashG1836/CS331-T013-TLS_Fingerprint_2" },
      { label: "Report · part 1", href: "/assets/reports/TLS_Fingerprinting_Report.pdf" },
      { label: "Report · part 2", href: "/assets/reports/TLS_QUIC_Fingerprinting_Phase2_Report.pdf" }
    ]
  },
  {
    tier: "featured",
    kind: "Course project",
    title: "Semantic Search Engine",
    context: "Data Science course · Advisor: Prof. Anirban Dasgupta",
    timeline: "Jan – Apr 2026",
    summary:
      "Dense retrieval over a 50K-document MS MARCO corpus. Keyword search misses documents that mean the right thing but say it differently — this combines BERT embeddings with BM25 and approximate nearest-neighbour indexing to catch them.",
    highlights: [
      "Indexed 50K MS MARCO documents with BERT embeddings in FAISS, running both exact and HNSW-based ANN search to trade a little recall for a large latency win.",
      "Hybrid ranking over sparse BM25 and dense semantic scores reached 95.7% Recall@10.",
      "On 200 held-out queries, semantic retrieval improved Precision@10 and Recall@10 by roughly 18% over BM25 alone and was close to 10× more effective than Word2Vec retrieval."
    ],
    metric: { value: "95.7%", label: "Recall@10 on MS MARCO" },
    tech: ["Python", "BERT", "FAISS", "HNSW", "BM25"],
    links: [
      { label: "Live demo", href: "https://sementicsearchengine.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/Semantic_Search_Engine-" },
      { label: "Report", href: "/assets/reports/final_data_science_sementic_search.pdf" },
      { label: "Extended write-up", href: "/assets/reports/Sementic_search_elaborated_DS.pdf" }
    ]
  },

  /* ------------------------------------------------------------- hackathon */

  {
    tier: "hackathon",
    kind: "Hackathon",
    title: "Mandate Guard",
    context: "GIFT FutureLab Grand Challenge 2026–27 · Agentic AI · Team of 2",
    timeline: "Nov 2026",
    summary:
      "A safety layer between an AI shopping agent and UPI. A payment goes through only if it fits a mandate the customer signed on their phone, goes to a verified merchant and matches a cart that merchant signed — nine checks on signed data, never on the agent's reasoning. Hash-chained audit log, QR receipts that verify offline, and an MCP server so real agents can shop through it.",
    metric: { value: "0 of 50", label: "prompt-injection payment attacks got through" },
    tech: ["Node.js", "Ed25519", "SHA-256", "MCP", "Qwen3 8B"],
    links: [
      { label: "Live demo", href: "https://yashg1836.github.io/mandate-guard/" },
      { label: "Code", href: "https://github.com/YashG1836/mandate-guard" }
    ]
  },
  {
    tier: "hackathon",
    kind: "Hackathon",
    title: "Sangam",
    context: "GIFT FutureLab Grand Challenge 2026–27 · Federated learning for banks",
    timeline: "Nov 2026",
    summary:
      "Banks catch mule-account openings together without sharing a customer record. Federated learning with a segment-level trust check that zero-weights poisoned updates even when most banks are compromised, plus a fairness controller (DCA-FW, extended) that cuts false flags on older applicants from 11.2% to 4.2%. Benchmarked on 1M applications against FedAvg, Krum and FLTrust.",
    metric: { value: "39.6% → 47.2%", label: "fraud caught at 5% FPR, banks alone → Sangam" },
    tech: ["Python", "PyTorch", "Federated Learning", "Robust aggregation"],
    links: [
      { label: "Live site", href: "https://yashg1836.github.io/sangam/" },
      { label: "Code", href: "https://github.com/YashG1836/sangam" },
      { label: "Technical report", href: "https://yashg1836.github.io/sangam/Sangam_Technical_Report.pdf" }
    ]
  },
  {
    tier: "hackathon",
    kind: "Hackathon",
    title: "TrueLift",
    context: "IITGN × Eternal Hackathon, Round 2 · Team of 3",
    timeline: "Oct – Nov 2026",
    summary:
      "Restaurant discounts are judged by the orders that use them, not the orders they create. TrueLift holds out 1 in 10 customers and uses uplift modelling to forecast each offer before the owner approves it, suggest a better version, and report the real weekly lift, all served through a FastAPI service.",
    metric: { value: "218 of 228", label: "offers pay for themselves, vs 130 of 300 blanket offers" },
    tech: ["Python", "Uplift modelling", "scikit-learn", "FastAPI", "Docker"],
    links: [
      { label: "Live demo", href: "https://yashg1836.github.io/truelift/" },
      { label: "Code", href: "https://github.com/YashG1836/truelift" },
      { label: "Report", href: "https://github.com/YashG1836/truelift/blob/main/submission/TrueLift_Report.pdf" }
    ]
  },

  /* ---------------------------------------------------------------- course */

  {
    tier: "course",
    kind: "Course project",
    title: "Algorithmic Trading Strategy Backtester",
    context: "Financial Modelling course · Advisor: Prof. Mithun Radhakrishnan",
    timeline: "Jan – Apr 2026",
    summary:
      "A modular backtesting engine: Moving Average Crossover, RSI Momentum, Z-score Mean Reversion and Breakout run over Yahoo Finance data, compared side by side on total return, Sharpe ratio and maximum drawdown.",
    tech: ["Python", "Pandas", "yfinance", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://algotradingstrategybacktest.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/Algo_Trading_Strategy_Backtest" }
    ]
  },
  {
    tier: "course",
    kind: "Team project",
    title: "Interactive Parameter Explorer",
    context: "Software Tools & Techniques for CSE (CS202) · Team project",
    timeline: "Aug – Nov 2026",
    summary:
      "A MATLAB GUI that turns any simulate-and-plot function into live sliders. Plots redraw as parameters change, runs can be pinned side by side with consistent labelled legends, and new functions plug in through a registry without touching the user's code. Tested in two phases with MATLAB's unit and app testing frameworks.",
    tech: ["MATLAB", "GUI", "Unit & app testing"],
    links: [
      { label: "Code", href: "https://github.com/YashG1836/Matlab_Gui" },
      { label: "Demo video", href: "https://github.com/YashG1836/Matlab_Gui/blob/main/Group30_Demo.mp4" },
      { label: "Presentation", href: "https://github.com/YashG1836/Matlab_Gui/blob/main/Group30_Presentation.pdf" },
      { label: "Test report", href: "https://github.com/YashG1836/Matlab_Gui/blob/main/TestPhase2.pdf" }
    ]
  },
  {
    tier: "course",
    kind: "Course project",
    title: "COVID-19 Data Analysis",
    context: "Data Science writing assignment",
    timeline: "Feb 2026",
    summary:
      "Exploratory analysis of COVID-19 trends, written up as a data-driven narrative rather than a notebook dump.",
    tech: ["Python", "Pandas", "Matplotlib"],
    links: [
      { label: "Read it", href: "https://yashg1836.github.io/Writing_Assignment_DataScience_Covid19" },
      { label: "Code", href: "https://github.com/YashG1836/Writing_Assignment_DataScience_Covid19" }
    ]
  },
  {
    tier: "course",
    kind: "Course project",
    title: "Smart Highway Lighting System",
    context: "Electrical systems course",
    timeline: "Jan – Apr 2025",
    summary:
      "Sensor-driven highway lighting that brightens on approach and dims when the road is empty, built as a working Arduino prototype.",
    tech: ["Arduino", "Sensors", "Embedded C"],
    links: [{ label: "Report", href: "/assets/reports/Elec_Project.pdf" }]
  },
  {
    tier: "course",
    kind: "Team project",
    title: "VirtuGrip — Force-Feedback Smart Glove",
    context: "World of Engineering, IIT Gandhinagar",
    timeline: "Jan – Apr 2025",
    summary:
      "A motion-tracking glove with force feedback, built and demoed with a team for the World of Engineering showcase.",
    tech: ["Hardware", "Sensors", "Computer Vision"],
    links: [
      { label: "Project site", href: "https://akshit-codes.github.io/virtugrip-crew/" },
      { label: "Demo video", href: "/assets/videos/WOE_FINAL.mp4" }
    ]
  },

  /* --------------------------------------------------------------- applied */

  {
    tier: "applied",
    kind: "Self-directed",
    title: "RAG-Based AI Teaching Assistant",
    timeline: "Dec 2025",
    summary:
      "Ask a folder of lecture recordings a question. FFmpeg → Whisper transcription → overlapping chunk embeddings → cosine retrieval → an answer grounded in what the lecturer actually said, from OpenAI GPT or a local DeepSeek model, with incremental ingestion.",
    tech: ["Python", "Whisper", "FFmpeg", "Embeddings", "OpenAI GPT", "DeepSeek"],
    links: [
      { label: "Live demo", href: "https://yash-llmbased-rag-chatbot.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/streamlit-projects/tree/main/rag-implementation-chatbot" }
    ]
  },
  {
    tier: "applied",
    kind: "Self-directed",
    title: "StudentOS",
    timeline: "Jan 2026",
    summary:
      "A dashboard that pulls the scattered parts of student life — academics, career, everyday admin — into one interface.",
    tech: ["TypeScript", "React", "Vite", "Tailwind", "shadcn/ui"],
    links: [
      { label: "Live demo", href: "https://student-os-seven.vercel.app/" },
      { label: "Code", href: "https://github.com/YashG1836/Student_os" }
    ]
  },
  {
    tier: "applied",
    kind: "Self-directed",
    title: "Stock Price Predictor",
    timeline: "2025",
    summary:
      "Trains an LSTM on demand against live Yahoo Finance data, then reports test metrics and a multi-day forecast instead of a single unexplained number.",
    tech: ["Python", "Keras", "yfinance", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://yash-stock-price-predictor.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/streamlit-projects/tree/main/stock-price-predictor" }
    ]
  },
  {
    tier: "applied",
    kind: "Self-directed",
    title: "Movie Recommendation Engine",
    timeline: "2025",
    summary:
      "Content-based recommender over TMDB credits and metadata, matching films on what they are rather than on who else watched them.",
    tech: ["Python", "Pandas", "NLTK", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://yash-movie-recommendation-ml.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/streamlit-projects/tree/main/movie-recommendation" }
    ]
  },
  {
    tier: "applied",
    kind: "Self-directed",
    title: "Email & SMS Spam Detector",
    timeline: "2025",
    summary:
      "A supervised text classifier for spam, taken from notebook exploration through to a deployed app anyone can paste a message into.",
    tech: ["Python", "scikit-learn", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://yash-spam-email-detector.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/streamlit-projects/tree/main/spam-email-detector" }
    ]
  },
  {
    tier: "applied",
    kind: "Self-directed",
    title: "California House Price Predictor",
    timeline: "2025",
    summary:
      "Random forest regression on the California housing dataset, with a UI for both single predictions and batch uploads.",
    tech: ["Python", "scikit-learn", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://yash-property-price-predictor.streamlit.app/" },
      { label: "Code", href: "https://github.com/YashG1836/streamlit-projects/tree/main/property-price-predictor" }
    ]
  },

  /* ----------------------------------------------------------------- early */

  {
    tier: "early",
    title: "Amazon storefront clone",
    timeline: "2025",
    summary: "Responsive product grid and offer banners, built to learn layout.",
    tech: ["HTML", "CSS"],
    links: [
      { label: "Open", href: "/assets/sites/Amazon_Project/amz_html.html" },
      { label: "Code", href: "https://github.com/YashG1836/Html_css_js_Projects/tree/main/projects/Amazon_site" }
    ]
  },
  {
    tier: "early",
    title: "Currency Converter",
    timeline: "2025",
    summary: "Live-rate conversion between currencies.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Open", href: "/assets/sites/Currency_convertor/convertor.html" },
      { label: "Code", href: "https://github.com/YashG1836/Html_css_js_Projects/tree/main/projects/Currency_convertor" }
    ]
  },
  {
    tier: "early",
    title: "Rock Paper Scissors",
    timeline: "2025",
    summary: "Score tracking and instant result feedback.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Open", href: "/assets/sites/Rock_paper_game/game_html.html" },
      { label: "Code", href: "https://github.com/YashG1836/Html_css_js_Projects/tree/main/projects/Rock_paper_scissors" }
    ]
  },
  {
    tier: "early",
    title: "Tic Tac Toe",
    timeline: "2025",
    summary: "Board state handling and win detection.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Open", href: "/assets/sites/Tic_tac_game/tic.html" },
      { label: "Code", href: "https://github.com/YashG1836/Html_css_js_Projects/tree/main/projects/Tic_Tac_Toe" }
    ]
  }
];

/*
 * ---------------------------------------------------------------------------
 *  OPEN SOURCE - pull requests to other people's projects.
 * ---------------------------------------------------------------------------
 *  "merged" groups merged PRs by repository (shown in full).
 *  "review" lists PRs that are still open (shown as one compact line each).
 *  "issue" on a PR is the bug report it fixes, when I filed that report myself.
 *  When a PR in "review" gets merged, move it into its repository's "prs" list
 *  under "merged" (add the repository block if it's a new one).
 * ---------------------------------------------------------------------------
 */

window.OPEN_SOURCE = {
  merged: [
    {
      repo: "sqlfluff/sqlfluff",
      name: "sqlfluff",
      stars: "10k",
      about: "SQL linter and auto-formatter",
      prs: [
        { number: 8923, title: "MySQL: support DESCRIBE, DESC and full EXPLAIN syntax", issue: 8922, merged: "Oct 2026" },
        { number: 8925, title: "Postgres: support GROUP BY DISTINCT / ALL", merged: "Oct 2026" },
        { number: 8929, title: "Fix the pre-commit check that was failing on main for every open PR", merged: "Oct 2026" }
      ]
    },
    {
      repo: "josdejong/mathjs",
      name: "math.js",
      stars: "15k",
      about: "Math library for JavaScript and Node.js",
      prs: [
        { number: 3739, title: "Exact values for the eV, torr, mmHg, kip, sqrd and sqch units", merged: "Oct 2026" },
        { number: 3740, title: "Docs show the physical constants the code actually uses, with a test that keeps them in sync", merged: "Nov 2026" }
      ]
    },
    {
      repo: "pylint-dev/pylint",
      name: "pylint",
      stars: "5.7k",
      about: "Static analyser for Python",
      prs: [
        { number: 11764, title: "deprecated-class no longer loses classes of modules listed for several Python versions", issue: 11763, merged: "Nov 2026" },
        { number: 11766, title: "Fix deprecation entries that could never match (glob.glob0, glob.glob1, typing._UnionGenericAlias)", issue: 11765, merged: "Dec 2026" }
      ]
    }
  ],
  review: [
    { repo: "sveltejs/svelte", name: "Svelte", stars: "90k", numbers: [19130], title: "Allow comments between the parts of a CSS selector" },
    { repo: "pylint-dev/astroid", name: "astroid", stars: "", numbers: [3455, 3456, 3457], title: "Inference for enum.member, functools.Placeholder and PEP 695 generic NamedTuples" },
    { repo: "traceroot-ai/traceroot", name: "TraceRoot", stars: "1.6k", numbers: [3727], title: "Show “-” instead of “Invalid Date” for unparseable timestamps" }
  ],
  all: "https://github.com/search?q=author%3AYashG1836+is%3Apr+is%3Amerged+-user%3AYashG1836&type=pullrequests"
};

/* ============================================================
   PORTFOLIO CONTENT — edit this file only.
   The design (index.html + assets/) reads everything from here.
   To add a project: copy one block in "projects", change the text,
   set status to "live", and point "thumb" to an image in /thumbs.
   ============================================================ */
window.SITE = {
  theme: "slate",     // powerbi | excel | emerald | slate | desert

  profile: {
    name: "Mostafa Eldib",
    role: "Accountant · Data & Financial Analyst",
    location: "Riyadh, Saudi Arabia",
    pitch: "Over ten years of hands-on work with accounting and financial data, most recently in real estate development in Riyadh: project coordination, budgets, costs, collections and management reporting. I turn ledgers into numbers people can act on: reconciliations that agree, variances that explain themselves, dashboards that answer the question on the first screen.",
    email: "mostafa.eldib@outlook.com",
    phone: "+966 50 172 0022",
    linkedin: "https://www.linkedin.com/in/mostafa-eldib/",
    cv: [ { label: "CV — Accountant", href: "files/Mostafa-Eldib-CV-Accountant.pdf" }, { label: "CV — Data Analyst", href: "files/Mostafa-Eldib-CV-Data-Analyst.pdf" } ],
    about: [
      "From 2015 to 2023 I was an accountant at two apparel companies in Egypt, covering the full cycle: customer and supplier accounts, bank and supplier reconciliations, month-end and year-end close, payroll, inventory and cost accounting, and VAT. In my last role I closed the books within one working day each month and also supervised a 15-person team.",
      "Since 2024 I have been at SIDMA Group in Riyadh, where the finance work continues on real estate development: tracking project budgets against actual costs, reviewing contractor and supplier invoices before payment, and preparing reports for senior management. I also collected more than SAR 2M of customer receivables in three months."
    ],
    facts: [
      { v: "10+ yrs", l: "Accounting and Financial Reporting, Since 2015" },
      { v: "Since 2024", l: "Budgets, Costs & Reporting in Real Estate" },
      { v: "Power BI", l: "Plus Advanced Excel, Power Query, Odoo and Qoyod" }
    ],
    experience: [
      { when: "2024 – now", what: "Investment Specialist", where: "SIDMA Group, Riyadh", note: "Excel reports and presentations for senior management that pull together Engineering, Investment Development and Contracting; project budget and cost tracking; review of contractor and supplier invoices and payment requests. Collected SAR 2M+ of customer receivables within 3 months as an added assignment." },
      { when: "2021 – 2023", what: "Accountant & Administrative Supervisor", where: "FRQAN, Egypt", note: "Closed monthly accounts within one working day using an Excel supplier ledger I built; reconciled 25–30 supplier accounts and caught an EGP 180,000 cheque error at year end; collected EGP 10–12M of receivables a year; cut operating expenses by 20–25% through expense analysis; supervised a 15-person team." },
      { when: "2015 – 2020", what: "Accountant", where: "BASMLA Co., Egypt", note: "Full accounting cycle for an apparel company of 120–150 employees: journal entries, supplier, customer, cash and bank ledgers, bank reconciliations, payroll, inventory and product costing, month-end and year-end close, and monthly management reports." },
    ],
    education: [
      { when: "2026", what: "PMP® – Project Management Professional", where: "Project Management Institute (PMI)", note: "Certification" },
      { when: "2015", what: "B.A. Economics & Administrative Sciences", where: "New Cairo Academy, Egypt", note: "Degree" },
      { when: "Online", what: "Advanced Excel, Data Analysis, Power BI & Python", where: "Udemy — several courses in each", note: "Courses" }
    ],
    wins: [
      { v: "SAR 2M+", l: "Customer receivables collected in 3 months", w: "SIDMA Group" },
      { v: "20–25%", l: "Operating expenses cut through expense analysis", w: "FRQAN" },
      { v: "1 day", l: "To close the monthly accounts", w: "FRQAN" },
      { v: "EGP 180K", l: "Cheque error caught at year-end reconciliation", w: "FRQAN" }
    ],
    languages: [
      { what: "Arabic", level: "Native" },
      { what: "English", level: "Very good" }
    ]
  },

  // Core skills, grouped. "aud" decides which door highlights them.
  skills: [
    { group: "Accounting", aud: "accounting", items: [
      "Accounts receivable & payable", "Bank reconciliations", "Supplier statement reconciliations", "Journal entries & month-end close",
      "Financial statements", "Payroll", "Inventory & cost accounting", "VAT returns & e-invoicing (ZATCA)" ] },
    { group: "Financial analysis & reporting", aud: "analysis", items: [
      "Budget vs actual & cost tracking", "Invoice & payment review", "Management reporting",
      "Cash flow analysis", "Variance analysis", "Financial ratio analysis" ] },
    { group: "Tools", aud: "both", subs: [
      { name: "Accounting systems", items: [ "Odoo", "Qoyod" ] },
      { name: "Data analysis & reporting", items: [ "Advanced Excel", "Power Query", "Power Pivot & DAX", "Power BI", "Python and SQL (currently learning)" ] },
      { name: "Project management", items: [ "Microsoft Project" ] } ] }
  ],

  audiences: [
    { id: "accounting", label: "Accounting", door: "Accounting work",
      intro: "For accounting roles: the bank reconciliation, the supplier ledger and year-end statement reconciliation, the receivables and payables aging, and the budget against actual. The day-to-day work of closing the books and explaining the numbers.",
      order: ["bank-reconciliation", "supplier-ledger", "ar-ap-aging", "budget-vs-actual"] },
    { id: "analysis", label: "Data & Financial Analysis", door: "Analysis work",
      intro: "For analyst roles: 96,000 real marketplace orders across seven linked tables, a Power BI report with drill-through, real published financial statements, a large open dataset cleaned from scratch, variance analysis and a cash forecast with what-if scenarios.",
      order: ["ecommerce-olist", "powerbi-sales", "listed-companies", "real-estate-market", "budget-vs-actual", "ar-ap-aging"] }
  ],

  projects: [
    {
      id: "bank-reconciliation",
      status: "live",
      title: "Bank reconciliation that closes itself",
      summary: "A twelve-month bank reconciliation for a trading company: every cash book line matched to the statement, every difference explained, every month agreed to 0.00.",
      audiences: ["accounting"],
      tools: ["Advanced Excel", "Bank reconciliation", "Cash flow analysis", "Interactive dashboard"],
      cover: { kpi: "12 / 12", kpiLabel: "months reconciled, bank and books agree", chart: "bars", unit: "SAR k",
        caption: "Outstanding payments at each month end",
        labels: ["J","F","M","A","M","J","J","A","S","O","N","D"], tips: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], values: [128,185,129,157,296,134,129,101,95,157,157,315],
        stats: [["3,157", "lines matched"], ["117", "items explained"]] },
      thumb: "thumbs/bank-rec.png",
      dashboard: "bankrec",
      metrics: [
        { v: "12 / 12", l: "months agreed to 0.00" },
        { v: "3,157", l: "transactions matched" },
        { v: "117", l: "reconciling items explained" }
      ],
      problem: "Month-end bank reconciliation is usually a copy-paste exercise: two long lists, a lot of ticking, and a balancing figure nobody can explain. It is slow, and errors hide in it.",
      data: "Najd Horizon Trading Co. is a fictional Riyadh trading company. I generated a full year (FY2025) of its operating account: 1,585 cash book entries and 1,572 bank statement lines, including the things that make real reconciliations hard: cheques that clear weeks later, bank fees and unidentified customer transfers the books have not seen yet, three returned cheques, and five keying errors where a payment was booked with two digits swapped.",
      approach: [
        "Matched each cash book line to the bank by its reference, pulling the cleared date and the bank amount next to it.",
        "Classified every line for the chosen month end: cleared, deposit in transit, outstanding payment, or keying error, using the dates rather than manual ticks.",
        "Built the reconciliation statement on those dates, so one dropdown recalculates the whole year for any month end.",
        "Listed the open items from both sides, with their age in days, so follow-up starts from a list rather than a search.",
        "Added a 12-month summary that proves every month agrees to 0.00, with a status check that turns red the moment it does not."
      ],
      results: [
        "Every month from January to December 2025 reconciles to a difference of 0.00, with no plug figure.",
        "117 month-end reconciling items, each traced to a transaction and a reason.",
        "All five keying errors found from the amount difference alone, and shown as cleared once the correction entry is posted.",
        "Changing the month takes one click; the workbook contains 13,000+ live formulas and no hard-coded results."
      ],
      files: [
        { label: "Excel workbook", href: "files/Bank-Reconciliation-FY2025.xlsx", note: "6 sheets · live formulas · sample data" }
      ],
      dataNote: "Sample data for a fictional company, generated for this portfolio."
    },
    {
      id: "supplier-ledger",
      status: "live",
      title: "Supplier ledger and year-end statement reconciliation",
      summary: "A payables ledger for ten suppliers with balances, aging and a statement of account for any month, and every supplier statement at year end reconciled to the books.",
      audiences: ["accounting"],
      tools: ["Advanced Excel", "Accounts payable", "Supplier reconciliation", "AP aging"],
      cover: { kpi: "10 / 10", kpiLabel: "supplier statements reconciled to the ledger", chart: "bars", unit: "SAR k", neg: [],
        caption: "Differences explained, SAR k",
        labels: ["Transit", "Posting", "Not rec.", "Dup.", "DNs", "Price", "Error"],
        tips: ["Payments in transit", "Payment posted wrongly by supplier", "Invoices not yet received", "Duplicate on statement", "Debit notes not yet credited", "Price differences", "Our keying error"],
        values: [276.3, 73.9, 45.4, 27.0, 14.4, 3.3, 1.8],
        stats: [["16", "items explained"], ["SAR 3.49M", "owed at year end"]] },
      shots: [
        { sheet: "Dashboard", src: "thumbs/ap-dashboard.png", caption: "Dashboard: change the report date and the balances, overdue share and aging recalculate; the right-hand columns show each supplier's reconciliation status." },
        { sheet: "Reconciliation", src: "thumbs/ap-reconciliation.png", caption: "Reconciliation: each supplier's statement balance less the explained items equals our ledger. Pick a supplier to list the items behind its difference." },
        { sheet: "Supplier account", src: "thumbs/ap-account.png", caption: "Supplier account: pick a supplier and a month to get its statement of account from the ledger, with opening and closing balances." },
        { sheet: "Balances & aging", src: "thumbs/ap-aging.png", caption: "Balances & aging: opening balance, invoices, payments and debit notes for each supplier, with the open invoices aged and a check that both views agree." }
      ],
      metrics: [
        { v: "10 / 10", l: "supplier statements reconciled to the ledger" },
        { v: "16", l: "reconciling items, each with an owner and an action" },
        { v: "SAR 3.49M", l: "owed to suppliers at 31 Dec 2025" }
      ],
      problem: "At year end every supplier sends a statement, and few of them agree with the books. Auditors want each difference explained, and the finance team needs to know which differences it must fix and which ones the supplier must fix.",
      data: "Najd Horizon Trading Co., the same fictional company as the bank reconciliation: 10 suppliers, 735 purchase invoices and 653 payments in FY2025, each payment matching a line in that project's cash book. At 31 December I added what a real year end looks like: two returns booked as debit notes, one invoice keyed with two digits swapped, and ten supplier statements, two that agree and eight that do not.",
      approach: [
        "Kept one ledger of every invoice, payment and debit note, with a running balance per supplier and a check that each balance equals its open invoices less unallocated debit notes.",
        "Aged open invoices from their due dates at any report date, so balances and aging move together when the date changes.",
        "Built a statement of account for any supplier and month, pulled from the ledger, with opening and closing balances.",
        "Reconciled each supplier statement to the ledger and gave every difference a type and an owner: payments in transit, debit notes not yet credited, invoices not yet received, price differences, a duplicate, a payment posted to the wrong account, and our own keying error."
      ],
      results: [
        "All ten statements reconcile: SAR 3.93M per the statements against SAR 3.49M in our books, with every riyal of the SAR 0.44M difference explained.",
        "Most of the difference is timing: SAR 276k of payments sent on 29–31 December that the suppliers had not yet received or banked.",
        "Four items need action from us: three late-December invoices to book or accrue, and a SAR 1,800 keying error found because the difference divides exactly by 9.",
        "Twelve items need action from suppliers, the largest a SAR 73,917 payment that Yamama Steel posted to another customer's account.",
        "6.4% of open invoices are overdue, all by 30 days or less."
      ],
      files: [
        { label: "Excel workbook", href: "files/Supplier-Ledger-Statement-Reconciliation.xlsx", note: "Ledger · aging · statement of account · reconciliation · sample data" }
      ],
      dataNote: "Sample data for a fictional company, generated for this portfolio."
    },
    {
      id: "ar-ap-aging",
      status: "live",
      title: "Receivables & payables aging with a 13-week cash forecast",
      summary: "Who owes us, who we owe, how late, and what the bank balance looks like over the next quarter, with a what-if on late-paying customers.",
      audiences: ["accounting", "analysis"],
      tools: ["Advanced Excel", "AR/AP aging", "Cash flow forecasting", "What-if analysis", "Interactive dashboard"],
      cover: { kpi: "Week 9", kpiLabel: "cash dips below the SAR 2M buffer", chart: "line", unit: "SAR k", threshold: 2000,
        caption: "Closing cash, next 13 weeks",
        labels: ["W1","2","3","4","5","6","7","8","9","10","11","12","13"], tips: ["Week 1","Week 2","Week 3","Week 4","Week 5","Week 6","Week 7","Week 8","Week 9","Week 10","Week 11","Week 12","Week 13"], values: [2151,2464,2479,2113,2453,2840,2648,2103,1799,2223,2410,2531,2293],
        stats: [["52 days", "DSO"], ["17%", "receivables overdue"]] },
      thumb: "thumbs/ar-ap.png",
      dashboard: "arap",
      metrics: [
        { v: "SAR 5.11M", l: "receivable at 31 Dec, 17% overdue" },
        { v: "52 days", l: "DSO at year end" },
        { v: "Week 9", l: "cash dips below the SAR 2M buffer" }
      ],
      problem: "Finance teams usually know the bank balance today, but not where it will be in six weeks. The answer sits in the receivables and payables ledgers: when customers really pay, when suppliers fall due, and when payroll lands on top of both.",
      data: "The same fictional company as the bank reconciliation. I built 995 sales invoices and 735 purchase invoices for 12 customers and 10 suppliers, each with its own credit terms and payment habit. Every paid invoice is settled by an actual receipt or payment line in the Project 1 cash book, so the ledgers, the bank and the forecast all tie. Three invoices reopened when the customer's cheque was returned by the bank.",
      approach: [
        "Aged both ledgers at any month end from invoice, due and settlement dates: current, 1–30, 31–60, 61–90 and over 90 days.",
        "Measured each customer's and supplier's real habit from 2025 settlements: average days paid after the due date and the share paid on time.",
        "Calculated DSO and DPO from the last 90 days of sales and purchases, month by month.",
        "Built a 13-week forecast from the reconciled cash at 31 December: each open invoice lands on its due date plus that party's average delay, new sales and purchases ramp in after the normal collection and payment cycle, and payroll, GOSI, rent and electricity come from a schedule.",
        "Flagged every week that falls below the minimum cash buffer, and added a what-if: customers paying later, sales up or down, a different buffer."
      ],
      results: [
        "At 31 December SAR 5.11M is receivable and 17% of it is overdue; SAR 120k is over 90 days, all of it returned cheques.",
        "Four customers pay about 19 to 33 days late on average and only about one invoice in five is paid by its due date, which is why DSO sits near 52 days.",
        "Cash stays above SAR 2M until week 9 (26 Feb), when payroll and the first payments for new purchases meet a gap in collections; it recovers the following week.",
        "If customers paid 15 days later than they did in 2025, cash would fall under the SAR 2M buffer in the first week and drop to about SAR 0.2M by early March. The what-if shows this in one move."
      ],
      files: [
        { label: "Excel workbook", href: "files/AR-AP-Aging-Cash-Forecast.xlsx", note: "7 sheets · 7,000+ live formulas · sample data" }
      ],
      dataNote: "Sample data for a fictional company, generated for this portfolio and tied to the bank reconciliation project."
    },
    {
      id: "budget-vs-actual",
      status: "live",
      title: "Budget vs actual: where the variance came from",
      summary: "A full-year P&L against budget, by month, department and product line, with a profit bridge that explains the gap in five numbers.",
      audiences: ["accounting", "analysis"],
      tools: ["Advanced Excel", "Variance analysis", "Profit bridge", "Interactive dashboard"],
      cover: { kpi: "−0.54M", kpiLabel: "SAR net profit vs budget, FY2025", chart: "waterfall", unit: "SAR k",
        caption: "Budget profit to actual profit",
        labels: ["Budget","Volume","Margin","Sales","Wareh.","Admin","Actual"], values: [858,-425,-224,108,35,-32,320],
        stats: [["−4.2%", "revenue vs budget"], ["26.9%", "margin vs 27.6%"]] },
      thumb: "thumbs/bva.png",
      dashboard: "bva",
      metrics: [
        { v: "SAR 0.32M", l: "net profit against a SAR 0.86M budget" },
        { v: "-4.2%", l: "revenue below budget" },
        { v: "4 pts", l: "Packaging margin lost in Jul–Sep" }
      ],
      problem: "A budget report that only says 'net profit is 63% below budget' starts an argument rather than a decision. Management needs to know how much came from selling less, how much from selling at a thinner margin, and which department spent more than planned.",
      data: "The same fictional trading company for FY2025: a P&L for three product lines and three departments, with a budget set before the year started. Revenue, payroll, GOSI, rent, electricity and bank charges come straight from Projects 1 and 2, so the three projects tie together. The remaining operating costs and the budget are generated for this project.",
      approach: [
        "Kept actuals and budget as two flat ledgers (month, department, account, amount), so every report is calculated from them and nothing is typed by hand.",
        "Built a P&L that switches between a single month and year to date, with favourable/(adverse) variances, variance % and a flag when a line misses by 5% and at least SAR 20,000.",
        "Ranked the five largest variances automatically for the selected period.",
        "Split the net profit gap into revenue volume (at the budgeted margin), gross margin rate, and each department's costs, with a check that the bridge closes to zero.",
        "Tracked gross margin by product line month by month to find when and where the margin moved."
      ],
      results: [
        "Net profit for 2025 is SAR 0.32M against a budget of SAR 0.86M, a gap of SAR 0.54M.",
        "Selling 4.2% less than budget explains SAR 0.43M of the gap; a thinner gross margin (26.9% against 27.6%) explains another SAR 0.22M.",
        "The margin loss comes mainly from Packaging in July to September, when its margin fell from about 27% to about 23% after a supplier price rise, and from Industrial supplies, which lost about 2 points after a steel price rise in August.",
        "Operating costs were SAR 0.11M under budget overall: payroll came in lower, while summer electricity and a year-end bad debt provision for returned cheques ran over."
      ],
      files: [
        { label: "Excel workbook", href: "files/Budget-vs-Actual-FY2025.xlsx", note: "Month / YTD switch · profit bridge · sample data" }
      ],
      dataNote: "Sample data for a fictional company. Revenue, payroll, GOSI, rent, electricity and bank charges tie to Projects 1 and 2."
    },
    {
      id: "listed-companies",
      status: "live",
      title: "Reading the financial statements of listed Saudi food producers",
      summary: "Five years of published results for Almarai, NADEC, Halwani Bros and Tanmiah, turned into 15 ratios and a peer scorecard.",
      audiences: ["analysis"],
      tools: ["Advanced Excel", "Financial statements", "Ratio analysis", "Peer benchmarking", "Interactive dashboard"],
      cover: { kpi: "14.0%", kpiLabel: "Almarai operating margin, best of the four", chart: "multiline", unit: "%",
        caption: "Operating margin, FY2021–FY2025",
        labels: ["2021","2022","2023","2024","2025"], series: [["Almarai",[13.3,13.0,14.1,14.6,14.0]],["NADEC",[-2.7,7.2,13.0,14.1,11.2]],["Halwani",[11.1,3.6,-6.2,12.2,8.4]],["Tanmiah",[0.9,6.6,6.5,7.3,3.5]]],
        stats: [["4", "Tadawul companies"], ["15", "ratios, 5 years"]] },
      thumb: "thumbs/tadawul.png",
      dashboard: "tdw",
      metrics: [
        { v: "4 companies", l: "listed on Tadawul, FY2021–FY2025" },
        { v: "15 ratios", l: "profitability, liquidity, leverage, efficiency, cash" },
        { v: "380 figures", l: "each traced to its source page" }
      ],
      problem: "Annual reports give the numbers but not the comparison. To judge a company you need its ratios over several years, set against peers that face the same costs and the same market.",
      data: "Real published annual figures for four food producers listed on the Saudi Exchange (Almarai 2280, NADEC 6010, Halwani Bros 6001, Tanmiah Food 2281), FY2021 to FY2025, in SAR millions. Source: StockAnalysis.com standardised statements, accessed 28 November 2026. Before using the figures, I checked that assets equal liabilities plus equity and that operating cash flow plus capex equals free cash flow for every company and year.",
      approach: [
        "Kept the source figures in one long table (company, year, line item, value) with the source link on every row, so every ratio can be traced.",
        "Calculated 15 ratios with formulas: growth, gross/operating/net margin, return on equity and assets, current and quick ratio, debt to equity, liabilities to assets, inventory and receivable days, cash conversion, capex intensity and free cash flow margin.",
        "Built a peer scorecard for any year with the median and the best company on each ratio, and a five-year profile for any company.",
        "Plotted growth against profitability, and set investment (capex) against the free cash flow left over."
      ],
      results: [
        "Almarai is the steady one: operating margin between 13% and 15% every year, but free cash flow fell from 17.6% of revenue to 0.3% as capex rose from 13% to 24% of revenue.",
        "NADEC turned around: from an operating loss in 2021 to an 11–14% margin, while debt to equity fell from 1.43x to about 0.1x.",
        "Tanmiah grew fastest, more than doubling revenue, but with thin margins, debt to equity of 2.4x and negative free cash flow in each of the last four years.",
        "Halwani Bros is the only one that shrank; it is now the most cash-generative relative to its size, with a 12% free cash flow margin in 2025."
      ],
      files: [
        { label: "Excel workbook", href: "files/Saudi-Food-Producers-Ratios.xlsx", note: "Peer comparison · company profile · real data with sources" }
      ],
      dataNote: "Real published figures from StockAnalysis.com (accessed 28 Nov 2026). Check against company filings on saudiexchange.sa before relying on any figure."
    },
    {
      id: "real-estate-market",
      status: "live",
      title: "The Saudi real estate market in numbers",
      summary: "441,000 property sales from the Ministry of Justice open data, cleaned and turned into a market view by quarter, region, city and Riyadh district.",
      audiences: ["analysis"],
      tools: ["Data cleaning", "Data quality checks", "Advanced Excel", "Interactive dashboard"],
      cover: { kpi: "−50%", kpiLabel: "property deals, Q1 2026 vs Q1 2025", chart: "bars", unit: "deals", gap: 5,
        caption: "Deals per quarter",
        labels: ["Q1 24","Q2 24","Q3 24","Q4 24","Q1 25","Q3 25","Q4 25","Q1 26"], tips: ["Q1 2024","Q2 2024","Q3 2024","Q4 2024","Q1 2025","Q3 2025","Q4 2025","Q1 2026"], values: [59099,48578,69020,72938,65728,48820,44489,32586],
        stats: [["441k", "deals cleaned"], ["−76%", "Riyadh region"]] },
      thumb: "thumbs/realestate.png",
      dashboard: "re",
      metrics: [
        { v: "441,258", l: "deals kept from 488,475 rows" },
        { v: "-50%", l: "deals in Q1 2026 vs Q1 2025" },
        { v: "-76%", l: "Riyadh region deals, same comparison" }
      ],
      problem: "Public property data is published as large quarterly files with mixed spellings, number formats and no data dictionary. Before anyone can answer 'what is happening to the market, and where', the data has to be cleaned and checked, and the checks have to be visible.",
      data: "Real estate sale transactions published quarterly by the Ministry of Justice on the Saudi Open Data Portal (open.data.gov.sa), Q1 2024 to Q1 2026: 488,475 rows with region, city, district, date, property class, number of properties, price and area. Files taken from a public mirror on GitHub; published under the KSA Open Data Licence.",
      approach: [
        "Standardised 33 spellings of region names to the 13 administrative regions, converted prices and areas from text to numbers, and mapped the property classes to residential, commercial and agricultural.",
        "Checked for duplicate deal reference numbers and found that the file published as 2025 Q2 actually repeats the Q2 2024 deals; removed the 47,211 duplicates and marked Q2 2025 as missing rather than double-counting 2024.",
        "Measured price per square metre only on single-property deals with a usable area, trimmed at the 0.5% and 99.5% points for each class, and logged every step with its row count.",
        "Built quarterly views by class, region and city, compared each quarter with the same quarter a year earlier, and looked inside Riyadh at the 20 busiest residential districts."
      ],
      results: [
        "Deals fell from 65,728 in Q1 2025 to 32,586 in Q1 2026 (−50%), and their value from SAR 78.6bn to SAR 30.1bn.",
        "Riyadh region drove most of the drop: its deals fell 76% year on year, and its share of all deals went from 41% in Q1 2024 to 17% in Q1 2026, while the rest of the Kingdom fell about 22% over the same two years.",
        "In the 20 busiest residential districts of Riyadh city, deals in Q1, Q3 and Q4 were 56% lower in 2025 than in 2024.",
        "The national residential median stayed between about SAR 1,000 and 1,220 per square metre, so the change shows up in the number of deals more than in the median price."
      ],
      files: [
        { label: "Excel workbook", href: "files/Saudi-Real-Estate-Sales-2024-2026.xlsx", note: "Quarter, region, city and district views · cleaning log · real open data" }
      ],
      dataNote: "Real open data: Ministry of Justice sale transactions via open.data.gov.sa (KSA Open Data Licence)."
    },
    {
      id: "ecommerce-olist",
      status: "live",
      title: "Why late deliveries cost an online marketplace its ratings",
      summary: "96,000 real orders from a Brazilian marketplace across seven linked tables: sales growth, products, sellers, delivery and customer reviews.",
      audiences: ["analysis"],
      tools: ["Data cleaning", "Data modelling", "Advanced Excel", "Interactive dashboard"],
      cover: { kpi: "2.3 ★", kpiLabel: "average review when late, against 4.3 on time", chart: "bars", unit: "★", neg: [4, 5, 6, 7],
        caption: "Average review by days early or late",
        labels: ["15+","8–14","1–7","0","1–3","4–7","8–14","15+"], tips: ["15+ days early","8–14 days early","1–7 days early","On the estimated day","1–3 days late","4–7 days late","8–14 days late","15+ days late"],
        values: [4.32, 4.30, 4.19, 4.01, 3.28, 2.09, 1.67, 1.72],
        stats: [["96k", "orders analysed"], ["551k", "rows in 7 tables"]] },
      dashboard: "ol",
      metrics: [
        { v: "96,203", l: "delivered orders analysed, from 551,000 rows" },
        { v: "2.3 vs 4.3", l: "average review, late against on-time orders" },
        { v: "+143%", l: "revenue, Jan–Aug 2018 against Jan–Aug 2017" }
      ],
      problem: "A marketplace grows fast, but its review scores slip in some months. Management wants to know where the revenue comes from, which sellers and products matter, and what actually drives a bad review, using data spread across seven linked tables.",
      data: "Real, anonymised orders from Olist, a Brazilian e-commerce marketplace, published as the Brazilian E-Commerce Public Dataset on Kaggle (CC BY-NC-SA 4.0): orders, order items, payments, reviews, customers, products and sellers, 551,464 rows in total. Values are in Brazilian reais (R$). Files taken from a public mirror on GitHub.",
      approach: [
        "Joined the seven tables on order, product, customer and seller keys, and checked that every delivered order has items and a payment.",
        "Kept delivered orders from January 2017 to August 2018 (2016 is sparse and the last weeks of 2018 are incomplete), logged every step with its row count, and kept the latest review where an order had two.",
        "Reconciled payments to goods plus freight: all but 241 orders agree within R$ 1, and the differences are vouchers and instalment interest.",
        "Built revenue by month and state, category and seller views, and compared every order's delivery date with the date promised at purchase to see how lateness moves the review score."
      ],
      results: [
        "Revenue for January to August 2018 was R$ 8.45M against R$ 3.47M a year earlier (+143%); Black Friday (24 November 2017) alone brought 1,147 orders in one day.",
        "Lateness drives bad reviews: late orders average 2.3 stars against 4.3 when on time, and 63% of them get one or two stars. Only 6.8% of orders arrive late, but they produce a third of all one- and two-star reviews.",
        "Late deliveries peaked after Black Friday and in February to March 2018 (up to 19% of orders), then the median delivery time fell from about 13 days to 7.",
        "Customers far from São Paulo pay more and wait longer: freight is 14% of the goods price in São Paulo against 26–28% in the North and North-east, with medians of 7 days against up to 26.",
        "Revenue is concentrated and loyalty is low: 531 of 2,945 sellers (18%) make 80% of revenue, and only 3% of 93,096 customers ordered more than once."
      ],
      files: [
        { label: "Excel workbook", href: "files/Olist-Ecommerce-Analysis.xlsx", note: "96k-order table · state filter · real public data" }
      ],
      dataNote: "Real public data: Olist, Brazilian E-Commerce Public Dataset (Kaggle, CC BY-NC-SA 4.0). Used here for non-commercial portfolio analysis."
    },
    {
      id: "powerbi-sales",
      status: "live",
      title: "Bike sales in Power BI: where the money comes from",
      summary: "A two-page Power BI report on 28,000 orders in six countries: sales, margin and orders by region, month and category, with cross-filtering, a margin tooltip and a drill-through to bikes.",
      audiences: ["analysis"],
      tools: ["Power BI", "Data modelling", "DAX measures", "Drill-through"],
      cover: { kpi: "96%", kpiLabel: "of sales come from bikes", chart: "bars", unit: "$M",
        caption: "Sales by year, $M",
        labels: ["2021", "2022", "2023", "2024"],
        tips: ["2021 (from June)", "2022", "2023", "2024 (January to July)"],
        values: [3.27, 6.54, 9.81, 10.97],
        stats: [["$30.6M", "sales"], ["41%", "margin"]] },
      pbi: {
        video: "media/powerbi-walkthrough.mp4", poster: "media/powerbi-poster.jpg", file: "Bike-Sales-Report.pbix",
        chapters: [
          { t: 0, title: "Overview", note: "Orders, margin and sales at a glance, by continent, country, month and category." },
          { t: 2.5, title: "Year and continent slicers", note: "Pick a year or a continent and every visual recalculates." },
          { t: 17.5, title: "Cross-filtering", note: "Click a country or a category and the rest of the page shows its share." },
          { t: 34, title: "Margin tooltip", note: "Hover a category for its cost, sales, margin and margin %, with its own trend." },
          { t: 60.5, title: "Drill-through to Bikes", note: "A second page on bike subcategories, the top 10 products and who buys them." },
          { t: 76, title: "Filters combined", note: "Back on the overview, continent and year filters stacked together." }
        ],
        pages: [
          { name: "Overview", src: "thumbs/pbi-overview.jpg", caption: "Overview: three headline cards, sales by continent and country, the monthly trend and orders by category, with continent and year slicers on the right." },
          { name: "Cross-filter", src: "thumbs/pbi-crossfilter.jpg", caption: "Cross-filtering: the United States selected. The cards, the trend and the categories all show its share against the total in grey." },
          { name: "Margin tooltip", src: "thumbs/pbi-tooltip.jpg", caption: "Report-page tooltip: hovering a category shows its total cost, sales, margin and margin %, with a small trend of its margin." },
          { name: "Bikes", src: "thumbs/pbi-bikes.jpg", caption: "Drill-through page for bikes: sales by subcategory, gender, marital status and home ownership, and the top 10 products." }
        ] },
      metrics: [
        { v: "$30.58M", l: "sales from 28K orders, at a 41% margin" },
        { v: "96%", l: "of sales from bikes, though accessories have the most orders" },
        { v: "60%", l: "of sales from the United States and Australia" }
      ],
      problem: "A bike retailer selling in six countries needs one screen that answers where its sales and margin come from: which regions, which months, which products, and who buys the bikes.",
      data: "Public sample data for a fictional bike and accessories retailer (Microsoft's AdventureWorks): about 28,000 orders from June 2021 to July 2024 in North America, Europe and Australia, with products, customers, territories and dates in their own tables. July 2024 is a partial month, so the drop at the end of the trend line is missing data, not a fall in sales.",
      approach: [
        "Modelled the data as a star: one sales table linked to products, customers, territories and a calendar, so every visual filters the others.",
        "Wrote one set of measures for orders, sales, cost, margin and margin %, so the cards, charts and tooltips all use the same definitions.",
        "Built the overview: headline cards, sales by continent and country, a monthly trend and orders by category, with continent and year slicers.",
        "Added a report-page tooltip: hover a category to see its cost, sales, margin and margin %, with its own trend.",
        "Added a drill-through page for bikes: subcategories, the top 10 products, and sales by gender, marital status and home ownership."
      ],
      results: [
        "Sales grew every year: $6.54M in 2022, $9.81M in 2023, and $10.97M in the first seven months of 2024 alone.",
        "Bikes bring $29.40M, 96% of sales. Accessories have the most orders (18.2K) but only $0.79M of sales, at the best margin: 63%.",
        "Orders almost quadrupled in 2023 (3K to 11K) once accessories were added in mid-2023, while sales rose 50%: many more, smaller orders.",
        "The United States ($9.4M) and Australia ($9.1M) make 60% of sales. Europe's three countries together make $8.9M.",
        "Margin holds at 40–42% every year, and Mountain-200 models lead the top 10 bikes."
      ],
      files: [
        { label: "Walkthrough video", href: "media/powerbi-walkthrough.mp4", note: "1:32 · MP4 · recorded in Power BI Desktop" }
      ],
      dataNote: "Public sample data: Microsoft AdventureWorks, a fictional bike retailer."
    }
  ]
};

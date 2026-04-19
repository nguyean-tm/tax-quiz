// 30-question tax quiz bank
const questions = [
  {
    id: 1,
    question: "What is the standard deduction for a single filer in tax year 2024?",
    options: ["$12,550", "$13,850", "$14,600", "$15,000"],
    answer: 2,
    explanation: "For tax year 2024, the standard deduction for single filers is $14,600, up from $13,850 in 2023."
  },
  {
    id: 2,
    question: "Which form do most individual taxpayers use to file their federal income tax return?",
    options: ["Form W-2", "Form 1040", "Form 1099", "Form 941"],
    answer: 1,
    explanation: "Form 1040 is the standard individual income tax return form used by U.S. taxpayers."
  },
  {
    id: 3,
    question: "What does FICA stand for?",
    options: [
      "Federal Income Compliance Act",
      "Federal Insurance Contributions Act",
      "Financial Investment Collection Agency",
      "Federal Itemized Credit Allocation"
    ],
    answer: 1,
    explanation: "FICA stands for the Federal Insurance Contributions Act, which funds Social Security and Medicare."
  },
  {
    id: 4,
    question: "What is the federal corporate income tax rate as of 2024?",
    options: ["21%", "25%", "28%", "35%"],
    answer: 0,
    explanation: "The Tax Cuts and Jobs Act of 2017 set the federal corporate income tax rate at a flat 21%."
  },
  {
    id: 5,
    question: "Which of the following is NOT a tax-advantaged retirement account?",
    options: ["401(k)", "Roth IRA", "Traditional IRA", "Certificate of Deposit (CD)"],
    answer: 3,
    explanation: "A CD is a savings product but offers no special tax advantages; the others are all tax-advantaged retirement accounts."
  },
  {
    id: 6,
    question: "What is the deadline to file a federal individual income tax return (without an extension)?",
    options: ["March 15", "April 15", "April 30", "June 15"],
    answer: 1,
    explanation: "The standard deadline for filing federal individual income taxes is April 15 (or the next business day if it falls on a weekend/holiday)."
  },
  {
    id: 7,
    question: "Long-term capital gains rates apply to assets held for how long?",
    options: [
      "More than 3 months",
      "More than 6 months",
      "More than 1 year",
      "More than 2 years"
    ],
    answer: 2,
    explanation: "Assets held for more than one year qualify for preferential long-term capital gains tax rates."
  },
  {
    id: 8,
    question: "Which tax form reports wages, tips, and other compensation paid to employees?",
    options: ["1099-NEC", "W-2", "W-4", "1098"],
    answer: 1,
    explanation: "Employers issue Form W-2 to employees to report annual wages and taxes withheld."
  },
  {
    id: 9,
    question: "What is the 2024 contribution limit for a traditional or Roth IRA (under age 50)?",
    options: ["$5,500", "$6,000", "$6,500", "$7,000"],
    answer: 3,
    explanation: "For 2024, the IRA contribution limit increased to $7,000 (up from $6,500 in 2023)."
  },
  {
    id: 10,
    question: "The Alternative Minimum Tax (AMT) is designed to ensure that:",
    options: [
      "Low-income earners pay at least some tax",
      "High-income earners pay a minimum amount of tax",
      "Corporations pay more than individuals",
      "All taxpayers pay the same rate"
    ],
    answer: 1,
    explanation: "The AMT ensures that high-income taxpayers pay at least a minimum amount of tax, even after deductions and credits."
  },
  {
    id: 11,
    question: "Which of the following income types is generally NOT subject to federal income tax?",
    options: ["Wages", "Municipal bond interest", "Freelance income", "Rental income"],
    answer: 1,
    explanation: "Interest earned on most municipal bonds is exempt from federal income tax."
  },
  {
    id: 12,
    question: "What is a 'progressive' tax system?",
    options: [
      "Everyone pays the same dollar amount",
      "Everyone pays the same percentage",
      "Higher earners pay a higher percentage rate",
      "Tax rates decrease as income rises"
    ],
    answer: 2,
    explanation: "In a progressive tax system, marginal tax rates increase as taxable income rises."
  },
  {
    id: 13,
    question: "What does 'AGI' stand for in tax terminology?",
    options: [
      "Annual Gross Income",
      "Adjusted Gross Income",
      "Allocated Government Income",
      "Authorized Gross Investment"
    ],
    answer: 1,
    explanation: "AGI (Adjusted Gross Income) is gross income minus specific above-the-line deductions; it's used to determine eligibility for many credits and deductions."
  },
  {
    id: 14,
    question: "Self-employed individuals must pay self-employment tax, which covers:",
    options: [
      "Federal and state income taxes",
      "Social Security and Medicare taxes",
      "Sales tax and excise tax",
      "Property tax and capital gains tax"
    ],
    answer: 1,
    explanation: "Self-employment tax covers both the employee and employer shares of Social Security and Medicare (FICA) taxes."
  },
  {
    id: 15,
    question: "Which of the following is a refundable tax credit?",
    options: [
      "Child and Dependent Care Credit",
      "Lifetime Learning Credit",
      "Earned Income Tax Credit (EITC)",
      "Mortgage Interest Deduction"
    ],
    answer: 2,
    explanation: "The EITC is fully refundable — if the credit exceeds your tax liability, you receive the difference as a refund."
  },
  {
    id: 16,
    question: "What is the penalty rate the IRS charges on underpayments of tax?",
    options: [
      "The federal funds rate",
      "The federal funds rate + 3 percentage points",
      "A flat 5%",
      "A flat 10%"
    ],
    answer: 1,
    explanation: "The IRS underpayment rate is generally the federal short-term rate plus 3 percentage points, adjusted quarterly."
  },
  {
    id: 17,
    question: "Which depreciation method allows a business to deduct the entire cost of a qualifying asset in the year it is placed in service?",
    options: [
      "Straight-line depreciation",
      "MACRS depreciation",
      "Section 179 expensing",
      "Sum-of-the-years-digits"
    ],
    answer: 2,
    explanation: "Section 179 of the IRS code allows businesses to expense the full purchase price of qualifying equipment in the year it's placed in service."
  },
  {
    id: 18,
    question: "What is the 'marriage penalty' in U.S. tax law?",
    options: [
      "An extra fee charged when filing jointly",
      "When two earners pay more tax married than they would as single filers",
      "A penalty for not filing jointly",
      "A surcharge on wedding-related income"
    ],
    answer: 1,
    explanation: "The marriage penalty occurs when a married couple pays more combined taxes filing jointly than they would as two single filers with the same incomes."
  },
  {
    id: 19,
    question: "A 1099-NEC form is used to report income paid to:",
    options: [
      "Employees",
      "Independent contractors",
      "Retirees receiving pensions",
      "Mortgage holders"
    ],
    answer: 1,
    explanation: "Form 1099-NEC (Nonemployee Compensation) is issued to independent contractors paid $600 or more during the year."
  },
  {
    id: 20,
    question: "Which of the following best describes a 'tax deduction'?",
    options: [
      "A dollar-for-dollar reduction in tax owed",
      "A reduction in taxable income",
      "A refund from the IRS",
      "An exemption from filing"
    ],
    answer: 1,
    explanation: "A deduction reduces taxable income. A tax credit, by contrast, reduces the actual tax owed dollar-for-dollar."
  },
  {
    id: 21,
    question: "How long should you generally keep tax records in case of an IRS audit?",
    options: ["1 year", "3 years", "7 years", "Indefinitely"],
    answer: 1,
    explanation: "The IRS generally has 3 years from filing to audit a return, so keeping records for at least 3 years is the standard recommendation (6+ years if income was underreported by >25%)."
  },
  {
    id: 22,
    question: "Which filing status typically has the lowest tax rates?",
    options: [
      "Single",
      "Married Filing Separately",
      "Head of Household",
      "Qualifying Surviving Spouse"
    ],
    answer: 3,
    explanation: "Qualifying Surviving Spouse (formerly Qualifying Widow(er)) uses the same tax brackets as Married Filing Jointly, which are the most favorable."
  },
  {
    id: 23,
    question: "What is 'basis' in the context of capital gains tax?",
    options: [
      "The sale price of an asset",
      "The original cost of an asset (plus adjustments)",
      "The annual gain from an investment",
      "The depreciation claimed on an asset"
    ],
    answer: 1,
    explanation: "Basis is generally your original cost in an asset, adjusted for improvements, depreciation, and other factors. Capital gain = sale price − basis."
  },
  {
    id: 24,
    question: "Which of the following is an 'above-the-line' deduction?",
    options: [
      "Mortgage interest",
      "Charitable contributions",
      "Student loan interest",
      "State and local taxes (SALT)"
    ],
    answer: 2,
    explanation: "Student loan interest is an above-the-line deduction, meaning you can take it even if you don't itemize. The others are itemized (below-the-line) deductions."
  },
  {
    id: 25,
    question: "The Social Security wage base for 2024 — the income ceiling subject to Social Security tax — is approximately:",
    options: ["$100,000", "$147,000", "$160,200", "$168,600"],
    answer: 3,
    explanation: "For 2024, the Social Security wage base is $168,600. Wages above this amount are not subject to the 6.2% Social Security portion of FICA."
  },
  {
    id: 26,
    question: "What is a Health Savings Account (HSA) best described as?",
    options: [
      "A tax-advantaged account for medical expenses paired with a high-deductible health plan",
      "A government subsidy for low-income health insurance premiums",
      "An FSA that rolls over indefinitely",
      "A retirement account specifically for healthcare workers"
    ],
    answer: 0,
    explanation: "An HSA is a triple-tax-advantaged account (contributions pre-tax, growth tax-free, withdrawals tax-free for qualified medical expenses) available only with a qualifying high-deductible health plan."
  },
  {
    id: 27,
    question: "Which of the following correctly defines 'tax evasion'?",
    options: [
      "Legally reducing your tax bill through deductions",
      "Illegally underreporting income or overstating deductions",
      "Deferring taxes to a future year",
      "Filing for an extension"
    ],
    answer: 1,
    explanation: "Tax evasion is the illegal non-payment or underpayment of taxes by deliberate misrepresentation. Tax avoidance uses legal means to reduce tax liability."
  },
  {
    id: 28,
    question: "What is the 'kiddie tax'?",
    options: [
      "A tax on toys and children's goods",
      "A rule taxing a child's unearned income at the parent's tax rate",
      "A credit for families with children",
      "A penalty for not claiming dependents"
    ],
    answer: 1,
    explanation: "The kiddie tax rules tax a dependent child's net unearned income (above a threshold) at the parent's marginal rate, preventing income-shifting to lower-bracket children."
  },
  {
    id: 29,
    question: "An IRS 'offer in compromise' allows a taxpayer to:",
    options: [
      "Delay filing their return by six months",
      "Settle a tax debt for less than the full amount owed",
      "Avoid an audit for three years",
      "Waive penalties without paying any tax"
    ],
    answer: 1,
    explanation: "An Offer in Compromise lets qualifying taxpayers settle their federal tax debt for less than the full amount owed when full payment would cause financial hardship."
  },
  {
    id: 30,
    question: "Which of the following statements about Roth IRA withdrawals is TRUE?",
    options: [
      "All withdrawals are taxable",
      "Contributions can be withdrawn tax- and penalty-free at any age",
      "Withdrawals are only allowed after age 70½",
      "Earnings can be withdrawn tax-free before age 59½ without restriction"
    ],
    answer: 1,
    explanation: "Roth IRA contributions (not earnings) can be withdrawn at any time, tax- and penalty-free, since they were made with after-tax dollars. Earnings have age and seasoning requirements."
  }
];

export default questions;

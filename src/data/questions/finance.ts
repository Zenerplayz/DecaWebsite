import type { PracticeQuestion } from "@/data/types";

export const financeQuestions: PracticeQuestion[] = [
  {
    "id": 3101,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A bookkeeper records a cash sale by entering an amount in the debit column of the Cash account. What effect does a debit entry have on an asset account?",
    "choices": [
      "Increases the account's total balance",
      "Closes the account's temporary balance",
      "Reverses the account's prior entry",
      "Decreases the account's total balance"
    ],
    "correctIndex": 0,
    "explanation": "Asset accounts such as Cash carry a normal debit balance, meaning debit entries increase the account while credit entries decrease it. Closing or reversing entries serve different accounting-cycle functions rather than recording a standard cash sale."
  },
  {
    "id": 3102,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which equation represents the fundamental accounting relationship that must always balance?",
    "choices": [
      "Liabilities = Assets + Owner’s Equity",
      "Assets = Liabilities + Owner’s Equity",
      "Assets + Liabilities = Owner’s Equity",
      "Revenue = Expenses + Net Income"
    ],
    "correctIndex": 1,
    "explanation": "The accounting equation states that Assets = Liabilities + Owner’s Equity. Every transaction keeps this equation in balance."
  },
  {
    "id": 3103,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "When a business buys office supplies on account, both Supplies and Accounts Payable are affected. Recording both sides of this event reflects which accounting concept?",
    "choices": [
      "The matching principle",
      "Cash-basis reporting",
      "Double-entry bookkeeping",
      "Depreciation accounting"
    ],
    "correctIndex": 2,
    "explanation": "Double-entry bookkeeping requires every transaction to affect at least two accounts, with total debits equaling total credits."
  },
  {
    "id": 3104,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A delivery company spread the $40,000 cost of a new truck over the eight years it expects to use the truck, rather than expensing it all at once. This practice is called:",
    "choices": [
      "Amortization of liabilities",
      "Inventory valuation",
      "Accrued revenue",
      "Depreciation"
    ],
    "correctIndex": 3,
    "explanation": "Depreciation allocates the cost of a long-term tangible asset, such as a truck, over its useful life instead of charging the entire cost to one period."
  },
  {
    "id": 3105,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A graphic design firm completes a project for a client who agrees to pay the invoice within 30 days. How should the firm classify the amount the client owes?",
    "choices": [
      "Accounts receivable, a current asset",
      "Accounts payable, a current liability",
      "Unearned revenue, a current liability",
      "Prepaid expense, a current asset"
    ],
    "correctIndex": 0,
    "explanation": "Because the firm has earned the revenue by completing the work and expects payment within 30 days, the amount owed is recorded as accounts receivable, a current asset. Accounts payable and unearned revenue represent obligations, whereas prepaid expenses are advance payments made by the firm."
  },
  {
    "id": 3107,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which type of account normally carries a credit balance?",
    "choices": [
      "Equipment",
      "Cash",
      "Accounts Payable",
      "Prepaid Insurance"
    ],
    "correctIndex": 2,
    "explanation": "Liability accounts, such as Accounts Payable, normally have credit balances. Asset accounts like Cash, Prepaid Insurance, and Equipment normally carry debit balances."
  },
  {
    "id": 3108,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "hard",
    "prompt": "At the end of the month, an accountant lists every ledger account with its balance to verify that total debits equal total credits. This report is called a:",
    "choices": [
      "Chart of accounts",
      "Statement of cash flows",
      "Ledger summary sheet",
      "Trial balance"
    ],
    "correctIndex": 3,
    "explanation": "A trial balance lists all accounts and their balances to prove that total debits equal total credits before financial statements are prepared."
  },
  {
    "id": 3109,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A business pays $3,600 in December for an insurance policy covering the next 12 months. At the end of December, how should the $3,600 be classified?",
    "choices": [
      "As an asset (Prepaid Insurance)",
      "As accrued revenue",
      "As a current liability",
      "As an expense, because cash was paid out"
    ],
    "correctIndex": 0,
    "explanation": "Because the policy provides future benefit, the payment is recorded as an asset called Prepaid Insurance and expensed gradually as coverage is used up."
  },
  {
    "id": 3110,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "An accountant records the cost of goods sold in the same period as the related sales revenue rather than in the period the inventory was purchased. This follows the:",
    "choices": [
      "Full-disclosure principle",
      "Matching principle",
      "Consistency principle",
      "Objectivity principle"
    ],
    "correctIndex": 1,
    "explanation": "The matching principle requires expenses to be recorded in the same period as the revenues they help generate, allowing accurate measurement of net income."
  },
  {
    "id": 3111,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Under the 50/30/20 budgeting guideline, what portion of after-tax income should go toward savings and debt repayment?",
    "choices": [
      "50 percent",
      "30 percent",
      "20 percent",
      "10 percent"
    ],
    "correctIndex": 2,
    "explanation": "The 50/30/20 rule allocates about 50 percent of after-tax income to needs, 30 percent to wants, and 20 percent to savings and debt repayment."
  },
  {
    "id": 3113,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Maria owns household items worth $18,000, a car worth $12,000, and has $9,000 in savings. She owes $21,000 in student loans and $3,000 on a credit card. What is Maria’s net worth?",
    "choices": [
      "$15,000",
      "$24,000",
      "$39,000",
      "$63,000"
    ],
    "correctIndex": 0,
    "explanation": "Net worth equals total assets minus total liabilities: ($18,000 + $12,000 + $9,000) − ($21,000 + $3,000) = $39,000 − $24,000 = $15,000."
  },
  {
    "id": 3114,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Jordan sets up an automatic transfer that moves $100 from checking to savings every payday before any bills are paid. This strategy is best described as:",
    "choices": [
      "Debt consolidation",
      "Paying yourself first",
      "Dollar-cost averaging into stocks",
      "Reconciling an account"
    ],
    "correctIndex": 1,
    "explanation": "Paying yourself first means treating savings as a priority by setting aside money automatically before spending on anything else."
  },
  {
    "id": 3115,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which of the following is an example of a fixed expense in a personal budget?",
    "choices": [
      "Groceries",
      "Gasoline",
      "Monthly rent",
      "Entertainment"
    ],
    "correctIndex": 2,
    "explanation": "A fixed expense stays the same each period, such as monthly rent. Groceries, gasoline, and entertainment fluctuate and are variable expenses."
  },
  {
    "id": 3116,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "How does compound interest differ from simple interest on a savings deposit?",
    "choices": [
      "It adjusts the stated interest rate each compounding period.",
      "It pays out earned interest at the account's maturity.",
      "It calculates interest solely on the original principal balance.",
      "It calculates interest on both principal and prior interest."
    ],
    "correctIndex": 3,
    "explanation": "Compound interest generates returns on the original principal as well as on previously earned interest credited to the account. Simple interest, by contrast, is calculated solely on the initial principal balance."
  },
  {
    "id": 3117,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "easy",
    "prompt": "If the overall price level rises while Taylor’s income stays the same, the most direct effect on Taylor’s finances is that:",
    "choices": [
      "Taylor’s purchasing power decreases",
      "Taylor’s tax bracket falls",
      "Taylor’s savings earn higher returns",
      "Taylor’s net worth automatically increases"
    ],
    "correctIndex": 0,
    "explanation": "Inflation raises the cost of goods and services. With unchanged income, each dollar buys less, so purchasing power declines."
  },
  {
    "id": 3118,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "Alex turns down a full-time job paying $38,000 a year to attend college full time. The $38,000 in forgone wages best illustrates which economic concept?",
    "choices": [
      "Discretionary income",
      "Opportunity cost",
      "Liquidity preference",
      "Collateral"
    ],
    "correctIndex": 1,
    "explanation": "Opportunity cost is the value of the next-best alternative given up when a choice is made — here, the wages Alex sacrifices by attending college."
  },
  {
    "id": 3119,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Priya needs cash quickly and wants to sell whichever of her holdings is the most liquid. Which asset should she choose?",
    "choices": [
      "Her retirement account, which charges penalties for early withdrawal",
      "Her rental condominium",
      "Her checking account balance",
      "Her collectible coin collection"
    ],
    "correctIndex": 2,
    "explanation": "Liquidity measures how quickly an asset converts to cash without losing value. A checking account is essentially cash itself, making it the most liquid option listed."
  },
  {
    "id": 3120,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "After paying taxes and covering necessities such as housing, food, and transportation, Carmen has money left over each month for hobbies and travel. This leftover amount is called:",
    "choices": [
      "Earned income credit",
      "Gross income",
      "Principal balance",
      "Discretionary income"
    ],
    "correctIndex": 3,
    "explanation": "Discretionary income is what remains after taxes and essential living expenses, available for saving, investing, or personal spending."
  },
  {
    "id": 3121,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Devon is deciding whether his deposits at a commercial bank are safe. Under FDIC insurance, how much of his money is protected per depositor, per insured bank, per ownership category?",
    "choices": [
      "$250,000",
      "$50,000",
      "$500,000",
      "$100,000"
    ],
    "correctIndex": 0,
    "explanation": "The Federal Deposit Insurance Corporation insures deposits up to $250,000 per depositor, per insured bank, per ownership category if the bank fails."
  },
  {
    "id": 3122,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which type of account is specifically designed for frequent day-to-day transactions such as writing checks and using a debit card?",
    "choices": [
      "Money market fund",
      "Checking account",
      "Savings account",
      "Certificate of deposit"
    ],
    "correctIndex": 1,
    "explanation": "A checking account is built for regular transactions through checks, debit cards, and electronic transfers, while savings accounts are intended to hold money longer term."
  },
  {
    "id": 3123,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "When comparing two auto loans, the dealer points to each loan’s APR. APR stands for:",
    "choices": [
      "Applied Payment Reduction",
      "Average Principal Return",
      "Annual Percentage Rate",
      "Adjusted Principal Ratio"
    ],
    "correctIndex": 2,
    "explanation": "APR stands for Annual Percentage Rate, which expresses the yearly cost of borrowing as a percentage so consumers can compare loan offers."
  },
  {
    "id": 3124,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Nia wants to raise her credit score. Which factor generally carries the greatest weight in calculating the score?",
    "choices": [
      "Length of credit history",
      "Recent credit inquiries",
      "Types of credit used",
      "Payment history"
    ],
    "correctIndex": 3,
    "explanation": "Payment history is typically the single largest factor in a credit score (about 35 percent), which is why paying bills on time matters most."
  },
  {
    "id": 3125,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A bank agrees to lend Rosa money to buy a delivery van, with the agreement that the bank can repossess the van if she defaults. The van serves as:",
    "choices": [
      "Collateral",
      "Unsecured credit",
      "Equity capital",
      "A line of credit"
    ],
    "correctIndex": 0,
    "explanation": "Collateral is property pledged to secure a loan. If the borrower defaults, the lender can seize the pledged asset to recover its loss."
  },
  {
    "id": 3126,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Compared with a secured loan, an unsecured loan such as most credit card debt usually has:",
    "choices": [
      "Lower interest rates because the lender bears no risk",
      "Higher interest rates because no collateral backs the debt",
      "Interest rates set directly by the federal government",
      "No approval requirements whatsoever"
    ],
    "correctIndex": 1,
    "explanation": "Without collateral, the lender has less protection if the borrower defaults, so unsecured loans typically charge higher interest rates than secured loans."
  },
  {
    "id": 3127,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Marcus has a credit card with a $10,000 limit and currently carries a $2,800 balance. Why might a financial advisor tell him his situation is acceptable but warn against charging much more?",
    "choices": [
      "Credit limits shrink automatically every time a balance is carried",
      "Balances above $3,000 trigger federal penalties",
      "Keeping credit utilization below roughly 30 percent helps protect his credit score",
      "Card issuers cancel accounts whenever utilization exceeds 50 percent of one month’s spending"
    ],
    "correctIndex": 2,
    "explanation": "Credit utilization — the share of available credit being used — strongly affects credit scores. Staying below about 30 percent of the limit is generally advised."
  },
  {
    "id": 3129,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Omar pays his entire credit card statement balance by the due date listed on his bill each month. As a result, he typically:",
    "choices": [
      "Pays no interest on purchases because he uses the card’s grace period",
      "Pays interest only on new purchases",
      "Earns reward points equal to the interest he avoided",
      "Must pay a penalty fee for early payment"
    ],
    "correctIndex": 0,
    "explanation": "The grace period is the window between the billing statement and the due date. Paying the full balance within it means no interest is charged on purchases."
  },
  {
    "id": 3130,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Two savings accounts pay the same nominal annual rate. Account A credits simple interest while Account B credits interest compounded annually. After several years without withdrawals, which statement is true?",
    "choices": [
      "Both accounts will have identical balances",
      "Account B will have a higher balance because interest earns interest",
      "Account A will grow faster because simple interest avoids fees",
      "Neither account will earn anything after the first year"
    ],
    "correctIndex": 1,
    "explanation": "With compounding, each period’s interest is added to the balance and then earns interest itself, so Account B pulls ahead of the simple-interest account over time."
  },
  {
    "id": 3131,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "When Isabelle buys shares of common stock in a technology company, what has she purchased?",
    "choices": [
      "A loan to the company that matures on a set date",
      "An insurance contract on the company’s assets",
      "Partial ownership in the company",
      "A guaranteed dividend from the federal government"
    ],
    "correctIndex": 2,
    "explanation": "A share of common stock represents an ownership stake in a corporation, giving the holder a claim on part of the company’s assets and profits."
  },
  {
    "id": 3133,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A first-time investor with only $500 wants exposure to hundreds of different companies at once. Which investment best fits this goal?",
    "choices": [
      "A mutual fund",
      "Corporate bonds from one issuer",
      "Shares of a single blue-chip company",
      "Certificates of deposit"
    ],
    "correctIndex": 0,
    "explanation": "A mutual fund pools money from many investors to buy a diversified portfolio of securities, giving small investors broad exposure with modest amounts."
  },
  {
    "id": 3134,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which statement best describes the general relationship between investment risk and potential return?",
    "choices": [
      "Investments with fixed yields generally outperform growth stocks annually.",
      "Investments with higher risk generally offer higher potential returns.",
      "Investments with higher volatility usually provide more predictable income.",
      "Investments with lower risk typically deliver higher annual returns."
    ],
    "correctIndex": 1,
    "explanation": "In investing, risk and potential return are positively related because assets with greater uncertainty must offer higher expected returns to attract investors. Lower-risk investments provide greater stability in exchange for more modest potential returns."
  },
  {
    "id": 3135,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "Instead of putting all of his money into airline stocks, Theo divides his portfolio among airlines, health care, software, and utilities. The primary benefit of this diversification strategy is that it:",
    "choices": [
      "Locks in fixed returns during market downturns",
      "Increases dividend yields across diverse equity holdings",
      "Reduces exposure to any single industry's downturn",
      "Minimizes capital gains taxes on stock sales"
    ],
    "correctIndex": 2,
    "explanation": "Diversifying across unrelated industries lowers unsystematic risk by limiting how much poor performance in one sector can affect the entire portfolio. Diversification does not raise dividend yields, lock in returns, or directly reduce capital gains taxes."
  },
  {
    "id": 3136,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A news anchor reports that the stock market has experienced a prolonged period of falling prices and widespread investor pessimism. This condition is known as a:",
    "choices": [
      "Margin call",
      "Bull market",
      "Market correction fund",
      "Bear market"
    ],
    "correctIndex": 3,
    "explanation": "A bear market describes extended declining prices and pessimism, while a bull market refers to rising prices and optimism."
  },
  {
    "id": 3137,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "At the end of a profitable year, a corporation’s board votes to send each shareholder $0.75 for every share owned. This payment is called a:",
    "choices": [
      "Dividend",
      "Coupon payment",
      "Capital gain",
      "Stock split"
    ],
    "correctIndex": 0,
    "explanation": "A dividend is a distribution of a company’s profits to its shareholders, usually in cash, as decided by the board of directors."
  },
  {
    "id": 3138,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Maya begins investing $200 a month at age 22, while Devon invests the same amount monthly but waits until age 32. Assuming identical average returns, why will Maya’s account likely be far larger at age 62?",
    "choices": [
      "Younger investors are exempt from taxes on investment gains",
      "Her money has ten extra years to compound and generate earnings on earnings",
      "Monthly contributions buy more shares for younger investors",
      "Investment firms charge older investors higher management fees"
    ],
    "correctIndex": 1,
    "explanation": "Time is a powerful force in compounding. Because Maya starts earlier, her contributions have more years to produce earnings, and those earnings compound as well."
  },
  {
    "id": 3139,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which of the following investments is generally the LEAST liquid?",
    "choices": [
      "Shares of a large-company mutual fund redeemable daily",
      "Stock traded on the New York Stock Exchange",
      "A rental property",
      "A high-yield savings account"
    ],
    "correctIndex": 2,
    "explanation": "Real estate can take months to sell and involves significant transaction costs, making it far less liquid than publicly traded securities or savings accounts."
  },
  {
    "id": 3140,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Sofia holds a bond paying 4 percent interest. Market interest rates then rise, so newly issued comparable bonds pay 6 percent. What is the most likely effect on the resale value of Sofia’s bond?",
    "choices": [
      "Its value doubles, because older bonds are rarer",
      "Its value rises, because its coupon payments increase immediately",
      "Its value is unaffected by market interest rates",
      "Its value falls, because buyers can get a better rate from new bonds"
    ],
    "correctIndex": 3,
    "explanation": "Existing bonds with lower coupons become less attractive when new bonds pay higher rates, so their market prices decline to offer competitive effective yields."
  },
  {
    "id": 3141,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which financial statement shows a company’s assets, liabilities, and owner’s equity at a specific point in time?",
    "choices": [
      "Balance sheet",
      "Statement of retained dividends",
      "Income statement",
      "Statement of cash flows"
    ],
    "correctIndex": 0,
    "explanation": "The balance sheet is a snapshot of financial position on a given date, listing what the company owns and owes and showing that assets equal liabilities plus equity."
  },
  {
    "id": 3142,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A manager wants to see whether the business earned a profit during the past quarter. Which financial statement should she review?",
    "choices": [
      "Trial balance worksheet",
      "Income statement",
      "Bank reconciliation statement",
      "Balance sheet"
    ],
    "correctIndex": 1,
    "explanation": "The income statement reports revenue and expenses over a period of time and reveals whether the company generated a net income or a net loss."
  },
  {
    "id": 3143,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which financial statement explains how a company’s cash position changed during the year, grouped into operating, investing, and financing activities?",
    "choices": [
      "The balance sheet",
      "The statement of owner’s equity",
      "The statement of cash flows",
      "The income statement"
    ],
    "correctIndex": 2,
    "explanation": "The statement of cash flows tracks cash received and paid in operating, investing, and financing activities, showing why cash increased or decreased during the period."
  },
  {
    "id": 3144,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "During its first year, a bakery earned $85,000 in revenue and incurred $61,000 in expenses. What was the bakery’s net income?",
    "choices": [
      "$146,000",
      "$61,000",
      "$85,000",
      "$24,000"
    ],
    "correctIndex": 3,
    "explanation": "Net income equals revenue minus expenses: $85,000 − $61,000 = $24,000."
  },
  {
    "id": 3145,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A retailer reported sales of $120,000 and cost of goods sold of $74,000 for the year. Its gross profit was:",
    "choices": [
      "$46,000",
      "$74,000",
      "$120,000",
      "$194,000"
    ],
    "correctIndex": 0,
    "explanation": "Gross profit equals net sales minus cost of goods sold: $120,000 − $74,000 = $46,000, before deducting operating expenses."
  },
  {
    "id": 3146,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "On a company’s balance sheet, total assets are $250,000 and total liabilities are $95,000. What is the owner’s equity?",
    "choices": [
      "$250,000",
      "$155,000",
      "$95,000",
      "$345,000"
    ],
    "correctIndex": 1,
    "explanation": "Rearranging the accounting equation, Owner’s Equity = Assets − Liabilities: $250,000 − $95,000 = $155,000."
  },
  {
    "id": 3147,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A firm has current assets of $60,000 and current liabilities of $40,000, giving a current ratio of 1.5. What does this ratio indicate?",
    "choices": [
      "The firm earns a 150 percent return on sales",
      "The firm’s liabilities exceed its assets by 50 percent",
      "The firm has $1.50 of current assets for every $1.00 of current liabilities",
      "The firm cannot meet any of its obligations"
    ],
    "correctIndex": 2,
    "explanation": "The current ratio divides current assets by current liabilities. A ratio of 1.5 means the firm has $1.50 of short-term resources for every dollar of short-term debts, suggesting adequate near-term solvency."
  },
  {
    "id": 3148,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Where does accumulated depreciation appear in a company’s financial statements?",
    "choices": [
      "As cash inflow on the statement of cash flows",
      "As a current liability owed to the government",
      "As revenue on the income statement",
      "As a deduction from equipment’s value on the balance sheet"
    ],
    "correctIndex": 3,
    "explanation": "Accumulated depreciation is a contra-asset account shown on the balance sheet, subtracted from the equipment’s original cost to report its book value."
  },
  {
    "id": 3149,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "Ari promises to sell his laptop to Ben for $400, and Ben agrees to pay. The $400 and the laptop represent which required element of a valid contract?",
    "choices": [
      "Consideration",
      "Legality",
      "Capacity",
      "Counteroffer"
    ],
    "correctIndex": 0,
    "explanation": "Consideration is the exchange of something of value between the parties — Ari’s laptop for Ben’s $400 — and is required for an enforceable contract."
  },
  {
    "id": 3150,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "easy",
    "prompt": "A shareholder invests $5,000 in a corporation that later fails with heavy unpaid debts. Because of the corporate form of organization, the shareholder generally:",
    "choices": [
      "Assumes the debts personally unless a judge intervenes",
      "Can lose only the amount invested in the company",
      "Is liable for all of the corporation’s debts",
      "Must appear in court on behalf of the failed corporation"
    ],
    "correctIndex": 1,
    "explanation": "Limited liability means shareholders are not personally responsible for corporate debts beyond the amount they invested in their shares."
  },
  {
    "id": 3151,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "hard",
    "prompt": "Kai operates a landscaping business as a sole proprietorship. The business is sued successfully for $80,000, but the business has only $20,000 in assets. What is the legal consequence for Kai?",
    "choices": [
      "The judgment is discharged because sole proprietors cannot be sued personally",
      "Kai must reorganize as a partnership before the judgment can be enforced",
      "Kai’s personal assets, such as savings and his home, can be reached to satisfy the debt",
      "Kai’s liability is capped at the business’s $20,000 in assets"
    ],
    "correctIndex": 2,
    "explanation": "A sole proprietor has unlimited personal liability — there is no legal separation between the owner and the business, so personal assets can satisfy business judgments."
  },
  {
    "id": 3152,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "hard",
    "prompt": "Seventeen-year-old Riley signs a contract to purchase a car from a dealership. Under contract law, this agreement is generally considered:",
    "choices": [
      "Binding on Riley but voidable by the dealer",
      "Fully binding, because signing a contract creates capacity",
      "Void from the beginning and unenforceable by either party under all circumstances",
      "Voidable at Riley’s option, because minors lack full contractual capacity"
    ],
    "correctIndex": 3,
    "explanation": "Minors generally lack full contractual capacity, so contracts they sign are voidable by the minor, protecting young people from improvident agreements."
  },
  {
    "id": 3153,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "A beverage company registers its distinctive logo and slogan with the government so competitors cannot copy them. Which form of intellectual property protection applies?",
    "choices": [
      "Trademark",
      "Copyright",
      "Trade embargo",
      "Patent"
    ],
    "correctIndex": 0,
    "explanation": "A trademark protects brand identifiers such as names, logos, and slogans. Patents cover inventions, and copyrights protect original creative works."
  },
  {
    "id": 3154,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "A supplier fails to deliver materials promised under a signed agreement, forcing a manufacturer to buy substitutes at a higher price. The manufacturer’s proper legal response is to sue for:",
    "choices": [
      "Specific performance of a warranty",
      "Breach of contract and damages",
      "Bankruptcy protection",
      "Rescission of the statute of limitations"
    ],
    "correctIndex": 1,
    "explanation": "Failing to perform contractual duties is a breach of contract, entitling the non-breaching party to seek damages, such as the extra cost of replacement materials."
  },
  {
    "id": 3155,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "easy",
    "prompt": "Consumers want unlimited goods and services, but society has finite land, labor, and capital. This fundamental condition is called:",
    "choices": [
      "Deflation",
      "Surplus",
      "Scarcity",
      "Monopoly"
    ],
    "correctIndex": 2,
    "explanation": "Scarcity exists because human wants exceed the resources available to satisfy them, forcing individuals and societies to make choices."
  },
  {
    "id": 3157,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "The current market price of a product sits well ABOVE its equilibrium price. Sellers find themselves with unsold inventory piling up. According to supply and demand theory, what will tend to happen?",
    "choices": [
      "Sellers will lower prices toward equilibrium until the surplus is eliminated",
      "Sellers will reduce output until demand disappears entirely",
      "Buyers will bid the price further upward to secure scarce units",
      "The government must impose a price floor to clear the market"
    ],
    "correctIndex": 0,
    "explanation": "When price exceeds equilibrium, quantity supplied exceeds quantity demanded, creating a surplus. Competition among sellers pushes the price down toward equilibrium."
  },
  {
    "id": 3158,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "To combat rising inflation, the Federal Reserve would most likely take which action?",
    "choices": [
      "Set maximum prices on consumer goods nationwide",
      "Raise interest rates to discourage borrowing and spending",
      "Print additional currency to stabilize prices directly",
      "Lower reserve requirements to expand bank lending"
    ],
    "correctIndex": 1,
    "explanation": "By raising interest rates, the Fed makes borrowing more expensive, which slows spending and investment and helps restrain inflation."
  },
  {
    "id": 3159,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "News reports state that real gross domestic product has declined for two consecutive quarters. Economists would commonly describe the economy as being in:",
    "choices": [
      "A recovery phase driven by fiscal stimulus",
      "Stagflation caused by monetary expansion",
      "A recession",
      "Full employment equilibrium"
    ],
    "correctIndex": 2,
    "explanation": "A recession is a significant, broad decline in economic activity, often identified in practice by real GDP falling for two consecutive quarters."
  },
  {
    "id": 3161,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Which accounting record provides objective written evidence that a business transaction occurred and supports the initial journal entry?",
    "choices": [
      "A general ledger",
      "A trial balance",
      "A balance sheet",
      "A source document"
    ],
    "correctIndex": 3,
    "explanation": "Source documents—such as sales invoices, receipts, and canceled checks—verify that a transaction occurred before it is recorded in a journal. The general ledger, trial balance, and balance sheet organize or verify entries after transactions have already been journalized."
  },
  {
    "id": 3162,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "A bookkeeper records a $900 cash purchase of supplies. The debit to Supplies is $900, but the credit to Cash is $90. How will the trial balance differ?",
    "choices": [
      "Credits will exceed debits by $990",
      "Debits will exceed credits by $990",
      "Credits will exceed debits by $810",
      "Debits will exceed credits by $810"
    ],
    "correctIndex": 3,
    "explanation": "The credit is $810 short. The full debit remains on the books, so the debit column is larger by that amount."
  },
  {
    "id": 3163,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Transferring information from the general journal to the individual accounts in the general ledger is called:",
    "choices": [
      "Closing",
      "Posting",
      "Amortizing",
      "Reconciling"
    ],
    "correctIndex": 1,
    "explanation": "Posting is the process of copying debit and credit amounts from the journal into the corresponding ledger accounts."
  },
  {
    "id": 3164,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "A new clerk knows a transaction belongs in Delivery Expense. Where should the clerk look up the account number before posting it?",
    "choices": [
      "Bank reconciliation",
      "Cash receipts journal",
      "Chart of accounts",
      "Schedule of receivables"
    ],
    "correctIndex": 2,
    "explanation": "The chart of accounts lists account titles and their assigned numbers. A journal records individual transactions."
  },
  {
    "id": 3165,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A sole proprietor withdraws $500 in cash from the business for personal use. Which account should be debited to record this transaction?",
    "choices": [
      "Owner's Capital account",
      "Business Cash account",
      "Operating Expense account",
      "Owner's Drawing account"
    ],
    "correctIndex": 3,
    "explanation": "Withdrawing cash for personal use increases the contra-equity Owner's Drawing account with a debit and decreases Cash with a credit. Personal withdrawals are not business operating expenses and are tracked separately from Owner's Capital until period-end closing."
  },
  {
    "id": 3166,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "When a business collects advance payment from a customer before delivering goods or services, how is the resulting unearned revenue classified?",
    "choices": [
      "As a current liability",
      "As a contra-revenue account",
      "As a current asset",
      "As a deferred expense"
    ],
    "correctIndex": 0,
    "explanation": "Unearned revenue is a current liability because the business has collected cash upfront and still owes goods or services to the customer. It is recognized as revenue on the income statement only as the obligation is fulfilled."
  },
  {
    "id": 3167,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company pays its employees every Friday for the week worked. The fiscal month ends on Wednesday, but wages through Wednesday have not yet been paid or recorded. What adjusting entry is required?",
    "choices": [
      "Debit Wages Payable; credit Wages Expense",
      "Debit Wages Expense; credit Wages Payable",
      "No entry is needed until payday",
      "Debit Cash; credit Wages Expense"
    ],
    "correctIndex": 1,
    "explanation": "Wages earned but unpaid at period end are an accrued expense: debit Wages Expense to match costs to the period, and credit Wages Payable to record the obligation."
  },
  {
    "id": 3168,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "Which sequence correctly orders the steps of the accounting cycle?",
    "choices": [
      "Prepare financial statements → Journalize → Post → Close the books",
      "Post transactions → Analyze transactions → Prepare financial statements → Journalize transactions",
      "Analyze transactions → Journalize → Post → Prepare trial balance → Prepare financial statements",
      "Journalize → Prepare trial balance → Analyze transactions → Post"
    ],
    "correctIndex": 2,
    "explanation": "The accounting cycle runs: analyze transactions, journalize them, post to the ledger, prepare a trial balance, make adjustments, then prepare financial statements and close the books."
  },
  {
    "id": 3169,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A machine costs $24,000, has an estimated salvage value of $4,000, and a useful life of five years. Using straight-line depreciation, what is the annual depreciation expense?",
    "choices": [
      "$5,600",
      "$24,000",
      "$4,800",
      "$4,000"
    ],
    "correctIndex": 3,
    "explanation": "Straight-line depreciation = (Cost − Salvage Value) ÷ Useful Life = ($24,000 − $4,000) ÷ 5 = $4,000 per year. Choosing $4,800 incorrectly ignores salvage value."
  },
  {
    "id": 3170,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "During bank reconciliation, which item is added to the bank statement balance?",
    "choices": [
      "Deposits in transit",
      "NSF checks returned",
      "Bank service charges",
      "Outstanding checks"
    ],
    "correctIndex": 0,
    "explanation": "Deposits in transit have been recorded by the company but not yet by the bank, so they are added to the bank balance. Outstanding checks are subtracted from it."
  },
  {
    "id": 3171,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company uses FIFO inventory costing. It buys 10 units at $5 each, then 10 units at $7 each, and sells 12 units. What is cost of goods sold?",
    "choices": [
      "$84",
      "$64",
      "$60",
      "$70"
    ],
    "correctIndex": 1,
    "explanation": "FIFO assumes the oldest units sell first: 10 units × $5 = $50 plus 2 units × $7 = $14, giving COGS of $64. LIFO would instead use the newest ($7) units first."
  },
  {
    "id": 3172,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A shop buys 10 units for $5 each, then 10 more for $7 each. It sells 12 units. What is the cost of goods sold under LIFO?",
    "choices": [
      "$74",
      "$64",
      "$80",
      "$60"
    ],
    "correctIndex": 2,
    "explanation": "LIFO assumes the most recent purchases sell first: 10 units × $7 = $70 plus 2 units × $5 = $10, so COGS is $80. In periods of rising prices, LIFO yields higher COGS and lower net income than FIFO."
  },
  {
    "id": 3173,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "At the end of the accounting period, revenues and expenses are transferred to which temporary account before closing to capital?",
    "choices": [
      "Accumulated Depreciation",
      "Retained earnings ledger",
      "Owner’s Drawing account",
      "Income Summary"
    ],
    "correctIndex": 3,
    "explanation": "Closing entries first move revenue and expense balances into Income Summary, whose resulting net income or loss is then closed to the owner’s capital or retained earnings."
  },
  {
    "id": 3174,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "During the closing process at the end of an accounting period, which account retains its balance and carries forward into the next period?",
    "choices": [
      "Accumulated Depreciation",
      "Income Summary",
      "Rent Expense",
      "Service Revenue"
    ],
    "correctIndex": 0,
    "explanation": "Accumulated Depreciation is a permanent (real) contra-asset account on the balance sheet, so its balance carries forward from one accounting period to the next. Temporary (nominal) accounts—revenues, expenses, and Income Summary—are closed at period-end."
  },
  {
    "id": 3175,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A customer pays $1,200 in advance for a six-month service contract. One month of service has now been provided. What adjustment recognizes the earned portion?",
    "choices": [
      "Debit Cash $200; credit Unearned Revenue $200",
      "Debit Unearned Revenue $200; credit Service Revenue $200",
      "Debit Service Revenue $1,200; credit Accounts Receivable $1,200",
      "Debit Unearned Revenue $1,200; credit Service Revenue $1,200"
    ],
    "correctIndex": 1,
    "explanation": "One month of the six-month contract equals $1,200 ÷ 6 = $200 earned. The entry reduces the liability (debit Unearned Revenue) and recognizes revenue (credit Service Revenue)."
  },
  {
    "id": 3176,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "hard",
    "prompt": "An accountant finds the trial balance is out of balance by exactly $270. The difference is evenly divisible by 9. This most strongly suggests which type of error?",
    "choices": [
      "An entry recorded in the wrong account but correct amount",
      "An omitted journal entry",
      "A transposition error, such as recording $930 as $390",
      "A journal entry posted twice"
    ],
    "correctIndex": 2,
    "explanation": "Out-of-balance differences divisible by 9 typically indicate transposed digits. Omitted entries throw off both sides equally, and misclassifications don’t affect the trial balance totals at all."
  },
  {
    "id": 3177,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Under the allowance method, writing off a specific customer’s uncollectible account has what effect?",
    "choices": [
      "It increases expenses immediately when written off",
      "It decreases total assets and decreases net income",
      "It increases the Allowance for Doubtful Accounts",
      "It has no effect on total assets or net income"
    ],
    "correctIndex": 3,
    "explanation": "Writing off an account reduces Accounts Receivable and reduces the Allowance by the same amount, leaving net realizable value, total assets, and net income unchanged — the expense was already estimated earlier."
  },
  {
    "id": 3178,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "An invoice lists credit terms of \"2/10, n/30.\" Under these purchase terms, the buyer may:",
    "choices": [
      "Take a 2% discount within 10 days, otherwise pay in 30",
      "Take a 10% discount within 2 days, otherwise pay in 30",
      "Receive delivery within 10 days, with full payment due in 30",
      "Pay over 30 days with a 2% fee after day 10"
    ],
    "correctIndex": 0,
    "explanation": "Credit terms of 2/10, n/30 allow the buyer to deduct a 2% cash discount if payment is made within 10 days of the invoice date. Otherwise, the full (net) invoice amount is due within 30 days."
  },
  {
    "id": 3179,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Goods are shipped FOB shipping point. Who legally pays the transportation costs, and when does the buyer record the inventory purchase?",
    "choices": [
      "Seller pays freight; buyer records when goods arrive",
      "Buyer pays freight; buyer records ownership when goods leave the seller",
      "Seller pays freight; buyer records when the invoice is paid",
      "Buyer pays freight; buyer records when goods are delivered"
    ],
    "correctIndex": 1,
    "explanation": "FOB shipping point transfers title to the buyer when the carrier takes possession, so the buyer owns the goods (and pays freight) while they are in transit."
  },
  {
    "id": 3180,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Equipment purchased for $18,000 has accumulated depreciation of $11,000. If it is sold for $9,000 cash, what is the result?",
    "choices": [
      "No gain or loss, since book value is recovered",
      "A $9,000 gain on disposal",
      "A $2,000 gain on disposal",
      "A $2,000 loss on disposal"
    ],
    "correctIndex": 2,
    "explanation": "Book value is $18,000 − $11,000 = $7,000. Selling for $9,000 produces a gain of $2,000 over book value."
  },
  {
    "id": 3181,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Which internal control principle is violated when one employee both handles cash receipts and records them in the ledger?",
    "choices": [
      "Use of prenumbered documents",
      "Bonding of employees",
      "Establishment of responsibility for a single task",
      "Segregation of duties"
    ],
    "correctIndex": 3,
    "explanation": "Segregation of duties requires that custody of assets be separated from recordkeeping, reducing the opportunity for theft to be concealed."
  },
  {
    "id": 3182,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A note payable of $10,000 is signed at 6 percent annual interest for 90 days. How much interest accrues? (Use a 360-day year.)",
    "choices": [
      "$150",
      "$60",
      "$450",
      "$600"
    ],
    "correctIndex": 0,
    "explanation": "Interest = Principal × Rate × Time = $10,000 × 0.06 × (90/360) = $150."
  },
  {
    "id": 3183,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "hard",
    "prompt": "At year-end, a physical count shows $41,000 in merchandise inventory while perpetual inventory records show $43,500. How should the $2,500 difference be recorded?",
    "choices": [
      "A sales discount debited to Sales Revenue",
      "Inventory shrinkage debited to Cost of Goods Sold",
      "A purchase allowance credited to Accounts Payable",
      "An uncollectible loss debited to Bad Debt Expense"
    ],
    "correctIndex": 1,
    "explanation": "When a physical count is lower than perpetual inventory records, the shortfall represents inventory shrinkage from theft, damage, or recording errors. The business lowers Merchandise Inventory with a credit and debits Cost of Goods Sold (or Inventory Shrinkage)."
  },
  {
    "id": 3184,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which of the following would appear as a current liability on a classified balance sheet?",
    "choices": [
      "Land held for future expansion",
      "Accumulated depreciation on delivery vehicles",
      "The portion of long-term debt due within the coming year",
      "Mortgage payable due over 20 years"
    ],
    "correctIndex": 2,
    "explanation": "Current liabilities are obligations due within one year, including the current portion of long-term debt. Long-dated mortgages and land are noncurrent items, and accumulated depreciation is a contra asset."
  },
  {
    "id": 3186,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company records a $900 utility bill received in December, to be paid in January. Under accrual accounting, this entry is an example of recording a(n):",
    "choices": [
      "Accrued expense",
      "Prepaid expense",
      "Deferred revenue",
      "Contra asset"
    ],
    "correctIndex": 0,
    "explanation": "An accrued expense is one incurred but not yet paid — the utility was used in December, so the expense and payable are recorded then, not when cash is paid."
  },
  {
    "id": 3187,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "In a T-account for Accounts Receivable, on which side are collections from customers recorded?",
    "choices": [
      "Neither side; collections go only to Cash",
      "The credit (right) side",
      "Both sides equally",
      "The debit (left) side"
    ],
    "correctIndex": 1,
    "explanation": "Accounts Receivable is an asset with a normal debit balance. Collections reduce the receivable, so they are credited."
  },
  {
    "id": 3188,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "Which statement accurately compares cash-basis accounting and accrual-basis accounting?",
    "choices": [
      "Accrual accounting records expenses when cash is actually paid out.",
      "Cash-basis accounting is required under GAAP for publicly traded companies.",
      "Accrual accounting matches revenues with the expenses that generated them.",
      "Cash-basis accounting records revenues when earned rather than when collected."
    ],
    "correctIndex": 2,
    "explanation": "Under accrual-basis accounting, revenues are recognized when earned and matched in the same period with the expenses incurred to generate them. Cash-basis accounting records activity when cash changes hands and is not permitted under GAAP for public companies."
  },
  {
    "id": 3189,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A firm’s net credit sales are $500,000 and average accounts receivable are $50,000. What is its accounts receivable turnover, and roughly what does it imply?",
    "choices": [
      "10 times; customers take about 10 days to pay",
      "5 times; customers take about 73 days to pay",
      "0.1 times; most sales are uncollectible",
      "10 times; customers take about 36–37 days to pay"
    ],
    "correctIndex": 3,
    "explanation": "Turnover = Net Credit Sales ÷ Average AR = $500,000 ÷ $50,000 = 10 times per year, meaning receivables convert to cash about every 365 ÷ 10 ≈ 36.5 days."
  },
  {
    "id": 3190,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Paying this month’s rent in cash has what effect on the expanded accounting equation?",
    "choices": [
      "Assets decrease and expenses increase, reducing owner’s equity",
      "Revenue decreases and assets increase",
      "Assets stay the same because cash becomes rent",
      "Liabilities increase and equity increases"
    ],
    "correctIndex": 0,
    "explanation": "Cash (an asset) falls while rent expense rises; expenses reduce owner’s equity, so both sides of the equation decrease equally and remain balanced."
  },
  {
    "id": 3191,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "easy",
    "prompt": "A well-written financial goal should be specific, measurable, achievable, relevant, and time-bound. These criteria form which planning framework?",
    "choices": [
      "The 80/20 principle",
      "SMART goals",
      "The Rule of 72",
      "The debt snowball method"
    ],
    "correctIndex": 1,
    "explanation": "SMART is the standard framework for goal setting: Specific, Measurable, Achievable, Relevant, and Time-bound objectives are far easier to plan and track."
  },
  {
    "id": 3192,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "On Elena’s paycheck, gross pay is $2,400 but her direct deposit is only $1,860. The difference is best explained by:",
    "choices": [
      "Her employer’s profit-sharing distribution",
      "Employer retirement matching contributions",
      "Payroll deductions such as taxes and insurance premiums",
      "Interest earned on her checking account"
    ],
    "correctIndex": 2,
    "explanation": "Net pay equals gross pay minus mandatory and voluntary deductions — federal and state income tax, FICA, health premiums, and similar withholdings."
  },
  {
    "id": 3193,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "FICA taxes withheld from most U.S. paychecks primarily fund which programs?",
    "choices": [
      "Public education and highways",
      "Federal income tax refunds",
      "Unemployment insurance and workers’ compensation",
      "Social Security and Medicare"
    ],
    "correctIndex": 3,
    "explanation": "The Federal Insurance Contributions Act tax funds Social Security retirement benefits and Medicare health coverage for older and disabled Americans."
  },
  {
    "id": 3194,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A taxpayer in the 22 percent marginal bracket can choose between a $1,000 tax credit or a $1,000 above-the-line deduction. Which saves more tax, and by how much?",
    "choices": [
      "The credit saves more — $1,000 versus $220",
      "They save identical amounts — $220 each",
      "The deduction saves more — $1,000 versus $220",
      "Neither affects tax owed unless itemizing"
    ],
    "correctIndex": 0,
    "explanation": "A credit reduces tax owed dollar-for-dollar ($1,000), while a $1,000 deduction only reduces taxable income, saving $1,000 × 22% = $220."
  },
  {
    "id": 3195,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A tax system in which higher income levels are taxed at progressively higher rates is called:",
    "choices": [
      "A regressive tax system",
      "A progressive tax system",
      "An excise-based system",
      "A proportional flat tax"
    ],
    "correctIndex": 1,
    "explanation": "Progressive taxation applies increasing rates as income rises, so higher earners pay a larger share of income in tax — the structure of the U.S. federal income tax."
  },
  {
    "id": 3197,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "How does a Roth retirement account differ from a traditional IRA?",
    "choices": [
      "Roth accounts may only hold bonds and savings deposits",
      "Roth contributions are deductible today and taxed at withdrawal",
      "Roth accounts have no contribution limits",
      "Roth contributions are taxed now, but qualified withdrawals are tax-free later"
    ],
    "correctIndex": 3,
    "explanation": "Roth accounts use after-tax dollars, so growth and qualified withdrawals are tax-free; traditional accounts defer tax until withdrawal."
  },
  {
    "id": 3198,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Jordan pays $1,200 per year for renters insurance with a $500 deductible. A fire destroys $6,500 of personal property. How much will the insurer pay?",
    "choices": [
      "$6,000",
      "$5,500",
      "$6,500",
      "$7,000"
    ],
    "correctIndex": 0,
    "explanation": "The insurer pays the loss minus the deductible: $6,500 − $500 = $6,000. Premiums already paid are the cost of coverage, not subtracted from claims."
  },
  {
    "id": 3199,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "easy",
    "prompt": "Which type of auto insurance pays for damage you cause to another person’s vehicle or property?",
    "choices": [
      "Comprehensive coverage",
      "Liability coverage",
      "Gap insurance",
      "Collision coverage"
    ],
    "correctIndex": 1,
    "explanation": "Liability coverage pays others when you are at fault. Collision covers your own car in accidents, comprehensive covers theft/weather damage, and gap insurance covers loan shortfalls."
  },
  {
    "id": 3200,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "Term life insurance differs from whole life insurance primarily because term life:",
    "choices": [
      "Guarantees coverage for the insured’s entire lifetime",
      "Covers medical expenses during hospitalization",
      "Provides pure death benefit protection for a set period at lower cost",
      "Builds cash value that the policyholder can borrow against"
    ],
    "correctIndex": 2,
    "explanation": "Term life covers a fixed period with no savings component, making it much cheaper; whole life lasts a lifetime and builds cash value but costs far more."
  },
  {
    "id": 3201,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "$2,000 is deposited in an account paying 5 percent simple interest. What will the balance be after 3 years?",
    "choices": [
      "$2,150.00",
      "$2,102.50",
      "$2,315.25",
      "$2,300.00"
    ],
    "correctIndex": 3,
    "explanation": "Simple interest = $2,000 × 0.05 × 3 = $300, so the balance is $2,300. Compounding would yield slightly more ($2,315.25), but simple interest earns nothing on interest."
  },
  {
    "id": 3202,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A health insurance plan has a $1,500 deductible and 20 percent coinsurance after that. Maya incurs $5,500 in covered medical bills. How much does she pay out of pocket (before premiums)?",
    "choices": [
      "$2,300",
      "$800",
      "$3,500",
      "$1,500"
    ],
    "correctIndex": 0,
    "explanation": "Maya pays the first $1,500 deductible, then 20 percent of the remaining $4,000 = $800, for a total of $2,300."
  },
  {
    "id": 3204,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "A friend asks you to co-sign a $15,000 loan. What is the most important financial consequence you should understand before agreeing?",
    "choices": [
      "Co-signing improves your credit score automatically",
      "Your liability is limited to half the loan balance",
      "You become legally responsible for the full debt if the borrower fails to pay",
      "You earn interest on the loan as a co-lender"
    ],
    "correctIndex": 2,
    "explanation": "A co-signer guarantees repayment — missed payments damage your credit and the lender can pursue you for the entire balance, not a partial share."
  },
  {
    "id": 3205,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Compared with purchasing a home, what is a primary advantage of renting?",
    "choices": [
      "Steady accumulation of long-term home equity",
      "Federal tax deductions for mortgage interest paid",
      "Protection against future local housing price increases",
      "Lower upfront cash requirements and greater mobility"
    ],
    "correctIndex": 3,
    "explanation": "Renting typically requires less upfront cash than a home down payment and closing costs, shifts major maintenance duties to the landlord, and allows easier relocation. Building equity, deducting mortgage interest, and locking in principal-and-interest payments are advantages of owning."
  },
  {
    "id": 3206,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Using the Rule of 72, approximately how many years will it take an investment earning 8 percent annually to double in value?",
    "choices": [
      "About 9 years",
      "About 16 years",
      "About 12 years",
      "About 8 years"
    ],
    "correctIndex": 0,
    "explanation": "Rule of 72: doubling time ≈ 72 ÷ annual return = 72 ÷ 8 = 9 years."
  },
  {
    "id": 3207,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Which personal finance document summarizes an individual's assets and liabilities at a specific point in time?",
    "choices": [
      "A monthly cash flow budget",
      "A personal net worth statement",
      "A personal income tax return",
      "A credit bureau summary report"
    ],
    "correctIndex": 1,
    "explanation": "A personal net worth statement (personal balance sheet) lists what a person owns (assets) minus what they owe (liabilities) to measure financial position on a given date. Budgets track planned cash flows over time, whereas tax returns and credit reports serve different purposes."
  },
  {
    "id": 3208,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Sam already paid $40 for a nonrefundable concert ticket, but he no longer wants to attend. Using sound economic reasoning, how should he make his decision?",
    "choices": [
      "Include the $40 cost so the original purchase feels justified",
      "Attend the concert to recover the initial $40 cash outlay",
      "Exclude the $40 sunk cost and evaluate tonight's marginal benefit",
      "Compare the $40 ticket price with last month's total budget"
    ],
    "correctIndex": 2,
    "explanation": "Because the $40 has already been spent and cannot be recovered, it is a sunk cost and should not drive the current decision. Rational decision-making weighs only the marginal benefits and opportunity costs of attending tonight."
  },
  {
    "id": 3209,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "easy",
    "prompt": "Which three national credit bureaus compile consumer credit reports in the United States?",
    "choices": [
      "Visa, Mastercard, and American Express",
      "FICO, FDIC, and FTC",
      "Wells Fargo, Chase, and Citibank",
      "Equifax, Experian, and TransUnion"
    ],
    "correctIndex": 3,
    "explanation": "Equifax, Experian, and TransUnion collect credit data and sell reports to lenders. FICO creates scoring models, while Visa/Mastercard are payment networks."
  },
  {
    "id": 3210,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A payday lender offers $400 for two weeks with a $60 fee. Expressed as an annualized rate, this borrowing cost is closest to:",
    "choices": [
      "390 percent APR",
      "60 percent APR",
      "15 percent APR",
      "195 percent APR"
    ],
    "correctIndex": 0,
    "explanation": "The fee is 15% for two weeks; annualized: 15% × (52 ÷ 2) = 390% APR — which is why payday loans are considered predatory."
  },
  {
    "id": 3211,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Why does a certificate of deposit (CD) typically pay a higher interest rate than a standard savings account?",
    "choices": [
      "Federal regulations mandate higher minimum yields on CDs",
      "Depositors commit funds for a fixed maturity period",
      "Account balances remain excluded from federal deposit insurance",
      "Banks invest CD balances directly into corporate equities"
    ],
    "correctIndex": 1,
    "explanation": "Because CD holders agree to leave funds on deposit for a set term and face penalties for early withdrawal, banks gain predictable funding to lend and offer higher yields in return. CDs at insured banks receive the same FDIC coverage as regular savings accounts."
  },
  {
    "id": 3212,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "easy",
    "prompt": "When a customer writes a check for more money than the available checking account balance, what is the most likely outcome?",
    "choices": [
      "An automatic deposit hold on future payroll checks",
      "A mandatory freeze on any linked credit cards",
      "An overdraft fee or a returned unpaid check",
      "A lower annual percentage yield on savings accounts"
    ],
    "correctIndex": 2,
    "explanation": "If a checking account lacks sufficient funds to cover a check and has no linked overdraft protection, the bank will either cover the shortfall and assess an overdraft fee or return the check unpaid with a nonsufficient funds (NSF) fee."
  },
  {
    "id": 3213,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Compared with traditional commercial banks, credit unions are distinctive because they:",
    "choices": [
      "Operate as for-profit institutions owned by public shareholders",
      "Issue corporate stock to raise capital from investors",
      "Restrict financial services exclusively to business lending accounts",
      "Operate as not-for-profit cooperatives owned by their members"
    ],
    "correctIndex": 3,
    "explanation": "Credit unions are member-owned, not-for-profit financial cooperatives whose members share a common bond, returning surpluses through lower loan rates and higher deposit yields. Commercial banks, by contrast, are for-profit corporations owned by stockholders."
  },
  {
    "id": 3214,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "medium",
    "prompt": "Which payment method guarantees the recipient that the bank itself has already set aside the funds?",
    "choices": [
      "A cashier’s check",
      "A personal check",
      "An ACH transfer initiated next week",
      "A postdated personal check"
    ],
    "correctIndex": 0,
    "explanation": "With a cashier’s check, the bank withdraws funds from the purchaser immediately and guarantees payment from its own account, unlike a personal check that can bounce."
  },
  {
    "id": 3215,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "How does an installment loan differ from a revolving credit account?",
    "choices": [
      "It allows repeated borrowing up to an approved credit limit.",
      "It provides a lump sum repaid in fixed scheduled payments.",
      "It varies minimum monthly payments based on current balance usage.",
      "It carries an open-ended term without a final maturity date."
    ],
    "correctIndex": 1,
    "explanation": "An installment loan provides a one-time lump sum that is repaid in fixed, scheduled payments over a set term. Revolving credit—such as a credit card—has an open-ended term and lets borrowers reuse available credit as balances are paid down."
  },
  {
    "id": 3216,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "With a fixed-rate mortgage, what happens to the borrower’s monthly principal-and-interest payment if market interest rates rise sharply after closing?",
    "choices": [
      "The borrower must refinance immediately at the new rate",
      "The payment falls because the loan is worth less",
      "The payment stays the same for the life of the loan",
      "The payment rises with the market rate"
    ],
    "correctIndex": 2,
    "explanation": "Fixed-rate loans lock the rate at origination, so payments are immune to later market swings — the key advantage over adjustable-rate mortgages."
  },
  {
    "id": 3217,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A lender evaluates a mortgage application using the debt-to-income ratio. A household earns $6,500 gross monthly and owes $1,950 in monthly debt payments. What is its DTI ratio?",
    "choices": [
      "About 15 percent",
      "About 45 percent",
      "About 65 percent",
      "About 30 percent"
    ],
    "correctIndex": 3,
    "explanation": "DTI = $1,950 ÷ $6,500 ≈ 30 percent. Most lenders prefer total DTI below roughly 36–43 percent."
  },
  {
    "id": 3218,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Refinancing a home loan makes financial sense primarily when:",
    "choices": [
      "Current market rates are significantly lower than the original loan rate",
      "Home values have fallen below the mortgage balance",
      "The homeowner wants to skip several monthly payments",
      "The lender raises fees without changing any terms"
    ],
    "correctIndex": 0,
    "explanation": "Refinancing replaces the old loan with a new one; it lowers costs only when the new rate or terms beat the old ones by enough to cover closing costs."
  },
  {
    "id": 3222,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Trevor has a FICO credit score of 580 when applying for an auto loan. Based on standard credit-scoring ranges, how will lenders most likely classify his application?",
    "choices": [
      "As subprime credit subject to higher rates or denial",
      "As unscorable credit requiring manual underwriting without credit history",
      "As prime credit qualifying for standard market interest rates",
      "As super-prime credit qualifying for the lowest promotional rates"
    ],
    "correctIndex": 0,
    "explanation": "A FICO score of 580 sits at the bottom of the fair range (580–669) and is widely treated by auto and mortgage lenders as subprime. As a result, Trevor is likely to face higher interest rates, stricter terms, or denial compared with prime borrowers (670+)."
  },
  {
    "id": 3223,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "easy",
    "prompt": "Endorsing the back of a check with “For deposit only” plus your account number creates which kind of endorsement?",
    "choices": [
      "A blank endorsement, payable to anyone holding it",
      "A restrictive endorsement, limiting how the check can be processed",
      "A special endorsement transferring it to a third party",
      "A qualified endorsement requiring notarization"
    ],
    "correctIndex": 1,
    "explanation": "“For deposit only” restricts the check to being deposited into the named account, protecting you if the check is lost or stolen after endorsement."
  },
  {
    "id": 3224,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Taking a cash advance on a credit card is usually expensive because issuers typically:",
    "choices": [
      "Report cash advances as income to the IRS",
      "Apply the same grace period as purchases but double the reward points",
      "Charge a transaction fee with interest accruing immediately and no grace period",
      "Waive all fees if the balance is repaid within a year"
    ],
    "correctIndex": 2,
    "explanation": "Cash advances carry upfront fees and start accruing interest immediately — there is no grace period, making them among the priciest ways to obtain cash."
  },
  {
    "id": 3226,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "easy",
    "prompt": "A debit card purchase differs from a credit card purchase because a debit card:",
    "choices": [
      "Draws funds immediately from your linked checking account",
      "Builds your credit score with every swipe regardless of usage",
      "Borrows money from the issuer that must be repaid next month",
      "Offers federally mandated purchase protections identical to credit cards"
    ],
    "correctIndex": 0,
    "explanation": "Debit cards spend your own deposited money instantly; credit cards borrow from the issuer. Debit transactions generally offer weaker dispute protections than credit."
  },
  {
    "id": 3227,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Adding a teenager as an authorized user on a parent’s long-standing, well-paid credit card will most likely:",
    "choices": [
      "Convert the account into a joint business account",
      "Help build the teen’s credit history through the account’s positive record",
      "Obligate the teen to repay the parent’s entire balance",
      "Freeze the parent’s credit score during the arrangement"
    ],
    "correctIndex": 1,
    "explanation": "Authorized users inherit the account’s payment history on their credit reports, a common way to establish credit — without legal responsibility for the debt."
  },
  {
    "id": 3229,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "Why do banks sometimes require a cosigner on a young adult’s first car loan?",
    "choices": [
      "To increase the interest rate the bank can legally charge",
      "To transfer the loan title into the cosigner’s name",
      "Because federal law prohibits lending to anyone under 25 alone",
      "To reduce the lender’s risk given the borrower’s thin credit history"
    ],
    "correctIndex": 3,
    "explanation": "A cosigner with strong credit guarantees repayment, offsetting the primary borrower’s lack of history and enabling approval or better pricing."
  },
  {
    "id": 3233,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Fund A charges a 0.05 percent annual expense ratio; Fund B holds similar assets but charges 1.10 percent. Over decades of investing, the most likely outcome is that:",
    "choices": [
      "Fees only matter during years when markets decline",
      "Fund B outperforms because higher fees buy better management",
      "Both funds produce identical ending balances because holdings match",
      "The fee difference compounds, leaving Fund A’s investor with substantially more money"
    ],
    "correctIndex": 3,
    "explanation": "Fees are deducted every year and compound against the investor. A one-percentage-point annual gap can consume tens of thousands of dollars over a long horizon."
  },
  {
    "id": 3234,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Dana invests $300 into the same mutual fund every month regardless of whether prices rise or fall. This disciplined approach is called:",
    "choices": [
      "Dollar-cost averaging",
      "Margin investing",
      "Lump-sum rebalancing",
      "Market timing"
    ],
    "correctIndex": 0,
    "explanation": "Dollar-cost averaging buys more shares when prices are low and fewer when high, smoothing the average purchase cost and removing emotion from timing decisions."
  },
  {
    "id": 3235,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A stock trades at $50 per share and earned $2.50 per share over the past year. Its price-to-earnings (P/E) ratio is:",
    "choices": [
      "25",
      "20",
      "12.5",
      "47.50"
    ],
    "correctIndex": 1,
    "explanation": "P/E = Price ÷ Earnings per Share = $50 ÷ $2.50 = 20, meaning investors pay $20 for each dollar of annual earnings."
  },
  {
    "id": 3236,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company sells shares to the public for the very first time through a regulated offering. This event is known as a(n):",
    "choices": [
      "Leveraged buyout",
      "Stock split",
      "Initial public offering (IPO)",
      "Secondary market repurchase"
    ],
    "correctIndex": 2,
    "explanation": "An IPO is a company’s first sale of stock to public investors, converting it from private to publicly traded ownership."
  },
  {
    "id": 3237,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Nathan bought stock at $40 per share and sold it a year later at $52, collecting $1 in dividends along the way. What was his total return per share?",
    "choices": [
      "$12, or 30 percent",
      "$1, or 2.5 percent",
      "$11, or 27.5 percent",
      "$13, or 32.5 percent"
    ],
    "correctIndex": 3,
    "explanation": "Total return combines price appreciation ($52 − $40 = $12) plus the $1 dividend for $13 per share, or $13 ÷ $40 = 32.5 percent."
  },
  {
    "id": 3238,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Municipal bonds are especially attractive to investors in high income tax brackets because their interest income is generally:",
    "choices": [
      "Exempt from federal income tax liability",
      "Taxed at lower capital gains rates",
      "Indexed automatically to annual inflation rates",
      "Deductible from annual payroll tax withholdings"
    ],
    "correctIndex": 0,
    "explanation": "Interest paid on municipal bonds issued by state and local governments is generally exempt from federal income tax, and often state tax for in-state residents. This tax-exempt feature gives high-bracket investors a stronger after-tax return than comparable taxable bonds."
  },
  {
    "id": 3240,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Moody’s, S&P Global, and Fitch are best known as organizations that:",
    "choices": [
      "Audit public company financial statements",
      "Insure investors against stock market losses",
      "Assign credit ratings to bond issuers and their debt",
      "Set the federal funds rate"
    ],
    "correctIndex": 2,
    "explanation": "These agencies rate the creditworthiness of bond issuers; lower ratings signal higher default risk and force issuers to pay higher interest."
  },
  {
    "id": 3241,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A corporate bond rated BB by Standard & Poor's, falling below investment grade, is classified as a",
    "choices": [
      "zero-coupon Treasury bond",
      "investment-grade municipal bond",
      "convertible blue-chip bond",
      "high-yield junk bond"
    ],
    "correctIndex": 3,
    "explanation": "Bonds rated BB or lower by Standard & Poor's fall below investment grade and carry higher default risk. Because of this elevated risk, issuers must offer higher interest rates, earning them the label high-yield or junk bonds."
  },
  {
    "id": 3242,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A stock’s beta is 1.6. If the overall market rises 10 percent, this stock would historically be expected to:",
    "choices": [
      "Rise about 16 percent",
      "Rise about 6 percent",
      "Remain unchanged",
      "Fall about 16 percent"
    ],
    "correctIndex": 0,
    "explanation": "Beta measures sensitivity to market moves: 1.6 × 10% = 16% expected move in the same direction. Betas above 1 indicate amplified volatility."
  },
  {
    "id": 3243,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A portfolio drifted to 85 percent stocks after a strong bull run versus a 60 percent target. Selling stocks to restore 60 percent is called:",
    "choices": [
      "Laddering",
      "Rebalancing",
      "Short selling",
      "Dollar-cost averaging"
    ],
    "correctIndex": 1,
    "explanation": "Rebalancing sells overweighted assets and buys underweighted ones, restoring target allocation and systematically taking profits from winners."
  },
  {
    "id": 3244,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "A young investor with decades until retirement should generally hold a MORE aggressive portfolio than a retiree because:",
    "choices": [
      "Younger investors legally face lower tax rates",
      "Aggressive portfolios eliminate volatility entirely",
      "A long time horizon allows recovery from short-term losses while pursuing growth",
      "Retirees are barred from owning stocks by regulation"
    ],
    "correctIndex": 2,
    "explanation": "Long horizons let investors ride out downturns and capture compounding growth, so higher equity allocations suit youth; retirees need stability and liquidity."
  },
  {
    "id": 3245,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Under U.S. federal tax law, profits realized from selling a capital asset held for more than one year are generally taxed at",
    "choices": [
      "short-term capital gains tax brackets",
      "standard ordinary earned income rates",
      "flat corporate dividend withholding rates",
      "preferential long-term capital gains rates"
    ],
    "correctIndex": 3,
    "explanation": "Under U.S. federal tax law, profits from selling a capital asset held longer than one year qualify as long-term capital gains. These gains are generally taxed at lower preferential rates than ordinary earned income or short-term gains."
  },
  {
    "id": 3246,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Before investing in a mutual fund, investors can review its objectives, fees, risks, and past performance in which document?",
    "choices": [
      "The prospectus",
      "The payroll register",
      "The FDIC disclosure form",
      "The certificate of incorporation"
    ],
    "correctIndex": 0,
    "explanation": "A fund’s prospectus is the required disclosure document describing strategy, fees, risks, and historical results."
  },
  {
    "id": 3247,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Placing an order to buy a stock only if it reaches $45 or less submits what type of order?",
    "choices": [
      "A margin call",
      "A limit order",
      "A market order",
      "A stop-loss order to sell"
    ],
    "correctIndex": 1,
    "explanation": "Limit orders execute only at the specified price or better, giving price control but no guarantee of execution; market orders fill immediately at prevailing prices."
  },
  {
    "id": 3248,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "hard",
    "prompt": "An investor sells borrowed shares of stock hoping to repurchase them at a lower price. If the stock's price surges unexpectedly, the investor faces",
    "choices": [
      "losses capped at initial proceeds",
      "losses limited to margin deposits",
      "theoretically unlimited potential capital losses",
      "penalties restricted to dividend payments"
    ],
    "correctIndex": 2,
    "explanation": "Short selling requires repurchasing borrowed shares to close the position, and a stock's price can rise without an upper bound. Consequently, a short seller faces theoretically unlimited loss exposure if the share price surges."
  },
  {
    "id": 3249,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Buying securities partly with money borrowed from a brokerage is called buying on:",
    "choices": [
      "Escrow",
      "Contango",
      "Speculation",
      "Margin"
    ],
    "correctIndex": 3,
    "explanation": "Margin borrowing amplifies both gains and losses, and falling values can trigger a margin call requiring immediate repayment or additional collateral."
  },
  {
    "id": 3250,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Inflation runs at 4 percent while a CD pays 3 percent annually. What is the investor’s approximate REAL return?",
    "choices": [
      "−1 percent",
      "+7 percent",
      "−4 percent",
      "+1 percent"
    ],
    "correctIndex": 0,
    "explanation": "Real return ≈ nominal return − inflation = 3% − 4% = −1 percent: purchasing power actually erodes despite positive nominal interest."
  },
  {
    "id": 3251,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company earns $200,000 in net income on $2,000,000 of sales. Its net profit margin is:",
    "choices": [
      "100 percent",
      "10 percent",
      "20 percent",
      "1 percent"
    ],
    "correctIndex": 1,
    "explanation": "Net profit margin = Net Income ÷ Net Sales = $200,000 ÷ $2,000,000 = 10 cents of profit per dollar of revenue."
  },
  {
    "id": 3252,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A firm has net income of $80,000 and total assets of $400,000. Its return on assets (ROA) is:",
    "choices": [
      "320 percent",
      "50 percent",
      "20 percent",
      "5 percent"
    ],
    "correctIndex": 2,
    "explanation": "ROA = Net Income ÷ Total Assets = $80,000 ÷ $400,000 = 20 percent, showing how efficiently assets generate profit."
  },
  {
    "id": 3253,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Return on equity (ROE) is calculated as net income divided by:",
    "choices": [
      "Total liabilities",
      "Total current assets",
      "Cost of goods sold",
      "Owner’s (shareholders’) equity"
    ],
    "correctIndex": 3,
    "explanation": "ROE measures the return generated on owners’ invested capital — net income ÷ average equity — and is a favorite gauge of management effectiveness."
  },
  {
    "id": 3254,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A company has total liabilities of $300,000 and owner’s equity of $150,000. Its debt-to-equity ratio is:",
    "choices": [
      "2 to 1",
      "3 to 1",
      "4.5 to 1",
      "0.5 to 1"
    ],
    "correctIndex": 0,
    "explanation": "Debt-to-equity = Liabilities ÷ Equity = $300,000 ÷ $150,000 = 2.0, meaning the firm uses two dollars of debt for every dollar of owner investment."
  },
  {
    "id": 3255,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "When evaluating a company's immediate liquidity, the quick ratio refines the current ratio by excluding which balance sheet item from its numerator?",
    "choices": [
      "Unrestricted cash equivalents",
      "Merchandise inventory balances",
      "Current accounts receivable",
      "Short-term marketable securities"
    ],
    "correctIndex": 1,
    "explanation": "The quick ratio (acid-test ratio) measures immediate liquidity using only the most liquid current assets—cash, marketable securities, and accounts receivable. Inventory is excluded because it typically takes longer to convert into cash without discounting."
  },
  {
    "id": 3256,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company reports cost of goods sold of $480,000 and average inventory of $120,000. Its inventory turnover is:",
    "choices": [
      "0.25 times per year",
      "600 times per year",
      "4 times per year",
      "48 times per year"
    ],
    "correctIndex": 2,
    "explanation": "Inventory turnover = COGS ÷ Average Inventory = $480,000 ÷ $120,000 = 4 times annually, meaning stock sells through roughly every 91 days."
  },
  {
    "id": 3257,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A wholesaler has $45,000 in cash, $12,000 in inventory, $8,000 in equipment and $39,000 in current liabilities. It has no other assets. What is its working capital?",
    "choices": [
      "$6,000",
      "$57,000",
      "$26,000",
      "$18,000"
    ],
    "correctIndex": 3,
    "explanation": "Cash and inventory total $57,000 in current assets. Subtract $39,000 in current liabilities. Equipment is a long-term asset."
  },
  {
    "id": 3258,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "A financial analyst expresses every line item on a company's income statement as a percentage of net sales. This technique is an example of",
    "choices": [
      "vertical common-size analysis",
      "consolidated statement reporting",
      "DuPont ratio decomposition",
      "horizontal trend analysis"
    ],
    "correctIndex": 0,
    "explanation": "Vertical analysis—also called common-size analysis—expresses each line item on a financial statement as a percentage of a single base figure, such as net sales on the income statement. This standardizes figures for easier comparison across periods or firms of different sizes."
  },
  {
    "id": 3259,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "Comparing this year’s sales to last year’s sales to spot growth trends is called:",
    "choices": [
      "Accrual adjustment",
      "Horizontal (trend) analysis",
      "Vertical analysis",
      "Segment reporting"
    ],
    "correctIndex": 1,
    "explanation": "Horizontal analysis examines changes across reporting periods — dollar or percentage differences over time — revealing growth or decline trends."
  },
  {
    "id": 3260,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Paying a cash dividend to shareholders affects the balance sheet by:",
    "choices": [
      "Leaving both sides unchanged because dividends are an expense",
      "Increasing assets and increasing equity",
      "Decreasing assets (cash) and decreasing retained earnings within equity",
      "Increasing liabilities and decreasing assets"
    ],
    "correctIndex": 2,
    "explanation": "Dividends are distributions, not expenses: they reduce cash and reduce retained earnings, shrinking the balance sheet equally on both sides."
  },
  {
    "id": 3261,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "For a corporation with both common and preferred stock outstanding, basic earnings per share (EPS) is calculated as",
    "choices": [
      "operating profit minus income taxes divided by ending common shares",
      "net income plus preferred dividends divided by average common shares",
      "net income minus common dividends divided by authorized common shares",
      "net income minus preferred dividends divided by average common shares"
    ],
    "correctIndex": 3,
    "explanation": "Basic earnings per share (EPS) measures the net earnings available to common stockholders per share. Preferred dividends are subtracted from net income because preferred shareholders have a senior claim before earnings are divided by weighted-average common shares outstanding."
  },
  {
    "id": 3262,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A company reports positive net income of $50,000 but its cash balance fell sharply during the year. The most plausible explanation is that:",
    "choices": [
      "Profits were tied up in receivables and inventory rather than collected as cash",
      "Cash decreases are prohibited when net income is positive",
      "The income statement is required to equal the cash balance",
      "Depreciation must be paid in cash immediately"
    ],
    "correctIndex": 0,
    "explanation": "Accrual income counts sales made on credit and inventory buildup; cash flow statements reveal money trapped in working capital even during profitable periods."
  },
  {
    "id": 3263,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "On a classified balance sheet, which pair correctly matches account to classification?",
    "choices": [
      "Goodwill — current asset; unearned revenue — long-term debt",
      "Prepaid insurance — current asset; wages payable — current liability",
      "Land — current asset; notes due in 90 days — equity",
      "Merchandise inventory — liability; mortgage payable — asset"
    ],
    "correctIndex": 1,
    "explanation": "Prepaid insurance is a short-term prepaid asset, and wages payable is an obligation due within a year — both current items."
  },
  {
    "id": 3264,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which item appears on the income statement but NOT on the balance sheet?",
    "choices": [
      "Accounts receivable",
      "Accumulated depreciation",
      "Sales returns and allowances",
      "Retained earnings"
    ],
    "correctIndex": 2,
    "explanation": "Sales returns and allowances is a temporary contra-revenue account closed each period; the other three are permanent accounts reported on the balance sheet."
  },
  {
    "id": 3265,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "easy",
    "prompt": "Which essential element of a legally enforceable contract requires a genuine meeting of the minds between the contracting parties?",
    "choices": [
      "Contractual capacity of the agreeing parties",
      "Valuable consideration exchanged between the parties",
      "Lawful purpose under state statutory law",
      "Mutual assent through offer and acceptance"
    ],
    "correctIndex": 3,
    "explanation": "Mutual assent—demonstrated by a valid offer and an unequivocal acceptance—establishes the genuine meeting of the minds required to form a binding contract. Consideration, capacity, and legality are separate essential elements of enforceability."
  },
  {
    "id": 3267,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "A business counterfeits a competitor’s trademarked packaging to confuse consumers. Beyond trademark infringement, this deception may also constitute:",
    "choices": [
      "A negotiable instrument violation",
      "Unfair competition under consumer protection laws",
      "A valid licensing arrangement",
      "Secured transaction financing"
    ],
    "correctIndex": 1,
    "explanation": "Passing off goods as another’s is unfair competition, actionable under trademark law and consumer protection statutes like the Lanham Act and FTC rules."
  },
  {
    "id": 3268,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "easy",
    "prompt": "Which business structure combines limited liability for all owners with pass-through taxation?",
    "choices": [
      "Sole proprietorship",
      "C corporation taxed at entity level",
      "Limited liability company (LLC)",
      "General partnership"
    ],
    "correctIndex": 2,
    "explanation": "An LLC shields members from personal liability while profits flow through to owners’ personal returns without entity-level tax — unlike C corporations."
  },
  {
    "id": 3269,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "In a limited partnership, the limited partners generally:",
    "choices": [
      "Are liable for all partnership debts equally with generals",
      "Must be corporations themselves by law",
      "Manage daily operations and bear unlimited liability",
      "Invest capital but do not manage, risking only their investment"
    ],
    "correctIndex": 3,
    "explanation": "Limited partners supply capital and share profits while avoiding personal liability — provided they stay out of management control."
  },
  {
    "id": 3270,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "hard",
    "prompt": "Before approving a commercial loan for a small corporation, a bank requires the majority owner to sign a personal guarantee. How does this requirement affect the owner's legal obligation?",
    "choices": [
      "The owner assumes personal liability if the corporation defaults.",
      "The owner transfers personal assets directly into corporate ownership.",
      "The owner converts the commercial loan into equity capital.",
      "The owner remains shielded from corporate loan default liability."
    ],
    "correctIndex": 0,
    "explanation": "Although a corporation normally shields shareholders from business debts, signing a personal guarantee waives that protection for the specific loan. If the corporation defaults, the lender can legally pursue the owner's personal assets for repayment."
  },
  {
    "id": 3271,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "A commercial lender obtains a security interest in a borrower's manufacturing equipment by filing a proper financing statement. This secured transaction is governed primarily by",
    "choices": [
      "Federal Reserve Board Regulation Z",
      "Uniform Commercial Code Article 9",
      "Securities Exchange Act of 1934",
      "Sherman Antitrust Act Section 2"
    ],
    "correctIndex": 1,
    "explanation": "Article 9 of the Uniform Commercial Code (UCC) governs secured transactions in personal property, including business equipment. Filing a financing statement perfects the lender's security interest and establishes priority over competing creditors."
  },
  {
    "id": 3272,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "Under the federal Truth in Lending Act, which standardized disclosures must lenders highlight to help consumers compare the true cost of credit across competing loan offers?",
    "choices": [
      "Borrower credit score and debt ratio",
      "Minimum monthly payment and late fee",
      "Annual percentage rate and finance charge",
      "Loan origination date and maturity schedule"
    ],
    "correctIndex": 2,
    "explanation": "The Truth in Lending Act (implemented through Regulation Z) requires standardized disclosure of the annual percentage rate (APR) and total finance charge. Highlighting these two figures enables borrowers to compare the true cost of credit across lenders."
  },
  {
    "id": 3273,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "hard",
    "prompt": "An investor receives confidential, nonpublic information about an upcoming merger and buys stock before the announcement. This is:",
    "choices": [
      "Permitted if the profit is donated to charity",
      "A margin violation handled only by the broker",
      "Legal insider trading, since executives may trade freely",
      "Illegal insider trading under securities law"
    ],
    "correctIndex": 3,
    "explanation": "Trading on material nonpublic information violates SEC insider trading rules — even for outsiders tipped with the information (“tippees”)."
  },
  {
    "id": 3274,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "easy",
    "prompt": "Which federal agency primarily enforces consumer protection in financial advertising and lending practices?",
    "choices": [
      "The Consumer Financial Protection Bureau (CFPB)",
      "The Federal Aviation Administration",
      "The National Labor Relations Board",
      "The Environmental Protection Agency"
    ],
    "correctIndex": 0,
    "explanation": "The CFPB supervises and enforces federal consumer financial laws covering mortgages, credit cards, debt collection, and deceptive financial marketing."
  },
  {
    "id": 3275,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "In commercial finance, how does a formal promissory note legally differ from an informal IOU?",
    "choices": [
      "It is a court-issued judgment for unpaid debt.",
      "It is a negotiable, unconditional promise to pay.",
      "It is a non-transferable receipt for cash deposits.",
      "It is an enforceable lien against real estate."
    ],
    "correctIndex": 1,
    "explanation": "Unlike an informal IOU, which merely acknowledges a debt, a promissory note is a formal negotiable instrument containing an unconditional written promise to pay a fixed sum of money. Because it is negotiable, the note can be transferred or sold to third parties."
  },
  {
    "id": 3276,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "easy",
    "prompt": "An economy operating at full employment can produce either 100 automobiles or 200 computers, or combinations in between. Which economic model illustrates this production trade-off?",
    "choices": [
      "aggregate demand curve",
      "short-run Phillips curve",
      "production possibilities curve",
      "Laffer tax curve"
    ],
    "correctIndex": 2,
    "explanation": "The production possibilities curve (PPC) illustrates the maximum combinations of two goods an economy can produce with fixed resources and technology. Moving along the curve demonstrates the opportunity cost of reallocating resources from one output to another."
  },
  {
    "id": 3277,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "easy",
    "prompt": "When the price of coffee rises sharply, consumers buy more tea instead. The increased demand for tea reflects which concept?",
    "choices": [
      "Price flooring",
      "Inferior accounting",
      "Complementary goods",
      "Substitute goods"
    ],
    "correctIndex": 3,
    "explanation": "Substitutes satisfy the same need; when one good’s price climbs, demand shifts toward its substitute — coffee and tea are classic examples."
  },
  {
    "id": 3278,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "Hot dogs and hot dog buns are complementary goods. If the retail price of hot dogs falls significantly, what happens in the market for hot dog buns?",
    "choices": [
      "Demand for buns shifts rightward as sales rise.",
      "Quantity demanded of buns falls along the curve.",
      "Supply of buns shifts leftward as costs rise.",
      "Demand for buns shifts leftward as buyers substitute."
    ],
    "correctIndex": 0,
    "explanation": "Complementary goods are consumed together, so a lower price for hot dogs increases the quantity of hot dogs purchased. That increased consumption boosts consumer demand for hot dog buns, shifting the bun demand curve rightward."
  },
  {
    "id": 3279,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "Gasoline demand barely changes when prices spike because commuters still need fuel. Economists would describe gasoline demand as:",
    "choices": [
      "Perfectly competitive",
      "Relatively inelastic",
      "Derived from fiscal policy",
      "Highly elastic"
    ],
    "correctIndex": 1,
    "explanation": "Inelastic demand means quantity responds weakly to price changes — typical for necessities with few short-run substitutes like gasoline."
  },
  {
    "id": 3280,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "A state government establishes a binding price floor for dairy milk above the current market equilibrium price. What is the predictable economic result?",
    "choices": [
      "Lower producer revenue because total quantity traded increases sharply",
      "A market shortage because quantity demanded exceeds quantity supplied",
      "A market surplus because quantity supplied exceeds quantity demanded",
      "Higher market equilibrium because demand shifts to match supply"
    ],
    "correctIndex": 2,
    "explanation": "A binding price floor set above the equilibrium price encourages producers to supply more while discouraging consumers from buying. Because quantity supplied exceeds quantity demanded at that floor, a persistent market surplus results."
  },
  {
    "id": 3281,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "Simultaneous high inflation AND stagnant economic growth with elevated unemployment is called:",
    "choices": [
      "Disinflation",
      "Hyperdeflation",
      "Reflation",
      "Stagflation"
    ],
    "correctIndex": 3,
    "explanation": "Stagflation combines stagnation (weak growth, high joblessness) with inflation, posing a policy dilemma since fighting one worsens the other."
  },
  {
    "id": 3283,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "When a national government uses expansionary fiscal policy to stimulate an economy during a recession, it typically implements",
    "choices": [
      "higher income tax rates and lower public spending",
      "increased government spending and targeted personal tax cuts",
      "higher federal reserve requirements and tighter credit limits",
      "open-market bond sales to reduce circulating money supply"
    ],
    "correctIndex": 1,
    "explanation": "Expansionary fiscal policy uses government spending increases, tax reductions, or both to stimulate aggregate demand during an economic downturn. Changes to reserve requirements and open-market operations are monetary policy tools managed by the central bank rather than fiscal policy."
  },
  {
    "id": 3284,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "A country can produce wheat more efficiently relative to other goods than its trading partners can. This country should specialize in wheat because of the principle of:",
    "choices": [
      "Purchasing power parity",
      "Crowding out",
      "Comparative advantage",
      "Absolute advantage"
    ],
    "correctIndex": 2,
    "explanation": "Comparative advantage — producing at the lowest opportunity cost — is the basis for mutually beneficial trade, even if a partner holds absolute advantage in everything."
  },
  {
    "id": 3285,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "When a nation imposes a protective tariff on imported steel, the policy will most directly",
    "choices": [
      "reduce domestic steel prices for industrial manufacturing buyers",
      "lower production costs for firms using imported steel",
      "increase foreign steel imports into the domestic market",
      "raise imported steel prices and domestic manufacturer costs"
    ],
    "correctIndex": 3,
    "explanation": "A tariff is a tax on imports that raises the landed price of foreign steel in the domestic market. While this shields domestic steelmakers from foreign price competition, it raises input costs for domestic industries that purchase steel."
  },
  {
    "id": 3286,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "easy",
    "prompt": "The Federal Reserve's three primary monetary policy tools are reserve requirements, the discount rate, and",
    "choices": [
      "open-market operations in government securities",
      "federal corporate income tax adjustments",
      "congressional fiscal budget spending bills",
      "federal minimum wage rate mandates"
    ],
    "correctIndex": 0,
    "explanation": "The Federal Reserve conducts monetary policy primarily through reserve requirements, the discount rate, and open-market operations—buying and selling U.S. government securities to adjust bank reserves and interest rates. Tax rates, budget bills, and minimum wages are legislative fiscal or labor policies."
  },
  {
    "id": 3287,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "According to the quantity theory of money, if a nation's money supply expands significantly faster than its real output of goods and services over the long run, the economy will likely experience",
    "choices": [
      "sustained price deflation as household cash savings accumulate",
      "general price inflation as spending outpaces available output",
      "stronger currency exchange rates alongside falling consumer prices",
      "proportional long-run growth in real gross domestic product"
    ],
    "correctIndex": 1,
    "explanation": "Under the quantity theory of money, when the money supply grows substantially faster than the economy's real output of goods and services, excess money chases limited production. Over the long run, this imbalance drives up the general price level, resulting in inflation."
  },
  {
    "id": 3288,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "Which business decision best illustrates the fundamental economic problem of scarcity?",
    "choices": [
      "A bakery raises its retail bread prices after seasonal demand surges.",
      "A bakery donates its unsold evening loaves to a community shelter.",
      "A bakery allocates limited capital to an oven over a van.",
      "A bakery hires additional temporary part-time staff for the holiday rush."
    ],
    "correctIndex": 2,
    "explanation": "Scarcity arises when limited resources force individuals or businesses to make trade-offs among competing wants. Choosing to spend scarce capital on an oven instead of a delivery van directly demonstrates scarcity and opportunity cost."
  },
  {
    "id": 3289,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company prepays $12,000 for one year of rent on July 1. At December 31, what adjusting entry is needed?",
    "choices": [
      "Debit Rent Expense $12,000; credit Prepaid Rent $12,000",
      "No adjustment is required until the lease renews",
      "Debit Prepaid Rent $6,000; credit Rent Expense $6,000",
      "Debit Rent Expense $6,000; credit Prepaid Rent $6,000"
    ],
    "correctIndex": 3,
    "explanation": "Six months have expired (July–December), so half the prepayment is now an expense: debit Rent Expense and reduce Prepaid Rent by $6,000."
  },
  {
    "id": 3290,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Under the percentage of sales method, a firm estimates 2 percent of $400,000 in credit sales will be uncollectible. The adjusting entry debits:",
    "choices": [
      "Bad Debt Expense for $8,000",
      "Allowance for Doubtful Accounts for $8,000",
      "Cash for $8,000",
      "Accounts Receivable for $8,000"
    ],
    "correctIndex": 0,
    "explanation": "Estimated uncollectibles ($400,000 × 2% = $8,000) are recorded as Bad Debt Expense, credited to the Allowance for Doubtful Accounts."
  },
  {
    "id": 3291,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A retailer’s merchandise inventory at cost is $90,000; its net sales are $150,000 and estimated gross profit rate is 40 percent. Using the gross profit method, estimated cost of goods sold is:",
    "choices": [
      "$110,000",
      "$90,000",
      "$60,000",
      "$100,000"
    ],
    "correctIndex": 1,
    "explanation": "If gross profit is 40 percent of sales, COGS must be 60 percent: $150,000 × 0.60 = $90,000. This method estimates inventory losses between physical counts."
  },
  {
    "id": 3292,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A retailer records a cash sale and the related inventory cost. In addition to Cash, which account does the retailer debit under a perpetual inventory system?",
    "choices": [
      "Accounts receivable",
      "Merchandise inventory",
      "Cost of goods sold",
      "Sales revenue"
    ],
    "correctIndex": 2,
    "explanation": "The retailer debits the cost of goods sold and credits inventory as the goods leave the store. The cash entry records the selling price."
  },
  {
    "id": 3293,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "Disability insurance primarily protects against which financial risk?",
    "choices": [
      "Damage to your home from natural disasters",
      "Medical bills from routine doctor visits",
      "Market losses in your investment portfolio",
      "Loss of income if illness or injury prevents you from working"
    ],
    "correctIndex": 3,
    "explanation": "Disability coverage replaces a portion of earnings when you cannot work — often considered more critical than life insurance for working-age adults, since income loss threatens everything."
  },
  {
    "id": 3294,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A car loan of $20,000 at 6 percent APR for 5 years has a monthly payment near $387. Roughly how much total interest will be paid over the loan’s life?",
    "choices": [
      "About $3,200",
      "About $1,200",
      "About $6,000",
      "About $600"
    ],
    "correctIndex": 0,
    "explanation": "Total paid ≈ $387 × 60 = $23,220, so interest ≈ $3,200 over the original $20,000 principal."
  },
  {
    "id": 3295,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which expense is typically the LARGEST category in most household budgets?",
    "choices": [
      "Pet care",
      "Housing",
      "Clothing",
      "Entertainment subscriptions"
    ],
    "correctIndex": 1,
    "explanation": "Housing usually consumes the biggest share of household spending — commonly 25–35 percent of income — which is why the 50/30/20 rule groups it under needs."
  },
  {
    "id": 3296,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "An adjustable-rate mortgage (ARM) with “5/1” terms means:",
    "choices": [
      "The rate adjusts every 5 months after a 1-year fixed period",
      "The loan matures in 51 months",
      "The rate is fixed for 5 years, then adjusts once per year",
      "The borrower pays 5 points and 1 percent origination fee"
    ],
    "correctIndex": 2,
    "explanation": "In a 5/1 ARM, the initial rate holds for five years; afterward it resets annually based on a market index plus a margin."
  },
  {
    "id": 3297,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A savings account advertises a 2 percent nominal annual interest rate (APR), compounded monthly. Which statement accurately describes the account's effective annual yield (APY)?",
    "choices": [
      "The effective yield equals exactly 2 percent each year.",
      "The effective yield falls slightly below 2 percent annually.",
      "The effective yield doubles because interest compounds twelve times.",
      "The effective yield slightly exceeds 2 percent from compounding."
    ],
    "correctIndex": 3,
    "explanation": "When a 2 percent nominal annual interest rate (APR) is compounded monthly, interest earned each month begins earning additional interest in subsequent months. As a result, the effective annual percentage yield (APY) slightly exceeds the stated 2 percent nominal rate."
  },
  {
    "id": 3298,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "easy",
    "prompt": "Mobile check deposit through a banking app works by:",
    "choices": [
      "Capturing images of the check’s front and back for electronic processing",
      "Mailing the physical check to the bank afterward",
      "Transferring funds directly from the check writer’s wallet app",
      "Converting the check into a cashier’s check instantly"
    ],
    "correctIndex": 0,
    "explanation": "Apps process photos of both check sides using remote deposit capture technology; banks may require writing “for mobile deposit only” and holding the check briefly."
  },
  {
    "id": 3299,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "An investor purchases a newly issued 5 percent coupon bond at par value and plans to hold it until maturity. If market interest rates subsequently rise to 7 percent, the investor will",
    "choices": [
      "forfeit part of the principal face value at maturity",
      "collect promised coupons and full face value at maturity",
      "receive higher coupon payments adjusted to new market rates",
      "receive lower annual coupon payments as market yields rise"
    ],
    "correctIndex": 1,
    "explanation": "Although rising market interest rates reduce a fixed-rate bond's secondary-market resale value, they do not alter the issuer's contractual obligation. An investor who holds the bond to maturity still collects every scheduled 5 percent coupon payment and the full par value at maturity."
  },
  {
    "id": 3300,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "In personal and corporate investing, a capital gain is best defined as the",
    "choices": [
      "cash dividend distributed from quarterly company earnings",
      "periodic interest paid on a corporate bond",
      "profit earned from selling an appreciated asset",
      "annual management fee charged by mutual funds"
    ],
    "correctIndex": 2,
    "explanation": "A capital gain occurs when an investor sells a capital asset, such as stock or real estate, for more than its original purchase price (cost basis). Periodic interest and dividends represent current investment income rather than capital appreciation."
  },
  {
    "id": 3301,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company’s gross profit is $90,000 on net sales of $300,000. Its gross margin percentage is:",
    "choices": [
      "33 percent",
      "270 percent",
      "70 percent",
      "30 percent"
    ],
    "correctIndex": 3,
    "explanation": "Gross margin = Gross Profit ÷ Net Sales = $90,000 ÷ $300,000 = 30 percent of every sales dollar remains after covering product costs."
  },
  {
    "id": 3302,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Two companies report identical net income. Company A’s income includes a large one-time gain on land sales; Company B’s comes entirely from operations. Which analytical conclusion is most defensible?",
    "choices": [
      "Company B’s earnings quality is higher because its profits are recurring and operational",
      "Both companies are equally healthy since net income matches",
      "Net income comparisons are meaningless under any circumstances",
      "Company A is stronger because asset sales signal growth"
    ],
    "correctIndex": 0,
    "explanation": "Earnings quality analysis favors sustainable operating income over one-time gains that will not repeat when forecasting future performance."
  },
  {
    "id": 3303,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "The statement of owner’s equity primarily explains changes in a business’s:",
    "choices": [
      "cash balances from operating activities",
      "owner’s capital across the accounting period",
      "merchandise inventory across the fiscal year",
      "total liabilities owed to external creditors"
    ],
    "correctIndex": 1,
    "explanation": "The statement of owner’s equity reconciles beginning and ending owner’s capital by accounting for additional investments, net income or loss, and owner withdrawals. Operating cash flows appear on the cash flow statement, while liabilities and inventory appear on the balance sheet."
  },
  {
    "id": 3304,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A firm’s current ratio is 3.0 while its quick ratio is only 0.8. What does this gap most likely indicate?",
    "choices": [
      "The firm has excessive cash reserves",
      "The firm holds almost no current assets",
      "A large share of current assets is tied up in slow-moving inventory",
      "Current liabilities were miscalculated on one ratio"
    ],
    "correctIndex": 2,
    "explanation": "A big spread between current and quick ratios signals heavy inventory reliance — liquidity looks fine on paper but depends on selling that stock."
  },
  {
    "id": 3305,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which activity section of the statement of cash flows would include the purchase of a new delivery truck?",
    "choices": [
      "Supplemental equity disclosures",
      "Operating activities",
      "Financing activities",
      "Investing activities"
    ],
    "correctIndex": 3,
    "explanation": "Purchases and sales of long-term assets like vehicles, buildings, and equipment fall under investing activities."
  },
  {
    "id": 3306,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "An investor wants predictable, regular income from her portfolio. Which investment best matches this objective?",
    "choices": [
      "High-grade corporate bonds paying regular interest",
      "Undeveloped land held for future appreciation",
      "Zero-coupon bonds maturing in twenty years",
      "Growth stocks reinvesting corporate profits"
    ],
    "correctIndex": 0,
    "explanation": "High-grade corporate bonds pay predictable, fixed interest on a regular schedule, providing steady income. Growth stocks, zero-coupon bonds, and undeveloped land rely on price appreciation or lump-sum maturity payouts rather than regular cash distributions."
  },
  {
    "id": 3307,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "An investor holds bonds maturing in 1, 3, 5, 7, and 10 years, reinvesting each as it matures into the longest rung. This strategy is called:",
    "choices": [
      "Margin averaging",
      "Bond laddering",
      "Barbell speculation",
      "Index tracking"
    ],
    "correctIndex": 1,
    "explanation": "Laddering staggers maturities to balance yield and liquidity, reducing interest-rate risk since only part of the portfolio reprices at any time."
  },
  {
    "id": 3308,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Why might an investor choose preferred stock over common stock?",
    "choices": [
      "Preferred shareholders select the company’s auditors",
      "Preferred shares guarantee unlimited capital appreciation",
      "Preferred shares pay fixed dividends with priority over common dividends",
      "Preferred shares offer greater voting power at shareholder meetings"
    ],
    "correctIndex": 2,
    "explanation": "Preferred stock behaves like a hybrid: fixed dividends paid before common dividends, but typically without voting rights and with limited growth upside."
  },
  {
    "id": 3311,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Debt snowball and debt avalanche are structured payoff strategies. How do they primarily differ?",
    "choices": [
      "Snowball targets oldest accounts; avalanche targets newest balances",
      "Snowball targets smallest balances; avalanche targets highest APRs",
      "Snowball targets highest APRs; avalanche targets smallest balances",
      "Snowball targets secured loans; avalanche targets unsecured debts"
    ],
    "correctIndex": 1,
    "explanation": "The debt snowball method pays off the smallest balances first to build psychological momentum, while the debt avalanche method targets debts with the highest annual percentage rates (APRs) first to minimize total interest paid."
  },
  {
    "id": 3312,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "A money market deposit account differs from a money market MUTUAL FUND because the deposit account:",
    "choices": [
      "Invests directly in foreign equities",
      "Guarantees returns tied to the S&P 500",
      "Is FDIC-insured and held at a bank",
      "Cannot ever earn interest"
    ],
    "correctIndex": 2,
    "explanation": "Bank money market accounts carry FDIC insurance; mutual fund versions invest in short-term securities and can lose value with no federal guarantee."
  },
  {
    "id": 3313,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "Which insurance principle explains why spreading many policyholders’ premiums covers the rare large losses of a few?",
    "choices": [
      "Adverse selection reversal",
      "Leverage",
      "Compounding",
      "Risk pooling"
    ],
    "correctIndex": 3,
    "explanation": "Insurance pools premiums from many to pay claims of the unlucky few — the law of large numbers makes losses predictable for the insurer."
  },
  {
    "id": 3314,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "At age 30, Riley can invest a lump sum. Using the Rule of 72 at an 8 percent average return, roughly how many doublings occur by age 66?",
    "choices": [
      "About 4 doublings",
      "About 6 doublings",
      "About 3 doublings",
      "About 9 doublings"
    ],
    "correctIndex": 0,
    "explanation": "Money doubles every 72 ÷ 8 = 9 years; over 36 years that allows 36 ÷ 9 = 4 doublings — turning $10,000 into roughly $160,000."
  },
  {
    "id": 3315,
    "clusterId": "finance",
    "category": "Human Resources Management",
    "difficulty": "easy",
    "prompt": "What does an employer-sponsored flexible spending account (FSA) allow participating employees to do?",
    "choices": [
      "Defer capital gains taxes on personal brokerage accounts",
      "Set aside pre-tax dollars for eligible healthcare expenses",
      "Invest payroll contributions in long-term mutual funds",
      "Withdraw retirement savings early without tax penalties"
    ],
    "correctIndex": 1,
    "explanation": "A flexible spending account (FSA) lets employees contribute pre-tax payroll dollars to pay for qualified medical or dependent-care expenses. Unlike an HSA or retirement account, FSA funds generally cannot be invested in mutual funds and are subject to plan rollover limits."
  },
  {
    "id": 3316,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A firm uses straight-line depreciation. Equipment costing $50,000 has a $5,000 salvage value and a 9-year life. What is its book value after 5 full years of use?",
    "choices": [
      "$22,500",
      "$27,500",
      "$25,000",
      "$20,000"
    ],
    "correctIndex": 2,
    "explanation": "Annual depreciation = ($50,000 − $5,000) ÷ 9 = $5,000. After 5 years, accumulated depreciation is $25,000, leaving book value of $50,000 − $25,000 = $25,000."
  },
  {
    "id": 3317,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A company borrows $20,000 from a bank, signing a one-year note. What is the immediate effect on the accounting equation?",
    "choices": [
      "Equity increases and liabilities decrease",
      "Assets stay level while liabilities rise",
      "Assets increase and equity increases by $20,000",
      "Assets increase and liabilities increase by $20,000"
    ],
    "correctIndex": 3,
    "explanation": "Cash (asset) rises $20,000 while Notes Payable (liability) rises $20,000 — both sides grow equally and the equation stays balanced."
  },
  {
    "id": 3318,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A merchandiser’s beginning inventory is $40,000, purchases total $130,000, purchase returns are $10,000, freight-in is $5,000, and ending inventory is $35,000. What is cost of goods sold?",
    "choices": [
      "$130,000",
      "$120,000",
      "$140,000",
      "$125,000"
    ],
    "correctIndex": 0,
    "explanation": "COGS = Beginning inventory + Net purchases + Freight-in − Ending inventory = $40,000 + ($130,000 − $10,000) + $5,000 − $35,000 = $130,000."
  },
  {
    "id": 3319,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Which of these errors will cause a trial balance to be out of balance?",
    "choices": [
      "Posting a debit to the wrong expense account",
      "Omitting the credit side of an entry entirely",
      "Recording a $500 receipt as only $50 in BOTH cash and revenue",
      "Journalizing a transaction twice with equal debits and credits"
    ],
    "correctIndex": 1,
    "explanation": "Only one-sided omissions break debit-credit equality. Wrong-account postings and duplicated balanced entries keep totals equal."
  },
  {
    "id": 3320,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "medium",
    "prompt": "A bank advertises a “fee-free” checking account while burying a $12 monthly maintenance charge in fine print. This practice most directly violates laws prohibiting:",
    "choices": [
      "horizontal antitrust price fixing",
      "unlawful insider securities trading",
      "unfair or deceptive trade practices",
      "improper collateral lien perfection"
    ],
    "correctIndex": 2,
    "explanation": "Advertising a service as fee-free while hiding mandatory charges in fine print misleads consumers and violates federal and state unfair or deceptive acts and practices (UDAP) laws. Antitrust, insider trading, and collateral perfection rules govern competition, securities markets, and secured lending."
  },
  {
    "id": 3321,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "easy",
    "prompt": "Which type of intellectual property is primarily protected under federal copyright law?",
    "choices": [
      "Confidential formulas and customer lists",
      "Distinctive brand names and logos",
      "New inventions and industrial processes",
      "Original creative works of authorship"
    ],
    "correctIndex": 3,
    "explanation": "Copyright law protects original works of authorship—such as books, music, artwork, and software—fixed in a tangible medium. Inventions are protected by patents, brand names and logos by trademarks, and confidential formulas by trade secret law."
  },
  {
    "id": 3322,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "During a prolonged recession, an out-of-work technician stops actively looking for a job after repeated rejections. How do official U-3 unemployment statistics classify her?",
    "choices": [
      "Exclude her from the official labor force",
      "Categorize her as frictionally between two jobs",
      "Include her as an actively unemployed worker",
      "Count her as an underemployed part-time worker"
    ],
    "correctIndex": 0,
    "explanation": "Individuals who want to work but have stopped actively searching for employment are classified as discouraged workers and excluded from the official labor force. Because they are not counted in the U-3 unemployment rate, discouraged workers can cause the measured unemployment rate to appear lower."
  },
  {
    "id": 3324,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Card A charges 18% APR with no annual fee, while Card B charges 14% APR with a $95 annual fee. Which cardholder benefits most from choosing Card B?",
    "choices": [
      "A cardholder making small, infrequent credit purchases",
      "A consumer paying the statement balance monthly",
      "A borrower carrying a large revolving balance",
      "A shopper using the card only for emergencies"
    ],
    "correctIndex": 2,
    "explanation": "Because the 4-percentage-point lower APR saves more than the $95 annual fee once average revolving balances exceed $2,375, a borrower carrying a large revolving balance saves money with Card B. Cardholders who pay in full monthly or spend very little avoid interest altogether and benefit more from Card A's zero annual fee."
  },
  {
    "id": 3326,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Under U.S. GAAP, interest paid on a corporate bank loan is classified in which section of the statement of cash flows?",
    "choices": [
      "Operating activities section",
      "Supplemental noncash schedule",
      "Investing activities section",
      "Financing activities section"
    ],
    "correctIndex": 0,
    "explanation": "Under U.S. GAAP, cash paid for interest on loans is classified under operating activities because interest expense affects net income, even though the loan principal itself appears under financing activities. Noncash schedules cover transactions like asset-for-stock exchanges that do not involve cash."
  },
  {
    "id": 3327,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "On an income statement, how does a merchandising business calculate net sales?",
    "choices": [
      "Gross sales minus reported cost of goods sold",
      "Gross sales minus returns, allowances, and discounts",
      "Gross sales plus accrued unearned customer deposits",
      "Gross sales minus total operating and tax expenses"
    ],
    "correctIndex": 1,
    "explanation": "Net sales equal gross sales revenue less contra-revenue accounts: sales returns, sales allowances, and sales discounts. Subtracting cost of goods sold yields gross profit rather than net sales."
  },
  {
    "id": 3328,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which adjusting entry applies to a situation where services were performed but not yet billed or recorded?",
    "choices": [
      "Debit Service Revenue; credit Accounts Receivable",
      "Debit Unearned Revenue; credit Cash",
      "Debit Accounts Receivable; credit Service Revenue",
      "No entry is permitted until an invoice exists"
    ],
    "correctIndex": 2,
    "explanation": "Accrued revenue must be recognized when earned under accrual accounting, so unbilled work creates a receivable and corresponding revenue."
  },
  {
    "id": 3329,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "During a severe downturn, a central bank lowers interest rates near zero, yet businesses decline to borrow and households hoard cash. Economists refer to this condition as:",
    "choices": [
      "automatic fiscal drag",
      "supply-side cost-push inflation",
      "monetary crowding out",
      "a liquidity trap"
    ],
    "correctIndex": 3,
    "explanation": "A liquidity trap occurs when nominal interest rates are near zero, making cash and short-term bonds nearly indistinguishable, so further monetary expansion fails to stimulate borrowing or spending. Cost-push inflation, fiscal drag, and crowding out describe supply shocks, rising tax burdens, and government-borrowing effects on private investment."
  },
  {
    "id": 3330,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "hard",
    "prompt": "A mortgage lender denies Maria’s loan application based on information in her credit report. Under the Fair Credit Reporting Act (FCRA), what is the lender legally required to do?",
    "choices": [
      "Provide an adverse action notice naming the bureau",
      "Freeze Maria’s credit files at major credit bureaus",
      "Obtain Maria’s written consent before disclosing her denial",
      "Offer a lower-interest loan within thirty calendar days"
    ],
    "correctIndex": 0,
    "explanation": "Under the Fair Credit Reporting Act (FCRA), a lender that denies credit based on a credit report must provide an adverse action notice identifying the credit reporting agency used and explaining the applicant's right to obtain a free copy of the report and dispute inaccuracies."
  },
  {
    "id": 3331,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "When building a personal monthly budget, which expense is classified as a want rather than a need?",
    "choices": [
      "Basic household groceries",
      "Premium streaming subscriptions",
      "Required auto insurance",
      "Prescribed medical treatments"
    ],
    "correctIndex": 1,
    "explanation": "Premium streaming subscriptions are discretionary entertainment expenses (wants) that can be cut or reduced without jeopardizing health, safety, or basic living. Basic groceries, required insurance coverage, and prescribed medications are essential household needs."
  },
  {
    "id": 3332,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "Two friends each save $200 monthly. Ava saves in an account earning 6 percent APY; Ben keeps cash in a shoebox. After 10 years, the biggest driver of their wealth gap is:",
    "choices": [
      "Inflation affecting only shoebox cash equally in both accounts",
      "Ben’s superior liquidity",
      "Compound growth on Ava’s deposits plus interest on interest",
      "Tax penalties applied exclusively to savings accounts"
    ],
    "correctIndex": 2,
    "explanation": "Ava’s balance compounds — contributions earn interest and that interest earns interest — producing roughly $32,800 versus Ben’s $24,000."
  },
  {
    "id": 3333,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "easy",
    "prompt": "In commercial and personal banking, how is an Automated Clearing House (ACH) transfer best described?",
    "choices": [
      "A decentralized payment verified on public blockchains",
      "A paper check cleared through regional couriers",
      "A real-time wire transfer between international banks",
      "An electronic bank-to-bank batch payment network"
    ],
    "correctIndex": 3,
    "explanation": "The Automated Clearing House (ACH) is an electronic network that processes batches of bank-to-bank transfers, such as direct deposit payroll and recurring bill payments. Unlike real-time wires or blockchain settlements, ACH transactions settle in scheduled batches between financial institutions."
  },
  {
    "id": 3335,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "hard",
    "prompt": "Company X has net income of $120,000, interest expense of $30,000, and taxes of $40,000. Its times-interest-earned (interest coverage) ratio is:",
    "choices": [
      "4 times",
      "6.33 times",
      "3 times",
      "1.71 times"
    ],
    "correctIndex": 1,
    "explanation": "Coverage = (Net Income + Interest + Taxes) ÷ Interest = ($120,000 + $30,000 + $40,000) ÷ $30,000 ≈ 6.33, showing earnings cover interest over six times."
  },
  {
    "id": 3336,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "A business’s bank statement shows $9,800 while its book balance is $9,700. Deposits in transit total $450, outstanding checks total $600, and the bank charged a $50 service fee not yet recorded by the company. What is the true adjusted cash balance?",
    "choices": [
      "$10,100",
      "$9,750",
      "$9,650",
      "$10,250"
    ],
    "correctIndex": 2,
    "explanation": "Bank side: $9,800 + $450 deposits in transit − $600 outstanding checks = $9,650. Book side: $9,700 − $50 service charge = $9,650 — both now reconcile."
  },
  {
    "id": 3337,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which factor most directly determines how much interest a borrower pays over the life of a fixed-rate loan?",
    "choices": [
      "The color of the loan paperwork",
      "The borrower’s favorite lender’s brand reputation",
      "Whether the loan was applied for online or in person",
      "Principal amount, interest rate, and length of the repayment term"
    ],
    "correctIndex": 3,
    "explanation": "Total interest grows with principal, rate, and time — longer terms lower monthly payments but dramatically raise lifetime interest cost."
  },
  {
    "id": 3338,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "A checking account pays 0.05 percent APY while inflation runs 3 percent annually. Keeping large idle balances there means:",
    "choices": [
      "Real purchasing power of those funds slowly erodes",
      "The account is exempt from inflation effects because it is FDIC-insured",
      "The balance automatically compounds above inflation",
      "Purchasing power rises as long as no withdrawals occur"
    ],
    "correctIndex": 0,
    "explanation": "FDIC insurance protects against bank failure, not inflation. Earning far less than inflation means real value shrinks — excess cash belongs in higher-yield options."
  },
  {
    "id": 3339,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "How is a publicly traded corporation’s market capitalization calculated?",
    "choices": [
      "Annual sales revenue minus operating expenses",
      "Outstanding shares multiplied by current share price",
      "Authorized shares multiplied by original par value",
      "Total corporate assets minus total liabilities"
    ],
    "correctIndex": 1,
    "explanation": "Market capitalization represents the total market value of a company's equity and is calculated by multiplying total shares outstanding by the current stock price. Assets minus liabilities yields book value, while par value and operating income measure legal stated capital and profitability."
  },
  {
    "id": 3340,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Repayment of a long-term loan’s principal appears in which cash flow section?",
    "choices": [
      "Disclosed only in footnotes",
      "Operating activities",
      "Financing activities",
      "Investing activities"
    ],
    "correctIndex": 2,
    "explanation": "Financing activities cover borrowing, principal repayments, dividends, and stock transactions with owners and creditors."
  },
  {
    "id": 3341,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "easy",
    "prompt": "During a single fiscal year, when does a national government experience a budget deficit?",
    "choices": [
      "When collected receipts equal total planned outlays",
      "When national debt declines over the year",
      "When tax revenues exceed total public spending",
      "When government spending exceeds collected tax revenues"
    ],
    "correctIndex": 3,
    "explanation": "A government budget deficit occurs when total expenditures exceed tax and other revenues during a specific fiscal period. When revenues exceed spending, the government runs a budget surplus, and when both are equal, the budget is balanced."
  },
  {
    "id": 3342,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "How does recording depreciation expense differ from recording most other operating expenses?",
    "choices": [
      "It allocates prior asset costs across useful periods",
      "It increases current liabilities on the balance sheet",
      "It applies directly to inventory held for resale",
      "It requires an immediate cash outflow each period"
    ],
    "correctIndex": 0,
    "explanation": "Depreciation is a noncash expense that systematically allocates the historical cost of a long-term tangible asset over its useful life. Unlike utilities or wages, recording depreciation reduces net income and asset book value without a current-period cash outflow."
  },
  {
    "id": 3344,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Which sequence reflects the commonly recommended priority order for personal financial goals?",
    "choices": [
      "Buy insurance for everything → invest everything remaining → borrow as needed",
      "Max retirement accounts → take payday loans for emergencies → save last",
      "Build small emergency fund → pay off high-interest debt → full emergency fund → retirement investing",
      "Invest in crypto → buy a house → build emergency fund → pay off credit cards"
    ],
    "correctIndex": 2,
    "explanation": "Standard advice: starter savings first, then eliminate high-interest debt (guaranteed “return”), then complete the emergency fund, then long-term investing."
  },
  {
    "id": 3346,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "medium",
    "prompt": "Under which market condition is reinvestment risk greatest for a fixed-income bondholder?",
    "choices": [
      "Market interest rates fall below the coupon rate",
      "Consumer price inflation rises sharply after issue",
      "Market interest rates rise above the coupon rate",
      "The bond issuer’s credit rating improves mid-term"
    ],
    "correctIndex": 0,
    "explanation": "Reinvestment risk occurs when prevailing interest rates decline, forcing bondholders to reinvest coupon payments or maturing principal at lower yields than the original bond offered. Rising interest rates instead create price risk by lowering the market value of existing bonds."
  },
  {
    "id": 3347,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "easy",
    "prompt": "Which users rely MOST directly on audited financial statements to decide whether to extend trade credit?",
    "choices": [
      "The company’s line-level employees scheduling shifts",
      "Suppliers and commercial lenders",
      "Customers buying retail merchandise",
      "Social media followers of the brand"
    ],
    "correctIndex": 1,
    "explanation": "Creditors and suppliers analyze statements — liquidity, leverage, coverage ratios — to judge repayment capacity before granting credit terms."
  },
  {
    "id": 3348,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "During a period of sustained price inflation, switching from FIFO to LIFO inventory accounting will most likely:",
    "choices": [
      "raise reported net income and ending inventory",
      "raise ending inventory and reduce tax expense",
      "lower reported net income and ending inventory",
      "reduce cost of goods sold and tax bills"
    ],
    "correctIndex": 2,
    "explanation": "When prices are rising, LIFO assigns the newest, highest inventory costs to cost of goods sold and leaves older, lower costs in ending inventory. Higher cost of goods sold reduces gross profit, reported net income, and income tax liability."
  },
  {
    "id": 3349,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "Minimum wage laws are an example of government intervention that creates:",
    "choices": [
      "A subsidy for employers",
      "A price ceiling in the labor market",
      "A pure market equilibrium wage",
      "A price floor in the labor market"
    ],
    "correctIndex": 3,
    "explanation": "A binding minimum wage sits above equilibrium wage, potentially creating surplus labor (unemployment) among low-skill workers — textbook price floor effects."
  },
  {
    "id": 3350,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "easy",
    "prompt": "A contract formed through one party’s fraudulent misrepresentation is generally:",
    "choices": [
      "Voidable by the deceived party, who may rescind and seek damages",
      "Automatically criminal in every instance",
      "Valid unless written below a certain dollar amount",
      "Fully enforceable because signatures exist"
    ],
    "correctIndex": 0,
    "explanation": "Fraud destroys genuine assent, letting the victim void the contract and pursue damages — though the defrauder cannot simply walk away."
  },
  {
    "id": 3351,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "easy",
    "prompt": "Which document directs how your assets pass at death and names an executor?",
    "choices": [
      "An insurance binder",
      "A will",
      "A paycheck stub",
      "A lease agreement"
    ],
    "correctIndex": 1,
    "explanation": "A will specifies asset distribution and appoints an executor; without one, state intestacy laws decide who inherits."
  },
  {
    "id": 3352,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "easy",
    "prompt": "When a customer links a savings account to a checking account for overdraft protection, how are checking shortfalls handled?",
    "choices": [
      "Originating a separate unsecured personal credit line",
      "Returning transactions unpaid with nonsufficient funds fees",
      "Transferring available funds from the linked savings",
      "Raising the customer’s daily debit card limit"
    ],
    "correctIndex": 2,
    "explanation": "Savings-linked overdraft protection automatically transfers available money from the customer's linked savings account to cover a checking shortfall, helping avoid nonsufficient funds (NSF) fees and declined transactions. Unsecured overdraft lines of credit are a separate product rather than a savings-linked transfer."
  },
  {
    "id": 3353,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "hard",
    "prompt": "An index fund returned 10 percent while its benchmark returned 10.2 percent. The gap most plausibly reflects:",
    "choices": [
      "Dividends being illegal inside index vehicles",
      "Guaranteed manager skill shortfall under securities law",
      "Benchmark fraud requiring SEC investigation",
      "The fund’s expense ratio and tracking error"
    ],
    "correctIndex": 3,
    "explanation": "Fees plus imperfect replication (tracking error) cause passive funds to lag their benchmarks slightly — exactly why low expense ratios matter."
  },
  {
    "id": 3354,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A retailer's inventory turnover falls from 6.0 to 3.5 while sales stay flat. What is management's primary financial concern?",
    "choices": [
      "Working capital tied up in slow-moving merchandise",
      "Slower collection of outstanding customer credit sales",
      "Declining gross profit margins on existing sales",
      "Insufficient inventory levels to fulfill customer orders"
    ],
    "correctIndex": 0,
    "explanation": "A declining inventory turnover ratio with flat sales means goods sit in stock longer before selling. This ties up working capital and increases the risk of obsolescence, storage costs, and price markdowns."
  },
  {
    "id": 3355,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "A $200 petty cash fund now contains $30 in cash and $170 in receipts for office expenses. Which debit should the bookkeeper record to replenish the fund?",
    "choices": [
      "Petty Cash for $200",
      "Various expense accounts for $170",
      "Accounts Payable for $170",
      "Cash Short and Over for $200"
    ],
    "correctIndex": 1,
    "explanation": "Debit the expense accounts listed on the receipts and credit Cash for $170. The $200 balance in the Petty Cash account stays the same."
  },
  {
    "id": 3356,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "hard",
    "prompt": "A new manufacturing technology doubles output per worker across an economy. Holding other factors constant, what is the most likely macroeconomic effect?",
    "choices": [
      "Inward contraction of the production possibilities curve",
      "Cost-push inflation from rising unit labor expenses",
      "Economic growth resulting from expanded productive capacity",
      "Reduced aggregate supply from declining labor efficiency"
    ],
    "correctIndex": 2,
    "explanation": "Higher output per worker reflects rising labor productivity, which expands the economy's productive capacity and shifts the production possibilities curve outward. Increased capacity supports long-term economic growth without driving up unit costs."
  },
  {
    "id": 3357,
    "clusterId": "finance",
    "category": "Business Law",
    "difficulty": "hard",
    "prompt": "After winning a court judgment, a creditor discovers the debtor has steady wages and real property but still refuses to pay. Which legal remedy may the creditor pursue?",
    "choices": [
      "Unilateral seizure of property without court writs",
      "Direct attachment of protected federal retirement benefits",
      "Full wage garnishment bypassing state exemption rules",
      "Court-ordered wage garnishment or recorded property liens"
    ],
    "correctIndex": 3,
    "explanation": "A judgment creditor may enforce collection through court-ordered remedies such as wage garnishment or a judgment lien on real property. Collection remains subject to statutory exemption limits and proper legal process rather than unilateral seizure."
  },
  {
    "id": 3359,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "Why do mortgage and auto lenders evaluate a borrower's debt-to-income (DTI) ratio alongside a credit score?",
    "choices": [
      "To review historical on-time payments on past loans",
      "To assess current capacity for additional monthly payments",
      "To evaluate borrower willingness to repay prior debts",
      "To calculate credit utilization on open revolving cards"
    ],
    "correctIndex": 1,
    "explanation": "A credit score summarizes past repayment behavior and credit utilization, whereas the debt-to-income (DTI) ratio compares monthly debt obligations to gross income. Lenders check DTI to evaluate a borrower's current capacity to absorb another monthly payment."
  },
  {
    "id": 3360,
    "clusterId": "finance",
    "category": "Economics",
    "difficulty": "medium",
    "prompt": "A local coffee shop raises prices by 10%, and its total revenue declines. Based on the total revenue test, demand for the coffee is:",
    "choices": [
      "Inelastic, because quantity demanded fell less than 10%",
      "Perfectly inelastic, because quantity demanded stayed the same",
      "Elastic, because quantity demanded fell more than 10%",
      "Unit elastic, because quantity demanded fell exactly 10%"
    ],
    "correctIndex": 2,
    "explanation": "Under the total revenue test, when a price increase causes total revenue to fall, the percentage drop in quantity demanded exceeds the percentage increase in price. This indicates that consumers are price-sensitive and demand is elastic."
  },
  {
    "id": 3501,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "easy",
    "prompt": "A new teller wants to learn a different way to balance a drawer. A coworker prefers the usual method. Since either works equally well, the coworker agrees to use the teller’s method. Which conflict style did the coworker use?",
    "choices": [
      "Accommodating",
      "Avoiding",
      "Competing",
      "Compromising"
    ],
    "correctIndex": 0,
    "explanation": "The coworker willingly yielded a preference. A compromise would require concessions from both people."
  },
  {
    "id": 3502,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "hard",
    "prompt": "Before meeting a client, a consultant decides to decline any offer below $850 because another project would pay that amount. What does the $850 represent in these negotiations?",
    "choices": [
      "Target price",
      "Opening offer",
      "Concession interval",
      "Reservation point"
    ],
    "correctIndex": 3,
    "explanation": "The reservation point is the least favorable deal the consultant will accept. The other project provides the basis for setting that limit."
  },
  {
    "id": 3503,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "medium",
    "prompt": "When a regional bank transitions from manual loan underwriting to an automated credit-scoring platform, senior loan officers express skepticism about model accuracy. To reduce resistance during the transition, what should the branch director do first?",
    "choices": [
      "Reassign skeptical officers to non-lending branch duties",
      "Involve senior officers in testing and validating outputs",
      "Publish executive memos outlining the cost-saving targets",
      "Mandate daily system quotas to accelerate staff adoption"
    ],
    "correctIndex": 1,
    "explanation": "In change management, participation and involvement—such as engaging skeptical stakeholders in pilot testing and validation—builds trust and ownership, whereas top-down mandates or reassignments tend to heighten resistance."
  },
  {
    "id": 3504,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "hard",
    "prompt": "Although she initially feels defensive when an upset client blames her for a broader market downturn, a wealth advisor pauses, regulates her frustration, and responds with a composed voice. Which emotional intelligence competency is she demonstrating?",
    "choices": [
      "Relationship management through conflict repair",
      "Self-awareness through accurate self-appraisal",
      "Self-management through emotional regulation",
      "Social awareness through empathetic listening"
    ],
    "correctIndex": 2,
    "explanation": "Pausing to control an immediate defensive impulse and maintain composure under pressure exemplifies self-management (emotional self-regulation), distinct from merely recognizing the emotion (self-awareness) or reading others' emotions (social awareness)."
  },
  {
    "id": 3505,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "medium",
    "prompt": "After a commercial lending associate discovers an error in a senior partner's debt-service coverage ratio calculation, the associate schedules a private meeting and says, 'I noticed a formula discrepancy on line 14 that changes the covenant cushion; could we review it together before the committee meets?' This communication style is best described as",
    "choices": [
      "diplomatic yet passive-aggressive.",
      "confrontational yet analytical.",
      "accommodating and deferential.",
      "assertive and solution-focused."
    ],
    "correctIndex": 3,
    "explanation": "Assertive communication addresses problems directly, respectfully, and constructively without attacking the other party (aggressive) or withholding critical information to avoid discomfort (passive)."
  },
  {
    "id": 3506,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "easy",
    "prompt": "During an initial estate-planning consultation, a client hesitates while discussing family business succession. The financial planner maintains eye contact, paraphrases the client's concern, and asks an open-ended follow-up question rather than immediately presenting product brochures. Which skill is the planner demonstrating?",
    "choices": [
      "Empathetic active listening",
      "Consultative cross-selling",
      "Directive client advising",
      "Analytical needs screening"
    ],
    "correctIndex": 0,
    "explanation": "Maintaining eye contact, paraphrasing concerns, and asking open-ended questions when a client hesitates demonstrates empathetic active listening, building trust before recommending financial solutions."
  },
  {
    "id": 3507,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "medium",
    "prompt": "When a municipal bond underwriting deal falls through due to sudden interest-rate shifts, an analyst reviews her pricing assumptions to identify ways to improve future sensitivity stress tests rather than blaming the sales desk. This response reflects",
    "choices": [
      "a defensive attribution bias.",
      "an internal locus of control.",
      "an avoidance coping strategy.",
      "an external locus of control."
    ],
    "correctIndex": 1,
    "explanation": "Focusing on controllable improvements—such as refining sensitivity stress tests—rather than blaming external forces or colleagues demonstrates an internal locus of control and personal accountability."
  },
  {
    "id": 3508,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "hard",
    "prompt": "A junior audit associate learns that a close friend in the corporate finance department mistakenly omitted a contingent liability from a draft quarterly filing. The friend asks the associate to wait until next quarter to mention it so his bonus is not delayed. To uphold workplace ethics, what should the associate do?",
    "choices": [
      "Advise the friend to adjust next quarter's reserve estimates",
      "Discuss the mistake informally with outside industry peers",
      "Report the discrepancy through established audit channels now",
      "Allow the one-quarter delay since the omission was accidental"
    ],
    "correctIndex": 2,
    "explanation": "Financial reporting integrity and audit objectivity require escalating material omissions promptly through proper internal channels regardless of personal ties or whether the mistake was unintentional; delaying reporting compromises compliance, and external disclosure violates confidentiality."
  },
  {
    "id": 3509,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "medium",
    "prompt": "During tax season, a CPA firm's senior tax manager notices rising error rates and irritability among staff working 70-hour weeks. Which proactive stress-management intervention addresses the root cause most effectively?",
    "choices": [
      "Offering overtime bonuses for weekend review shifts",
      "Replacing team check-ins with brief written updates",
      "Sending weekly memos encouraging personal resilience",
      "Rebalancing file workloads and enforcing rest breaks"
    ],
    "correctIndex": 3,
    "explanation": "Addressing organizational stressors at the source—by redistributing excessive workloads and ensuring recovery time—reduces burnout and error rates far more effectively than incentives or surface-level reminders."
  },
  {
    "id": 3510,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "hard",
    "prompt": "An investment director leading a cross-border merger team notices that colleagues from a high-context culture rarely voice objections during rapid-fire video calls, even when project timelines seem unrealistic. How should the director adapt team communication to gather candid risk feedback?",
    "choices": [
      "Solicit written pre-meeting input and hold smaller follow-ups",
      "Require each member to state immediate objections on the call",
      "Streamline calls so participants vote verbally on milestones",
      "Delegate risk sign-offs exclusively to senior local managers"
    ],
    "correctIndex": 0,
    "explanation": "Colleagues from high-context cultures often avoid public disagreement in large, fast-paced forums; collecting written input beforehand and following up in smaller settings creates psychological safety and surfaces candid risk feedback."
  },
  {
    "id": 3511,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "A recent finance graduate wants to build a career managing institutional equity portfolios and conducting security valuation for a mutual fund company. Which professional credential is most directly aligned with this career path?",
    "choices": [
      "Certified Management Accountant (CMA)",
      "Chartered Financial Analyst (CFA)",
      "Certified Public Accountant (CPA)",
      "Certified Financial Planner (CFP)"
    ],
    "correctIndex": 1,
    "explanation": "The Chartered Financial Analyst (CFA) designation centers on investment analysis, equity valuation, and institutional portfolio management, whereas CPA focuses on public accounting/auditing, CFP on personal wealth planning, and CMA on internal corporate accounting."
  },
  {
    "id": 3513,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "A college junior interested in corporate treasury schedules a 20-minute informational interview with an assistant treasurer at a manufacturing firm. Which action best fulfills the purpose of this meeting?",
    "choices": [
      "Bringing printed resumes to request an immediate internship",
      "Requesting salary benchmarks for entry-level treasury roles",
      "Pitching personal stock picks to demonstrate market fluency",
      "Asking insightful questions about daily liquidity workflows"
    ],
    "correctIndex": 3,
    "explanation": "An informational interview is meant for career research, learning about day-to-day industry operations, and building professional rapport—not pitching for a job or requesting compensation details."
  },
  {
    "id": 3514,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "hard",
    "prompt": "During a structured behavioral interview for a commercial credit analyst role, the interviewer asks, 'Tell me about a time you identified a financial risk others overlooked.' Which response strategy makes the candidate's answer strongest?",
    "choices": [
      "Detailing the specific context, steps taken, and quantified result",
      "Listing relevant finance coursework and technical software skills",
      "Explaining how senior managers typically escalate credit exceptions",
      "Summarizing general risk frameworks used across the banking sector"
    ],
    "correctIndex": 0,
    "explanation": "Behavioral interviews assess past performance using the STAR framework (Situation, Task, Action, Result); providing specific context, personal analytical steps, and a quantified outcome is far stronger than general theory or coursework lists."
  },
  {
    "id": 3515,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "easy",
    "prompt": "A junior financial planner sets a professional development goal: 'I will master retirement planning by reading more industry articles this year.' How should she revise this goal to make it measurable and time-bound?",
    "choices": [
      "Improve client presentation skills to boost annual referral rates",
      "Complete two continuing education modules each month through June",
      "Join a national financial planning association to expand contacts",
      "Study tax-advantaged retirement accounts whenever schedules allow"
    ],
    "correctIndex": 1,
    "explanation": "Specifying a concrete numeric target ('two continuing education modules each month') and a definite deadline ('through June') fulfills both the Measurable and Time-bound components of a SMART goal."
  },
  {
    "id": 3516,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "A supervisor gives a teller excellent marks for accuracy and sales based entirely on the teller’s punctuality. Which rating error occurred?",
    "choices": [
      "Halo effect",
      "Central tendency",
      "Recency bias",
      "Contrast effect"
    ],
    "correctIndex": 0,
    "explanation": "The supervisor let one favorable trait influence ratings for unrelated skills. Recency bias would give excessive weight to the latest events."
  },
  {
    "id": 3517,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "An analyst has several tasks at 9 a.m. Which one is important but does not require immediate attention?",
    "choices": [
      "Correct a past meeting’s seating chart",
      "Verify a large transfer due in fifteen minutes",
      "Review a major expansion proposal due next week",
      "Respond to a routine call forwarded by mistake"
    ],
    "correctIndex": 2,
    "explanation": "The expansion decision has significant consequences and time for planned work. The transfer has both high stakes and a near deadline."
  },
  {
    "id": 3518,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "easy",
    "prompt": "A departing advisor copies confidential client records to a personal drive to use at another firm. Which obligation is most directly at issue?",
    "choices": [
      "Protecting client information",
      "Documenting investment performance",
      "Reconciling account balances",
      "Maintaining accurate valuations"
    ],
    "correctIndex": 0,
    "explanation": "Client records belong in authorized systems. A change of employer does not give the advisor permission to transfer private information."
  },
  {
    "id": 3519,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "easy",
    "prompt": "A professional association changes its reporting standards. Which activity would best help an analyst apply the changes to current assignments?",
    "choices": [
      "Update the list of references on a résumé",
      "Compare job openings at competing firms",
      "Attend a workshop on the revised standards",
      "Read a profile of the association’s new chair"
    ],
    "correctIndex": 2,
    "explanation": "A workshop on the revisions can show how to apply them in practice. The other activities serve different career goals."
  },
  {
    "id": 3520,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "A director recommends an analyst for a high-profile assignment and speaks on the analyst’s behalf at a staffing meeting. What role is the director playing?",
    "choices": [
      "Sponsor",
      "Mediator",
      "Instructor",
      "Recruiter"
    ],
    "correctIndex": 0,
    "explanation": "A sponsor uses influence to advocate for another person’s advancement. Giving advice privately would be a mentoring activity."
  },
  {
    "id": 3521,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "medium",
    "prompt": "A member reports an error through a credit union’s app and then calls a branch. Which result best demonstrates that the credit union has integrated its service channels?",
    "choices": [
      "The branch offers the same lobby hours each day",
      "The app displays the branch’s telephone number",
      "The teller gives the member a new reference number",
      "The teller sees the open case and continues it"
    ],
    "correctIndex": 3,
    "explanation": "Shared case details let the teller continue the existing request without making the member repeat the problem."
  },
  {
    "id": 3522,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "medium",
    "prompt": "When a long-standing wealth management client calls upset about an unexpected wire-transfer fee, what should the client associate do first?",
    "choices": [
      "Listen attentively without interrupting the client",
      "Transfer the call to the branch operations manager",
      "Explain the bank's published fee schedule in detail",
      "Offer an immediate fee waiver to retain the account"
    ],
    "correctIndex": 0,
    "explanation": "In effective service recovery, the representative should first listen attentively without interrupting so the client feels heard and the full details of the issue are clear. Jumping straight to policy explanations, premature concessions, or escalation can escalate frustration before the problem is understood."
  },
  {
    "id": 3523,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "hard",
    "prompt": "During a quarterly portfolio review, a retired client expresses frustration because a bond fund declined in value after interest rates rose. How can the advisor best reinforce a positive client relationship while maintaining regulatory compliance?",
    "choices": [
      "Promise that the fund will recover its principal value within two quarters",
      "Acknowledge the concern and revisit the portfolio's original income objective",
      "Recommend liquidating all bond holdings immediately to prevent further loss",
      "Remind the client that signed disclosures warned about interest-rate risk"
    ],
    "correctIndex": 1,
    "explanation": "Empathizing with the client's concern and grounding the conversation in the portfolio's long-term income objective builds trust without making prohibited performance guarantees, giving reactive liquidation advice, or sounding defensive about signed disclosures."
  },
  {
    "id": 3524,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "medium",
    "prompt": "A commercial bank requires tellers to request two forms of identification for large non-routine cash withdrawals. When a regular customer objects to this delay, how should the teller interpret the bank's policy?",
    "choices": [
      "Focus exclusively on citing federal anti-money-laundering statutes",
      "Inform the customer that tellers have no authority over bank rules",
      "Explain that the procedure protects the customer's account security",
      "Waive the verification step once the customer displays frustration"
    ],
    "correctIndex": 2,
    "explanation": "When interpreting business policies to customers, effective representatives frame the requirement around how it protects or benefits the customer—here, safeguarding their account from unauthorized withdrawals—rather than hiding behind rules, quoting statutes defensively, or bypassing security controls."
  },
  {
    "id": 3525,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "easy",
    "prompt": "In a corporate finance department, why are accounts payable specialists encouraged to treat internal budget managers with the same responsiveness as external clients?",
    "choices": [
      "Internal managers determine external audit fees directly",
      "External vendors depend on internal staff for credit terms",
      "Internal teams pay interdepartmental fees for late reviews",
      "Strong internal service supports external client delivery"
    ],
    "correctIndex": 3,
    "explanation": "Internal colleagues are internal customers whose ability to serve external clients depends on timely, accurate support from finance and operations teams. Treating internal stakeholders with high responsiveness improves workflow accuracy and ultimately strengthens external client service."
  },
  {
    "id": 3528,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "hard",
    "prompt": "An insurance brokerage loses several high-value commercial clients to a competitor despite offering comparable policy premiums. Exit interviews reveal clients felt neglected between annual renewals. Which customer-retention initiative directly addresses this root cause?",
    "choices": [
      "Offering deeper introductory discounts to first-time commercial applicants",
      "Shortening the claims-processing window through automated underwriting",
      "Scheduling proactive mid-year coverage reviews as business needs evolve",
      "Requiring clients to complete quarterly feedback questionnaires online"
    ],
    "correctIndex": 2,
    "explanation": "Proactive mid-year coverage reviews directly address clients feeling neglected between annual renewals by demonstrating ongoing advisory value as exposures change. Discounts for new applicants, automated underwriting, and added surveys do not provide sustained relationship engagement for existing accounts."
  },
  {
    "id": 3529,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "medium",
    "prompt": "During an initial discovery meeting with prospective wealth-management clients, a financial planner paraphrases the couple's retirement goals before recommending any investments. What communication purpose does paraphrasing primarily serve?",
    "choices": [
      "Shortening the meeting by skipping detailed asset-allocation topics",
      "Documenting regulatory disclosures for the firm's compliance file",
      "Persuading the clients to accept higher portfolio risk tolerances",
      "Confirming accurate understanding of the clients' stated priorities"
    ],
    "correctIndex": 3,
    "explanation": "Paraphrasing is a core active-listening technique used to verify that the advisor accurately understood the clients' financial goals and concerns before formulating recommendations."
  },
  {
    "id": 3530,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "medium",
    "prompt": "A treasurer wants to show directors how a proposed agreement could make monthly payments more predictable. Which visual would best support that point?",
    "choices": [
      "A table listing dates of the original loan negotiations",
      "A chart comparing annual revenue across divisions",
      "A diagram of reporting relationships in the treasury office",
      "A chart comparing payments with and without the agreement"
    ],
    "correctIndex": 3,
    "explanation": "A side-by-side comparison shows how payments change over time under each alternative. Annual revenue does not show monthly payment variability."
  },
  {
    "id": 3531,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "medium",
    "prompt": "A consumer lender must send an adverse action email declining an applicant's personal loan request due to an elevated debt-to-income ratio. Which message structure best maintains professionalism and goodwill?",
    "choices": [
      "Placing full blame on automated credit-bureau algorithms in the opening line",
      "Stating the decision clearly, citing the objective reason, and noting next steps",
      "Opening with promotional credit-card offers before mentioning the loan denial",
      "Using vague phrasing about credit standards so the applicant avoids embarrassment"
    ],
    "correctIndex": 1,
    "explanation": "Professional adverse-action communication states the decision clearly and courteously, provides the objective financial reason, and offers constructive next steps for future qualification, avoiding vague language, blame-shifting, or insensitive cross-selling."
  },
  {
    "id": 3532,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "easy",
    "prompt": "When a commercial loan analyst sends an email summarizing a borrower's quarterly covenant compliance to senior credit officers, what should the subject line accomplish?",
    "choices": [
      "Prompt officers to reply immediately regardless of urgency",
      "Use broad, general wording to conceal confidential details",
      "Identify the borrower, topic, and reporting period concisely",
      "Include the entire balance sheet summary for quick reading"
    ],
    "correctIndex": 2,
    "explanation": "An effective business email subject line clearly and concisely states the key topic and context—such as borrower, subject, and period—so recipients can prioritize and locate the message quickly."
  },
  {
    "id": 3533,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "hard",
    "prompt": "During a cross-functional budget meeting, a financial analyst disagrees with a sales director's aggressive revenue forecast. Which response best demonstrates defending ideas objectively?",
    "choices": [
      "Insisting that finance projections always carry final authority",
      "Questioning whether the sales team understands basic margin analysis",
      "Deferring to the sales director to preserve departmental harmony",
      "Presenting historical conversion rates and seasonal variance metrics"
    ],
    "correctIndex": 3,
    "explanation": "Defending ideas objectively relies on verifiable facts, historical data, and analytical evidence rather than personal attacks, rank-pulling, or avoiding constructive disagreement."
  },
  {
    "id": 3534,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "medium",
    "prompt": "A branch manager notices that tellers frequently misunderstand new wire-verification procedures shared solely through a dense 12-page intranet memo. Which communication adjustment would best resolve this barrier?",
    "choices": [
      "Holding brief huddles with a concise step-by-step reference checklist",
      "Posting the complete regulatory statute next to each teller station",
      "Sending daily reminder emails linking back to the original intranet memo",
      "Requiring tellers to read the full policy manual during lunch breaks"
    ],
    "correctIndex": 0,
    "explanation": "When dense written communication creates comprehension barriers, switching to interactive briefing huddles paired with a concise job aid or checklist reinforces key steps and allows immediate clarification."
  },
  {
    "id": 3535,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "A regional bank stops originating subprime residential mortgages after internal stress tests show unacceptable default exposure during economic downturns. Which risk-management strategy is the bank using?",
    "choices": [
      "Risk reduction",
      "Risk avoidance",
      "Risk retention",
      "Risk transfer"
    ],
    "correctIndex": 1,
    "explanation": "Completely exiting or refusing to engage in an activity that generates unacceptable exposure—such as discontinuing subprime mortgage origination—is risk avoidance."
  },
  {
    "id": 3536,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "An exporter expecting a 2-million-euro payment in 90 days enters into a forward foreign-exchange contract to lock in a guaranteed U.S. dollar conversion rate. What risk-management action does this contract represent?",
    "choices": [
      "Withdrawing from foreign markets to eliminate exposure",
      "Self-insuring against domestic interest-rate volatility",
      "Transferring currency-fluctuation risk to a counterparty",
      "Accepting unhedged exchange losses as an operating expense"
    ],
    "correctIndex": 2,
    "explanation": "A forward foreign-exchange contract locks in a future conversion rate and transfers the risk of adverse currency fluctuations to the financial counterparty providing the hedge."
  },
  {
    "id": 3537,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "hard",
    "prompt": "An investment portfolio manager combines domestic technology stocks with international consumer-staples equities and Treasury bonds to lower overall portfolio volatility. Which type of risk is primarily reduced through this diversification?",
    "choices": [
      "Purchasing-power risk driven by high inflation",
      "Systematic risk affecting the broader market",
      "Interest-rate risk impacting government bonds",
      "Unsystematic risk tied to individual issuers"
    ],
    "correctIndex": 3,
    "explanation": "Diversifying across industries, geographies, and asset classes reduces unsystematic (idiosyncratic) risk tied to individual firms or sectors, whereas broad systematic market risk cannot be eliminated through diversification alone."
  },
  {
    "id": 3538,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "hard",
    "prompt": "To prevent unauthorized wire disbursements, a corporate treasury department requires one employee to initiate payments and a second officer to verify and release them. Which internal control principle does this policy enforce?",
    "choices": [
      "Segregation of duties to reduce fraud risk",
      "Risk retention through self-funded reserves",
      "Disaster recovery for payment infrastructure",
      "Risk transfer via commercial fidelity bonds"
    ],
    "correctIndex": 0,
    "explanation": "Requiring separate individuals to initiate and approve wire transfers enforces segregation of duties, a foundational internal control that reduces the risk of unauthorized transactions and internal fraud."
  },
  {
    "id": 3539,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "How does an insurer's inclusion of a higher deductible in a commercial property policy affect both risk sharing and policyholder behavior?",
    "choices": [
      "It transfers all catastrophic losses to the insurer without exclusions",
      "It shifts minor losses to the insured and discourages careless claims",
      "It eliminates moral hazard by guaranteeing full replacement-cost payouts",
      "It converts speculative market risks into insurable pure property risks"
    ],
    "correctIndex": 1,
    "explanation": "A higher deductible increases the policyholder's risk retention for smaller losses, which encourages greater loss-prevention care (mitigating moral hazard) and reduces frequent small claims."
  },
  {
    "id": 3540,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "hard",
    "prompt": "During an enterprise risk assessment, a fintech lender maps potential threats on a matrix plotting likelihood against financial impact. Where should management prioritize the most intensive preventive controls?",
    "choices": [
      "Low-likelihood, high-impact risks covered by excess cash",
      "Low-likelihood, low-impact risks that occur infrequently",
      "High-likelihood, high-impact risks threatening solvency",
      "High-likelihood, low-impact risks easily absorbed by fees"
    ],
    "correctIndex": 2,
    "explanation": "On an enterprise risk matrix, high-likelihood, high-impact threats pose the greatest immediate danger to financial stability and solvency, requiring top priority for intensive preventive controls or risk avoidance."
  },
  {
    "id": 3541,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "easy",
    "prompt": "Which financial scenario illustrates a speculative risk rather than a pure risk?",
    "choices": [
      "A credit union experiencing losses from employee check fraud",
      "A brokerage server crashing after an unexpected power surge",
      "A bank branch sustaining flood damage during a severe hurricane",
      "A mutual fund investing capital in emerging-market equities"
    ],
    "correctIndex": 3,
    "explanation": "Speculative risk involves the possibility of either financial gain or financial loss, as in equity investing. Floods, equipment outages, and employee fraud are pure risks because they offer only the possibility of loss or no loss."
  },
  {
    "id": 3542,
    "clusterId": "finance",
    "category": "Risk Management",
    "difficulty": "medium",
    "prompt": "A community bank maintains a secondary off-site data center with real-time ledger replication and conducts annual failover simulations. What type of risk-management plan do these measures support?",
    "choices": [
      "Business continuity and recovery",
      "Speculative asset diversification",
      "Customer-acquisition compliance",
      "Underwriting-margin optimization"
    ],
    "correctIndex": 0,
    "explanation": "Off-site real-time data replication and regular failover testing are core components of business continuity and disaster recovery planning, ensuring critical banking operations can continue or resume rapidly after a disruption."
  },
  {
    "id": 3601,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "medium",
    "prompt": "An analyst sorts a spreadsheet of customer accounts by balance. Afterward, several names appear beside the wrong balances. What most likely happened?",
    "choices": [
      "The analyst applied a filter to the account list",
      "The analyst sorted just the balance column",
      "The analyst sorted balances in descending order",
      "The analyst froze the row of column headings"
    ],
    "correctIndex": 1,
    "explanation": "Sorting one column independently breaks the connection between fields in each row. Sorting the entire table preserves those connections."
  },
  {
    "id": 3602,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "easy",
    "prompt": "A credit union wants each member to appear only once in a report, even if the member has several accounts. Which field should identify duplicate members?",
    "choices": [
      "Account number",
      "Member number",
      "Postal code",
      "Last name"
    ],
    "correctIndex": 1,
    "explanation": "One member number links all accounts held by that member. Account numbers differ, and names and postal codes may be shared."
  },
  {
    "id": 3603,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "hard",
    "prompt": "An analyst combines a table containing one row per loan with a table containing one row per payment. Total original loan balances triple. What should the analyst check first?",
    "choices": [
      "Whether the report displays amounts in whole dollars",
      "Whether the payment dates appear in chronological order",
      "Whether the loan numbers include leading zeros",
      "Whether each payment repeats the original loan balance"
    ],
    "correctIndex": 3,
    "explanation": "A loan with three payments can appear three times after the join. Total the balances once per loan before combining the results."
  },
  {
    "id": 3604,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "medium",
    "prompt": "An analyst copies the formula =B4*$F$2 down one row. B4 contains sales and F2 contains the commission rate. Which formula appears in the next row?",
    "choices": [
      "=B4*$F$2",
      "=B4*$F$3",
      "=B5*$F$2",
      "=B5*$F$3"
    ],
    "correctIndex": 2,
    "explanation": "The relative reference shifts to B5. The dollar signs lock both the column and row of the rate in F2."
  },
  {
    "id": 3605,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "medium",
    "prompt": "A manager needs a report listing only invoices more than 30 days overdue with an unpaid balance. Which condition should the report use?",
    "choices": [
      "Days overdue ≥ 30 OR balance = 0",
      "Days overdue > 30 AND balance > 0",
      "Days overdue ≥ 30 AND balance ≥ 0",
      "Days overdue > 30 OR balance > 0"
    ],
    "correctIndex": 1,
    "explanation": "Both tests must be true. An OR condition also includes unpaid invoices that have just come due, and exactly 30 days fails the first test."
  },
  {
    "id": 3606,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "easy",
    "prompt": "One branch enters dates as day/month/year and another uses month/day/year. What would best prevent ambiguous entries when the branches share records?",
    "choices": [
      "Arrange all entries by the month of receipt",
      "Increase the width of the date column",
      "Use a date picker with a common storage format",
      "Require a supervisor to initial each entry"
    ],
    "correctIndex": 2,
    "explanation": "A shared input standard removes ambiguity at the source. Sorting cannot reliably repair a date the system has already misread."
  },
  {
    "id": 3607,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "medium",
    "prompt": "A controller wants to see who changed a vendor’s mailing address and when. Which record should the controller request?",
    "choices": [
      "The vendor file’s audit trail",
      "The current vendor directory",
      "The monthly disbursement total",
      "The purchase order register"
    ],
    "correctIndex": 0,
    "explanation": "An audit trail links each edit to a user and a time. The directory shows the current value but may omit earlier versions."
  },
  {
    "id": 3608,
    "clusterId": "finance",
    "category": "Entrepreneurship",
    "difficulty": "medium",
    "prompt": "A bookkeeper thinks local contractors would pay for help tracking unpaid invoices. Which result offers the strongest evidence of demand before the bookkeeper leases office space?",
    "choices": [
      "Eight contractors agree to a follow-up call",
      "Ten contractors describe late payments",
      "Twelve contractors request a price list",
      "Five contractors pay for a month-long trial"
    ],
    "correctIndex": 3,
    "explanation": "A paid trial tests willingness to buy at an actual price. Complaints and inquiries establish interest without establishing sales."
  },
  {
    "id": 3609,
    "clusterId": "finance",
    "category": "Entrepreneurship",
    "difficulty": "easy",
    "prompt": "A credit analyst leaves a bank to start a service that verifies invoices for small suppliers. Which risk does the analyst now bear as the owner?",
    "choices": [
      "Revenue may fall short of operating costs",
      "A supervisor may revise sales quotas",
      "The bank may change its promotion criteria",
      "A department head may rotate assignments"
    ],
    "correctIndex": 0,
    "explanation": "An owner bears the venture’s operating shortfall. The other decisions belong to the analyst’s former employer."
  },
  {
    "id": 3610,
    "clusterId": "finance",
    "category": "Human Resources Management",
    "difficulty": "medium",
    "prompt": "A bank needs employees who can resolve account discrepancies. Which selection method would provide the most direct evidence of that ability?",
    "choices": [
      "A reconciliation exercise with fictional records",
      "A reference check confirming dates of employment",
      "An interview about long-term career goals",
      "A questionnaire on preferred work schedules"
    ],
    "correctIndex": 0,
    "explanation": "A work sample asks applicants to perform the task the bank needs. A reference confirming dates establishes experience but does not show how accurately someone works."
  },
  {
    "id": 3611,
    "clusterId": "finance",
    "category": "Human Resources Management",
    "difficulty": "easy",
    "prompt": "A credit union assigns a veteran teller to demonstrate closing procedures and observe a new teller performing them. Which training method is this?",
    "choices": [
      "On-the-job instruction",
      "A case discussion",
      "Job rotation",
      "Classroom orientation"
    ],
    "correctIndex": 0,
    "explanation": "The new employee practices an actual duty with coaching at the workstation. Rotation would involve moving among different assignments."
  },
  {
    "id": 3612,
    "clusterId": "finance",
    "category": "Marketing",
    "difficulty": "easy",
    "prompt": "A bank learns that food truck operators need to deposit receipts after branch hours. It adds a night deposit service. Which approach guided the decision?",
    "choices": [
      "Marketing concept",
      "Cost leadership",
      "Production orientation",
      "Selling orientation"
    ],
    "correctIndex": 0,
    "explanation": "The bank began with a customer need and adapted the service to meet it. A selling orientation would focus on persuading customers to use an existing service."
  },
  {
    "id": 3613,
    "clusterId": "finance",
    "category": "Marketing",
    "difficulty": "medium",
    "prompt": "A payroll firm designs one service for restaurants with tipped employees and another for manufacturers with shift premiums. How has it divided its business market?",
    "choices": [
      "By purchase frequency",
      "By company size",
      "By industry",
      "By geographic region"
    ],
    "correctIndex": 2,
    "explanation": "The firms differ by line of business. The example gives no information about their location, size or purchasing schedule."
  },
  {
    "id": 3614,
    "clusterId": "finance",
    "category": "Strategic Management",
    "difficulty": "medium",
    "prompt": "A lender wants to expand into a county where it has no branches. In a SWOT analysis, how should it classify a competing bank’s decision to close its only local branch?",
    "choices": [
      "Opportunity",
      "Weakness",
      "Strength",
      "Threat"
    ],
    "correctIndex": 0,
    "explanation": "The closure is an external change that may make entry easier. A strength would be a resource or capability the lender already controls."
  },
  {
    "id": 3615,
    "clusterId": "finance",
    "category": "Strategic Management",
    "difficulty": "hard",
    "prompt": "A credit union plans to retain more members. Which measure would best show whether that strategy worked over the year?",
    "choices": [
      "Average number of accounts opened each month",
      "Number of applications approved during the year",
      "Share of January members still active in December",
      "Percentage increase in total account balances"
    ],
    "correctIndex": 2,
    "explanation": "Track the same starting group through the year. New members can raise overall balances and account counts even while existing members leave."
  },
  {
    "id": 3616,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "An auditor’s sibling manages purchasing at a client company. Before accepting an assignment to review that department, what should the auditor do?",
    "choices": [
      "Review a larger sample of purchase orders",
      "Disclose the relationship to the engagement leader",
      "Limit the review to high-value purchases",
      "Ask the sibling to select a second reviewer"
    ],
    "correctIndex": 1,
    "explanation": "The relationship may impair independence. The engagement leader needs to evaluate the conflict before assigning the work. A larger sample leaves the conflict in place."
  },
  {
    "id": 3617,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "easy",
    "prompt": "A student wants to learn how a commercial loan officer spends a typical workday. Which request is most appropriate for an informational interview?",
    "choices": [
      "Could you recommend me for your next open position?",
      "Would you send me a copy of your most recent loan application?",
      "Could you walk me through a recent day using a fictional client?",
      "Would you review my application for a student loan?"
    ],
    "correctIndex": 2,
    "explanation": "An informational interview explores the work itself. A fictional example lets the officer explain the role while protecting client details."
  },
  {
    "id": 3618,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "hard",
    "prompt": "A firm reports sales of $400,000 before a $20,000 return. A report shows commissions of $19,000 as 4.75% of sales. The policy pays 5% of net sales. What explains the apparent discrepancy?",
    "choices": [
      "The payroll system omitted the return",
      "The report divides gross sales by commissions",
      "The firm paid commission on the return twice",
      "The report divides commission by gross sales"
    ],
    "correctIndex": 3,
    "explanation": "Net sales are $380,000, and 5% is $19,000. The report uses $400,000 as its denominator, making the same payment look like 4.75%."
  },
  {
    "id": 3619,
    "clusterId": "finance",
    "category": "Financial Analysis",
    "difficulty": "hard",
    "prompt": "A firm sells $75,000 on account in March and $90,000 in April. It collects 40% in the sale month and the rest the following month. What are April collections from these sales?",
    "choices": [
      "$84,000",
      "$66,000",
      "$90,000",
      "$81,000"
    ],
    "correctIndex": 3,
    "explanation": "April collections include $45,000 from March and $36,000 from April. Reversing the collection percentages would give $84,000."
  },
  {
    "id": 3620,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "An applicant wants to show that a change to billing procedures improved collections. Which résumé entry provides the strongest evidence?",
    "choices": [
      "“Assisted managers in planning changes to collection procedures”",
      "“Revised the process for sending customers overdue payment reminders”",
      "“Worked with the billing team to review outstanding customer accounts”",
      "“Reduced average collection time from 41 to 32 days by revising reminders”"
    ],
    "correctIndex": 3,
    "explanation": "The first entry connects a specific action to a measurable result. The other entries describe work performed without showing what changed."
  },
  {
    "id": 3621,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "easy",
    "prompt": "Which finance employee would most likely compare actual departmental expenses with approved spending plans and investigate variances?",
    "choices": [
      "Payroll clerk",
      "Loan originator",
      "Claims adjuster",
      "Budget analyst"
    ],
    "correctIndex": 3,
    "explanation": "A budget analyst monitors spending against a plan. A payroll clerk handles compensation records, which represent only one category of spending."
  },
  {
    "id": 3622,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "A junior analyst wants to learn why her forecasts consistently overstate sales. Which request is most likely to produce useful feedback?",
    "choices": [
      "“Could we review the assumptions behind my last two estimates?”",
      "“Would you tell me whether the report looked professional?”",
      "“Would you send me a blank copy of the standard template?”",
      "“Could I see the schedule for next quarter’s reporting cycle?”"
    ],
    "correctIndex": 0,
    "explanation": "Reviewing the assumptions targets the source of the forecasting error. Formatting and scheduling address different concerns."
  },
  {
    "id": 3623,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "hard",
    "prompt": "A controller asks a clerk to approve an adjustment that exceeds the clerk’s written spending authority. Who should authorize the entry?",
    "choices": [
      "A coworker who has used the account before",
      "An employee with the required approval limit",
      "The vendor who supplied the invoice",
      "The clerk who originally recorded the purchase"
    ],
    "correctIndex": 1,
    "explanation": "Approval authority comes from the organization’s assigned limits. Familiarity with the transaction alone does not grant authorization."
  },
  {
    "id": 3624,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "An analyst discovers that a report already sent to management overstated revenue. Which response best protects the reliability of the decision process?",
    "choices": [
      "Update the spreadsheet used for the next forecast",
      "Include the adjustment in next quarter’s comparison",
      "Issue a corrected report and identify the affected figures",
      "Revise the archived report for future reference"
    ],
    "correctIndex": 2,
    "explanation": "Current recipients need the correction before acting on the inaccurate figures. Updating future documents alone leaves them with the original error."
  },
  {
    "id": 3625,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "easy",
    "prompt": "A student wants to observe a claims adjuster at work for one day before choosing a career path. What should the student request?",
    "choices": [
      "A performance review",
      "A mock interview",
      "Job shadowing",
      "A job rotation"
    ],
    "correctIndex": 2,
    "explanation": "Job shadowing involves observing someone doing the job. Rotation usually involves performing several assignments as an employee."
  },
  {
    "id": 3626,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "medium",
    "prompt": "A bookkeeper knows how to prepare statements but needs practice presenting findings to clients. Which development activity best targets that gap?",
    "choices": [
      "Reconcile a larger set of accounts under a tighter deadline",
      "Present a sample report and ask a colleague to critique the delivery",
      "Prepare a second statement using different software",
      "Review changes in the company’s account numbering system"
    ],
    "correctIndex": 1,
    "explanation": "Practice with feedback targets the presentation skill. More accounting exercises would mainly strengthen technical preparation."
  },
  {
    "id": 3627,
    "clusterId": "finance",
    "category": "Professional Development",
    "difficulty": "hard",
    "prompt": "When comparing two offers, an applicant values a predictable schedule because of evening classes. Which question best reveals whether a position meets that priority?",
    "choices": [
      "“What percentage of this department works full time?”",
      "“How many paid holidays does the company observe each year?”",
      "“How long is the usual training period for new employees?”",
      "“How often did people on this team work past 5 p.m. last quarter?”"
    ],
    "correctIndex": 3,
    "explanation": "The team’s recent schedule provides direct evidence about evening commitments. Full-time status alone does not establish when work ends."
  },
  {
    "id": 3628,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "easy",
    "prompt": "A customer requests confirmation of a payment made yesterday. Which opening sentence gives the customer the requested information most directly?",
    "choices": [
      "“Thank you for contacting our billing office.”",
      "“We received your $240 payment on Tuesday.”",
      "“Your account has a monthly billing cycle.”",
      "“Our office accepts several forms of payment.”"
    ],
    "correctIndex": 1,
    "explanation": "A direct reply puts the amount and receipt date first. A courteous greeting alone leaves the customer’s question unanswered."
  },
  {
    "id": 3629,
    "clusterId": "finance",
    "category": "Communications",
    "difficulty": "medium",
    "prompt": "A branch supervisor explains a new procedure to four tellers. Which action best checks whether the explanation was clear?",
    "choices": [
      "Ask each teller to demonstrate the procedure",
      "Ask everyone whether the room was quiet enough",
      "Give everyone a printed copy of the procedure",
      "Have each teller sign an attendance sheet"
    ],
    "correctIndex": 0,
    "explanation": "A demonstration shows what each employee understood and exposes missed steps. Attendance establishes only that the employee was present."
  },
  {
    "id": 3630,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "easy",
    "prompt": "A customer says a payment posted twice. After confirming the duplicate, what information will most help the customer plan upcoming payments?",
    "choices": [
      "When the correction will affect the available balance",
      "Which department produced the monthly statement",
      "How frequently the bank updates its website",
      "When the branch last changed its operating hours"
    ],
    "correctIndex": 0,
    "explanation": "The customer needs to know when the funds will be available. The department name does not resolve that uncertainty."
  },
  {
    "id": 3631,
    "clusterId": "finance",
    "category": "Customer Relations",
    "difficulty": "hard",
    "prompt": "A branch rewards employees for short calls. Call time falls, but more customers call back about the same issue. Which measure should the manager add to assess service quality?",
    "choices": [
      "Average time spent on hold",
      "Average length of each call",
      "Calls handled per hour",
      "First-contact resolution rate"
    ],
    "correctIndex": 3,
    "explanation": "First-contact resolution measures whether the original interaction solved the problem. The other measures emphasize speed or volume."
  },
  {
    "id": 3632,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "medium",
    "prompt": "An analyst realizes she tends to interrupt colleagues when a deadline approaches. Which emotional intelligence skill is she using when she identifies this pattern?",
    "choices": [
      "Conflict mediation",
      "Persuasion",
      "Empathy",
      "Self-awareness"
    ],
    "correctIndex": 3,
    "explanation": "Recognizing a connection between personal stress and behavior is self-awareness. Acting to change it would involve self-management."
  },
  {
    "id": 3633,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "medium",
    "prompt": "A coworker criticizes an analyst’s estimate in front of a client. The analyst feels defensive, pauses, and asks which assumption needs review. Which skill does the pause demonstrate?",
    "choices": [
      "Consensus building",
      "Networking",
      "Delegation",
      "Self-regulation"
    ],
    "correctIndex": 3,
    "explanation": "The pause helps the analyst manage an emotional reaction and choose a constructive response."
  },
  {
    "id": 3634,
    "clusterId": "finance",
    "category": "Emotional Intelligence",
    "difficulty": "hard",
    "prompt": "A lender’s team quickly agrees with the manager’s forecast. One employee privately admits that she withheld contradictory data to avoid upsetting the group. Which practice would reduce this risk?",
    "choices": [
      "Have the manager announce a preferred estimate earlier",
      "Shorten the meeting once a majority agrees",
      "Ask the longest-serving employee to speak for the team",
      "Collect independent estimates before discussing the manager’s figure"
    ],
    "correctIndex": 3,
    "explanation": "Independent estimates make disagreement visible before pressure to conform develops. An early authoritative estimate can reinforce groupthink."
  },
  {
    "id": 3635,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "medium",
    "prompt": "A branch normally receives 90 visitors in the noon hour. Each teller can serve 20 visitors per hour. What is the fewest tellers needed to provide enough hourly capacity?",
    "choices": [
      "5",
      "4",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "explanation": "Dividing 90 by 20 gives 4.5. Four tellers can serve only 80 visitors, so five are needed."
  },
  {
    "id": 3636,
    "clusterId": "finance",
    "category": "Operations",
    "difficulty": "hard",
    "prompt": "A processing team reduced the time per application from 15 minutes to 12 minutes. With the same staff and no idle time, by what percentage did hourly capacity increase?",
    "choices": [
      "3%",
      "25%",
      "12%",
      "20%"
    ],
    "correctIndex": 1,
    "explanation": "An employee can now complete five applications per hour instead of four. One more application divided by the original four is a 25% increase. Processing time fell by 20%."
  },
  {
    "id": 3637,
    "clusterId": "finance",
    "category": "Financial-Information Management",
    "difficulty": "medium",
    "prompt": "A cash receipts journal totals $8,430, but the corresponding deposit slip shows $8,340. Which entry error is most consistent with the difference?",
    "choices": [
      "Transposing two adjacent digits",
      "Recording a $45 receipt three extra times",
      "Omitting a $900 customer payment",
      "Entering an $80 check twice"
    ],
    "correctIndex": 0,
    "explanation": "The difference is $90. Swapping the 4 and 3 in the hundreds and tens positions changes the total by precisely that amount."
  },
  {
    "id": 3638,
    "clusterId": "finance",
    "category": "Information Management",
    "difficulty": "hard",
    "prompt": "A spreadsheet shows customer IDs such as 00129 as 129 after import. What should the analyst do to preserve the original identifiers on the next import?",
    "choices": [
      "Sort the file by ID before opening it",
      "Set the ID field to text before importing",
      "Remove duplicate rows from the source file",
      "Round the field to the nearest whole number"
    ],
    "correctIndex": 1,
    "explanation": "Text fields preserve leading zeros. Treating IDs as quantities changes how the software interprets them."
  }
];

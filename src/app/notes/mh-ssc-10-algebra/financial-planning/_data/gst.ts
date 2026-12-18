import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_FP_GST_NOTE: SubtopicNote = {
  subtopicName: "Goods and Services Tax (GST)",
  title: "GST: Tax Invoice, Computation and Input Tax Credit",
  oneLineDefinition:
    "GST is one tax for the whole country from 1 July 2017; within a state it is split equally into CGST and SGST on the taxable value, and each trader pays the output tax minus the input tax credit.",
  whyItMatters:
    "53 questions, seventeen of them from board papers. The board asked how many alpha-numerals a GSTIN has (2020, 2024, 2025), the rates of CGST and SGST (Pawan Medical's 12% in 2020 and 2026, a CGST of 9% in 2023 and 2026), which tax the central government levies within a state (2019) and the rate on essential commodities (2026). The sums were a service invoice (2023), the courier's rate of GST (2023, 2025), the watch belt's price (2024), the toy car's taxable value (2024), Shreekar's laptop after a discount (2026) and GST payable after ITC (solar panels in 2019, liquid soap in 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssafp-gst-terms",
      name: "GST words, codes and rates",
      intuition:
        "Before GST every state had its own mix of taxes. GST replaced them with one system: One nation, One tax, One market. Most one-mark items test its words: who gets which part of the tax, what a GSTIN holds, and which rate an item carries.",
      definition:
        "- **GST** (Goods and Services Tax) is in effect from **1 July 2017**. Excise duty, custom duty, VAT, entertainment tax, central sales tax, service tax, octroi and other taxes are subsumed in it.\n" +
        "- Within a state GST has two equal parts: **CGST** (Central GST), paid to the central government, and **SGST** (State GST), paid to the state government. In a Union Territory, **UTGST** takes the place of SGST.\n" +
        "- **IGST** (Integrated GST) is levied only by the central government when trade is between two or more states (inter-state).\n" +
        "- **GSTIN** is the dealer's identification number: **15 alpha-numerals**, which include the dealer's 10-character PAN. The first two digits are the state code (27 is Maharashtra).\n" +
        "- **HSN code** (Harmonized System of Nomenclature) classifies goods; **SAC** (Service Accounting Code) classifies services.\n" +
        "- **B2B** (Business to Business) is trade between GSTIN holders. **B2C** (Business to Consumer) is a GSTIN holder selling to a consumer, the last link in the trading chain.\n" +
        "- The government fixes the rates: **0%, 5%, 12%, 18% and 28%**. Electricity, petrol and diesel are not under GST.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          {
            cells: ["CGST", "The central government's half of GST on trade within a state"],
            noteAmber: "Board 2019 MCQ: the tax levied by the central government for trading within a state is CGST.",
            pyqExampleId: "a6e88f2f-f4bd-4bdc-8436-9f1aa4e5207d",
          },
          { cells: ["SGST", "The state government's half of GST on trade within a state; its rate always equals the CGST rate"] },
          { cells: ["UTGST", "Used in a Union Territory in place of SGST"] },
          { cells: ["IGST", "Levied by the central government alone on trade between states"] },
          {
            cells: ["GSTIN", "15 alpha-numerals: state code, the 10-character PAN, then three more characters"],
            noteAmber: "Asked in board papers 2020, 2024 and 2025 (15 alpha-numerals).",
            pyqExampleId: "9e0b9d5a-aa9f-4e8a-8f28-ef1df3affc0e",
          },
          { cells: ["Who needs a GSTIN", "A dealer whose annual turnover in the previous financial year exceeds ₹ 20 lacs"] },
          { cells: ["HSN code", "Code number of goods, quoted in the tax invoice"] },
          { cells: ["SAC", "Code number of a service, quoted in the tax invoice of services"] },
          { cells: ["B2B", "Trade between two GSTIN holders"] },
          { cells: ["B2C", "Trade between a GSTIN holder and a consumer"] },
          {
            cells: ["0% (zero rated)", "Essential commodities such as food grains, fruits, vegetables, milk, salt, earthen pots; education and health care services"],
            noteAmber: "Board 2026 MCQ: the rate of GST on essential commodities is 0%.",
            pyqExampleId: "9e7560d0-9c14-4b93-ac3c-3564ccec7201",
          },
          { cells: ["5%", "LPG cylinder, tea, coffee, oil, honey, sweets; railway, bus and taxi services"] },
          { cells: ["12%", "Butter, ghee, dry fruits, jam, mobile phone; printing job work"] },
          { cells: ["18%", "Most goods and services: marble, perfumes, computer, printer; courier and broker services in share trading"] },
          { cells: ["28%", "Luxury items: motorcycles, luxury cars, AC, washing machine, fridge, vacuum cleaner; five star hotel stay"] },
          { cells: ["Composition scheme", "For turnover between ₹ 20 lacs and ₹ 1.5 crore: restaurants pay 5%, manufacturers and traders 1%; they give a bill of supply and get no ITC"] },
        ],
      },
      pyqExampleId: "6bae168b-ab4d-4738-813d-a31eeec009d9",
      selfCheckExample: {
        prompt: "A dealer's GSTIN begins with the digits 27. In which state is the dealer registered, and which tax will a customer in the same state pay along with CGST?",
        steps: [
          "The first two digits of a GSTIN are the state code, and 27 is the code of Maharashtra.",
          "A sale within the state carries CGST and SGST in equal parts.",
        ],
        answer: "Maharashtra; the customer pays SGST along with CGST.",
      },
      practiceSet: [
        { prompt: "What is the full form of HSN?", answer: "Harmonized System of Nomenclature" },
        { prompt: "Trade between a GSTIN holder and a consumer is called what?", answer: "B2C (Business to Consumer)" },
        { prompt: "Which tax is charged in a Union Territory in place of SGST?", answer: "UTGST" },
        { prompt: "A trader in Punjab sells scooter parts to a trader in Maharashtra. Which tax is levied?", answer: "IGST, levied by the central government" },
      ],
      traps: [
        {
          title: "IGST is not the tax within a state",
          body: "IGST is for trade between states. Within a state the central government's share is CGST (board 2019 MCQ offered IGST as a choice).",
        },
        {
          title: "Mixing up PAN and GSTIN",
          body: "The dealer's PAN sits inside the GSTIN, so the GSTIN is longer than the PAN. Count the GSTIN's own characters, not the PAN's.",
        },
        {
          title: "B2B and B2C",
          body: "Only the last sale, to the consumer, is B2C. A sale from one registered dealer to another is B2B.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssafp-cgst-sgst",
      name: "CGST, SGST and the tax invoice",
      intuition:
        "The government's share is a percentage of the price, and it is split in two equal halves. Find the taxable value, take half the GST rate for each half, and add both halves to get the bill.",
      definition:
        "- The **taxable value** is the value of goods on which GST is levied. If it is not mentioned, take the selling price as the taxable value.\n" +
        "- Rate of CGST \\(=\\) rate of SGST \\(=\\) half the rate of GST. In a tax invoice the **CGST amount always equals the SGST amount**.\n" +
        "- CGST \\(=\\) rate of CGST \\(\\times\\) taxable value \\(\\div 100\\), and SGST is the same.\n" +
        "- **Total value** (invoice value) \\(=\\) taxable value \\(+\\) CGST \\(+\\) SGST.\n" +
        "- Rate of GST from the tax: \\(\\dfrac{\\text{CGST} + \\text{SGST}}{\\text{taxable value}} \\times 100\\).\n" +
        "- In an invoice with several items, find each taxable amount (rate \\(\\times\\) quantity) first, then its CGST and SGST, then the totals.\n" +
        "- Money is written to two decimal places: 13.625 rupees is ₹ 13.63.",
      formula: {
        label: "Tax in a tax invoice",
        latex: "\\text{CGST} = \\text{SGST} = \\dfrac{r}{2} \\times \\dfrac{T}{100}, \\qquad \\text{Total value} = T + \\text{CGST} + \\text{SGST}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "rate of GST in percent" },
          { symbol: "\\(T\\)", meaning: "taxable value in rupees" },
        ],
      },
      authoredExample: {
        prompt: "A mobile phone has a taxable value of ₹ 9,500 and the rate of GST is 12%. Find the CGST, the SGST and the total amount the customer pays.",
        steps: [
          "Rate of GST \\(= 12\\%\\), so rate of CGST \\(=\\) rate of SGST \\(= 6\\%\\).",
          "CGST \\(= \\dfrac{6}{100} \\times 9500 = 570\\), that is ₹ 570.",
          "SGST \\(=\\) CGST \\(=\\) ₹ 570.",
          "Total value \\(= 9500 + 570 + 570 = 10640\\).",
        ],
        answer: "CGST ₹ 570, SGST ₹ 570, total ₹ 10,640",
      },
      selfCheckExample: {
        prompt: "A printer is billed at a taxable value of ₹ 7,200 with CGST ₹ 648 and SGST ₹ 648. Find the rate of GST.",
        steps: [
          "Total GST \\(= 648 + 648 = 1296\\).",
          "Rate of GST \\(= \\dfrac{1296}{7200} \\times 100 = 18\\%\\).",
        ],
        answer: "18%",
      },
      practiceSet: [
        { prompt: "The rate of GST on an item is 28%. Find the rates of CGST and SGST.", answer: "CGST 14% and SGST 14%" },
        { prompt: "The rate of SGST on an item is 6%. Find the rate of GST.", answer: "12%" },
        { prompt: "Butter of taxable value ₹ 250 is sold with 12% GST. Find the CGST, the SGST and the total value.", answer: "CGST ₹ 15, SGST ₹ 15, total ₹ 280" },
        { prompt: "A bill has 2 kg of dry fruits at ₹ 640 per kg with 12% GST. Find the taxable amount, the CGST and the total.", answer: "Taxable amount ₹ 1280, CGST ₹ 76.80, SGST ₹ 76.80, total ₹ 1433.60" },
      ],
      pyqExampleId: "49766e35-c935-4f5d-abd6-add9c4d68006",
      traps: [
        {
          title: "Writing the whole GST rate as the SGST rate",
          body: "With 18% GST the SGST rate is 9%, not 18% or 36% (Problem Set 4A MCQ). Each half is half the GST rate.",
        },
        {
          title: "Adding only one half of the tax",
          body: "The customer pays taxable value + CGST + SGST. For the watch belt of ₹ 586 at 18% the price is ₹ 691.48, not ₹ 586 + ₹ 52.74 (board 2024).",
        },
        {
          title: "The rate of GST from one half",
          body: "CGST ₹ 45 and SGST ₹ 45 on ₹ 500 give a total GST of ₹ 90, so the rate is 18%, not 9% (courier bill, board 2023 and 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssafp-discount-total",
      name: "Discount first, and working back from the total value",
      intuition:
        "GST is charged on what the customer actually agrees to pay for the goods. So a discount comes off first. And when a price already has GST inside it, undo the GST with a ratio instead of taking a percentage of the total.",
      definition:
        "- A discount is given on the **printed price**. GST is charged on the **discounted price**, which is the taxable value.\n" +
        "- Order of work: discount, then taxable value, then CGST and SGST, then the amount paid.\n" +
        "- A price **with GST** is the total value. With GST at \\(r\\%\\), a taxable value of ₹ 100 has a total value of ₹ \\((100 + r)\\), and this ratio stays the same.\n" +
        "- So taxable value \\(= \\dfrac{\\text{total value} \\times 100}{100 + r}\\), and total GST \\(=\\) total value \\(-\\) taxable value.\n" +
        "- The book's advice: while buying, ask the shopkeeper whether the printed price includes GST.",
      formula: {
        label: "Taxable value from the total value",
        latex: "\\text{Taxable value} = \\dfrac{\\text{Total value} \\times 100}{100 + r}",
        symbols: [{ symbol: "\\(r\\)", meaning: "rate of GST in percent" }],
      },
      authoredExample: {
        prompt: "A refrigerator has a printed price of ₹ 30,000. The shop gives 8% discount and charges 28% GST on the discounted price. Find the CGST, the SGST and the amount paid.",
        steps: [
          "Discount \\(= \\dfrac{8}{100} \\times 30000 = 2400\\).",
          "Taxable value \\(= 30000 - 2400 = 27600\\).",
          "Rate of CGST \\(=\\) rate of SGST \\(= 14\\%\\).",
          "CGST \\(= \\dfrac{14}{100} \\times 27600 = 3864\\), and SGST \\(= 3864\\).",
          "Amount paid \\(= 27600 + 3864 + 3864 = 35328\\).",
        ],
        answer: "CGST ₹ 3864, SGST ₹ 3864, amount paid ₹ 35,328",
      },
      selfCheckExample: {
        prompt: "A mobile phone costs ₹ 16,800 with GST at 12%. Find its taxable value and the CGST.",
        steps: [
          "Taxable value \\(= \\dfrac{16800 \\times 100}{112} = 15000\\).",
          "Total GST \\(= 16800 - 15000 = 1800\\).",
          "CGST \\(= \\dfrac{1800}{2} = 900\\).",
        ],
        answer: "Taxable value ₹ 15,000, CGST ₹ 900",
      },
      practiceSet: [
        { prompt: "A computer costs ₹ 41,300 with 18% GST. Find its taxable value.", answer: "₹ 35,000" },
        { prompt: "A dress of ₹ 2,000 is sold at 15% discount, with 5% GST on the discounted price. Find the price paid.", answer: "₹ 1785" },
        { prompt: "A vacuum cleaner is billed at ₹ 19,200 including 28% GST. Find the taxable value, the CGST and the SGST.", answer: "Taxable value ₹ 15,000, CGST ₹ 2100, SGST ₹ 2100" },
      ],
      pyqExampleId: "a9fe6795-0c05-4e48-84cc-92dfe1c8d1f3",
      traps: [
        {
          title: "GST on the printed price",
          body: "GST is charged on the discounted price. Taking it on the printed price makes every later line wrong.",
        },
        {
          title: "Taking r% of the total value",
          body: "The toy car's ₹ 2360 already includes GST, so its taxable value is \\(\\dfrac{2360 \\times 100}{118} = 2000\\). Taking the GST rate as a percent of ₹ 2360 and subtracting it is wrong (board 2024).",
        },
        {
          title: "Subtracting the rate from the total",
          body: "₹ 84,000 with 12% GST gives a taxable value of ₹ 75,000. Taking off 12% of ₹ 84,000 gives ₹ 73,920, which is wrong (Problem Set 4A).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssafp-itc",
      name: "Input tax credit and GST payable",
      intuition:
        "A trader collects GST when he sells, but he has already paid GST when he bought. He sends the government only the difference. Down the chain each trader pays tax on the value he added, and the customer bears the whole tax in the end.",
      definition:
        "- **Input tax**: the GST a trader pays at the time of purchase. **Output tax**: the GST he collects at the time of sale.\n" +
        "- **Input Tax Credit (ITC)**: while paying GST to the government, the trader deducts the input tax from the output tax.\n" +
        "- GST payable \\(=\\) output tax \\(-\\) ITC, and payable CGST \\(=\\) payable SGST \\(=\\) half of it.\n" +
        "- In a trading chain (manufacturer, wholesaler, retailer, customer) the first seller has no input tax, so he pays his whole output tax. The customer pays all the tax in his price, so **GST is an indirect tax**.\n" +
        "- If the prices are **with GST**, find each taxable value first, then the input and output tax.\n" +
        "- In a Union Territory the payable tax is split as CGST and UTGST.\n" +
        "- IGST paid on a purchase from another state is used first against IGST, then CGST, and what is left against SGST.",
      formula: {
        label: "GST payable",
        latex: "\\text{GST payable} = \\text{Output tax} - \\text{ITC}",
      },
      authoredExample: {
        prompt: "A wholesaler buys goods for a taxable value of ₹ 60,000 and sells them for a taxable value of ₹ 75,000. The rate of GST is 12%. Find the ITC, the GST payable, and the payable CGST and SGST.",
        steps: [
          "Input tax \\(= \\dfrac{12}{100} \\times 60000 = 7200\\), so ITC \\(=\\) ₹ 7200.",
          "Output tax \\(= \\dfrac{12}{100} \\times 75000 = 9000\\).",
          "GST payable \\(= 9000 - 7200 = 1800\\).",
          "Payable CGST \\(=\\) payable SGST \\(= \\dfrac{1800}{2} = 900\\).",
        ],
        answer: "ITC ₹ 7200, GST payable ₹ 1800, payable CGST ₹ 900 and payable SGST ₹ 900",
      },
      selfCheckExample: {
        prompt: "A manufacturer sells a fan to a wholesaler for a taxable value of ₹ 1500, the wholesaler sells it to a retailer for ₹ 1800 and the retailer sells it to a customer for ₹ 2000 (taxable values). GST is 18%. Find the GST payable by each trader and the amount the customer pays.",
        steps: [
          "Manufacturer: output tax \\(= 18\\%\\) of \\(1500 = 270\\); he has no input tax, so he pays ₹ 270.",
          "Wholesaler: output tax \\(= 18\\%\\) of \\(1800 = 324\\); payable \\(= 324 - 270 = 54\\).",
          "Retailer: output tax \\(= 18\\%\\) of \\(2000 = 360\\); payable \\(= 360 - 324 = 36\\).",
          "Total GST paid \\(= 270 + 54 + 36 = 360\\), and the customer pays \\(2000 + 360 = 2360\\).",
        ],
        answer: "₹ 270, ₹ 54 and ₹ 36; the customer pays ₹ 2360",
      },
      practiceSet: [
        { prompt: "A trader paid GST of ₹ 9,600 on purchases and collected ₹ 11,400 on sales. Find his payable CGST.", answer: "GST payable ₹ 1800, so payable CGST ₹ 900" },
        { prompt: "A shop in Chandigarh (a Union Territory) has output tax ₹ 3,000 and input tax ₹ 2,200. Find the payable CGST and UTGST.", answer: "₹ 400 each" },
        { prompt: "In a month a trader's output tax is equal to his input tax. What is his GST payable?", answer: "Zero" },
      ],
      pyqExampleId: "fce790ad-33ba-4694-adf5-bd38230b5069",
      traps: [
        {
          title: "Paying the whole output tax",
          body: "A trader who bought with GST pays output tax minus ITC, not the full output tax. Only the first seller in the chain has no ITC.",
        },
        {
          title: "Prices with GST taken as taxable values",
          body: "When the liquid soap is bought for ₹ 8000 and sold for ₹ 10,000 WITH GST at 18%, the payable GST is ₹ 305.08, not ₹ 360. Find the taxable values first (book Ex. 3).",
        },
        {
          title: "Which tax a trader's own invoice shows",
          body: "The invoice a firm issues shows GST on its sale value: cosmetics sold for ₹ 10,000 at 18% show CGST ₹ 900 and SGST ₹ 900 (Practice Set 4.2). Its purchase tax is on its supplier's invoice.",
        },
      ],
    },
  ],
};

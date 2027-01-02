#!/usr/bin/env python3
"""Make public/downloads/ffc-bookkeeping-template.xlsx.

A charity keeps its books in this file until it has QuickBooks Online. The
Accounting section of /techstack/ links to it (src/data/tech-stack.ts).

    python3 scripts/build-bookkeeping-template.py

Needs openpyxl. openpyxl saves formulas without their results, so open the file
in LibreOffice, Excel or Google Sheets and save it once before you commit it.
Otherwise previews show empty totals.

What QuickBooks Online reads, checked January 2, 2027:
- Journal entries: a CSV with a journal number, date, account, description,
  debits and credits, and a class. Under 1,000 rows, one number for each date.
- Bank transactions: a CSV with Date, Description and Amount, no categories.
"""

from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public/downloads/ffc-bookkeeping-template.xlsx"

ROWS = 450  # 450 payments make 900 journal lines, under QuickBooks' 1,000.
LAST = ROWS + 1

BANK = "Checking"
OPENING = "Opening Balance Equity"
# Name, type and detail type, as QuickBooks Online uses them in the US.
ACCOUNTS = [
    (BANK, "Bank", "Checking"),
    ("Savings", "Bank", "Savings"),
    (OPENING, "Equity", "Opening Balance Equity"),
    ("Donations", "Income", "Non-Profit Income"),
    ("Grants", "Income", "Non-Profit Income"),
    ("Event income", "Income", "Non-Profit Income"),
    ("Membership dues", "Income", "Non-Profit Income"),
    ("Sales", "Income", "Sales of Product Income"),
    ("Program supplies", "Expenses", "Supplies & Materials"),
    ("Event costs", "Expenses", "Other Miscellaneous Service Cost"),
    ("Advertising", "Expenses", "Advertising/Promotional"),
    ("Software and website", "Expenses", "Dues & subscriptions"),
    ("Office costs", "Expenses", "Office/General Administrative Expenses"),
    ("Insurance", "Expenses", "Insurance"),
    ("Legal and filing fees", "Expenses", "Legal & Professional Fees"),
    ("Travel", "Expenses", "Travel"),
    ("Bank fees", "Expenses", "Bank Charges"),
]
ACCOUNT_ROWS = 60  # Room to add more.
FUNDS = ["General", "Building fund"]
FUND_ROWS = 20

YEAR = date.today().year
EXAMPLES = [
    (date(YEAR, 1, 2), "Example: money in the bank on the first day", OPENING, "General", BANK, 500, None, "Yes"),
    (date(YEAR, 1, 5), "Example: online gifts from Zeffy", "Donations", "General", BANK, 250, None, "Yes"),
    (date(YEAR, 1, 8), "Example: gift for the new roof", "Donations", "Building fund", BANK, 100, None, "Yes"),
    (date(YEAR, 1, 12), "Example: paper plates for the dinner", "Event costs", "General", BANK, None, 42.5, "Yes"),
]

FONT = "Arial"
HEAD = PatternFill("solid", fgColor="2A6682")
INPUT = PatternFill("solid", fgColor="FFFBE6")
MONEY = '#,##0.00;[Red]-#,##0.00;-'
WRAP = Alignment(wrap_text=True, vertical="top")


def header(sheet, row, names, widths=None):
    for i, name in enumerate(names, 1):
        cell = sheet.cell(row, i, name)
        cell.font = Font(name=FONT, bold=True, color="FFFFFF")
        cell.fill = HEAD
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        if widths:
            sheet.column_dimensions[cell.column_letter].width = widths[i - 1]


def at(column, row):
    """A Ledger cell by its place, so the link survives when someone deletes a row."""
    return f"INDEX(Ledger!${column}:${column},{row})"


def put(sheet, ref, value, fmt=None, bold=False, fill=None):
    cell = sheet[ref]
    cell.value = value
    cell.font = Font(name=FONT, bold=bold)
    if fmt:
        cell.number_format = fmt
    if fill:
        cell.fill = fill
    return cell


def start_here(sheet):
    sheet.column_dimensions["A"].width = 100
    lines = [
        ("Your charity's books, until you have QuickBooks", True),
        ("Free For Charity made this for small US charities. It is not tax or accounting advice.", False),
        ("", False),
        ("Every payment", True),
        ("1. Type each payment once on the Ledger sheet, in the yellow columns. Put the amount in Money in or Money out.", False),
        ("2. Pick a category and a fund from the lists. Add your own on the Categories and Funds sheets.", False),
        ("3. Look at the Check column. If it says anything, fix that row.", False),
        ("4. Keep the receipt in your charity's own folder, by year.", False),
        ("5. Moving money between checking and savings is one row. Bank account is Checking, and the category is Savings.", False),
        ("6. Delete the four example rows before you start. Start a new copy every January.", False),
        ("Keep donors' names and addresses in Zeffy, not here.", False),
        ("", False),
        ("Every month", True),
        ("Compare the balance on the Totals sheet with your bank statement. Then show the totals to your board.", False),
        ("", False),
        ("When you move to QuickBooks Online", True),
        ("1. In QuickBooks, add any category that it doesn't have. It can read the Categories sheet: Settings, Import data, Chart of accounts. Check the types there.", False),
        ("2. To keep funds apart, turn on class tracking and add each fund as a class.", False),
        ("3. Open the QuickBooks journal sheet. Copy the filled rows and paste only the values into a new, empty sheet. Download that sheet as a CSV file.", False),
        ("4. In QuickBooks, choose Settings, Import data, Journal entries. Pick the CSV file and match each column.", False),
        ("5. Turn off account numbers in QuickBooks first, and check the totals against this file after.", False),
        ("Use the QuickBooks bank sheet only if you would rather pick each category inside QuickBooks.", False),
        ("Bring in the journal or the bank file for the same months, never both. Otherwise every payment counts twice.", True),
    ]
    for i, (text, bold) in enumerate(lines, 1):
        cell = put(sheet, f"A{i}", text, bold=bold)
        cell.alignment = WRAP
    sheet["A1"].font = Font(name=FONT, bold=True, size=16)


def ledger(sheet):
    header(
        sheet,
        1,
        ["Date", "Description", "Category", "Fund", "Bank account", "Money in", "Money out", "Receipt saved", "Check"],
        [13, 46, 24, 18, 16, 13, 13, 11, 34],
    )
    sheet.freeze_panes = "A2"
    for r in range(2, LAST + 1):
        row = EXAMPLES[r - 2] if r - 2 < len(EXAMPLES) else [None] * 8
        for col, value in zip("ABCDEFGH", row):
            fmt = "mm/dd/yyyy" if col == "A" else "#,##0.00" if col in "FG" else None
            put(sheet, f"{col}{r}", value, fmt, fill=INPUT)
        put(
            sheet,
            f"I{r}",
            f'=IF(COUNTA(A{r}:G{r})=0,"",'
            f'IF(NOT(ISNUMBER(A{r})),"Add the date",'
            f'IF(COUNT(F{r}:G{r})<>1,"Fill in Money in or Money out",'
            f'IF(SUM(F{r}:G{r})<=0,"Use an amount above zero",'
            f"IF(COUNTIF(Categories!$A$2:$A${ACCOUNT_ROWS + 1},C{r})=0,\"Pick a category from the list\","
            f"IF(COUNTIF(Funds!$A$2:$A${FUND_ROWS + 1},D{r})=0,\"Pick a fund from the list\","
            f'IF(E{r}="","Add the bank account",'
            f'IF(E{r}=C{r},"Pick a different category",""))))))))',
        )
    for ref, formula in (
        (f"C2:C{LAST}", f"Categories!$A$2:$A${ACCOUNT_ROWS + 1}"),
        (f"D2:D{LAST}", f"Funds!$A$2:$A${FUND_ROWS + 1}"),
        (f"E2:E{LAST}", "Categories!$A$2:$A$3"),
        (f"H2:H{LAST}", '"Yes,No"'),
    ):
        rule = DataValidation(type="list", formula1=formula, allow_blank=True)
        sheet.add_data_validation(rule)
        rule.add(ref)
    dates = DataValidation(
        type="date", operator="greaterThan", formula1="36526", allow_blank=True, showErrorMessage=True
    )
    dates.error = "Type a date, such as 1/15/2027."
    sheet.add_data_validation(dates)
    dates.add(f"A2:A{LAST}")
    sheet.conditional_formatting.add(
        f"I2:I{LAST}",
        FormulaRule(formula=['I2<>""'], fill=PatternFill("solid", bgColor="FADBD8"), font=Font(color="9B1C1C", bold=True)),
    )


def totals(sheet):
    span = lambda col: f"Ledger!${col}$2:${col}${LAST}"  # noqa: E731
    header(sheet, 1, ["Bank account", "Balance now"], [34, 16, 16, 16])
    for r, name in ((2, "=Categories!A2"), (3, "=Categories!A3")):
        put(sheet, f"A{r}", name)
        put(sheet, f"B{r}", f"=SUMIFS({span('F')},{span('E')},A{r})-SUMIFS({span('G')},{span('E')},A{r})"
            f"+SUMIFS({span('G')},{span('C')},A{r})-SUMIFS({span('F')},{span('C')},A{r})", MONEY)
    put(sheet, "A4", "All money", bold=True)
    put(sheet, "B4", "=SUM(B2:B3)", MONEY, bold=True)
    put(sheet, "A5", "Rows to fix on the Ledger sheet")
    put(sheet, "B5", f'=SUMPRODUCT(--({span("I")}<>""))', "0")

    header(sheet, 7, ["Category", "Money in", "Money out", "Difference"])
    first = 8
    for i in range(ACCOUNT_ROWS - 2):
        r, source = first + i, i + 4
        put(sheet, f"A{r}", f'=IF(Categories!A{source}="","",Categories!A{source})')
        for col, money in (("B", "F"), ("C", "G")):
            put(sheet, f"{col}{r}", f'=IF($A{r}="","",SUMIFS({span(money)},{span("C")},$A{r}))', MONEY)
        put(sheet, f"D{r}", f'=IF($A{r}="","",B{r}-C{r})', MONEY)

    for i, name in enumerate(["Fund", "Money in", "Money out", "Left in this fund"]):
        cell = sheet.cell(7, 6 + i, name)
        cell.font, cell.fill = Font(name=FONT, bold=True, color="FFFFFF"), HEAD
        sheet.column_dimensions[cell.column_letter].width = 24 if i == 0 else 16
    for i in range(FUND_ROWS):
        r, source = first + i, i + 2
        put(sheet, f"F{r}", f'=IF(Funds!A{source}="","",Funds!A{source})')
        for col, money in (("G", "F"), ("H", "G")):
            # Money moved between the charity's own accounts is not in or out of a fund.
            moved = "".join(
                f'-SUMIFS({span(money)},{span("D")},$F{r},{span("C")},$A${own})' for own in (2, 3)
            )
            total = f'SUMIFS({span(money)},{span("D")},$F{r})'
            put(sheet, f"{col}{r}", f'=IF($F{r}="","",{total}{moved})', MONEY)
        put(sheet, f"I{r}", f'=IF($F{r}="","",G{r}-H{r})', MONEY)


def lists(categories, funds):
    header(categories, 1, ["Account Name", "Type", "Detail Type"], [30, 16, 40])
    for r in range(2, ACCOUNT_ROWS + 2):
        row = ACCOUNTS[r - 2] if r - 2 < len(ACCOUNTS) else [None] * 3
        for col, value in zip("ABC", row):
            put(categories, f"{col}{r}", value, fill=INPUT)
    header(funds, 1, ["Fund"], [34])
    for r in range(2, FUND_ROWS + 2):
        put(funds, f"A{r}", FUNDS[r - 2] if r - 2 < len(FUNDS) else None, fill=INPUT)
    for sheet in (categories, funds):
        sheet.freeze_panes = "A2"


def journal(sheet):
    """Two lines for each payment: the bank account and the category."""
    header(
        sheet,
        1,
        ["Journal No.", "Journal Date", "Account Name", "Description", "Debits", "Credits", "Class"],
        [12, 13, 28, 46, 13, 13, 18],
    )
    sheet.freeze_panes = "A2"
    for i in range(ROWS):
        source = i + 2
        day, text, category, fund, bank, money_in, money_out, check = (at(c, source) for c in "ABCDEFGI")
        ready = f'AND(COUNT({day})=1,{check}="")'
        # Money in: debit the bank. Money out: credit the bank.
        for side, (account, debit, credit) in enumerate(
            ((bank, money_in, money_out), (category, money_out, money_in))
        ):
            r = 2 + i * 2 + side
            values = {
                "A": source - 1,
                "B": f'TEXT({day},"mm/dd/yyyy")',
                "C": account,
                "D": f'{text}&""',
                "E": f'IF({debit}="","",ROUND({debit},2))',
                "F": f'IF({credit}="","",ROUND({credit},2))',
                "G": fund,
            }
            for col, value in values.items():
                fmt = "0" if col == "A" else "0.00" if col in "EF" else None
                put(sheet, f"{col}{r}", f'=IF({ready},{value},"")', fmt)


def bank_file(sheet):
    header(sheet, 1, ["Date", "Description", "Amount"], [13, 46, 13])
    sheet.freeze_panes = "A2"
    for r in range(2, LAST + 1):
        day, text, category, bank, money_in, money_out, check = (at(c, r) for c in "ABCEFGI")
        ready = f'AND(COUNT({day})=1,{check}="",{bank}=Categories!$A$2,{category}<>"{OPENING}")'
        put(sheet, f"A{r}", f'=IF({ready},TEXT({day},"mm/dd/yyyy"),"")')
        put(sheet, f"B{r}", f'=IF({ready},{text}&"","")')
        put(sheet, f"C{r}", f'=IF({ready},ROUND(SUM({money_in})-SUM({money_out}),2),"")', "0.00")


def main():
    book = Workbook()
    start = book.active
    start.title = "Start here"
    names = ["Ledger", "Totals", "Categories", "Funds", "QuickBooks journal", "QuickBooks bank"]
    sheets = {name: book.create_sheet(name) for name in names}
    start_here(start)
    ledger(sheets["Ledger"])
    totals(sheets["Totals"])
    lists(sheets["Categories"], sheets["Funds"])
    journal(sheets["QuickBooks journal"])
    bank_file(sheets["QuickBooks bank"])
    for sheet in book.worksheets:
        sheet.sheet_view.showGridLines = sheet.title != "Start here"
    book.properties.creator = "Free For Charity"
    book.properties.title = "Bookkeeping template for small charities"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    book.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()

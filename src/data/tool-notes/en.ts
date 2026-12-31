// 도구 아래 "계산 원리 · 실제 예시 · 자주 하는 실수" (영어). 예시 숫자는 실제 계산기 로직으로 검증함.
import type { ToolNotes } from './types';

const en: ToolNotes = {
  labels: { how: 'How it works', example: 'Worked example', mistakes: 'Common mistakes' },
  notes: {
    'text-compare': {
      how: ["The text is split into pieces: lines, words or single visible characters (an emoji or a letter with an accent counts as one). Line breaks from Windows (CRLF) and Mac/Linux are treated as the same.", "A table of the longest common run is filled in, then followed from the start to give one list of unchanged, removed and added pieces. Pieces that are the same at the very beginning and end are skipped first to save work."],
      example: "Original lines “red”, “green”, “blue” and changed lines “red”, “yellow”, “blue”: the result keeps 2 lines, removes “green” and adds “yellow”. Comparing “I like cats” with “I love cats” by words removes “like” and adds “love”.",
      mistakes: ["Comparing by characters for long documents, which makes the result hard to read. Use lines or words first.", "Forgetting trailing spaces or different line endings. Turn on “Ignore extra spaces” if only spacing changed.", "Reading the result as the only possible one. If a paragraph was rewritten, another tool may mark it a little differently."],
    },
    'fuel-economy': {
      how: ["Economy is first turned into litres per 100 km, then into the unit you want: km/L = 100 ÷ (L/100km), US mpg = 235.2146 ÷ (L/100km), UK mpg = 282.4809 ÷ (L/100km).","Fuel = distance in km × L/100km ÷ 100. Cost = fuel ÷ (litres in the price unit) × price. Miles are converted at 1.609344 km."],
      example: "8 L/100km equals 12.5 km/L, about 29.4 US mpg and 35.3 UK mpg. A 500 km trip needs 500 × 8 ÷ 100 = 40 L, which at 1.50 per litre costs 60. If you drove 500 km and added 35 L at a full refill, that is 35 ÷ 500 × 100 = 7 L/100km.",
      mistakes: ["Comparing US mpg with UK mpg. The same car differs by about 20%.","Reading L/100km and km/L the same way. For one lower is better, for the other higher is better.","Choosing the wrong price unit (per litre vs per gallon). Check the “Price is” setting."],
    },
    'time-zone-converter': {
      how: ["Using the time zone data in your browser, the tool finds the UTC offset of the starting city on the date you enter and converts the time to UTC. It then applies each city’s own offset to get its local time.", "The difference between two cities is the difference of their UTC offsets. Offsets can change with the date, so it is recomputed for the date you chose."],
      example: "9:00 a.m. in Seoul on 24 December 2026 is midnight the same day in London, 7:00 p.m. the day before (Wednesday 23 December) in New York, 5:30 a.m. in Kolkata and 11:00 a.m. in Sydney. The same 9:00 a.m. in Seoul on 1 July 2026 is 8:00 p.m. on 30 June in New York, a 13-hour gap instead of the winter 14 hours.",
      mistakes: ["Memorizing a time difference as a fixed number. Where daylight saving applies, the gap can change by an hour with the season, so calculate it for the actual date.", "Ignoring the date. A time that looks fine may fall on the previous or next day in the other city.", "Checking only the other person’s working hours. Look for slots where both cities show the “Work hours” tag."],
    },
    'date-calculator': {
      how: ["Every date is turned into a day number counted from a fixed starting point, so daylight saving time and time zones never shift the result. The days between two dates are the difference of the two numbers.","Years, months and days are found on the calendar: whole months are added to the start date as long as the result does not pass the end date, and the days left over are counted. Weekdays are counted by skipping every Saturday and Sunday."],
      example: "Start on 17 December 2026 (a Thursday) and add 100 days: the result is 27 March 2027, a Saturday. The gap is 14 weeks and 2 days, or 3 months and 10 days on the calendar, and it contains 72 weekdays because public holidays are not subtracted. From 17 to 24 December 2026 is 7 days, or 8 days if the end date is counted too.",
      mistakes: ["Counting both the first and the last day by hand and getting one day more than the tool. Decide first whether the end date counts, then use the checkbox.","Treating 30 days as one month. Months have 28 to 31 days, so “1 month later” and “30 days later” are often different dates.","Reading the weekday count as working days. Public holidays and company days off are not removed."],
    },
    'qr-code': {
      how: ["The text is converted to bytes (UTF-8, so accents, Korean, Japanese and emoji work) and placed in a square grid, with extra error-correction data added around it. The smallest grid that fits is used, so longer content gives a denser code.", "For Wi-Fi the tool writes the common WIFI:T:…;S:…;P:…;; text format. The characters backslash, semicolon, comma, double quote and colon inside a name or password are escaped with a backslash. A contact card is written as a vCard 3.0 text."],
      example: "“https://example.com” (19 characters) at level M fits a 25 × 25 grid. With a 4-square blank border and a 512 px target, each square is 15 px, so the PNG is (25 + 8) × 15 = 495 px wide. At level H the grid grows to 29 × 29 and the image to 481 px. A Wi-Fi code for network Home with password abc123 holds the text WIFI:T:WPA;S:Home;P:abc123;;",
      mistakes: ["Printing the code very small or with a pale color on a pale background. Scan it from the distance people will use it.", "Cropping the blank border. The empty margin around the code is part of what scanners need.", "Putting a short link that you may later delete or change. A QR code holds the text as it is, so you cannot edit it afterwards; make a new code instead."],
    },
    'password-generator': {
      how: ["The pool is the total number of characters across the types you choose: 26 lowercase + 26 uppercase + 10 digits = 62, and adding 25 symbols makes 87.", "Estimated strength is length × log2(pool size) bits. It assumes each character is drawn at random; because each selected type is guaranteed once, the real value is very slightly lower."],
      example: "A 16-character password with lowercase, uppercase and digits has a pool of 62, so 16 × log2(62) ≈ 95.3 bits. Adding symbols raises the pool to 87 and gives ≈ 103.1 bits, while 8 lowercase letters give only 8 × log2(26) ≈ 37.6 bits. That's why extra length helps more than extra character types.",
      mistakes: ["Reusing one password on several sites. However long and random, a single leak exposes the rest. Make a new one for each site.", "Closing the page without saving the password. This tool keeps no history, so put it in a password manager right away.", "Building passwords from birthdays or names. A randomly generated value is far harder to guess."],
    },
    'spin-wheel': {
      how: ["The winner is drawn before the wheel moves. All the weights are added up, one secure random number between 0 and that total is picked, and the entry it falls in wins.", "The wheel then turns five to seven times and slows down, stopping well inside the winning slice rather than on an edge, so the pointer is never ambiguous."],
      example: "With “Pizza *3, Burger, Sushi, Tacos” the weights add up to 3 + 1 + 1 + 1 = 6, so Pizza wins 3/6 = 50% of the time and each of the others 1/6, about 16.7%.",
      mistakes: ["Typing the same entry on two lines to boost it, which splits it into two slices. Use “*2” to get one wider slice instead.", "Running a prize draw without “Remove the winner after each spin”, so the same person can win twice.", "Posting a share link with real names in a public group. Anyone with the link can read the list."],
    },
    'char-count': {
      how: ["Characters are counted as you see them on screen, so an emoji such as 👍🏽 counts as one. “Characters” includes spaces and line breaks; “Characters (no spaces)” leaves them out.", "A word is any run of text between spaces or line breaks that contains a letter or a number. Sentences end at a full stop, question mark, exclamation mark or line break. Reading time uses about 238 words per minute."],
      example: "“I learned to code by breaking things.” has 7 words, 37 characters and 31 characters without spaces. At 238 words per minute it takes about 2 seconds to read.",
      mistakes: ["Counting characters when the limit is in words, or the other way round. A 500-word essay is usually about 2,500 to 3,000 characters.", "Forgetting that X counts links and some characters differently from a plain character count, so leave a little room under 280.", "Leaving the title or reference list in the box when your limit is for the main text only."],
    },
    'image-compressor': {
      how: [
        'Your browser decodes the image, draws it onto a canvas at the width you chose, and encodes it again in the new format. The quality slider sets how much detail the JPEG or WebP encoder may throw away; PNG is lossless, so the slider does nothing there.',
        'Re-encoding through a canvas also drops the hidden metadata stored in camera photos, such as the camera model and GPS location.',
      ],
      example: 'A 4000 × 3000 phone photo resized to a maximum width of 1600 px becomes 1600 × 1200. That is only 16% of the original pixels, so the file usually shrinks far more than with the quality slider alone.',
      mistakes: [
        'Choosing PNG for photos. PNG suits screenshots and graphics; for photos it often produces a larger file than the original JPEG.',
        'Converting a transparent PNG to JPEG. JPEG has no transparency, so the background becomes white.',
        'Compressing the same file again and again. Each lossy pass loses a little more detail; always start from the original.',
      ],
    },
    'image-to-pdf': {
      how: [
        'Each image becomes one page. With “Same as image” the page takes the size of the picture; with A4 (210 × 297 mm) or US Letter (8.5 × 11 in) the image is scaled to fit inside the margin without being stretched or cropped.',
        'The PDF is assembled in your browser, so nothing is uploaded.',
      ],
      example: 'Three receipt photos taken on a phone, set to A4 with a small margin, give a three-page PDF with each receipt upright on its own page, ready to attach to an expense claim.',
      mistakes: [
        'Forgetting the order. Pages follow the list, so use the arrows before you create the PDF.',
        'Using full-size photos when a form has a file-size limit. Shrink them first with the image compressor, then build the PDF.',
        'Mixing portrait and landscape pictures on A4. They still fit, but landscape images look small; “Same as image” keeps each page the shape of its photo.',
      ],
    },
    tuner: {
      how: [
        'The tuner listens through your microphone, finds the fundamental frequency of the note, and compares it with the nearest target note. The difference is shown in cents: cents = 1200 × log2(measured ÷ target).',
        'Target notes are calculated from the A4 reference, 440 Hz by default. Change it only if your band or orchestra tunes to another pitch, such as 442 Hz.',
      ],
      example: 'The open A string of a guitar (A2) should be 110 Hz. If the tuner hears 108 Hz, that is about −32 cents, so tighten the string. At 111 Hz it is about +16 cents, slightly sharp.',
      mistakes: [
        'Letting several strings ring at once. Mute the others so the tuner hears one clear note.',
        'Tuning down to the note. Go slightly below and tune up, so the string settles and holds its pitch.',
        'Tuning in a noisy room, or expecting new strings to stay in tune. New strings keep stretching for a day or two.',
      ],
    },
    'typing-practice': {
      how: [
        'Speed is measured in words per minute (WPM), where one “word” is five characters including spaces. Only the correctly typed part of the sentence counts, and the timer starts with your first key.',
        'Accuracy counts every wrong character you typed, even ones you later fixed with Backspace. A new personal best is saved only when accuracy is 90% or higher.',
      ],
      example: 'If you type 600 correct characters in 2 minutes 30 seconds, that is 600 ÷ 5 = 120 words in 2.5 minutes, or 48 WPM.',
      mistakes: [
        'Chasing speed while accuracy falls. Errors cost more time than they save, and they keep your best from being saved.',
        'Looking at the keyboard. It feels faster at first but caps your speed later.',
        'Practising once a week for an hour instead of ten minutes a day. Short daily sessions build muscle memory faster.',
      ],
    },
    metronome: {
      how: [
        'BPM means beats per minute, so one beat lasts 60 ÷ BPM seconds. Subdivisions add evenly spaced clicks inside each beat, and the time signature decides which click gets the accent.',
        'Clicks are scheduled ahead on the browser’s audio clock rather than with ordinary timers, which keeps the beat steady even when the page is busy.',
      ],
      example: 'At 120 BPM each beat lasts 0.5 seconds. With eighth notes you hear 240 clicks a minute, and in 3/4 time one bar lasts 1.5 seconds.',
      mistakes: [
        'Starting at the target tempo. Begin 20–30% slower and raise the tempo only after a few clean repetitions.',
        'Turning off the subdivision too early. Eighth-note clicks reveal rushing between beats.',
        'Tapping the tempo only twice. Tap four or more times so the average is reliable.',
      ],
    },
    'compound-interest-calculator': {
      how: [
        'Each month the balance earns interest, and then your monthly deposit is added at the end of the month. The annual rate is converted to an equivalent monthly rate for the compounding you choose, so yearly, monthly and daily give slightly different results.',
        'Interest earned = final balance − starting amount − all deposits.',
      ],
      example: 'Start with 10,000 and add 200 a month for 10 years at 5% compounded monthly. You deposit 34,000 in total and end with about 47,527, so about 13,527 is interest.',
      mistakes: [
        'Entering the advertised rate when fees and tax take part of it. Use the rate you really keep.',
        'Forgetting inflation. 47,527 in ten years buys less than 47,527 today.',
        'Expecting investments to grow by the same rate every year. Treat the result as an average, not a promise.',
      ],
    },
    'vat-calculator': {
      how: [
        'To add tax: gross = net × (1 + rate). To remove tax from a price that already includes it: net = gross ÷ (1 + rate), and the tax is the difference.',
        'Do not simply subtract the rate from a gross price: taking 20% off 120 gives 96, not the correct 100.',
      ],
      example: 'A German invoice shows 59.50 including 19% VAT. 59.50 ÷ 1.19 = 50.00 net, so the VAT is 9.50.',
      mistakes: [
        'Applying the standard rate to items with a reduced rate, such as food or books in many countries.',
        'Mixing up prices “excluding” and “including” tax. Check which one a supplier means before you compare quotes.',
        'Rounding each line separately on a long invoice. Small differences add up; follow your tax authority’s rounding rules.',
      ],
    },
    sudoku: {
      how: [
        'Every row, every column and every 3 × 3 box must contain the numbers 1 to 9 exactly once. Each puzzle here has exactly one solution, so it can always be solved by logic without guessing.',
        'Today’s puzzle is generated from the date, so everyone gets the same puzzle for each difficulty on the same day.',
      ],
      example: 'If a row already contains 1, 2, 4, 5, 6, 7, 8 and 9, its empty cell must be 3 (a “naked single”). If only one cell in a box can take a 7 because the other cells’ rows and columns already have one, that cell is 7 (a “hidden single”).',
      mistakes: [
        'Guessing when stuck. Scan each number from 1 to 9 across all boxes before trying anything else.',
        'Skipping notes on medium and hard puzzles. Pencil marks reveal pairs and hidden singles that are easy to miss.',
        'Forgetting to update notes after placing a number, which leaves candidates that are no longer possible.',
      ],
    },
    'us-paycheck': {
      how: [
        'Federal income tax is calculated on your yearly pay minus pre-tax 401(k) contributions and the standard deduction, using the brackets for your filing status. Social Security (6.2% up to the yearly wage limit) and Medicare (1.45%) are taken from gross pay, and state tax comes from your state’s table.',
        'The yearly total is divided by the number of paychecks, so the result is an average paycheck.',
      ],
      example: 'Single, $60,000 a year in Texas, paid every two weeks: federal tax about $5,020, Social Security $3,720, Medicare $870 and no state income tax. Take-home pay is about $50,390 a year, or about $1,938 per paycheck. The same salary in California adds about $1,649 of state tax.',
      mistakes: [
        'Comparing with a pay stub that includes health insurance or other benefit deductions, which this estimate leaves out.',
        'Expecting a 401(k) to lower Social Security and Medicare. It lowers income tax only.',
        'Treating a bonus check as normal pay. Bonuses are often withheld at a flat 22%, so they look more heavily taxed.',
      ],
    },
    'loan-calculator': {
      how: [
        'With equal payments the monthly amount is P × r ÷ (1 − (1 + r)^−n), where P is the loan, r the monthly rate and n the number of months. Equal principal repays P ÷ n each month plus interest on the remaining balance, so payments fall over time.',
        'Interest only charges P × r every month and repays the whole loan at the end.',
      ],
      example: 'A loan of 10,000 at 5% for 3 years: equal payments are 299.71 a month with 789.52 of interest in total. Equal principal starts at 319.44 a month and costs 770.83 in interest. Interest only costs 1,500.',
      mistakes: [
        'Comparing only the monthly payment. A longer term lowers the payment but raises the total interest.',
        'Ignoring fees and insurance. Compare offers using the APR, which includes most fees.',
        'Assuming the rate stays fixed. With a variable rate, try a higher rate to see what you could still afford.',
      ],
    },
    'focus-timer': {
      how: [
        'The timer runs focus sessions (25 minutes by default) separated by short breaks (5 minutes), with a long break (15 minutes) after every fourth focus session. You can change all three lengths.',
        'Background sounds are generated live in your browser, so nothing is downloaded or recorded.',
      ],
      example: 'A full cycle of four 25-minute sessions takes 4 × 25 + 3 × 5 + 15 = 130 minutes, of which 100 minutes are focused work.',
      mistakes: [
        'Checking your phone during breaks. Stand up, drink water or look away from the screen instead.',
        'Skipping breaks when things go well. Focus usually drops later in the day if you do.',
        'Starting with a task that is too vague. Decide before you press Start what you will finish in this session.',
      ],
    },
    mortgage: {
      how: [
        'Principal and interest use the standard amortization formula: payment = loan × r / (1 − (1 + r)^−n), where r is the yearly rate divided by 12 and n is the number of months. Early payments are mostly interest; the share going to principal grows every month.',
        'Property tax is the yearly rate times the home price, divided by 12. Insurance is the yearly premium divided by 12. PMI is added only when the down payment is under 20%, and it stops in the month the balance falls to 78% of the price, the point where US lenders must cancel it automatically.',
      ],
      example: 'A $400,000 home with 20% down ($80,000) at 6.5% for 30 years: principal and interest come to $2,022.62 a month, plus $366.67 property tax (1.1%) and $150 insurance, for $2,539.28 in total. Over 30 years you pay about $408,142 in interest. With 10% down the same home costs $2,972.11 a month at first, including $180 of PMI that lasts about 9 years and adds roughly $19,620 in all.',
      mistakes: [
        'Comparing loans by the rate alone. A 15-year loan on the same $320,000 costs $2,787.54 a month but only about $181,758 in interest, less than half the 30-year total.',
        'Leaving out property tax and insurance. In the example they add over $500 a month, about 20% of the payment.',
        'Assuming PMI lasts for the whole loan. It ends automatically at 78% of the original price, and you can usually ask the lender to cancel it at 80%.',
      ],
    },
    'debt-payoff': {
      how: [
        'Each month, interest is added to every balance (APR ÷ 12), then every debt gets its minimum payment. Whatever is left of your monthly budget goes to one target debt: the highest APR first for the avalanche method, the smallest balance first for the snowball method.',
        'When a debt is paid off, its minimum payment is not freed up for spending: your budget stays the same, so that money rolls into the next target. This roll-over is what makes both methods much faster than paying minimums.',
      ],
      example: 'Three debts: $3,500 at 28.99% (minimum $90), $900 at 21.99% ($30) and $8,000 at 12.5% ($160), with a $600 monthly budget. Both methods clear everything in 25 months. The avalanche costs $2,052.87 in interest and the snowball $2,109.47, about $57 more, but the snowball pays off the $900 card in month 3 instead of month 12. Paying only the $280 of minimums would take 77 months and about $8,956 in interest.',
      mistakes: [
        'Entering a budget equal to the minimums and expecting a plan. With no extra money there is nothing to roll over, and high-APR cards can take years.',
        'Adding new purchases to a card you are paying down. The plan assumes the balances only go down.',
        'Picking a method by the math alone. The gap is often small; the one you will actually stick with is the better plan.',
      ],
    },
    'saas-cost': {
      how: [
        'Each subscription is entered at its monthly list price, per user or as a flat fee. If it is billed yearly, the annual discount is taken off before converting it to a monthly cost. The total is then multiplied by 12 and divided by your team size for a cost per person.',
        'Two kinds of savings are shown separately: cancelling tools you mark as “not needed”, and switching the tools you keep from monthly to annual billing.',
      ],
      example: 'A 10-person team pays $15 per user monthly for a design tool (20% off if paid yearly), $8.75 per user yearly for chat and $99 a month for a CRM nobody uses. That is $336.50 a month, $4,038 a year, or $403.80 per person. Cancelling the CRM saves $1,188 a year and switching the design tool to annual billing saves another $360, bringing the bill down to $2,490.',
      mistakes: [
        'Counting seats for people who have left. Per-user tools keep charging until the seat is removed, not when the person leaves.',
        'Switching to annual billing for a tool you are still trialling. The discount only pays off if you keep it for the full year.',
        'Forgetting free tiers that turned paid, and tools on personal cards that are expensed later.',
      ],
    },
  },
};

export default en;

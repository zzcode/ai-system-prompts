// Detailed state pages reviewed 2026-12-14 against state agencies and the
// U.S. Department of Labor July 2026 state-law table. Where a newer state
// figure conflicts with the federal snapshot, the state figure is used.
export const unemploymentStatePages = [
  {
    "slug": "california",
    "name": "California",
    "abbr": "CA",
    "agency": "California Employment Development Department",
    "short": "EDD",
    "apply": "https://edd.ca.gov/en/unemployment/step-2-apply",
    "source": "https://edd.ca.gov/en/unemployment/Calculator/",
    "max": 450,
    "min": 40,
    "weeks": "up to 26 weeks",
    "weeksTitle": "26 Weeks",
    "maxLabel": "$450",
    "total": "The lesser of 26 \u00d7 your weekly amount or one-half of base-period wages",
    "formula": "EDD uses a wage table based on your highest quarter of base-period wages; the weekly amount is roughly one twenty-third to one twenty-sixth of that quarter.",
    "example": "Example only: $7,800 in the highest quarter \u00f7 26 = $300 a week before the EDD table and any deductions.",
    "duration": "California pays for up to 26 weeks, but your total award is also capped at one-half of base-period wages. That is why two people with the same weekly amount can run out at different times.",
    "unique": "California's $450 cap has not changed in years, so it replaces a smaller share of prior wages than the maximum in most other large states.",
    "dependents": "California does not add a separate dependent allowance to the $450 maximum.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard of the greater of $25 or one-fourth of wages. Report all earnings; EDD determines the reduction.",
    "extra": [
      "Did California\u2019s maximum unemployment benefit change recently?",
      "No. The published range remains $40\u2013$450 a week. Your amount still depends on base-period wages and the EDD table."
    ],
    "related": [
      "texas",
      "new-york",
      "florida"
    ]
  },
  {
    "slug": "texas",
    "name": "Texas",
    "abbr": "TX",
    "agency": "Texas Workforce Commission",
    "short": "TWC",
    "apply": "https://www.twc.texas.gov/services/apply-benefits",
    "source": "https://www.twc.texas.gov/services/apply-benefits",
    "max": 619,
    "min": 76,
    "weeks": "up to 26 weeks",
    "weeksTitle": "26 Weeks",
    "maxLabel": "$619",
    "total": "The lesser of 26 \u00d7 your weekly amount or 27% of base-period wages",
    "formula": "Texas divides wages in your highest base-period quarter by 25, subject to the $76 minimum and $619 maximum for claims effective on or after October 4, 2026.",
    "example": "Example only: $7,800 in the highest quarter \u00f7 25 = $312 a week.",
    "duration": "Texas pays for up to 26 weeks, but total benefits cannot exceed 27% of base-period wages, so many claimants qualify for fewer than 26 full weekly payments.",
    "unique": "The cap rose to $619 for claims effective October 4, 2026 or later; older guides and the July 2026 federal table still show $605.",
    "dependents": "Texas does not add a separate dependent allowance to the $619 maximum.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard of the greater of $5 or one-fourth of your weekly benefit amount. Report all earnings to TWC.",
    "extra": [
      "Did the Texas maximum change recently?",
      "Yes. For claims effective October 4, 2026 or later, the range is $76\u2013$619. Earlier claims used a $605 maximum."
    ],
    "related": [
      "florida",
      "georgia",
      "california"
    ]
  },
  {
    "slug": "new-york",
    "name": "New York",
    "abbr": "NY",
    "agency": "New York State Department of Labor",
    "short": "NYSDOL",
    "apply": "https://unemployment.labor.ny.gov",
    "source": "https://dol.ny.gov/mbr",
    "max": 869,
    "min": 140,
    "weeks": "up to 26 weeks",
    "weeksTitle": "26 Weeks",
    "maxLabel": "$869",
    "total": "Up to 26 times your weekly benefit rate in the benefit year",
    "formula": "New York generally divides high-quarter wages by 26; if high-quarter wages are $3,575 or less, it divides by 25. The result is capped at $869.",
    "example": "Example only: $7,800 in the high quarter \u00f7 26 = $300 a week.",
    "duration": "You can receive up to 26 times your weekly benefit rate during the benefit year. Partial-week payments use part of that balance, so calendar time can differ.",
    "unique": "New York's cap rose from $504 to $869 in October 2025, the first increase since 2019, and the October 2026 claimant handbook still lists $869.",
    "dependents": "New York does not add a separate dependent allowance to the $869 maximum.",
    "parttime": "New York uses hours and earnings rules for partial benefits. The federal July 2026 table summarizes the earnings limit by reference to your weekly benefit rate and work of no more than 10 hours; follow NYSDOL certification instructions exactly.",
    "extra": [
      "Did New York\u2019s maximum change recently?",
      "Yes. It rose from $504 to $869 in October 2025. The minimum weekly benefit rate is $140."
    ],
    "related": [
      "pennsylvania",
      "illinois",
      "california"
    ]
  },
  {
    "slug": "florida",
    "name": "Florida",
    "abbr": "FL",
    "agency": "FloridaCommerce, Reemployment Assistance",
    "short": "FloridaCommerce",
    "apply": "https://floridajobs.org/workforce-resources/reemployment-assistance/claimants/apply-for-benefits",
    "source": "https://floridajobs.org/workforce-resources/reemployment-assistance/claimants/apply-for-benefits",
    "max": 275,
    "min": 32,
    "weeks": "up to 12 weeks",
    "weeksTitle": "12 Weeks",
    "maxLabel": "$275",
    "total": "Maximum benefit amount of $3,300",
    "formula": "Florida divides high-quarter wages by 26, subject to a $32 minimum and $275 maximum. Total benefits are the lesser of 25% of base-period wages or $3,300.",
    "example": "Example only: $7,800 in the high quarter \u00f7 26 = $300, so the $275 cap would apply before other eligibility rules.",
    "duration": "Florida currently pays up to 12 weeks. The $3,300 total cap means a person at the $275 maximum reaches the dollar limit in 12 full weeks.",
    "unique": "Florida pays one of the lowest maximums in the country \u2014 $275 a week and $3,300 in total.",
    "dependents": "Florida does not add a separate dependent allowance to the $275 maximum.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard equal to eight times the federal minimum wage. Report earnings in Reconnect; FloridaCommerce determines any reduction.",
    "extra": [
      "Why is Florida\u2019s maximum only $275?",
      "The $275 weekly cap and $3,300 total cap are set in Florida law. Duration is also tied to the state unemployment rate and is currently up to 12 weeks."
    ],
    "related": [
      "georgia",
      "texas",
      "north-carolina"
    ]
  },
  {
    "slug": "pennsylvania",
    "name": "Pennsylvania",
    "abbr": "PA",
    "agency": "Pennsylvania Department of Labor & Industry, Office of Unemployment Compensation",
    "short": "PA L&I",
    "apply": "https://www.pa.gov/services/dli/apply-for-unemployment-compensation-benefits",
    "source": "https://www.pa.gov/services/dli/apply-for-unemployment-compensation-benefits",
    "max": 605,
    "min": 68,
    "weeks": "18\u201326 weeks",
    "weeksTitle": "18\u201326 Weeks",
    "maxLabel": "$605, or $613 with maximum dependent allowance",
    "total": "Weekly amount multiplied by your credit weeks, up to 26 weeks",
    "formula": "Pennsylvania uses a benefit table based mainly on high-quarter wages. A common approximation is about 4% of high-quarter wages, adjusted by the state table and capped at $605 before dependent allowance.",
    "example": "Example only: 4% of a $7,800 high quarter is $312; the official table determines the payable amount.",
    "duration": "Duration equals your base-year credit weeks, from 18 to 26 weeks for a valid claim. It is based on weeks of work and wages, not the current unemployment rate.",
    "unique": "Dependents can raise the cap by up to $8, to $613, and the 2026 base maximum stayed at $605.",
    "dependents": "Pennsylvania adds $5 for a dependent spouse and $3 for one dependent child, up to $8 total, producing a $613 maximum when both allowances apply.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard of the greater of $21 or 30% of your weekly benefit amount. Report all earnings to PA L&I.",
    "extra": [
      "What are Pennsylvania credit weeks?",
      "Credit weeks are base-year weeks in which you earned enough wages to count toward duration. Your number of credit weeks sets an 18\u201326 week benefit duration."
    ],
    "related": [
      "new-york",
      "ohio",
      "illinois"
    ]
  },
  {
    "slug": "illinois",
    "name": "Illinois",
    "abbr": "IL",
    "agency": "Illinois Department of Employment Security",
    "short": "IDES",
    "apply": "https://ides.illinois.gov",
    "source": "https://ides.illinois.gov",
    "max": 628,
    "min": null,
    "weeks": "up to 26 weeks",
    "weeksTitle": "26 Weeks",
    "maxLabel": "$628 individual; $748 with nonworking spouse; $859 with dependent children",
    "total": "26 \u00d7 weekly benefit amount, including any dependent allowance",
    "formula": "Illinois generally pays 47% of the average weekly wage in your two highest base-period quarters, subject to the 2026 caps by dependent status.",
    "example": "Example only: an $800 average weekly wage in the two highest quarters \u00d7 47% = $376 a week before dependent allowance.",
    "duration": "Illinois pays up to 26 times the weekly benefit amount, including dependent allowance where applicable.",
    "unique": "Dependents materially raise the Illinois cap: $628 for an individual, $748 with a nonworking spouse, and $859 with dependent children for benefit years beginning in 2026.",
    "dependents": "For 2026 benefit years, IDES lists maximums of $628 for an individual, $748 with a nonworking spouse, and $859 with dependent children.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard of one-half of your weekly benefit amount. Report all earnings to IDES.",
    "extra": [
      "How much more can Illinois pay with dependents?",
      "The 2026 maximum is $748 with a nonworking spouse and $859 with dependent children, compared with $628 for an individual."
    ],
    "related": [
      "michigan",
      "ohio",
      "pennsylvania"
    ]
  },
  {
    "slug": "ohio",
    "name": "Ohio",
    "abbr": "OH",
    "agency": "Ohio Department of Job and Family Services",
    "short": "ODJFS",
    "apply": "https://unemployment.ohio.gov",
    "source": "https://unemployment.ohio.gov",
    "max": 624,
    "min": 176,
    "weeks": "20\u201326 weeks",
    "weeksTitle": "20\u201326 Weeks",
    "maxLabel": "$624 with no dependents; up to $842 with three or more dependents",
    "total": "Weekly amount multiplied by qualifying weeks, up to 26 weeks",
    "formula": "Ohio generally pays 50% of your average weekly wage during the base period, subject to a cap based on dependency class.",
    "example": "Example only: an $800 average weekly wage \u00d7 50% = $400 a week, below the no-dependent cap.",
    "duration": "Duration equals your number of base-period qualifying weeks, from 20 to 26. It is not automatically 26 weeks.",
    "unique": "Ohio\u2019s cap depends on dependency class, and duration depends on qualifying weeks rather than a flat 26-week promise.",
    "dependents": "ODJFS and federal tables support a $624 maximum with no dependents and up to $842 with three or more dependents. Because we could not verify the one-or-two-dependent cap on an official ODJFS page during this review, check your monetary determination for that class.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard of one-fifth of your weekly benefit amount. Report all earnings to ODJFS.",
    "extra": [
      "How much more can Ohio pay with dependents?",
      "The verified maximum rises from $624 with no dependents to $842 with three or more dependents. Confirm the one-or-two-dependent class on your ODJFS monetary determination."
    ],
    "related": [
      "pennsylvania",
      "michigan",
      "illinois"
    ]
  },
  {
    "slug": "georgia",
    "name": "Georgia",
    "abbr": "GA",
    "agency": "Georgia Department of Labor",
    "short": "GDOL",
    "apply": "https://dol.georgia.gov/get-unemployment-assistance",
    "source": "https://dol.georgia.gov/get-unemployment-assistance",
    "max": 365,
    "min": 55,
    "weeks": "currently up to 14 weeks",
    "weeksTitle": "14 Weeks",
    "maxLabel": "$365",
    "total": "Up to $5,110 at the current maximum and current 14-week duration",
    "formula": "Georgia uses the highest two base-period quarters divided by 42, or the high quarter divided by 21 where that method applies, subject to the $55\u2013$365 range.",
    "example": "Example only: $12,600 in the highest two quarters \u00f7 42 = $300 a week.",
    "duration": "Georgia duration slides from 14 to 26 weeks with the state unemployment rate. The current tier is 14 weeks; GDOL resets the tier using the rate schedule in state law.",
    "unique": "Duration is tied to the state unemployment rate, so the week limit can change even when the $365 weekly cap does not.",
    "dependents": "Georgia does not add a separate dependent allowance to the $365 maximum.",
    "parttime": "The U.S. Department of Labor July 2026 table lists a $50 earnings disregard. Report all earnings to GDOL.",
    "extra": [
      "Why did Georgia\u2019s number of weeks change?",
      "Georgia law ties duration to the state unemployment rate on a 14\u201326 week sliding scale. The current tier is 14 weeks."
    ],
    "related": [
      "florida",
      "north-carolina",
      "texas"
    ]
  },
  {
    "slug": "north-carolina",
    "name": "North Carolina",
    "abbr": "NC",
    "agency": "N.C. Division of Employment Security",
    "short": "N.C. DES",
    "apply": "https://www.des.nc.gov/individuals/apply-ui",
    "source": "https://www.des.nc.gov/individuals/apply-ui",
    "max": 350,
    "min": 15,
    "weeks": "currently up to 12 weeks",
    "weeksTitle": "12 Weeks",
    "maxLabel": "$350",
    "total": "Up to $4,200 at the current maximum and current 12-week duration",
    "formula": "North Carolina divides wages in the last two base-period quarters by 52, subject to the $15 minimum and $350 maximum.",
    "example": "Example only: $15,600 in the last two base-period quarters \u00f7 52 = $300 a week.",
    "duration": "North Carolina duration slides from 12 to 20 weeks with the state unemployment rate and is recalculated on January 1 and July 1. The current maximum is 12 weeks.",
    "unique": "Duration is tied to the state unemployment rate, so the week limit can change twice a year while the $350 cap remains fixed by statute.",
    "dependents": "North Carolina does not add a separate dependent allowance to the $350 maximum.",
    "parttime": "The U.S. Department of Labor July 2026 table lists an earnings disregard of 20% of your weekly benefit amount. Report all earnings to N.C. DES.",
    "extra": [
      "Why did North Carolina\u2019s number of weeks change?",
      "State law ties duration to the unemployment rate on a 12\u201320 week scale, recalculated each January and July. The current maximum is 12 weeks."
    ],
    "related": [
      "georgia",
      "florida",
      "pennsylvania"
    ]
  },
  {
    "slug": "michigan",
    "name": "Michigan",
    "abbr": "MI",
    "agency": "Michigan Unemployment Insurance Agency",
    "short": "Michigan UIA",
    "apply": "https://www.michigan.gov/leo/bureaus-agencies/uia/tools/claimant-roadmap",
    "source": "https://www.michigan.gov/leo/news/2026/12/09/maximum-weekly-unemployment-benefit-rate-increases-to-$614-on-jan-1-2027",
    "max": 530,
    "min": null,
    "weeks": "up to 26 weeks",
    "weeksTitle": "26 Weeks",
    "maxLabel": "$530 maximum rate; dependent allowance $19.33 per dependent, up to five, stated separately",
    "total": "Duration is based on 43% of base-period wages divided by the weekly amount, up to 26 weeks",
    "formula": "Michigan multiplies high-quarter wages by 4.1%, then applies the statutory maximum and any dependent allowance rules.",
    "example": "Example only: $7,800 in the high quarter \u00d7 4.1% = $319.80 a week before any dependent allowance and agency rounding.",
    "duration": "Michigan now pays up to 26 weeks. Actual duration is based on 43% of base-period wages divided by the weekly benefit amount, within the statutory minimum and maximum.",
    "unique": "The maximum rate rises again to $614 for new claims filed on or after January 1, 2027; the current maximum rate is $530.",
    "dependents": "Michigan lists a dependent allowance of $19.33 per dependent, up to five, separately from the $530 maximum rate. Do not add them into a single advertised cap without checking your monetary determination.",
    "parttime": "Earnings can reduce a weekly payment and must be reported during certification. Michigan UIA applies its partial-benefit formula to the wages and hours you report.",
    "extra": [
      "When does Michigan\u2019s maximum increase to $614?",
      "For new claims filed on or after January 1, 2027. Existing claims do not automatically move to the higher maximum."
    ],
    "related": [
      "illinois",
      "ohio",
      "pennsylvania"
    ]
  }
];
export const dolJuly2026 = 'https://oui.doleta.gov/unemploy/content/sigpros/2020-2029/July2026.pdf';

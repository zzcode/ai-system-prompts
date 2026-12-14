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
  },
{
  "slug": "arizona",
  "name": "Arizona",
  "abbr": "AZ",
  "agency": "Arizona Department of Economic Security",
  "short": "DES",
  "apply": "https://uibenefits.az.gov/",
  "source": "https://des.az.gov/services/employment/unemployment-individual/eligibility-unemployment-insurance-benefits",
  "max": 320,
  "min": null,
  "weeks": "up to 24 weeks at the current trigger",
  "weeksTitle": "24 Weeks",
  "maxLabel": "$320",
  "total": "The lesser of 24 (or 26 in higher-unemployment periods) times your weekly amount or one-third of base-period wages",
  "formula": "Arizona multiplies wages in your highest base-period quarter by 4% (about one twenty-fifth), rounded to the nearest dollar, subject to the $320 maximum.",
  "example": "Example only: $7,800 in the highest quarter x 4% = $312 a week.",
  "duration": "Arizona duration switches with the state unemployment rate: 24 weeks when the rate is below 5%, 26 weeks at or above it. Confirm the current trigger in your DES determination; total benefits are also capped at one-third of base-period wages.",
  "unique": "Arizona has one of the narrowest benefit ranges in the country and a duration that moves with the state unemployment rate.",
  "dependents": "Arizona does not add a separate dependent allowance to the $320 maximum.",
  "parttime": "The first $160 a week of part-time earnings is disregarded; earnings above that reduce the weekly payment dollar for dollar, and a week with earnings at or above your benefit amount pays $0. Report all earnings.",
  "extra": [
    "Did Arizona's maximum change recently?",
    "No. The $320 maximum has been in place since July 2022. The application portal moved to CACTUS in 2025, but the dollar cap did not change."
  ],
  "related": [
    "california",
    "texas",
    "colorado"
  ]
},
{
  "slug": "washington",
  "name": "Washington",
  "abbr": "WA",
  "agency": "Washington Employment Security Department",
  "short": "ESD",
  "apply": "https://esd.wa.gov/get-financial-help/unemployment-benefits/applying-unemployment-benefits/how-apply-unemployment-benefits",
  "source": "https://esd.wa.gov/get-financial-help/unemployment-benefits/understand-your-claim-benefit-estimate",
  "max": 1208,
  "min": null,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$1,208",
  "total": "The lesser of 26 times your weekly amount or one-third of base-year wages",
  "formula": "Washington averages your two highest base-year quarters and multiplies by 0.0385, rounded down. You also need at least 680 hours of covered work in the base year.",
  "example": "Example only: two highest quarters of $9,100 and $8,450 average $8,775 x 0.0385 = $337 a week.",
  "duration": "Washington pays for up to 26 weeks, but total benefits cannot exceed one-third of base-year wages, so many claimants qualify for fewer than 26 full payments.",
  "unique": "At $1,208, Washington has the highest maximum weekly benefit in the United States for claims from July 2026, and it recalculates every July.",
  "dependents": "Washington does not add a separate dependent allowance to the $1,208 maximum.",
  "parttime": "A small earnings disregard applies and most part-time earnings reduce the weekly payment. Report all hours and gross earnings during weekly certification; ESD applies the exact reduction.",
  "extra": [
    "Why is my Washington benefit below the $383 minimum I saw?",
    "The $383 figure is the nominal minimum for the standard formula. If your calculated amount is lower, ESD can pay based on your own average weekly wage instead, so some payments fall below $383."
  ],
  "related": [
    "california",
    "colorado",
    "michigan"
  ]
},
{
  "slug": "massachusetts",
  "name": "Massachusetts",
  "abbr": "MA",
  "agency": "Massachusetts Department of Unemployment Assistance",
  "short": "DUA",
  "apply": "https://www.mass.gov/dua",
  "source": "https://www.mass.gov/info-details/how-unemployment-insurance-benefits-are-determined",
  "max": 1154,
  "min": null,
  "weeks": "up to 30 weeks",
  "weeksTitle": "30 Weeks",
  "maxLabel": "$1,154, plus $25 per dependent child",
  "total": "The lesser of 30 times your weekly amount or 36% of base-period wages",
  "formula": "Massachusetts pays about 50% of your average weekly wage, where the average is the sum of your two highest base-period quarters divided by 26 — so the weekly amount is roughly that sum divided by 52.",
  "example": "Example only: two highest quarters totaling $15,600 / 52 = $300 a week before any dependent allowance.",
  "duration": "Massachusetts is the only state that can pay up to 30 weeks of regular benefits, subject to the 36%-of-base-period-wages total cap. Actual weeks can be lower in low-unemployment periods; your DUA determination controls.",
  "unique": "The combination of a $1,154 maximum, $25 per dependent child on top, and up to 30 weeks makes Massachusetts the largest regular-benefit package in the country.",
  "dependents": "Massachusetts adds $25 a week per dependent child on top of the weekly amount, including at the $1,154 maximum. A spouse does not count for this allowance.",
  "parttime": "Earnings up to one-third of your weekly benefit amount are disregarded; earnings above that reduce the payment dollar for dollar. Report all earnings.",
  "extra": [
    "When did the Massachusetts maximum become $1,154?",
    "For benefit years beginning on or after October 4, 2026, up from $1,105. DUA recalculates the maximum each October."
  ],
  "related": [
    "new-york",
    "pennsylvania",
    "new-jersey"
  ]
},
{
  "slug": "virginia",
  "name": "Virginia",
  "abbr": "VA",
  "agency": "Virginia Employment Commission",
  "short": "VEC",
  "apply": "https://www.vec.virginia.gov/unemployed/benefits-roadmap",
  "source": "https://www.vec.virginia.gov/news/virginia-unemployment-benefits-increasing-july",
  "max": 478,
  "min": 160,
  "weeks": "12 to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$478",
  "total": "12 to 26 weeks from the statutory benefit table, based on base-period wages",
  "formula": "Virginia uses a statutory table, not a divisor: your two highest base-period quarters set the weekly amount, from $160 up to $478 for claims from July 5, 2026.",
  "example": "The maximum $478 requires about $18,900 or more in the two highest quarters combined, per the VEC announcement.",
  "duration": "Duration runs from 12 to 26 weeks on the same benefit table. Reaching 26 weeks generally requires total base-period wages around twice the two highest quarters.",
  "unique": "Virginia raised its maximum twice in 2026 — to $430 in January and $478 from July 5 — and the higher amount applies only to new claims.",
  "dependents": "Virginia does not add a separate dependent allowance to the $478 maximum.",
  "parttime": "The first $100 a week of part-time earnings is disregarded. If gross earnings for the week reach your benefit amount, that week pays $0. Report all earnings.",
  "extra": [
    "I filed before July 5, 2026. Do I get $478?",
    "No. The $478 maximum and $160 minimum apply to new claims from July 5, 2026. Earlier claims keep the maximum in effect when they were filed."
  ],
  "related": [
    "north-carolina",
    "pennsylvania",
    "georgia"
  ]
},
{
  "slug": "new-jersey",
  "name": "New Jersey",
  "abbr": "NJ",
  "agency": "New Jersey Department of Labor and Workforce Development",
  "short": "NJDOL",
  "apply": "https://myunemployment.nj.gov/before/about/howtoapply/applyonline.shtml",
  "source": "https://www.nj.gov/labor/lwdhome/press/2025/20251229_newbenefitrates2026.shtml",
  "max": 905,
  "min": null,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$905",
  "total": "One week of benefits for each base week worked, up to 26 weeks",
  "formula": "New Jersey pays 60% of your average weekly wage in the base year, capped at $905 for 2026. Eligibility needs 20 base weeks (each at least $310 in 2026) or $15,500 in base-year earnings.",
  "example": "Example only: average weekly wage of $800 x 60% = $480 a week before any dependent allowance.",
  "duration": "You receive one week of benefits for each base week in your base year, up to 26 weeks — so weeks worked, not just wages, set your duration.",
  "unique": "A 60% wage replacement rate, percentage-based dependent allowances and duration tied to base weeks make New Jersey's formula unlike any other state.",
  "dependents": "If you are below the maximum, New Jersey adds 7% of your weekly amount for the first dependent and 4% each for the second and third, without exceeding $905 in total.",
  "parttime": "Earnings up to the greater of 20% of your weekly amount or $5 are disregarded; earnings above that reduce the payment dollar for dollar. Report all earnings.",
  "extra": [
    "Did the New Jersey maximum change for 2026?",
    "Yes. It rose from $875 to $905 on January 1, 2026, recalculated from the state average weekly wage."
  ],
  "related": [
    "new-york",
    "pennsylvania",
    "massachusetts"
  ]
},
{
  "slug": "colorado",
  "name": "Colorado",
  "abbr": "CO",
  "agency": "Colorado Department of Labor and Employment",
  "short": "CDLE",
  "apply": "https://cdle.colorado.gov/ui/claimants/claimant-guide/applying-for-benefits",
  "source": "https://cdle.colorado.gov/ui/claimants/resources/faqs",
  "max": 884,
  "min": null,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$884 (second formula; first formula caps at $804)",
  "total": "Up to 26 weeks, subject to the total-benefit rule in your CDLE determination",
  "formula": "Colorado runs two formulas and pays the higher: about 60% of the average weekly wage in your two highest consecutive quarters (capped at $804), or about 50% of your base-period average weekly wage (capped at $884).",
  "example": "Most claimants land under the first formula; the $884 cap only matters for higher, steadier earnings across the whole base period.",
  "duration": "Colorado pays for up to 26 weeks. Your monetary determination from CDLE states your exact weekly amount and total.",
  "unique": "Colorado is the only state with two formulas and two caps — the headline $884 is reachable only through the second formula.",
  "dependents": "Colorado does not add a separate dependent allowance to the maximum.",
  "parttime": "You can earn up to 50% of your weekly benefit amount and still receive the full payment; earnings above that reduce it dollar for dollar, and you must work fewer than 32 hours in the week. Report all earnings.",
  "extra": [
    "Why does Colorado show two maximums, $804 and $884?",
    "Each formula has its own cap. CDLE calculates both and pays the higher result, so your personal maximum depends on your wage pattern."
  ],
  "related": [
    "arizona",
    "washington",
    "texas"
  ]
},
{
  "slug": "tennessee",
  "name": "Tennessee",
  "abbr": "TN",
  "agency": "Tennessee Department of Labor and Workforce Development",
  "short": "TDLWD",
  "apply": "https://www.tn.gov/workforce/unemployment/apply-for-benefits.html",
  "source": "https://www.tn.gov/workforce/unemployment/apply-for-benefits.html",
  "max": 325,
  "min": null,
  "weeks": "12 weeks at the current trigger (up to 20)",
  "weeksTitle": "12 Weeks",
  "maxLabel": "$325",
  "total": "12 weeks while the state unemployment rate is at or below 5.5%, rising to at most 20 weeks",
  "formula": "Tennessee uses a statutory benefit table based on the average of your two highest base-period quarters, up to $325 a week.",
  "example": "At the maximum, 12 weeks x $325 = $3,900 total — among the smallest regular-benefit totals in the country.",
  "duration": "Duration is tied to the state unemployment rate: 12 weeks at or below 5.5%, plus one week for each additional half-point, up to 20 weeks.",
  "unique": "Tennessee pairs a $325 maximum with the shortest regular duration in the country — 12 weeks at the current trigger.",
  "dependents": "Tennessee does not add a separate dependent allowance to the $325 maximum.",
  "parttime": "Earnings up to the greater of $50 or 25% of your weekly amount are disregarded; earnings above that reduce the payment. Report all earnings when you certify.",
  "extra": [
    "Why only 12 weeks in Tennessee?",
    "A 2021 law, effective December 2023, tied duration to the state unemployment rate instead of a flat 26 weeks. At low unemployment the maximum is 12 weeks."
  ],
  "related": [
    "georgia",
    "north-carolina",
    "missouri"
  ]
},
{
  "slug": "indiana",
  "name": "Indiana",
  "abbr": "IN",
  "agency": "Indiana Department of Workforce Development",
  "short": "DWD",
  "apply": "https://www.in.gov/dwd/indiana-unemployment/file",
  "source": "https://www.in.gov/dwd/indiana-unemployment/individuals/unemployment-insurance-faq",
  "max": 390,
  "min": null,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$390",
  "total": "Up to 26 weeks, subject to the total-benefit rule in your DWD determination",
  "formula": "Indiana divides total base-period wages by 52 and multiplies by 47%, rounded down — it uses the whole year, not just your highest quarter.",
  "example": "Example only: $31,200 in base-period wages / 52 x 47% = $282 a week.",
  "duration": "Indiana pays for up to 26 weeks. Your Uplink monetary determination states the exact total.",
  "unique": "Because Indiana averages the full year and caps benefits at $390, ordinary full-time wages already reach the maximum — a strong quarter does not raise your amount.",
  "dependents": "Indiana does not add a separate dependent allowance to the $390 maximum.",
  "parttime": "The first $100 a week of part-time earnings is disregarded; earnings above that reduce the payment dollar for dollar. Report all earnings.",
  "extra": [
    "When did Indiana last raise its $390 maximum?",
    "The maximum is set in state law and has not increased in over a decade, which is why full-time workers commonly hit the cap."
  ],
  "related": [
    "ohio",
    "illinois",
    "michigan"
  ]
},
{
  "slug": "missouri",
  "name": "Missouri",
  "abbr": "MO",
  "agency": "Missouri Division of Employment Security",
  "short": "DES",
  "apply": "https://uinteract.labor.mo.gov/",
  "source": "https://labor.mo.gov/faqs/knowledge-base/how-much-can-claimants-receive",
  "max": 320,
  "min": null,
  "weeks": "up to 20 weeks",
  "weeksTitle": "20 Weeks",
  "maxLabel": "$320",
  "total": "The lesser of 20 times your weekly amount or one-third of base-period wages",
  "formula": "Missouri averages your two highest base-period quarters and multiplies by 4%, rounded down to an even dollar amount, subject to the $320 maximum. Wages counted per quarter are capped.",
  "example": "Example only: two highest quarters averaging $7,800 x 4% = $312 a week.",
  "duration": "Missouri pays for up to 20 weeks, with total benefits capped at one-third of base-period wages — a maximum total of $6,400 at the $320 cap.",
  "unique": "Missouri combines a $320 cap unchanged since 2008 with a 20-week limit, one of the leanest regular-benefit packages in the country.",
  "dependents": "Missouri does not add a separate dependent allowance to the $320 maximum.",
  "parttime": "Earnings up to the greater of $20 or 20% of your weekly amount are disregarded; earnings above that reduce the payment. Report all earnings.",
  "extra": [
    "Is Missouri's maximum really still $320?",
    "Yes. The $320 maximum is written into state law and has not changed since 2008, and duration is capped at 20 weeks."
  ],
  "related": [
    "illinois",
    "tennessee",
    "indiana"
  ]
},
{
  "slug": "wisconsin",
  "name": "Wisconsin",
  "abbr": "WI",
  "agency": "Wisconsin Department of Workforce Development",
  "short": "DWD",
  "apply": "https://my.unemployment.wisconsin.gov/",
  "source": "https://dwd.wisconsin.gov/ui/claimant/qualifying-wages",
  "max": 370,
  "min": 54,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$370",
  "total": "The lesser of 26 times your weekly amount or 40% of base-period wages",
  "formula": "Wisconsin multiplies wages in your highest base-period quarter by 4%, rounded down, between the $54 minimum and $370 maximum. Reaching $370 needs at least $9,250 in the highest quarter.",
  "example": "Example only: $7,800 in the highest quarter x 4% = $312 a week.",
  "duration": "Wisconsin pays for up to 26 weeks, but total benefits cannot exceed 40% of base-period wages. There is a one-week waiting period.",
  "unique": "Wisconsin's part-time rule is unique: after a $30 disregard, 67% of remaining earnings is deducted — and earning over $500 in a week disqualifies that week entirely.",
  "dependents": "Wisconsin does not add a separate dependent allowance to the $370 maximum.",
  "parttime": "The first $30 of weekly earnings is disregarded, then 67% of the rest is deducted from your benefit. Earning more than $500 or working 32 or more hours in a week makes that week ineligible. Report all earnings and hours.",
  "extra": [
    "What wages do I need for Wisconsin's $370 maximum?",
    "At least $9,250 in your highest base-period quarter. The minimum $54 corresponds to $1,350 in the highest quarter."
  ],
  "related": [
    "illinois",
    "michigan",
    "indiana"
  ]
}
];
export const dolJuly2026 = 'https://oui.doleta.gov/unemploy/content/sigpros/2020-2029/July2026.pdf';

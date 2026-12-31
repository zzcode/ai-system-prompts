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
    "source": "https://edd.ca.gov/en/Unemployment/UI-Calculator",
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
    "apply": "https://jfs.ohio.gov/unemployment-services",
    "source": "https://jfs.ohio.gov/unemployment-services",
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
  "apply": "https://www.nj.gov/labor/myunemployment/before/about/howtoapply/applyonline.shtml",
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
},
{
  "slug": "alabama",
  "name": "Alabama",
  "abbr": "AL",
  "agency": "Alabama Department of Workforce",
  "short": "ADOW",
  "apply": "https://uiclaimantportal.labor.alabama.gov/Home",
  "source": "https://adol.alabama.gov/",
  "max": 275,
  "min": 45,
  "weeks": "currently up to 14 weeks",
  "weeksTitle": "14 Weeks",
  "maxLabel": "$275",
  "total": "The lesser of your weekly amount times the current duration or one-quarter of base-period wages",
  "formula": "Alabama averages wages in your two highest base-period quarters and divides by 26, between the $45 minimum and $275 maximum set in state law.",
  "example": "Example only: two highest quarters averaging $7,800 ÷ 26 = $300, so the $275 cap would apply.",
  "duration": "Alabama currently pays up to 14 weeks. State law sets a sliding scale of 14 to 20 weeks tied to the unemployment rate, so duration rises only when joblessness is higher.",
  "unique": "Alabama's $275 cap has not changed since January 1, 2020 and is not indexed to wages. The agency was renamed the Department of Workforce in 2025; older pages may use the old name.",
  "dependents": "Alabama does not add a separate dependent allowance to the $275 maximum.",
  "parttime": "Report all part-time earnings when you certify. Alabama's earnings-disregard figure was not clear in the federal July 2026 table, so confirm the reduction with ADOW rather than estimating it yourself.",
  "extra": [
    "Why does Alabama only pay 14 weeks of unemployment?",
    "Duration slides between 14 and 20 weeks with the state unemployment rate; 14 weeks is the current tier. The $275 weekly cap is fixed in law and has not risen since 2020."
  ],
  "related": [
    "georgia",
    "tennessee",
    "mississippi"
  ]
},
{
  "slug": "alaska",
  "name": "Alaska",
  "abbr": "AK",
  "agency": "Alaska Department of Labor and Workforce Development",
  "short": "DOLWD",
  "apply": "https://my.alaska.gov/",
  "source": "https://dol.alaska.gov/unemployment/ui-general-info.htm",
  "max": 370,
  "min": 56,
  "weeks": "16–26 weeks",
  "weeksTitle": "16–26 Weeks",
  "maxLabel": "$370, or up to $442 with dependent allowances",
  "total": "16 to 26 times your weekly amount, based on your wage distribution",
  "formula": "Alaska looks up your weekly amount in a table based on total base-period wages. Reaching the $370 maximum takes about $41,750 in base-period wages.",
  "example": "Example only: base-period wages of $41,750 or more reach the $370 cap before dependent allowances; lower totals are read from the state table.",
  "duration": "Alaska pays 16 to 26 weeks depending on how your base-period wages are distributed across quarters.",
  "unique": "A scheduled increase takes effect January 3, 2027: new claims then use a $470 maximum and $72 per dependent child. Claims filed before that date use the $370 maximum on this page.",
  "dependents": "Alaska adds $24 per dependent child for up to three children, raising the maximum to $442. From January 3, 2027 the allowance becomes $72 per child.",
  "parttime": "The federal July 2026 table lists an earnings disregard of the first $50 plus one-fourth of earnings above that. Report all earnings to DOLWD.",
  "extra": [
    "Is Alaska's unemployment maximum going up in 2027?",
    "Yes. For new claims from January 3, 2027, the maximum rises to $470 a week with $72 per dependent child. Earlier claims use the $370 maximum."
  ],
  "related": [
    "washington",
    "oregon",
    "idaho"
  ]
},
{
  "slug": "arkansas",
  "name": "Arkansas",
  "abbr": "AR",
  "agency": "Arkansas Division of Workforce Services (Division of Reemployment)",
  "short": "ADWS",
  "apply": "https://www.ezarc.adws.arkansas.gov/",
  "source": "https://reemployment.arkansas.gov/wp-content/uploads/2026/07/UI-Handbook-2026-Final.pdf",
  "max": 451,
  "min": 81,
  "weeks": "up to 12 weeks",
  "weeksTitle": "12 Weeks",
  "maxLabel": "$451",
  "total": "The lesser of 12 times your weekly amount or one-third of base-period wages",
  "formula": "Arkansas averages your four base-period quarters and divides by 26 — the same as total base-period wages divided by 104 — between $81 and $451.",
  "example": "Example only: four quarters averaging $7,800 ÷ 26 = $300 a week.",
  "duration": "Arkansas pays up to 12 weeks, one of the shortest durations in the country. The 12-week limit applies to claims filed from January 1, 2024.",
  "unique": "The $451 maximum has been frozen since July 1, 2012, while duration was cut to 12 weeks in 2024. Note the EZARC portal keeps set hours: weekdays 6 a.m.–6 p.m. and Sundays 7 a.m.–6 p.m. Central.",
  "dependents": "Arkansas does not add a separate dependent allowance to the $451 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 40% of your weekly benefit amount. Report all earnings to ADWS.",
  "extra": [
    "Why does Arkansas only pay 12 weeks?",
    "State law (Act 196) set duration at 12 weeks for claims from January 1, 2024. The $451 weekly maximum has not changed since 2012."
  ],
  "related": [
    "missouri",
    "tennessee",
    "oklahoma"
  ]
},
{
  "slug": "connecticut",
  "name": "Connecticut",
  "abbr": "CT",
  "agency": "Connecticut Department of Labor",
  "short": "CTDOL",
  "apply": "https://portal.ct.gov/dol/unemployment-benefits",
  "source": "https://portal.ct.gov/dol/knowledge-base/articles/unemployment-taxes/tax-rates-and-taxable-wage-base",
  "max": 721,
  "min": 44,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$721, or up to $796 with dependent allowances",
  "total": "Up to 26 times your weekly benefit rate",
  "formula": "Connecticut averages your two highest base-period quarters and divides by 26 (construction workers use the highest quarter), between $44 and $721.",
  "example": "Example only: two highest quarters averaging $7,800 ÷ 26 = $300 a week before dependent allowance.",
  "duration": "Connecticut pays up to 26 weeks at a uniform duration.",
  "unique": "The $721 maximum is frozen until the first Sunday of October 2028. The minimum rises from $44 to $45 on January 1, 2027.",
  "dependents": "Connecticut adds $15 per dependent for up to five dependents, raising the maximum to $796.",
  "parttime": "The federal July 2026 table lists an earnings disregard of one-third of wages. Report all earnings through ReEmployCT.",
  "extra": [
    "Does Connecticut pay extra for dependents?",
    "Yes: $15 per dependent for up to five dependents, so the maximum rises from $721 to $796."
  ],
  "related": [
    "massachusetts",
    "new-york",
    "rhode-island"
  ]
},
{
  "slug": "delaware",
  "name": "Delaware",
  "abbr": "DE",
  "agency": "Delaware Department of Labor, Division of Unemployment Insurance",
  "short": "DUI",
  "apply": "https://labor.delaware.gov/divisions/unemployment-insurance/claimant-services/",
  "source": "https://labor.delaware.gov/divisions/unemployment-insurance/claimant-services/",
  "max": 450,
  "min": 20,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$450",
  "total": "The lesser of 26 times your weekly amount or one-half of base-period wages",
  "formula": "Delaware adds wages in your two highest base-period quarters and divides by 46, between $20 and $450.",
  "example": "Example only: two highest quarters totaling $15,600 ÷ 46 = about $339 a week.",
  "duration": "Delaware pays up to 26 weeks, subject to the total-benefit cap of one-half of base-period wages.",
  "unique": "The $450 maximum applies to benefit years beginning on or after April 2, 2023. Older Delaware handbooks still show $400; the statute and current FAQ use $450.",
  "dependents": "Delaware does not add a separate dependent allowance to the $450 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of the greater of $10 or 50% of your weekly benefit amount. Report all earnings to DUI.",
  "extra": [
    "Is Delaware's maximum $400 or $450?",
    "$450 for benefit years beginning on or after April 2, 2023. The $400 figure in the 2020 handbook is outdated."
  ],
  "related": [
    "pennsylvania",
    "maryland",
    "new-jersey"
  ]
},
{
  "slug": "district-of-columbia",
  "name": "District of Columbia",
  "abbr": "DC",
  "agency": "DC Department of Employment Services",
  "short": "DOES",
  "apply": "https://dcnetworks.org/",
  "source": "https://does.dc.gov/",
  "max": 444,
  "min": 50,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$444",
  "total": "Up to 26 times your weekly benefit amount",
  "formula": "The District divides your highest base-period quarter by 26 and rounds up to the next dollar, between $50 and $444.",
  "example": "Example only: $7,800 in the highest quarter ÷ 26 = $300 a week.",
  "duration": "The District pays up to 26 weeks at a uniform duration.",
  "unique": "The $444 maximum has applied since January 5, 2020. It is reviewed annually, so check DOES for the 2027 figure after the new year. New claims are filed online with ID.me; DOES stopped taking new claims by phone in September 2025.",
  "dependents": "The District does not add a separate dependent allowance to the $444 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of one-third of wages. Report all earnings to DOES.",
  "extra": [
    "Where do I file for unemployment in Washington, D.C.?",
    "Online through the DOES claimant portal with ID.me identity verification. KodaTools is not a government site and cannot take your claim."
  ],
  "related": [
    "maryland",
    "virginia",
    "west-virginia"
  ]
},
{
  "slug": "hawaii",
  "name": "Hawaii",
  "abbr": "HI",
  "agency": "Hawaii Department of Labor and Industrial Relations",
  "short": "DLIR",
  "apply": "https://huiclaims.hawaii.gov/",
  "source": "https://labor.hawaii.gov/",
  "max": 868,
  "min": 5,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$868",
  "total": "26 times your weekly benefit amount",
  "formula": "Hawaii divides your highest base-period quarter by 21 — a more generous divisor than most states — between $5 and $868 for 2026.",
  "example": "Example only: $7,800 in the highest quarter ÷ 21 = about $371 a week.",
  "duration": "Hawaii pays up to 26 weeks at a uniform duration.",
  "unique": "Hawaii's $868 maximum for calendar 2026 (up from $835 in 2025) is among the highest in the country and resets each January; the 2027 figure had not been published when this page was reviewed.",
  "dependents": "Hawaii does not add a separate dependent allowance to the $868 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of $150. Report all earnings to DLIR.",
  "extra": [
    "Why is Hawaii's maximum so high?",
    "The cap is tied to the state average weekly wage and the formula divides your highest quarter by 21 instead of 26, producing higher amounts. It resets every January."
  ],
  "related": [
    "california",
    "oregon",
    "washington"
  ]
},
{
  "slug": "idaho",
  "name": "Idaho",
  "abbr": "ID",
  "agency": "Idaho Department of Labor",
  "short": "Idaho Labor",
  "apply": "https://www2.labor.idaho.gov/claimantportal",
  "source": "https://www.labor.idaho.gov/wp-content/uploads/2024/12/AO.683.pdf",
  "max": 624,
  "min": 72,
  "weeks": "currently 10–21 weeks",
  "weeksTitle": "21 Weeks",
  "maxLabel": "$624",
  "total": "Your weekly amount times your eligible weeks (currently 10–21)",
  "formula": "Idaho divides your highest base-period quarter by 26, between $72 and $624. Your number of weeks comes from a table combining your wage ratio and the state unemployment rate.",
  "example": "Example only: $7,800 in the highest quarter ÷ 26 = $300 a week.",
  "duration": "Idaho currently pays 10 to 21 weeks. The statutory range is 10 to 26 weeks; the current tier reflects a state unemployment rate of about 3.6% and resets each January.",
  "unique": "Idaho is a sliding-duration state: when unemployment is low, maximum weeks fall. The current 21-week cap runs to the first full week of January 2027.",
  "dependents": "Idaho does not add a separate dependent allowance to the $624 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 50% of your weekly benefit amount. Report all earnings to Idaho Labor.",
  "extra": [
    "Why is Idaho's maximum 21 weeks instead of 26?",
    "Weeks slide with the state unemployment rate and your wage pattern. The law allows 10–26 weeks; the current tier tops out at 21."
  ],
  "related": [
    "oregon",
    "utah",
    "montana"
  ]
},
{
  "slug": "iowa",
  "name": "Iowa",
  "abbr": "IA",
  "agency": "Iowa Workforce Development",
  "short": "IWD",
  "apply": "https://www.iowaworks.gov/vosnet/Default.aspx",
  "source": "https://workforce.iowa.gov/",
  "max": 644,
  "min": 96,
  "weeks": "up to 16 weeks",
  "weeksTitle": "16 Weeks",
  "maxLabel": "$644, or up to $790 with dependents",
  "total": "The lesser of 16 times your weekly amount or one-third of base-period wages",
  "formula": "Iowa divides your highest base-period quarter by 23, or by 22, 21, 20 or 19 depending on how many dependents you have, between $96 and $644 before the dependent adjustment.",
  "example": "Example only: $7,800 in the highest quarter ÷ 23 = about $339 a week with no dependents.",
  "duration": "Iowa pays up to 16 weeks. If your employer permanently closed the business, duration can extend to 26 weeks.",
  "unique": "Iowa trades a high weekly maximum for short duration: $644 a week but only 16 weeks. Rates reset each July; the figures here apply to claims from July 5, 2026.",
  "dependents": "Dependents raise both the divisor advantage and the cap: maximums run $668, $692, $729 and up to $790 depending on dependent count.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 25% of your weekly benefit amount. Report all earnings to IWD.",
  "extra": [
    "Can Iowa pay more than 16 weeks?",
    "Only in limited cases such as a permanent business closure, where duration can reach 26 weeks. The regular maximum is 16 weeks."
  ],
  "related": [
    "illinois",
    "missouri",
    "minnesota"
  ]
},
{
  "slug": "kansas",
  "name": "Kansas",
  "abbr": "KS",
  "agency": "Kansas Department of Labor",
  "short": "KDOL",
  "apply": "https://kansasui.gov/",
  "source": "https://www.dol.ks.gov/unemployment/overview",
  "max": 663,
  "min": 165,
  "weeks": "currently up to 16 weeks",
  "weeksTitle": "16 Weeks",
  "maxLabel": "$663",
  "total": "The lesser of your weekly amount times eligible weeks or one-third of base-period wages",
  "formula": "Kansas pays 4.25% of wages in your highest base-period quarter, between $165 and $663 for benefit years starting July 2026 through June 2027.",
  "example": "Example only: $7,800 in the highest quarter × 4.25% = about $332 a week.",
  "duration": "Kansas currently pays up to 16 weeks because the unemployment rate is below 5%. Duration rises to 20 weeks at 5–6% unemployment and 26 weeks at 6% or higher.",
  "unique": "Kansas has one of the highest minimum weekly amounts in the country ($165) but ties duration to the unemployment rate.",
  "dependents": "Kansas does not add a separate dependent allowance to the $663 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 25% of your weekly benefit amount. Report all earnings to KDOL.",
  "extra": [
    "Why does Kansas only pay 16 weeks?",
    "Duration is tied to the unemployment rate: below 5% means 16 weeks, 5–6% means 20, and 6% or more means 26."
  ],
  "related": [
    "missouri",
    "oklahoma",
    "nebraska"
  ]
},
{
  "slug": "kentucky",
  "name": "Kentucky",
  "abbr": "KY",
  "agency": "Kentucky Education and Labor Cabinet, Office of Unemployment Insurance",
  "short": "OUI",
  "apply": "https://uiclaimsportal.ky.gov",
  "source": "https://kcc.ky.gov/career/Pages/Claimant-FAQs.aspx",
  "max": 746,
  "min": 39,
  "weeks": "currently up to 16 weeks",
  "weeksTitle": "16 Weeks",
  "maxLabel": "$746",
  "total": "Your weekly amount times eligible weeks (currently up to 16)",
  "formula": "Kentucky pays 1.1923% of your total base-period wages, between $39 and $746 for claims from July 5, 2026.",
  "example": "Example only: $31,200 in base-period wages × 1.1923% = about $372 a week.",
  "duration": "Kentucky currently pays up to 16 weeks. The statutory range is 16 to 24 weeks, and approved training can extend benefits toward 24 weeks.",
  "unique": "The maximum rose to $746 for claims from July 5, 2026. The U.S. Department of Labor July 2026 table still lists the older $720 figure; this page uses the newer state figure.",
  "dependents": "Kentucky does not add a separate dependent allowance to the $746 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of one-fifth of wages. Report all earnings to OUI.",
  "extra": [
    "Did Kentucky's maximum change in 2026?",
    "Yes. It rose from $720 to $746 for claims filed from July 5, 2026, even though the federal July 2026 table still shows $720."
  ],
  "related": [
    "ohio",
    "indiana",
    "tennessee"
  ]
},
{
  "slug": "louisiana",
  "name": "Louisiana",
  "abbr": "LA",
  "agency": "Louisiana Workforce Commission (Louisiana Works)",
  "short": "LWC",
  "apply": "https://www.louisianaworks.net/HIRE",
  "source": "https://www.laworks.net/Downloads/UI/UIBenefitRightsInformation.pdf",
  "max": 282,
  "min": 35,
  "weeks": "currently up to 12 weeks",
  "weeksTitle": "12 Weeks",
  "maxLabel": "$282",
  "total": "Your weekly amount times eligible weeks (currently up to 12)",
  "formula": "Louisiana averages your four base-period quarters and divides by 25 — total base-period wages divided by 100 — between $35 and $282 for 2026.",
  "example": "Example only: four quarters averaging $7,800 ÷ 25 = $312, so the $282 cap would apply.",
  "duration": "Louisiana currently pays up to 12 weeks. The statutory range is 12 to 20 weeks, tied to the unemployment trust fund balance, and resets each January.",
  "unique": "Louisiana combines a low $282 cap with 12-week duration. An older state FAQ still shows $275; the August 2026 benefit-rights handbook uses $282.",
  "dependents": "Louisiana does not add a separate dependent allowance to the $282 maximum.",
  "parttime": "Report all part-time earnings when you certify. Louisiana's earnings-disregard figure was not clear in the federal July 2026 table, so confirm the reduction with LWC.",
  "extra": [
    "Why is Louisiana's maximum only $282 for 12 weeks?",
    "Both the weekly cap and duration depend on the trust fund tier set in state law. For 2026 the tier produces a $282 maximum and 12 weeks."
  ],
  "related": [
    "texas",
    "mississippi",
    "arkansas"
  ]
},
{
  "slug": "maine",
  "name": "Maine",
  "abbr": "ME",
  "agency": "Maine Department of Labor, Bureau of Unemployment Compensation",
  "short": "MDOL",
  "apply": "https://www.maine.gov/unemployment/",
  "source": "https://www.maine.gov/unemployment/claimsfaq/",
  "max": 649,
  "min": 113,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$649, or up to $1,135 with dependent allowances",
  "total": "The lesser of 26 times your weekly amount or one-third of base-period wages, plus dependent allowance",
  "formula": "Maine averages your two highest base-period quarters and divides by 22, between $113 and $649 for claims filed June 2026 through May 2027.",
  "example": "Example only: two highest quarters averaging $7,800 ÷ 22 = about $355 a week before dependent allowance.",
  "duration": "Maine pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "Maine's dependent allowance is among the most generous in the country, and its earnings disregard rose to $128 in June 2026.",
  "dependents": "Maine adds $25 per dependent, capped at 75% of your weekly benefit amount, so the combined maximum can reach $1,135.",
  "parttime": "Maine disregards the first $128 of weekly earnings (from June 7, 2026). Report all earnings through ReEmployME.",
  "extra": [
    "How much extra does Maine pay for dependents?",
    "$25 per dependent, up to 75% of your weekly benefit amount. At the $649 maximum that can bring the total to $1,135."
  ],
  "related": [
    "new-hampshire",
    "vermont",
    "massachusetts"
  ]
},
{
  "slug": "maryland",
  "name": "Maryland",
  "abbr": "MD",
  "agency": "Maryland Department of Labor, Division of Unemployment Insurance",
  "short": "MD Labor",
  "apply": "https://beacon.labor.maryland.gov",
  "source": "https://www.labor.maryland.gov/unemployment-insurance/claimants/do-i-qualify.shtml",
  "max": 430,
  "min": 50,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$430 including any dependent allowance",
  "total": "Up to 26 times your weekly benefit amount",
  "formula": "Maryland reads your weekly amount from a statutory table based on your highest base-period quarter — roughly that quarter divided by 24. Reaching the $430 cap takes about $10,296 in the highest quarter.",
  "example": "Example only: a $7,800 highest quarter is roughly $325 a week by the divide-by-24 approximation; the statutory table controls.",
  "duration": "Maryland pays up to 26 weeks at a uniform duration.",
  "unique": "Maryland's dependent allowance is unusual: $8 per child for up to five children, but the total including allowance can never exceed $430, so higher earners get no extra. The table is not indexed, and a 2026 indexing bill did not pass.",
  "dependents": "Maryland adds $8 per dependent child for up to five children, but the combined total is capped at $430.",
  "parttime": "The federal July 2026 table lists an earnings disregard of $50. Report all earnings in BEACON.",
  "extra": [
    "Does Maryland's dependent allowance raise the $430 maximum?",
    "No. The $8-per-child allowance is inside the $430 cap, so it only helps claimants whose base amount is below the maximum."
  ],
  "related": [
    "virginia",
    "district-of-columbia",
    "delaware"
  ]
},
{
  "slug": "minnesota",
  "name": "Minnesota",
  "abbr": "MN",
  "agency": "Minnesota Department of Employment and Economic Development",
  "short": "DEED",
  "apply": "https://ui.mn.gov",
  "source": "https://mn.gov/uimn/applicants/help-support/info-handbook/after-you-apply.jsp",
  "max": 983,
  "min": null,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$983",
  "total": "The lesser of one-third of base-period wages or 26 times your weekly amount",
  "formula": "Minnesota uses two formulas and pays the higher: 50% of your average weekly wage over the base period (total wages ÷ 52 × 50%), or 50% of your average weekly wage in the highest quarter (highest quarter ÷ 13 × 50%), capped at $983.",
  "example": "Example only: $31,200 in base-period wages ÷ 52 × 50% = $300 a week; a $7,800 highest quarter gives the same $300 by the second formula.",
  "duration": "Minnesota pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "Minnesota's $983 maximum, effective for accounts from October 25, 2026, is the highest in this state list. The federal July 2026 table still shows the older $948 figure; this page uses the newer state figure.",
  "dependents": "Minnesota does not add a separate dependent allowance to the $983 maximum.",
  "parttime": "Minnesota deducts 50% of earnings from your payment rather than using a fixed disregard. Report all earnings to DEED.",
  "extra": [
    "Why do some sites say Minnesota's maximum is $948?",
    "That was the figure before the annual reset. For accounts effective October 25, 2026 or later, the maximum is $983."
  ],
  "related": [
    "wisconsin",
    "iowa",
    "north-dakota"
  ]
},
{
  "slug": "mississippi",
  "name": "Mississippi",
  "abbr": "MS",
  "agency": "Mississippi Department of Employment Security",
  "short": "MDES",
  "apply": "https://reemployms.mdes.ms.gov/cp/landing",
  "source": "https://www.mdes.ms.gov/unemployment-faqs/",
  "max": 235,
  "min": 30,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$235",
  "total": "The lesser of 26 times your weekly amount or one-third of base-period wages",
  "formula": "Mississippi divides your highest base-period quarter by 26, between $30 and $235.",
  "example": "Example only: $7,800 in the highest quarter ÷ 26 = $300, so the $235 cap would apply.",
  "duration": "Mississippi pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "At $235, Mississippi has the lowest maximum weekly benefit in the country. It has not changed since July 1, 2009, and a 2026 bill to raise it to $275 did not pass.",
  "dependents": "Mississippi does not add a separate dependent allowance to the $235 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of $40. Report all earnings to MDES.",
  "extra": [
    "Is $235 really Mississippi's maximum?",
    "Yes. It is the lowest state maximum in the U.S. and has been unchanged since 2009."
  ],
  "related": [
    "alabama",
    "tennessee",
    "louisiana"
  ]
},
{
  "slug": "montana",
  "name": "Montana",
  "abbr": "MT",
  "agency": "Montana Department of Labor & Industry, UI Division",
  "short": "DLI",
  "apply": "https://uiclaimant.mt.gov/TUP/Claimant/",
  "source": "https://uid.dli.mt.gov/claimants/benefits-estimator",
  "max": 805,
  "min": 238,
  "weeks": "8–24 weeks",
  "weeksTitle": "8–24 Weeks",
  "maxLabel": "$805",
  "total": "Your weekly amount times eligible weeks (8–24)",
  "formula": "Montana pays the higher of 1% of total base-period wages or 1.9% of wages in your two highest quarters, between $238 and $805 for benefit years from July 1, 2026.",
  "example": "Example only: $31,200 in base-period wages × 1% = $312, versus two highest quarters of $15,600 × 1.9% = about $296, so $312 would apply.",
  "duration": "Montana pays 8 to 24 weeks depending on your wage pattern — even at the maximum you cannot reach 26 weeks.",
  "unique": "Montana pairs a high $805 cap and a high $238 minimum with a 24-week duration ceiling. The federal July 2026 table lists an older $767 maximum; this page uses the newer state figure.",
  "dependents": "Montana does not add a separate dependent allowance to the $805 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 25% of your weekly benefit amount. Report all earnings to DLI.",
  "extra": [
    "Why is Montana's maximum 24 weeks, not 26?",
    "Montana law sets duration at 8–24 weeks based on your wage distribution. The weekly maximum is $805 for benefit years from July 2026."
  ],
  "related": [
    "idaho",
    "wyoming",
    "north-dakota"
  ]
},
{
  "slug": "nebraska",
  "name": "Nebraska",
  "abbr": "NE",
  "agency": "Nebraska Department of Labor",
  "short": "NDOL",
  "apply": "https://neworks.nebraska.gov/vosnet/default.aspx",
  "source": "https://dol.nebraska.gov/UIBenefits/UIBenefitsOverview/BenefitAmounts",
  "max": 582,
  "min": 70,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$582",
  "total": "The lesser of 26 times your weekly amount or one-third of base-period wages",
  "formula": "Nebraska divides your highest base-period quarter by 13, halves the result and rounds down to an even dollar amount, up to $582 for 2026.",
  "example": "Example only: $7,800 in the highest quarter ÷ 13 ÷ 2 = $300 a week.",
  "duration": "Nebraska pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "Nebraska's $582 maximum resets each January. The $70 minimum comes from the federal July 2026 table; the state benefit page does not publish a minimum.",
  "dependents": "Nebraska does not add a separate dependent allowance to the $582 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 25% of your weekly benefit amount. Report all earnings to NDOL.",
  "extra": [
    "How is Nebraska's weekly amount rounded?",
    "The formula result is rounded down to an even dollar amount, so Nebraska weekly benefits are always even numbers."
  ],
  "related": [
    "iowa",
    "kansas",
    "south-dakota"
  ]
},
{
  "slug": "nevada",
  "name": "Nevada",
  "abbr": "NV",
  "agency": "Nevada Department of Employment, Training and Rehabilitation",
  "short": "DETR",
  "apply": "https://nui.nv.gov",
  "source": "https://oui.doleta.gov/unemploy/content/sigpros/2020-2029/July2026.pdf",
  "max": 657,
  "min": 16,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$657",
  "total": "The lesser of 26 times your weekly amount or one-third of base-period wages",
  "formula": "Nevada divides your highest base-period quarter by 25, between $16 and $657 for benefit years from July 2026 through June 2027.",
  "example": "Example only: $7,800 in the highest quarter ÷ 25 = $312 a week.",
  "duration": "Nevada pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "The $657 maximum comes from DETR's June 2026 rate memo and the federal July 2026 table; DETR's public web pages had not posted the figure when this page was reviewed, so your monetary determination controls.",
  "dependents": "Nevada does not add a separate dependent allowance to the $657 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of one-third of wages. Report all earnings to DETR.",
  "extra": [
    "Where is Nevada's $657 maximum published?",
    "In DETR's June 2026 rate memo and the U.S. Department of Labor July 2026 table. If your monetary determination differs, it controls."
  ],
  "related": [
    "arizona",
    "california",
    "utah"
  ]
},
{
  "slug": "new-hampshire",
  "name": "New Hampshire",
  "abbr": "NH",
  "agency": "New Hampshire Employment Security",
  "short": "NHES",
  "apply": "https://www.nhes.nh.gov/",
  "source": "https://www.nhes.nh.gov/",
  "max": 427,
  "min": 32,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$427",
  "total": "26 times your weekly benefit amount",
  "formula": "New Hampshire reads your weekly amount from a statutory table based on total base-period earnings. Earnings of $41,500 or more reach the $427 maximum.",
  "example": "Example only: total base-period earnings of $41,500 reach the $427 cap; lower totals are read from the 52-step state table.",
  "duration": "New Hampshire pays up to 26 weeks at a uniform duration.",
  "unique": "The benefit table has not changed since July 1, 2007, so the $427 cap replaces a shrinking share of wages each year.",
  "dependents": "New Hampshire does not add a separate dependent allowance to the $427 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 30% of your weekly benefit amount. Report all earnings to NHES.",
  "extra": [
    "How much do I need to earn for New Hampshire's $427 maximum?",
    "At least $41,500 in total base-period earnings under the statutory table in place since 2007."
  ],
  "related": [
    "maine",
    "vermont",
    "massachusetts"
  ]
},
{
  "slug": "new-mexico",
  "name": "New Mexico",
  "abbr": "NM",
  "agency": "New Mexico Department of Workforce Solutions",
  "short": "NMDWS",
  "apply": "https://www.jobs.dws.nm.gov/vosnet/default.aspx",
  "source": "https://www.dws.nm.gov/en-us/",
  "max": 624,
  "min": 116,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$624, or up to $674 with dependent allowances",
  "total": "The lesser of 60% of base-period wages or 26 times your weekly amount",
  "formula": "New Mexico pays 53.5% of your average weekly wage in the highest base-period quarter, between $116 and $624 for benefit years from January 4, 2026.",
  "example": "Example only: a $600 average weekly wage in the highest quarter × 53.5% = $321 a week before dependent allowance.",
  "duration": "New Mexico pays up to 26 weeks, subject to the 60%-of-base-wages total cap.",
  "unique": "The state had not posted the 2026 amounts on its public pages when this page was reviewed; the figures come from the U.S. Department of Labor July 2026 table, and your monetary determination controls.",
  "dependents": "New Mexico adds $25 per dependent child for up to two children, raising the maximum to $674.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 20% of your weekly benefit amount. Report all earnings to NMDWS.",
  "extra": [
    "Does New Mexico pay extra for dependents?",
    "Yes: $25 per child for up to two children, so the maximum rises from $624 to $674."
  ],
  "related": [
    "arizona",
    "colorado",
    "texas"
  ]
},
{
  "slug": "north-dakota",
  "name": "North Dakota",
  "abbr": "ND",
  "agency": "Job Service North Dakota",
  "short": "JSND",
  "apply": "https://www.jobsnd.com/unemployment-individuals/file-claim",
  "source": "https://www.jobsnd.com/sites/default/files/documents/jsnd-documents/2026%20WBA%20Benefit%20Chart.pdf",
  "max": 800,
  "min": 43,
  "weeks": "12–26 weeks",
  "weeksTitle": "12–26 Weeks",
  "maxLabel": "$800",
  "total": "Your weekly amount times eligible weeks (12–26)",
  "formula": "North Dakota adds your two highest base-period quarters plus half of the third-highest, then divides by 65, between $43 and $800 on the July 2026 rate chart.",
  "example": "Example only: quarters of $7,800, $7,800 and $3,900 give ($7,800 + $7,800 + $1,950) ÷ 65 = $300 a week.",
  "duration": "North Dakota pays 12 to 26 weeks depending on your wage pattern.",
  "unique": "The $800 maximum on the state chart for July 5, 2026–July 3, 2027 is lower than the $815 in the federal July 2026 table; this page uses the state chart.",
  "dependents": "North Dakota does not add a separate dependent allowance to the $800 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 60% of your weekly benefit amount, among the most generous in the country. Report all earnings to JSND.",
  "extra": [
    "Is North Dakota's maximum $800 or $815?",
    "$800 on the Job Service chart in force from July 5, 2026. The $815 figure is the older federal snapshot."
  ],
  "related": [
    "minnesota",
    "south-dakota",
    "montana"
  ]
},
{
  "slug": "oklahoma",
  "name": "Oklahoma",
  "abbr": "OK",
  "agency": "Oklahoma Employment Security Commission",
  "short": "OESC",
  "apply": "https://claimantportal.oesc.ok.gov",
  "source": "https://oklahoma.gov/content/dam/ok/en/oesc/documents/forms/OES-339.pdf",
  "max": 649,
  "min": 16,
  "weeks": "currently up to 16 weeks",
  "weeksTitle": "16 Weeks",
  "maxLabel": "$649",
  "total": "Your weekly amount times eligible weeks (currently up to 16)",
  "formula": "Oklahoma divides taxable wages in your highest base-period quarter by 23, between $16 and $649 for 2026.",
  "example": "Example only: $7,800 in the highest quarter ÷ 23 = about $339 a week.",
  "duration": "Oklahoma currently pays up to 16 weeks. The statutory range is 16 to 20 weeks depending on claim volume, with 26 weeks only in extreme conditions.",
  "unique": "Oklahoma pairs a relatively high $649 cap with 16-week duration. Amounts reset each year; a rumored 2027 figure had no confirmed effective date when this page was reviewed.",
  "dependents": "Oklahoma does not add a separate dependent allowance to the $649 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of $100. Report all earnings to OESC.",
  "extra": [
    "Why does Oklahoma only pay 16 weeks?",
    "Duration slides with claim volume between 16 and 20 weeks; 16 is the current tier."
  ],
  "related": [
    "texas",
    "kansas",
    "arkansas"
  ]
},
{
  "slug": "oregon",
  "name": "Oregon",
  "abbr": "OR",
  "agency": "Oregon Employment Department",
  "short": "OED",
  "apply": "https://unemployment.oregon.gov",
  "source": "https://www.oregon.gov/employ/Businesses/Pages/ER-News-Archive-May-August.aspx",
  "max": 902,
  "min": 211,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$902",
  "total": "The lesser of 26 times your weekly amount or one-third of base-period wages",
  "formula": "Oregon pays 1.25% of your total base-period wages, between $211 and $902 for new claims from June 28, 2026.",
  "example": "Example only: $31,200 in base-period wages × 1.25% = $390 a week.",
  "duration": "Oregon pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "Oregon's $211 minimum is the highest in the country, and the $902 maximum reset in late June 2026 (previously $872). File through Frances Online from the state unemployment site.",
  "dependents": "Oregon does not add a separate dependent allowance to the $902 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of the greater of one-third of your weekly amount or $168. Report all earnings to OED.",
  "extra": [
    "When did Oregon's maximum rise to $902?",
    "For new claims filed from June 28, 2026. The minimum also rose, to $211."
  ],
  "related": [
    "washington",
    "california",
    "idaho"
  ]
},
{
  "slug": "rhode-island",
  "name": "Rhode Island",
  "abbr": "RI",
  "agency": "Rhode Island Department of Labor and Training",
  "short": "DLT",
  "apply": "https://dlt.ri.gov/individuals/unemployment-insurance/apply-unemployment-benefits",
  "source": "https://dlt.ri.gov/sites/g/files/xkgbur571/files/2026-06/7.1.26%20UI%20%26%20TDI%20Quick%20Reference.pdf",
  "max": 777,
  "min": 82,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$777, or up to $971 with dependent allowances",
  "total": "The lesser of about 33% of base-period wages or 26 times your weekly amount",
  "formula": "Rhode Island averages your two highest base-period quarters and multiplies by 3.85%, between $82 and $777 for claims from July 1, 2026.",
  "example": "Example only: two highest quarters averaging $7,800 × 3.85% = about $300 a week before dependent allowance.",
  "duration": "Rhode Island pays up to 26 weeks, subject to the total-benefit cap.",
  "unique": "The maximum rose from $745 to $777 on July 1, 2026. Do not confuse unemployment with Rhode Island TDI, which has different figures.",
  "dependents": "Rhode Island adds the greater of $15 or 5% of your weekly amount per dependent, for up to five dependents, raising the maximum to $971.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 50% of your weekly benefit amount. Report all earnings to DLT.",
  "extra": [
    "How much extra does Rhode Island pay for dependents?",
    "The greater of $15 or 5% of your weekly amount per dependent, up to five dependents — a $971 combined maximum."
  ],
  "related": [
    "connecticut",
    "massachusetts",
    "new-york"
  ]
},
{
  "slug": "south-carolina",
  "name": "South Carolina",
  "abbr": "SC",
  "agency": "SC Department of Employment and Workforce",
  "short": "DEW",
  "apply": "https://www.dew.sc.gov/",
  "source": "https://www.dew.sc.gov/individuals/how-unemployment-insurance-works/weekly-benefit-amount",
  "max": 350,
  "min": 42,
  "weeks": "up to 20 weeks",
  "weeksTitle": "20 Weeks",
  "maxLabel": "$350",
  "total": "The lesser of 20 times your weekly amount or one-third of base-period wages",
  "formula": "South Carolina divides your highest base-period quarter by 26, between $42 and $350.",
  "example": "Example only: $7,800 in the highest quarter ÷ 26 = $300 a week.",
  "duration": "South Carolina pays up to 20 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "The $350 maximum applies to claims from February 2, 2025 and is set by DEW each year. File through the MyBenefits portal from the DEW site.",
  "dependents": "South Carolina does not add a separate dependent allowance to the $350 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 25% of your weekly benefit amount. Report all earnings to DEW.",
  "extra": [
    "Why does South Carolina pay 20 weeks instead of 26?",
    "State law caps regular benefits at 20 weeks, with a $350 weekly maximum."
  ],
  "related": [
    "north-carolina",
    "georgia",
    "tennessee"
  ]
},
{
  "slug": "south-dakota",
  "name": "South Dakota",
  "abbr": "SD",
  "agency": "South Dakota Department of Labor and Regulation",
  "short": "DLR",
  "apply": "https://www.sd.gov/rabenefits",
  "source": "https://dlr.sd.gov/ra/individuals/wage_requirements.aspx",
  "max": 575,
  "min": 28,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$575",
  "total": "The lesser of one-third of base-period wages or 26 times your weekly amount",
  "formula": "South Dakota divides your highest base-period quarter by 26, between $28 and $575 for claims from July 5, 2026.",
  "example": "Example only: $7,800 in the highest quarter ÷ 26 = $300 a week.",
  "duration": "South Dakota pays up to 26 weeks, subject to the one-third-of-base-wages total cap.",
  "unique": "South Dakota calls the program Reemployment Assistance rather than unemployment insurance. The maximum rose from $553 to $575 in July 2026; a 2026 bill to cut duration did not become law.",
  "dependents": "South Dakota does not add a separate dependent allowance to the $575 maximum.",
  "parttime": "DLR disregards the first $25 of weekly earnings and deducts 75% of earnings above that. Report all earnings.",
  "extra": [
    "What is Reemployment Assistance in South Dakota?",
    "It is South Dakota's name for unemployment insurance, run by the Department of Labor and Regulation. The 2026 maximum is $575 a week."
  ],
  "related": [
    "north-dakota",
    "nebraska",
    "minnesota"
  ]
},
{
  "slug": "utah",
  "name": "Utah",
  "abbr": "UT",
  "agency": "Utah Department of Workforce Services",
  "short": "DWS",
  "apply": "https://jobs.utah.gov/ui/home/initialclaims",
  "source": "https://jobs.utah.gov/ui/UIShared/PDFs/BenefitCalculation.pdf",
  "max": 806,
  "min": 47,
  "weeks": "10–26 weeks",
  "weeksTitle": "10–26 Weeks",
  "maxLabel": "$806",
  "total": "Your weekly amount times eligible weeks (10–26); maximum total $20,956",
  "formula": "Utah divides your highest base-period quarter by 26 and subtracts $5, between $47 and $806 for claims effective in 2026. Your weeks equal 27% of base-period wages divided by your weekly amount, between 10 and 26.",
  "example": "Example only: $7,800 in the highest quarter ÷ 26 − $5 = $295 a week.",
  "duration": "Utah pays 10 to 26 weeks depending on how concentrated your base-period wages are.",
  "unique": "The 2026 rate schedule sets the maximum at $806 (26 × $806 = the $20,956 maximum total). A state FAQ shows $801, which appears to reflect the $5 subtraction; the rate schedule controls.",
  "dependents": "Utah does not add a separate dependent allowance to the $806 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 30% of your weekly benefit amount. Report all earnings to DWS.",
  "extra": [
    "Is Utah's maximum $801 or $806?",
    "The 2026 rate schedule says $806, consistent with the $20,956 maximum total. The $801 FAQ figure appears to be after the $5 formula subtraction."
  ],
  "related": [
    "arizona",
    "colorado",
    "idaho"
  ]
},
{
  "slug": "vermont",
  "name": "Vermont",
  "abbr": "VT",
  "agency": "Vermont Department of Labor",
  "short": "VDOL",
  "apply": "https://labor.ui.vermont.gov/UI/Claimant/",
  "source": "https://labor.vermont.gov/unemployment-insurance/ui-claimants/calculating-your-ui-benefits",
  "max": 751,
  "min": 96,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$751",
  "total": "The lesser of 46% of base-period wages or 26 times your weekly amount",
  "formula": "Vermont adds wages in your two highest base-period quarters and divides by 45, up to $751 for claims from the first week of July 2026. A 2022 law (as amended in 2025) adds $25 to the weekly formula from July 2026, but VDOL's calculation page had not been updated when this page was reviewed — confirm on your monetary determination.",
  "example": "Example only: two highest quarters totaling $15,600 ÷ 45 = about $347 a week before any statutory $25 addition.",
  "duration": "Vermont pays up to 26 weeks, subject to the 46%-of-base-wages total cap.",
  "unique": "Vermont's maximum resets each July and by law does not go down. The $96 minimum comes from the federal July 2026 table.",
  "dependents": "Vermont does not add a separate dependent allowance to the $751 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 50% of gross wages. Report all earnings to VDOL.",
  "extra": [
    "Does Vermont add $25 to the weekly formula?",
    "State law provides a $25 addition from July 2026, but VDOL's public calculation page had not reflected it at review. Your monetary determination shows the amount actually applied."
  ],
  "related": [
    "new-hampshire",
    "maine",
    "massachusetts"
  ]
},
{
  "slug": "west-virginia",
  "name": "West Virginia",
  "abbr": "WV",
  "agency": "WorkForce West Virginia",
  "short": "WFWV",
  "apply": "https://uc.workforcewv.org",
  "source": "https://workforcewv.org/wp-content/uploads/2026/04/WorkForce-West-Virginia-Claimant-Handbook-Rev.-03.26.pdf",
  "max": 662,
  "min": 24,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$662",
  "total": "26 times your weekly benefit amount",
  "formula": "West Virginia reads your weekly amount from a statutory wage table based on total base-period wages. Earnings of $62,650 or more reach the $662 maximum.",
  "example": "Example only: base-period wages of $62,650 reach the $662 cap; lower totals are read from the 404-step state table.",
  "duration": "West Virginia pays up to 26 weeks at a uniform duration.",
  "unique": "The current wage table took effect July 1, 2024, replacing a $424 maximum — a large increase that older guides miss.",
  "dependents": "West Virginia does not add a separate dependent allowance to the $662 maximum.",
  "parttime": "You may earn up to $60 a week without a deduction. Report all gross earnings for the week worked.",
  "extra": [
    "When did West Virginia's maximum rise to $662?",
    "The current statutory wage table took effect July 1, 2024, replacing the old $424 maximum."
  ],
  "related": [
    "ohio",
    "pennsylvania",
    "virginia"
  ]
},
{
  "slug": "wyoming",
  "name": "Wyoming",
  "abbr": "WY",
  "agency": "Wyoming Department of Workforce Services",
  "short": "DWS",
  "apply": "https://wyui.wyo.gov",
  "source": "https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/faq2/",
  "max": 671,
  "min": 48,
  "weeks": "up to 26 weeks",
  "weeksTitle": "26 Weeks",
  "maxLabel": "$671",
  "total": "The lesser of 30% of base-period wages or 26 times your weekly amount",
  "formula": "Wyoming pays 4% of wages in your highest base-period quarter, between $48 and $671 for benefit years from July 5, 2026.",
  "example": "Example only: $7,800 in the highest quarter × 4% = $312 a week.",
  "duration": "Wyoming pays up to 26 weeks, subject to the 30%-of-base-wages total cap, with no waiting week.",
  "unique": "Wyoming has no unpaid waiting week, so the first eligible week can be paid. Amounts reset each July.",
  "dependents": "Wyoming does not add a separate dependent allowance to the $671 maximum.",
  "parttime": "The federal July 2026 table lists an earnings disregard of 50% of your weekly benefit amount. Report all earnings in WYUI.",
  "extra": [
    "Does Wyoming have a waiting week?",
    "No. Wyoming does not impose an unpaid waiting week, so your first eligible week can be paid if you certify on time."
  ],
  "related": [
    "colorado",
    "montana",
    "utah"
  ]
}
];
export const dolJuly2026 = 'https://oui.doleta.gov/unemploy/content/sigpros/2020-2029/July2026.pdf';

// Hyper-local launch expansion: Georgetown County + inland Horry County towns,
// urgent/high-intent problem pages, and added local depth for existing pages.

export const newTowns = [
  { slug: "pawleys-island", name: "Pawleys Island", zip: "29585", county: "Georgetown County" },
  { slug: "loris", name: "Loris", zip: "29569", county: "Horry County" },
  { slug: "aynor", name: "Aynor", zip: "29511", county: "Horry County" },
];

export const newServices = [
  { slug: "commercial-grease-trap-pumping", name: "Commercial Grease Trap Pumping", short: "Grease interceptors for restaurants and commercial kitchens" },
];

// Problem pages that target urgent, high-intent searches. They reuse the service-page layout.
export const problemPages = {
  "commercial-grease-trap-pumping": {
    title: "Commercial Grease Trap Pumping on the Grand Strand | Restaurant Quotes",
    desc: "Grease trap and interceptor pumping for Grand Strand restaurants and commercial kitchens in Horry and Georgetown counties: pumping frequency, cost drivers, records, and free quote requests.",
    h1: "Commercial Grease Trap & Interceptor Pumping on the Grand Strand",
    answer: "Restaurants and commercial kitchens on septic systems rely on a grease interceptor to keep fats, oils, and grease out of the septic tank and drain field. Interceptors fill much faster than septic tanks and are typically pumped on a schedule set by their size and kitchen volume. Grand Strand Septic Quotes passes your request to local providers; we do not pump grease traps ourselves.",
    sections: [
      ["Why grease traps matter for septic systems", "<p>Grease that reaches a septic tank floats into the scum layer, and grease that escapes to the drain field coats the soil and reduces its ability to absorb wastewater. For a restaurant, a clogged interceptor or a grease-damaged drain field can mean backups during service, lost business, and expensive repairs. Keeping the interceptor on a regular pumping schedule is usually far cheaper than repairing a field.</p>"],
      ["Where Grand Strand restaurants use septic", "<p>Many dining areas along the coast, including much of the City of Myrtle Beach and parts of North Myrtle Beach and Surfside Beach, are served by municipal sewer with utility grease-control rules. Septic systems with grease interceptors are more common at restaurants and venues outside sewer lines, such as parts of Murrells Inlet, rural stretches of US-17 and US-701, and outlying areas around Conway, Loris, and Aynor. If you are not sure whether your kitchen discharges to sewer or septic, check with the utility or look for the interceptor lids outside the building.</p>"],
      ["How often should a grease trap be pumped?", "<p>A common industry rule of thumb is to pump an interceptor when the combined grease and solids reach about 25% of its capacity, which for busy kitchens can mean every one to three months, compared with years for a household septic tank. Your provider can measure the grease and solids layer at each visit and recommend an interval based on covers served, menu (fried foods produce more grease), and interceptor size. Keep a written log of each pump-out.</p>"],
      ["What affects the price", "<ul><li>Interceptor size and how full it is</li><li>Access: lids under parking areas, landscaping, or heavy covers</li><li>Timing: before or after business hours, weekends, and peak summer season</li><li>Disposal fees for grease waste</li><li>Whether the septic tank is pumped at the same visit</li><li>Distance from the provider's yard, which matters more for rural locations</li></ul><p>Ask for a written price that includes pumping, disposal, and any cleaning of baffles or inlet and outlet tees.</p>"],
      ["Records and compliance", "<p>Depending on where your business is and whether it discharges to public sewer, grease trap maintenance may be reviewed by the utility, the county, or state health and environmental regulators. SCDES (formerly DHEC) oversees onsite wastewater systems in South Carolina. Keep pump-out manifests and receipts; they document maintenance if a question comes up.</p>"],
    ],
    faq: [
      ["Can a grease trap be pumped at the same time as the septic tank?", "Often yes. Many pumpers can service the interceptor and the septic tank in one visit, which can reduce trip charges. Ask for both prices in the quote."],
      ["What happens if a restaurant grease trap is not pumped?", "Grease can back up into the kitchen, escape into the septic tank, and eventually clog the drain field. That can cause odors, backups during service, and costly drain field repairs."],
      ["Do you pump grease traps yourselves?", "No. Grand Strand Septic Quotes is an independent quote-matching service. We share your request with local providers who serve Horry and Georgetown counties so they can contact you with availability and pricing."],
    ],
  },
};

export const newTownPages = {
  "pawleys-island": {
    title: "Pawleys Island & Litchfield Septic Pumping, Inspection & Repair Quotes",
    desc: "Pawleys Island, Litchfield, and Georgetown County septic guide: shallow water tables, tidal marsh, older beach cottages, home-sale inspections, 2026 costs, and free local quote requests.",
    intro: "Pawleys Island and the surrounding Litchfield and Pawleys Island mainland communities are in Georgetown County, at the southern end of the Grand Strand. Much of the area lies between the Atlantic Ocean, tidal creeks, and salt marsh, where groundwater can be very close to the surface. That makes septic design, maintenance, and inspection especially important for beach cottages, second homes, and mainland homes without sewer.",
    local: [
      ["Very shallow water tables near the marsh", "<p>Georgetown County's coastal soils are generally sandy over clay with high water tables, and the Pawleys Island and Litchfield areas are known for extremely shallow groundwater. Septic systems here may use shallow trenches, raised or mound designs, or advanced treatment to keep effluent separated from groundwater. After heavy rain, king tides, or tropical storms, watch for soggy ground or odors over the drain field.</p>"],
      ["Older cottages and seasonal homes", "<p>Pawleys Island is known for older beach houses and seasonal occupancy. Older systems may have aging tanks, deteriorated baffles, or drain fields that were sized for smaller households. Holiday and summer crowds can overload a system that works fine the rest of the year. Owners who close up for part of the year should still keep up with pumping and inspection schedules.</p>"],
      ["Buying or selling in Georgetown County", "<p>South Carolina does not require a septic inspection at every home sale, but buyers and lenders often ask for one. Request the SCDES permit record (older paperwork may say DHEC), pumping receipts, and any repair history. Schedule the inspection early in due diligence so there is time to get repair quotes if needed.</p>"],
      ["Who handles permits in Georgetown County", "<p>SCDES issues onsite wastewater permits in Georgetown County just as it does in Horry County, under Regulation 61-56. Repairs and replacements generally need SCDES approval, and new homes without sewer need a Permit to Construct before a building permit is issued.</p>"],
    ],
    faq: [
      ["Is Pawleys Island in Horry County or Georgetown County?", "Pawleys Island is in Georgetown County. Grand Strand Septic Quotes accepts quote requests from both Horry and Georgetown County communities."],
      ["Why do septic systems near Pawleys Island struggle in wet weather?", "Groundwater near the ocean, creeks, and marsh can be very close to the surface. When the soil around the drain field is saturated, effluent drains slowly and backups or soggy areas can appear."],
      ["How much does septic pumping cost near Pawleys Island?", "Published 2026 South Carolina guides list standard residential pump-outs at about $250 to $425. Access, buried lids, and travel distance can change the price."],
    ],
  },
  "loris": {
    title: "Loris, SC Septic Pumping, Inspection & Repair Quotes | Northern Horry County",
    desc: "Loris, SC septic guide for northern Horry County: rural homes on wells and septic, locating older tanks, home-buyer inspections, 2026 costs, and free local quote requests.",
    intro: "Loris is a small city in northern Horry County, surrounded by rural farmland and unincorporated communities such as Green Sea and Floyds. Inside town, some homes connect to public utilities, but many rural properties outside the city limits rely on a private well, a septic system, or both.",
    local: [
      ["Rural properties and older systems", "<p>Rural homes around Loris often sit on larger lots, which gives more room for a drain field but can make tanks harder to find. Older systems may have no permit on file with SCDES, buried lids, or tanks that have gone many years without pumping. A provider may need to probe or use a locator to find the tank, so mention access and whether you know where the lids are.</p>"],
      ["Wells and septic on the same property", "<p>Many rural Loris homes use a private well for drinking water. Septic systems must keep required distances from wells, and a failing system can threaten well water quality. If you notice changes in taste, odor, or test results, have both the well and the septic system checked. Clemson Extension and SCDES offer information on well water testing.</p>"],
      ["Buying a rural home near Loris", "<p>South Carolina sellers generally provide a disclosure that covers water supply and sewage disposal, though some sales are exempt. During the inspection period, ask where the tank and drain field are, when the tank was last pumped, and whether the home's bedrooms match the permit. Older DHEC or SCDES records can be requested by address or tax map number.</p>"],
      ["Inland soils and wet seasons", "<p>Inland northern Horry County is mostly Coastal Plain farmland, where soils can shift from well-drained sand to wetter, finer-textured pockets. Low spots can stay saturated after heavy rain, which slows drainage in the field. If your yard stays wet for days after storms, mention it when requesting repair or installation quotes.</p>"],
    ],
    faq: [
      ["Do homes around Loris have septic systems?", "Many rural homes outside the City of Loris rely on septic systems and private wells. Confirm for a specific address using the seller's disclosure, utility records, or SCDES permit records."],
      ["How do I find my septic permit records near Loris?", "Contact SCDES with the address, tax map number, or subdivision name, or ask a licensed septic contractor to locate the system on site if no permit is found."],
      ["How often should a septic tank be pumped in Loris?", "The EPA recommends pumping household tanks typically every three to five years and inspecting at least every three years, sooner for large households or garbage disposals."],
    ],
  },
  "aynor": {
    title: "Aynor, SC Septic Pumping, Repair & Installation Quotes | Western Horry County",
    desc: "Aynor, SC septic guide for western Horry County: rural well-and-septic homes, variable soils and seasonal groundwater, new-build permits, 2026 costs, and free local quote requests.",
    intro: "Aynor is a small town in western Horry County, inland from Conway and surrounded by farmland and growing rural residential areas. Outside town, many homes are built on well and septic, and new construction on land without sewer depends on SCDES septic approval.",
    local: [
      ["Variable soils and seasonal groundwater", "<p>Western Horry County sits in the Coastal Plain, where soils can change from well-drained sand to wetter pockets over short distances, even on the same lot. Low-lying areas can develop perched groundwater after heavy rain or tropical weather. A site that looks dry in summer may be saturated in a wet season, which is why SCDES site evaluations look at soil layers and the seasonal high water table.</p>"],
      ["Building on land without sewer", "<p>If you plan to build near Aynor without public sewer, SCDES must approve the site and issue a Permit to Construct before the county or town issues a building permit. Engineered designs, such as mound or advanced treatment systems, may be needed where groundwater is high or soils are unsuitable, and they cost more than conventional systems.</p>"],
      ["Rural access and maintenance", "<p>Long driveways, wooded lots, and buried lids are common on rural parcels. Ask whether locating lids, digging, or hose length will add to a pumping price, and consider risers so future visits are quicker. Keep pump receipts and permit paperwork together for future sales.</p>"],
      ["Distance and scheduling", "<p>Aynor is farther from the coast than most Grand Strand communities, so travel time can affect scheduling and sometimes price. Include your address or nearest crossroads in your request so providers can confirm coverage.</p>"],
    ],
    faq: [
      ["Do I need a septic permit to build near Aynor?", "If public sewer is not available, yes. SCDES must approve the site and issue a Permit to Construct before a building permit can be issued. The SCDES application fee is $150."],
      ["Why might a new home near Aynor need a mound system?", "If the seasonal high water table is close to the surface or the soil does not provide enough separation, SCDES may require a raised or advanced system instead of a conventional drain field."],
      ["How much does septic pumping cost in Aynor?", "Published 2026 South Carolina guides list standard residential pump-outs at about $250 to $425, with possible add-ons for buried lids, long hose runs, or travel."],
    ],
  },
};

// Extra local sections appended to existing pages so each has more distinct depth.
export const extraTownSections = {
  "myrtle-beach": [
    ["Who handles septic permits near Myrtle Beach", "<p>SCDES (formerly DHEC) issues onsite wastewater permits and licenses pumpers and installers across Horry County. Before buying a home on septic, ask for the permit record, which lists the system type and the number of bedrooms it was approved for.</p>"],
  ],
  "conway": [
    ["Inland soils west of the Waccamaw", "<p>West and north of Conway, rural parcels range from well-drained sandy ground to lower areas near creeks and swamps where groundwater rises in wet seasons. Low spots that stay wet after rain can point to a drain field under stress, and new systems in those areas may need raised designs.</p>"],
  ],
  "carolina-forest": [
    ["Additions, pools, and accessory buildings", "<p>Homeowners in growing suburban areas often add pools, sheds, or extra rooms. Anything built over a drain field or extra bedrooms can affect the system and may require SCDES review. Check the permit location of the tank and field before planning construction.</p>"],
  ],
  "north-myrtle-beach": [
    ["Longs and the mainland", "<p>Mainland areas west of North Myrtle Beach, including Longs, have more rural lots and newer homes outside sewer lines. Larger parcels can mean longer hose runs, so ask about access when requesting quotes.</p>"],
  ],
  "surfside-beach": [
    ["Garden City and nearby unincorporated areas", "<p>Garden City and nearby unincorporated neighborhoods between Surfside Beach and Murrells Inlet include older beach houses and rental properties. Seasonal occupancy swings and older tanks make regular inspection worthwhile.</p>"],
  ],
  "little-river": [
    ["Buying rural land near Little River", "<p>If you are buying land to build, confirm sewer availability first. If sewer is not available, an SCDES site evaluation determines whether the lot can support a septic system and what type. Wetland or marsh edges can limit where a system can go.</p>"],
  ],
  "socastee": [
    ["Older homes and locating the tank", "<p>Older Socastee-area homes may have tanks with no clear records. If you do not know where the tank is, a provider can often locate it from the outlet pipe leaving the house, and installing risers afterward makes future service easier.</p>"],
  ],
  "murrells-inlet": [
    ["Restaurants and commercial systems", "<p>Murrells Inlet's restaurant district is largely on sewer, but some commercial properties and nearby homes use septic. Food-service properties on septic need grease interceptors maintained on a regular schedule; see our <a href=\"/commercial-grease-trap-pumping/\">commercial grease trap pumping guide</a>.</p>"],
  ],
};

export const extraServiceSections = {
  "emergency-septic-service": [
    ["Emergency septic pumping vs. a clogged drain line", "<p>Not every backup is a full tank. If only one fixture is slow, the clog may be in that fixture's drain. If every drain in the house is slow, or wastewater comes up in the lowest fixtures such as a tub or shower, the problem is more likely the main line, the tank, or the drain field. Tell the provider which fixtures are affected so they can bring the right equipment.</p>"],
    ["After the emergency is resolved", "<p>Once the backup is cleared, ask what caused it. A tank that was overdue for pumping needs a schedule. A saturated drain field after heavy rain may recover as the ground dries, while a field that stays wet in dry weather may need repair. Keep the invoice, because it documents the problem and the fix.</p>"],
  ],
  "septic-repair-drain-field": [
    ["Drain field failure signs to watch for", "<ul><li>Soggy, spongy, or wet ground over the drain field when it has not rained</li><li>Sewage odors in the yard</li><li>Grass over the field that is noticeably greener or taller than the rest of the lawn</li><li>Slow drains or backups throughout the house, especially after laundry or showers</li><li>Sewage surfacing or standing water near the field</li><li>Gurgling drains or toilets</li></ul><p>One sign alone does not prove failure, but several together are a reason to get the system inspected before the problem gets worse.</p>"],
    ["Coastal vs. inland causes on the Grand Strand", "<p>Near the coast and marshes, a high water table and storm flooding are common reasons a field stops absorbing effluent. Inland, in western and northern Horry County, variable soils and low spots with perched groundwater can cause similar symptoms after wet seasons. Describing when the symptoms appear, such as only after heavy rain or all the time, helps a provider diagnose the cause.</p>"],
  ],
  "septic-inspection": [
    ["Real estate septic tank inspections", "<p>A real estate septic inspection is usually more thorough than a routine maintenance check. It often includes pumping the tank, inspecting the tank and baffles, checking the distribution box and drain field, and sometimes a hydraulic load test. Ask whether a written report is included, because buyers, sellers, and lenders often need one for negotiations. Published 2026 South Carolina guides list real estate inspections with a report at about $350 to $600.</p>"],
    ["Scheduling during due diligence", "<p>Inspection periods are short, so book the septic inspection as early as possible after the contract is signed. If the report finds problems, there may still be time to get repair quotes. Ask the seller for SCDES or older DHEC permit records and past pumping receipts.</p>"],
  ],
};

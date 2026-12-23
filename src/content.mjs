
export const BRAND = "Grand Strand Septic Quotes";
export const services = [
  { slug: "septic-pumping", name: "Septic Pumping", short: "Routine pump-outs and tank cleaning" },
  { slug: "emergency-septic-service", name: "Emergency Septic Service", short: "Backups, overflows, and same-day help" },
  { slug: "septic-inspection", name: "Septic Inspection", short: "Pre-purchase, maintenance, and diagnostic inspections" },
  { slug: "septic-repair-drain-field", name: "Septic Repair & Drain Field", short: "Baffles, lines, distribution boxes, and drain fields" },
  { slug: "septic-installation", name: "Septic Installation", short: "New systems, replacements, and SCDES permits" },
];
export const towns = [
  { slug: "myrtle-beach", name: "Myrtle Beach", zip: "29572, 29577, 29579, 29588" },
  { slug: "conway", name: "Conway", zip: "29526, 29527" },
  { slug: "carolina-forest", name: "Carolina Forest", zip: "29579" },
  { slug: "north-myrtle-beach", name: "North Myrtle Beach", zip: "29582, 29597, 29598" },
  { slug: "surfside-beach", name: "Surfside Beach", zip: "29575" },
  { slug: "little-river", name: "Little River", zip: "29566" },
  { slug: "socastee", name: "Socastee", zip: "29588" },
  { slug: "murrells-inlet", name: "Murrells Inlet", zip: "29576", county: "Horry & Georgetown Counties" },
];

export const COST_TABLE = [
  ["Routine septic tank pumping (standard residential tank)", "$250 – $425", "Tank size, buried lids, and long hose runs"],
  ["Pumping a 1,000-gallon tank (most common residential size)", "$275 – $375", "Access and disposal distance"],
  ["Buried-lid digging or long hose run (add-on)", "$40 – $100", "Depth of lids; risers avoid repeat digging"],
  ["Septic inspection (visual to full pump-and-inspect)", "$150 – $500", "Scope: visual, full, dye, or camera"],
  ["Real estate septic inspection with written report", "$350 – $600", "Lender or buyer requirements"],
  ["Baffle replacement", "$150 – $400", "Usually done during a pump-out"],
  ["Riser and lid installation", "$200 – $400", "One-time cost that avoids future digging fees"],
  ["Drain field replacement (Myrtle Beach area estimate)", "$5,400 – $22,300", "Field size, water table, engineered design"],
  ["New conventional septic system (Coastal Plain)", "$4,500 – $7,000", "Tank size, bedrooms, site conditions"],
  ["Mound or advanced treatment system", "$10,000 – $25,000", "High water table, poor soils, small lots"],
  ["SCDES septic application fee (state)", "$150", "Set by SCDES under Regulation 61-56"],
];

export const PUMP_TABLE = [
  ["750 gallons", "1–2 people", "About every 3–5 years"],
  ["750 gallons", "3–4 people", "About every 2–3 years"],
  ["1,000 gallons", "1–2 people", "About every 4–6 years"],
  ["1,000 gallons", "3–4 people", "About every 3–5 years"],
  ["1,000 gallons", "5+ people", "About every 2–3 years"],
  ["1,250–1,500 gallons", "4–6 people", "About every 3–5 years"],
  ["Any size", "Home with garbage disposal", "Pump about a year sooner than the row above"],
];

export const commonFaq = [
  ["Is Grand Strand Septic Quotes a septic company?", "No. Grand Strand Septic Quotes is an independent local resource and free quote-matching service for Grand Strand homeowners in Horry and Georgetown counties. We publish cost and maintenance guides and pass quote requests to local septic providers. We are not a contractor, and we do not perform septic work."],
  ["How much does it cost to pump a septic tank in Horry County?", "Published 2026 South Carolina price guides put a standard residential pump-out at roughly $250 to $425, with a typical 1,000-gallon tank around $275 to $375. Buried lids or long hose runs can add about $40 to $100."],
  ["How often should a septic tank be pumped?", "The U.S. EPA says household septic tanks are typically pumped every three to five years and should be inspected at least every three years. Larger households, smaller tanks, and garbage disposals shorten that interval."],
  ["Which agency handles septic permits in Horry County?", "The South Carolina Department of Environmental Services (SCDES), which took over the former DHEC environmental programs on July 1, 2024, issues onsite wastewater permits and licenses septic installers and pumpers."],
];

export const servicePages = {
"septic-pumping": {
 title: "Septic Tank Pumping in Horry County, SC | Costs & Scheduling",
 desc: "Horry County septic pumping costs ($250–$425 typical), how often to pump, what a pump-out includes, and free quote requests from local providers.",
 h1: "Septic Tank Pumping in Horry County & Myrtle Beach",
 answer: "Most Horry County homeowners pay about $250 to $425 to pump a standard septic tank, and the EPA recommends pumping household tanks every three to five years. Pumping removes the sludge and scum that otherwise flow into and clog the drain field.",
 sections: [
  ["What a septic pump-out includes", "<p>A routine pump-out uses a vacuum truck to remove the liquid, sludge, and scum from the tank and haul it to a permitted disposal site. A careful pumper also checks the inlet and outlet baffles, looks for cracks or infiltration, and notes the sludge and scum levels so you know whether your schedule is right. Ask the provider to leave the lids accessible or quote risers if the lids are buried.</p>"],
  ["Signs your tank needs pumping now", "<ul><li>Slow drains throughout the house, especially when several fixtures run at once</li><li>Gurgling in toilets or pipes</li><li>Sewage odors near the tank or drain field</li><li>Wet, soggy, or unusually green grass over the drain field</li><li>It has been more than three to five years since the last pump-out</li></ul>"],
  ["Coastal Horry County factors", "<p>Horry County's Coastal Plain soils are mostly sandy with a relatively high water table, and heavy rain or tropical storms can temporarily saturate the ground around a system. If your yard floods, avoid pumping or driving on the drain field until water recedes, and have the system checked afterward. Because pumping is possible year-round in South Carolina's mild climate, scheduling before peak summer rental and storm seasons can make appointments easier to get.</p>"],
  ["How to save on pumping", "<ul><li>Install risers ($200–$400) so future visits don't require digging up buried lids.</li><li>Bundle pumping with an inspection if you are due for a checkup or selling the home.</li><li>Get more than one written quote and confirm whether disposal, lid digging, and baffle checks are included.</li><li>Keep pump receipts; they document maintenance history when you sell.</li></ul>"],
 ],
 faq: [
  ["How much does septic pumping cost in Myrtle Beach?", "Published South Carolina guides for 2026 list standard pump-outs at about $250 to $425. A 1,000-gallon tank is typically $275 to $375, and buried lids or long hose runs may add $40 to $100."],
  ["How long does septic pumping take?", "A routine residential pump-out usually takes under an hour once the lids are located and opened. Locating or digging up buried lids can add time."],
  ["Should I add anything to my tank after pumping?", "No special additives are needed. A healthy tank repopulates with bacteria naturally; the EPA emphasizes regular pumping, water conservation, and not flushing grease, wipes, or chemicals."],
 ],
},
"emergency-septic-service": {
 title: "Emergency Septic Service in Horry County, SC | Backups & Overflows",
 desc: "What to do when sewage backs up or a septic system overflows in Horry County, when to call for emergency septic service, typical costs, and free quote requests.",
 h1: "Emergency Septic Service in Horry County",
 answer: "If sewage is backing up into your home or surfacing in the yard, stop running water, keep people and pets away from the affected area, and request same-day septic service. Emergency visits usually cost more than routine pumping because of after-hours surcharges and diagnosis time.",
 sections: [
  ["What counts as a septic emergency", "<ul><li>Sewage backing up into tubs, showers, or floor drains</li><li>Wastewater pooling or surfacing over the tank or drain field</li><li>Strong sewage odor indoors or outdoors that appears suddenly</li><li>Toilets that won't flush and drains that stop completely</li><li>A tank lid that is cracked, collapsed, or missing (a serious safety hazard)</li></ul>"],
  ["What to do while you wait", "<ol><li>Stop using water: no laundry, showers, or dishwasher, and flush as little as possible.</li><li>Keep children and pets away from backups and standing wastewater.</li><li>Turn off any effluent or sump pump only if a professional advises it; note any alarms on advanced systems.</li><li>If the problem started after heavy rain or flooding, tell the provider; saturated soil can temporarily overwhelm a drain field.</li><li>Avoid chemical drain cleaners, which can harm the tank's bacteria.</li></ol>"],
  ["Common causes in Horry County", "<p>Backups are often caused by a full tank, clogged inlet or outlet lines, broken baffles, root intrusion, or a saturated drain field. Along the coast, a high water table and storm flooding can make a working system act like a failed one until the ground drains. A provider should diagnose the cause before recommending drain field replacement.</p>"],
  ["Emergency cost expectations", "<p>Expect an emergency pump-out to cost more than the typical $250–$425 routine price, often with an after-hours, weekend, or holiday surcharge. Ask for the total price, including trip charges, before the truck is dispatched, and request a written explanation of what was found.</p>"],
 ],
 faq: [
  ["Can a septic backup be fixed the same day?", "Often yes. If the tank is simply full or a line is clogged, pumping or clearing the line can restore service the same day. Drain field failure takes longer to repair and may require an SCDES repair permit."],
  ["Is a septic backup dangerous?", "Sewage contains pathogens, so avoid contact, keep children and pets away, and clean affected areas carefully or hire a remediation company for indoor sewage."],
  ["Why does my septic back up after heavy rain?", "When the water table rises or the yard is saturated, the drain field cannot absorb effluent, so water backs up. If the problem clears as the ground dries, the field may still be healthy; recurring problems need inspection."],
 ],
 howto: { name: "How to handle a septic backup in Horry County", steps: ["Stop using water in the home.", "Keep people and pets away from sewage.", "Note when the problem started and whether heavy rain or flooding preceded it.", "Request same-day septic service and ask for the total price before dispatch.", "Have the provider diagnose the cause before approving major repairs."] },
},
"septic-inspection": {
 title: "Septic Inspection in Horry County, SC | Costs & What to Expect",
 desc: "Horry County septic inspection costs ($150–$600), what inspectors check, when you need an inspection for a home sale, and free local quote requests.",
 h1: "Septic Inspections in Horry County & Myrtle Beach",
 answer: "A septic inspection in South Carolina typically costs about $150 to $350 for a visual check, $300 to $500 for a full pump-and-inspect, and $350 to $600 for a real estate inspection with a written report. The EPA recommends having a household septic system inspected at least every three years.",
 sections: [
  ["Types of septic inspections", "<div class=\"table-scroll\"><table><thead><tr><th>Inspection type</th><th>Typical SC range</th><th>Best for</th></tr></thead><tbody><tr><td>Visual inspection</td><td>$150 – $350</td><td>Routine check of tank, lids, and drain field surface</td></tr><tr><td>Full inspection (pump + inspect)</td><td>$300 – $500</td><td>Maintenance checkup with components examined</td></tr><tr><td>Real estate inspection with report</td><td>$350 – $600</td><td>Buying or selling a home</td></tr><tr><td>Dye test</td><td>$200 – $500</td><td>Tracing suspected leaks or surfacing effluent</td></tr><tr><td>Camera inspection</td><td>$250 – $500</td><td>Checking lines, baffles, and tank interior</td></tr></tbody></table></div><p>Ranges are compiled from published 2026 South Carolina inspection cost guides and are estimates, not quotes.</p>"],
  ["What a thorough inspection checks", "<ul><li>Sludge and scum levels (pumping is generally due when they occupy about a third of the tank's liquid depth)</li><li>Tank walls and lid condition, including cracks and corrosion</li><li>Inlet and outlet baffles or effluent filters</li><li>Distribution box and even flow to drain field lines</li><li>Drain field surface for sogginess, odors, or lush growth</li><li>Signs of groundwater intrusion, common where the water table is high</li></ul>"],
  ["Buying a home with a septic system in Horry County", "<p>South Carolina does not require routine septic inspections for homeowners, but buyers, lenders, or insurers may ask for one. Before closing, ask for the system's SCDES permit records (SCDES customer support can provide copies of permits and final inspections), any pumping receipts, and the location of the tank and drain field. Budget time for the inspection during the due-diligence period.</p>"],
 ],
 faq: [
  ["How much is a septic inspection in Horry County?", "Expect roughly $150 to $350 for a visual inspection, $300 to $500 for a full pump-and-inspect, and $350 to $600 for a real estate inspection with a written report."],
  ["Does South Carolina require septic inspections when selling a home?", "There is no statewide requirement for routine homeowner septic inspections, but buyers, lenders, or contracts may require one. Check with your real estate agent or attorney."],
  ["How often should a septic system be inspected?", "The EPA recommends inspection at least every three years for household systems, and about once a year for alternative systems with pumps or electrical components."],
 ],
},
"septic-repair-drain-field": {
 title: "Septic Repair & Drain Field Repair in Horry County, SC",
 desc: "Septic repair and drain field costs in Horry County, warning signs of drain field failure, high water table issues, SCDES repair permits, and free local quotes.",
 h1: "Septic Repair & Drain Field Service in Horry County",
 answer: "Many septic problems are inexpensive repairs: baffles run about $150 to $400 and risers $200 to $400. Drain field replacement is the big-ticket item, with published Myrtle Beach-area estimates ranging from about $5,400 to $22,300 depending on field size, water table, and design.",
 sections: [
  ["Repair vs. replacement: diagnose first", "<p>A field that failed from overload or a blockage can sometimes be restored by pumping, jetting lines, or fixing a broken distribution box. A field that has lost the soil's ability to absorb effluent usually needs replacement or relocation. Insist on a diagnosis that identifies the cause before agreeing to replacement.</p>"],
  ["Common septic repairs and typical costs", "<div class=\"table-scroll\"><table><thead><tr><th>Repair</th><th>Typical range</th></tr></thead><tbody><tr><td>Baffle replacement</td><td>$150 – $400</td></tr><tr><td>Risers and lids</td><td>$200 – $400</td></tr><tr><td>Tank patching</td><td>$200 – $800</td></tr><tr><td>Tank replacement</td><td>$3,000 – $5,000</td></tr><tr><td>Drain field replacement (Myrtle Beach area)</td><td>$5,400 – $22,300</td></tr></tbody></table></div>"],
  ["Drain fields and the coastal water table", "<p>Drain fields treat effluent in unsaturated soil. In parts of Horry County the seasonal water table is close to the surface, so systems may be designed as shallow, raised, mound, or advanced treatment systems to keep effluent above groundwater. Driving or parking on a drain field, planting trees nearby, or routing roof and yard runoff onto it can shorten its life.</p>"],
  ["Permits for septic repairs", "<p>Repairing or replacing a septic system in South Carolina generally requires SCDES approval. Ask any contractor whether the repair needs a permit, who will obtain it, and whether the price includes it.</p>"],
 ],
 faq: [
  ["How do I know if my drain field is failing?", "Warning signs include soggy or spongy ground over the field, sewage odors, unusually lush grass, slow drains, and backups that recur after pumping."],
  ["How much does drain field replacement cost near Myrtle Beach?", "Published estimates for Myrtle Beach-area drain field replacement range from about $5,400 to $22,300, depending on size, site conditions, and whether an engineered design is required."],
  ["Can a failing drain field be repaired instead of replaced?", "Sometimes. If the problem is a blockage, overloaded use, or a failed distribution box, repairs may restore function. If the soil no longer accepts effluent, replacement is usually needed."],
 ],
},
"septic-installation": {
 title: "Septic System Installation in Horry County, SC | Costs & Permits",
 desc: "New septic system installation costs in Horry County, SCDES permit steps and fees, system types for high water tables, and free quotes from local installers.",
 h1: "Septic System Installation in Horry County",
 answer: "A new conventional septic system in South Carolina's Coastal Plain typically costs about $4,500 to $7,000, while mound or advanced treatment systems used where the water table is high can run $10,000 to $25,000. South Carolina requires an SCDES permit before installation, and the county cannot issue a building permit without it.",
 sections: [
  ["SCDES permit steps for a new system", "<ol><li>Submit the Onsite Wastewater System Application (D-1740) online through the SCDES ePermitting Portal with a copy of the plat or deed. The application fee is $150.</li><li>SCDES reviews the application for completeness.</li><li>Under traditional permitting, an inspector visits the site to evaluate suitability and, if approved, issues a Permit to Construct.</li><li>Hire a licensed onsite wastewater system installer to install the system.</li><li>Before the system is covered, the installer contacts SCDES to schedule the inspection (or self-inspects under SCDES rules if the inspector does not arrive within 30 minutes).</li></ol><p>Permits to Construct are valid for five years. Wet soil can delay site evaluations.</p>"],
  ["System types and costs", "<div class=\"table-scroll\"><table><thead><tr><th>System type</th><th>Typical SC range</th><th>Often used when</th></tr></thead><tbody><tr><td>Conventional gravity</td><td>$4,000 – $8,000</td><td>Suitable soils and adequate separation to groundwater</td></tr><tr><td>Chamber system</td><td>$5,000 – $9,000</td><td>Alternative to gravel trenches</td></tr><tr><td>Low-pressure pipe (LPP)</td><td>$8,000 – $14,000</td><td>Marginal soils</td></tr><tr><td>Mound system</td><td>$10,000 – $18,000</td><td>High water table or shallow restrictive layers</td></tr><tr><td>Advanced treatment unit</td><td>$15,000 – $25,000</td><td>Poor soils, small lots, sensitive areas</td></tr></tbody></table></div><p>Engineering, when required, can add roughly $3,000 to $8,000. Ranges come from published 2026 South Carolina installation cost guides.</p>"],
  ["Check sewer availability first", "<p>Before planning a septic system, confirm whether public sewer is available. Grand Strand Water and Sewer Authority and municipal utilities serve many parts of Horry County, and SCDES directs applicants to check sewer availability as part of the process. If sewer is available, connection may be required.</p>"],
 ],
 faq: [
  ["How much does it cost to install a septic system in Horry County?", "Conventional Coastal Plain systems typically cost about $4,500 to $7,000. Mound systems often run $10,000 to $18,000 and advanced treatment units $15,000 to $25,000, plus permit and any engineering costs."],
  ["Do I need a permit to install a septic system in South Carolina?", "Yes. SCDES must approve the site and issue a permit, and without it the county cannot issue a building permit. The SCDES application fee is $150."],
  ["Who can install a septic system in South Carolina?", "Installation must be done by an SCDES-licensed onsite wastewater installer. SCDES publishes an OSWW Contractor map to help find licensed contractors."],
 ],
 howto: { name: "How to get a septic permit in Horry County, SC", steps: ["Confirm public sewer is not available.", "Submit SCDES application D-1740 online with the plat or deed and the $150 fee.", "Complete the SCDES site evaluation.", "Receive the Permit to Construct.", "Hire an SCDES-licensed installer and complete the required inspection before covering the system."] },
},
};

export const townPages = {
"myrtle-beach": {
 title: "Myrtle Beach Septic Pumping, Repair & Inspection Quotes",
 desc: "Septic service guide for Myrtle Beach, SC: which areas use septic, coastal water table issues, 2026 costs, and free quote requests from local providers.",
 intro: "Much of the City of Myrtle Beach is served by municipal sewer, but septic systems are common in unincorporated pockets and neighborhoods around the city, including parts of the 29579 and 29588 ZIP codes west of the Intracoastal Waterway. If you are not sure whether your property is on sewer, check your utility bill or ask the provider before scheduling work.",
 local: [
  ["Septic around the Grand Strand's core", "<p>Properties outside city sewer lines, older homes on larger lots, and some commercial or rental properties rely on onsite systems. Because lots near the coast can be small, repair or replacement space for a drain field may be limited, which sometimes pushes a design toward alternative systems.</p>"],
  ["Rentals, seasonal occupancy, and pumping", "<p>Vacation rentals and second homes see big swings in water use. Heavy summer occupancy can fill a tank faster, while long vacancies slow bacterial activity but do not remove accumulated solids. Owners who rent seasonally should track occupancy and consider inspection before peak season.</p>"],
  ["Storms and flooding", "<p>Tropical systems and nor'easters can flood low-lying yards. After floodwater recedes, avoid using the system heavily until the ground drains, and have it inspected if backups or odors persist.</p>"],
 ],
 faq: [["Are homes in Myrtle Beach on septic?", "Many homes inside the city are on municipal sewer, but septic systems serve numerous properties in surrounding unincorporated areas. Check your utility bill or contact the utility to confirm."], ["How much does septic pumping cost in Myrtle Beach?", "Published 2026 South Carolina guides list standard pump-outs at about $250 to $425."]],
},
"conway": {
 title: "Conway, SC Septic Pumping & Repair Quotes | Horry County Guide",
 desc: "Conway, SC septic guide: river flooding along the Waccamaw, rural lots on septic, pumping and repair costs, and free local quote requests.",
 intro: "Conway, the Horry County seat, sits along the Waccamaw River, and much of the surrounding unincorporated area west and north of the city relies on septic systems. Rural lots, manufactured homes, and newer subdivisions outside sewer service all generate steady demand for pumping, inspections, and repairs.",
 local: [
  ["River flooding and septic systems", "<p>The Waccamaw River and its tributaries have flooded repeatedly, including during Hurricane Florence in 2018. Floodwater can inundate tanks and drain fields; after a flood, have the system checked, avoid pumping while the ground is saturated (an empty tank in high groundwater can be stressed or shift), and follow SCDES guidance on flooded systems.</p>"],
  ["Rural lots and access", "<p>Larger rural parcels can mean long driveways and buried lids far from where a truck can park. Ask whether hose length or locating lids will add to the price, and consider risers to make future service faster.</p>"],
  ["Manufactured homes", "<p>Placing a manufactured home on land without sewer requires SCDES septic approval first, and the county cannot issue permits without it.</p>"],
 ],
 faq: [["What should I do with my septic system after a flood in Conway?", "Keep use to a minimum until floodwater recedes and the soil drains, have the system inspected if problems persist, and avoid pumping a tank while groundwater is very high unless a professional advises it."], ["Who permits septic systems in Conway?", "SCDES (formerly DHEC) issues onsite wastewater permits for Horry County."]],
},
"carolina-forest": {
 title: "Carolina Forest Septic Service Guide | Pumping, Inspection, Repair",
 desc: "Carolina Forest septic guide for homes outside sewer lines: suburban growth, maintenance schedules, 2026 costs, and free local quote requests.",
 intro: "Carolina Forest is one of Horry County's fastest-growing suburban communities, west of Myrtle Beach along US-501 and SC-31. Many neighborhoods are served by public sewer, but some homes and outlying properties in the 29579 area use septic systems, and additions or accessory buildings can affect an existing system.",
 local: [
  ["Growth and sewer expansion", "<p>As sewer service expands into growing areas, some homeowners eventually face a choice or requirement to connect. Before investing in major septic repairs, ask the utility whether sewer is available at your address and what connection would cost.</p>"],
  ["Suburban lots and drain field care", "<p>On smaller suburban lots, drain fields are often close to driveways, pools, sheds, or landscaping. Keep vehicles, structures, and heavy equipment off the field, and direct downspouts and irrigation away from it.</p>"],
  ["Home sales", "<p>Carolina Forest's active resale market means septic inspections often come up during due diligence for homes on septic. Ask sellers for permit records and pumping receipts.</p>"],
 ],
 faq: [["Do Carolina Forest homes have septic systems?", "Many are on public sewer, but some homes and outlying properties use septic. Check your utility bill to confirm."], ["How often should a Carolina Forest septic tank be pumped?", "Typically every three to five years, sooner for large households, small tanks, or garbage disposals."]],
},
"north-myrtle-beach": {
 title: "North Myrtle Beach Septic Pumping & Inspection Quotes",
 desc: "North Myrtle Beach and Little River Neck septic guide: coastal water table, rental properties, 2026 septic costs, and free local quote requests.",
 intro: "North Myrtle Beach stretches along the northern Grand Strand, including Cherry Grove, Ocean Drive, Crescent Beach, and Windy Hill, with nearby mainland areas such as Longs and the Little River Neck. Sewer serves much of the beachfront, while septic systems are more common on the mainland and in less densely developed areas.",
 local: [
  ["High water table near the coast", "<p>Close to the ocean and marshes, groundwater can sit only a few feet below the surface. Septic designs in these areas may be shallow or raised to keep the drain field above groundwater, and persistent wet conditions can make systems more sensitive to overuse.</p>"],
  ["Rental and second-home owners", "<p>If you manage a rental from out of town, schedule inspections and pumping on a calendar rather than waiting for a complaint from guests. Keep records of each service visit for future buyers or property managers.</p>"],
  ["Salt air and components", "<p>Coastal exposure can accelerate corrosion of exposed metal lids, riser hardware, and pump controls on advanced systems. Ask inspectors to check these components.</p>"],
 ],
 faq: [["How much does septic pumping cost in North Myrtle Beach?", "Published 2026 South Carolina guides list standard pump-outs at about $250 to $425."], ["Does a high water table affect septic systems?", "Yes. When groundwater is close to the drain field, effluent is treated less effectively and backups can occur during wet periods; systems may need shallow or raised designs."]],
},
"surfside-beach": {
 title: "Surfside Beach, SC Septic Service Guide & Quote Requests",
 desc: "Surfside Beach septic guide for the Garden City and Surfside area: coastal conditions, inspections for home sales, 2026 costs, and free local quotes.",
 intro: "Surfside Beach, known as \"The Family Beach,\" lies south of Myrtle Beach along US-17 Business, near Garden City. Many properties in town are on sewer, but septic systems exist in surrounding unincorporated areas and on some older properties, and buyers of coastal homes frequently request septic inspections.",
 local: [
  ["Older homes and aging systems", "<p>Older septic tanks may have deteriorating concrete, broken baffles, or buried lids without risers. A full pump-and-inspect can identify these issues before they become backups.</p>"],
  ["Coastal flooding and storms", "<p>Low-lying coastal yards can flood during tropical storms and king tides. After flooding, limit water use until the ground drains and have the system checked if drainage problems continue.</p>"],
  ["Buying or selling near the beach", "<p>For homes on septic, request the SCDES permit history and pumping records, and schedule an inspection early in the due-diligence period.</p>"],
 ],
 faq: [["How much does a septic inspection cost near Surfside Beach?", "Published 2026 South Carolina guides list about $150 to $350 for a visual inspection and $350 to $600 for a real estate inspection with a written report."], ["Should I get a septic inspection before buying a home?", "Yes, if the home is on septic. An inspection can reveal repairs that affect price or negotiations."]],
},
"little-river": {
 title: "Little River, SC Septic Pumping, Repair & Installation Quotes",
 desc: "Little River, SC septic guide: rural and waterfront properties, high water tables near marshes, new construction permits, 2026 costs, and free local quotes.",
 intro: "Little River is a mainland community at the northern end of Horry County near the North Carolina line, surrounded by the Intracoastal Waterway, marshes, and rapidly growing residential areas. With more rural land and newer construction outside sewer lines, septic systems are a common part of homeownership here.",
 local: [
  ["Waterfront and marsh-adjacent lots", "<p>Near marshes and waterways, groundwater is often high and setbacks from surface water matter. SCDES site evaluations determine whether a conventional system is suitable or an alternative design is needed.</p>"],
  ["New construction", "<p>Building on land without sewer requires SCDES approval and a Permit to Construct before the county issues a building permit. Budget for the $150 application fee and possible soil evaluation delays after wet weather.</p>"],
  ["Longs and surrounding rural areas", "<p>Nearby rural communities share similar conditions: larger lots, longer driveways, and buried lids. Ask about access charges when requesting quotes.</p>"],
 ],
 faq: [["Do I need a septic permit to build in Little River?", "If public sewer is not available, yes. SCDES must approve the site and issue a Permit to Construct before a county building permit can be issued."], ["How much does a new septic system cost in Horry County?", "Conventional Coastal Plain systems typically cost about $4,500 to $7,000; mound or advanced systems for high water tables can cost $10,000 to $25,000."]],
},
"socastee": {
 title: "Socastee, SC Septic Service Guide | Horry County Quotes",
 desc: "Socastee septic guide: Intracoastal Waterway area conditions, growth between Myrtle Beach and Conway, maintenance, 2026 costs, and free quote requests.",
 intro: "Socastee is an unincorporated community between Myrtle Beach and Conway along the Intracoastal Waterway. It has grown quickly with surrounding residential development, and while many neighborhoods have public sewer, septic systems remain in use on older properties and in areas beyond sewer lines.",
 local: [
  ["Between river and Intracoastal", "<p>Low elevation and proximity to water mean wet soils and a high water table in places. Systems installed decades ago may have smaller drain fields or older tanks that benefit from regular inspection.</p>"],
  ["Additions and increased occupancy", "<p>Adding bedrooms or converting space can increase wastewater flow beyond what the original system was permitted for. Check with SCDES before major additions.</p>"],
  ["Maintenance planning", "<p>Keep a simple file with permits, inspection reports, and pump receipts. The EPA recommends inspection at least every three years and pumping typically every three to five years.</p>"],
 ],
 faq: [["Who do I contact about septic permits in Socastee?", "SCDES handles onsite wastewater permits for Horry County; its customer support line is 1-855-731-2504."], ["Can I add a bedroom if I have a septic system?", "Possibly, but septic permits are based on bedroom count and expected flow, so check with SCDES before adding bedrooms."]],
},
"murrells-inlet": {
 title: "Murrells Inlet Septic Pumping & Inspection Quotes",
 desc: "Murrells Inlet septic guide: marsh and inlet conditions, water quality concerns, home sale inspections, 2026 costs, and free local quote requests.",
 intro: "Murrells Inlet, the \"Seafood Capital of South Carolina,\" straddles the Horry County and Georgetown County line along a tidal inlet and salt marsh. Waterfront and marsh-adjacent homes face high water tables, and maintaining septic systems properly helps protect local water quality.",
 local: [
  ["Marsh, tides, and groundwater", "<p>Tidal marshes and low ground mean groundwater can be close to the surface, and systems near the water may need alternative designs. Watch for soggy areas or odors near the drain field after wet periods.</p>"],
  ["Water quality", "<p>Failing septic systems can contribute bacteria to creeks and shellfish waters. Prompt repairs and regular pumping help protect the inlet's waterways.</p>"],
  ["Which county am I in?", "<p>Murrells Inlet addresses can be in Horry or Georgetown County, but SCDES issues septic permits in both. Include your address when requesting quotes so providers can confirm service coverage.</p>"],
 ],
 faq: [["Is Murrells Inlet in Horry County?", "Partly. Murrells Inlet spans Horry and Georgetown counties; SCDES handles septic permits in both."], ["How often should a septic tank be pumped in Murrells Inlet?", "Typically every three to five years, with inspection at least every three years."]],
},
};

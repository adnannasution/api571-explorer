const mechanisms = [
  // ── THINNING ──────────────────────────────────────────────────────────────
  {
    id: "sulfidation",
    name: "Sulfidation",
    category: "thinning",
    severity: "high",
    description:
      "High-temperature corrosion by sulfur compounds forming iron sulfide scales. Rate increases sharply above 260 °C (500 °F) and follows the modified McConomy curves.",
    locations: ["Crude and vacuum unit heaters and transfer lines", "Hydroprocessing reactor effluent piping", "Fractionator feed/bottoms circuits with elevated sulfur"],
    materials: ["Carbon steel", "Low-alloy steels (1.25Cr, 2.25Cr)", "300 series SS in severe high-temperature service"],
    inspection: ["UT thickness monitoring at corrosion loops segmented by temperature and sulfur content", "Verify alloy upgrades with PMI", "Review McConomy/Couper-Gorman curves against operating conditions"]
  },
  {
    id: "naphthenic-acid",
    name: "Naphthenic Acid Corrosion",
    category: "thinning",
    severity: "high",
    description:
      "Corrosion by naphthenic acids present in certain crude oils, producing soluble iron naphthenates. Accelerated at high velocity and temperatures between 220–400 °C (430–750 °F).",
    locations: ["Crude and vacuum unit heater tubes and transfer lines", "Vacuum column internals and overhead", "Atmospheric residue piping above 230 °C"],
    materials: ["Carbon steel", "Low-alloy steels", "400 series SS; 316L SS susceptible at high TAN/velocity"],
    inspection: ["UT at high-velocity zones (elbows, tees, pump discharge)", "Monitor crude TAN and blending practices", "Inspect vacuum column flash zone and packing supports"]
  },
  {
    id: "hf-acid-corrosion",
    name: "HF Acid Corrosion",
    category: "thinning",
    severity: "high",
    description:
      "Corrosion in hydrofluoric acid alkylation units causing uniform thinning, pitting, and hydrogen charging. Anhydrous HF is far more aggressive than aqueous.",
    locations: ["HF alkylation unit reactors and settlers", "Acid rerun columns and piping", "Regeneration system and heat exchangers"],
    materials: ["Carbon steel (acceptable in anhydrous HF below ~65 °C)", "Alloy 400 (Monel) for severe service", "Copper alloys susceptible to dealloying"],
    inspection: ["UT thickness surveys on carbon steel piping", "Detect hydrogen blistering and HIC with angle-beam UT", "Review water content and operating temperature limits"]
  },
  {
    id: "erosion-corrosion",
    name: "Erosion-Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Accelerated wall loss from combined corrosive attack and high fluid velocity, turbulence, or entrained solids/droplets removing protective films.",
    locations: ["Elbows, tees, and reducers in high-velocity service", "Control valve outlets and pump discharge piping", "Reboiler return lines and two-phase flow piping"],
    materials: ["Carbon steel", "Copper alloys (highly susceptible)", "Low-alloy steels"],
    inspection: ["Targeted UT grids at elbows and flow disturbances", "Review fluid velocity and solids loading against design limits", "Inspect downstream of orifices, valves, and restrictions"]
  },
  {
    id: "galvanic-corrosion",
    name: "Galvanic Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Accelerated corrosion of the less noble metal when two dissimilar metals are electrically coupled in the presence of an electrolyte. Attack concentrates near the junction.",
    locations: ["Dissimilar metal weld joints", "Tube-to-tubesheet interfaces in heat exchangers", "Flanged connections between dissimilar alloy piping"],
    materials: ["Carbon steel coupled to copper alloys or stainless steels", "Aluminum in contact with more noble alloys", "Zinc-coated (galvanized) components adjacent to copper"],
    inspection: ["Visual and UT inspection near dissimilar metal joints", "Check for adequate electrical isolation (gaskets, sleeves)", "Review cathodic protection effectiveness in buried or submerged service"]
  },
  {
    id: "cooling-water-corrosion",
    name: "Cooling Water Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Corrosion on the water side of heat exchangers from dissolved oxygen, high chlorides, scaling, and MIC. Often produces pitting and under-deposit attack.",
    locations: ["Shell-and-tube exchanger water-side surfaces", "Cooling tower basin and distribution piping", "Fin-fan air cooler headers"],
    materials: ["Carbon steel", "Copper alloys (susceptible to ammonia SCC and dealloying)", "Stainless steels (susceptible to Cl-SCC and pitting)"],
    inspection: ["Eddy current or UT on exchanger tubes", "Monitor and control pH, chloride, biocide, and inhibitor concentrations", "Inspect for deposits, biofilm, and under-deposit corrosion"]
  },
  {
    id: "atmospheric-corrosion",
    name: "Atmospheric Corrosion",
    category: "thinning",
    severity: "low",
    description:
      "External corrosion of equipment exposed to moisture, oxygen, and contaminants in the atmosphere. Rate depends on humidity, chloride loading, and SO₂ levels.",
    locations: ["External surfaces of vessels and piping above grade", "Structural steel and pipe supports", "Stacked or stored equipment"],
    materials: ["Carbon steel and low-alloy steels", "Weathering steels in some environments", "Zinc coatings (sacrificial protection)"],
    inspection: ["Visual inspection for coating breakdown, rust staining, and section loss", "UT thickness at areas of poor drainage or coating damage", "Ensure proper drainage and coating maintenance programs"]
  },
  {
    id: "cui",
    name: "Corrosion Under Insulation (CUI)",
    category: "thinning",
    severity: "high",
    description:
      "External corrosion beneath insulation driven by water ingress and temperature cycling. Carbon steel is most susceptible between −12 °C and 175 °C (10–350 °F); stainless steel faces external Cl-SCC risk up to 175 °C.",
    locations: ["Insulated piping systems, especially at low points and penetrations", "Vessels with damaged or aged weatherproofing jacketing", "Support ring contact areas and insulation terminations"],
    materials: ["Carbon steel and low-alloy steel", "300 series austenitic stainless steel (external Cl-SCC)", "Duplex stainless steels"],
    inspection: ["Risk-based insulation removal guided by temperature and age", "Profile radiography (PR) and pulsed eddy current (PEC) through insulation", "Inspect coating condition and jacketing integrity during any removal"]
  },
  {
    id: "mic",
    name: "Microbiologically Induced Corrosion (MIC)",
    category: "thinning",
    severity: "medium",
    description:
      "Localized corrosion driven by microbial activity—sulfate-reducing bacteria (SRB), acid-producing bacteria (APB), and others—creating aggressive under-deposit micro-environments.",
    locations: ["Cooling water systems and dead legs", "Crude oil storage tank bottoms", "Fire water systems with stagnant sections"],
    materials: ["Carbon steel", "Stainless steels (pitting in welds and heat-affected zones)", "Copper alloys"],
    inspection: ["Microbiological sampling and ATP testing of water systems", "UT at suspected dead legs and low-flow areas", "Maintain biocide treatment and flow; eliminate stagnant conditions"]
  },
  {
    id: "soil-corrosion",
    name: "Soil Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "External corrosion of buried or partially buried equipment driven by soil resistivity, moisture, oxygen concentration cells, and stray DC currents.",
    locations: ["Buried piping, tanks, and vessel skirts", "Pipe-to-soil interfaces and road crossings", "Areas with stray current sources (railways, cathodic protection of other structures)"],
    materials: ["Carbon steel", "Cast iron (graphitic corrosion risk)", "Coated steel where holiday defects exist"],
    inspection: ["Cathodic protection potential surveys (pipe-to-soil measurements)", "Direct assessment at high-risk areas (excavation and UT)", "Monitor and maintain coating integrity and CP system output"]
  },
  {
    id: "dealloying",
    name: "Dealloying",
    category: "thinning",
    severity: "medium",
    description:
      "Selective leaching of one element from an alloy, leaving a porous, weakened matrix. Common forms: dezincification of brass, graphitic corrosion of cast iron, and denickelification.",
    locations: ["Brass valve bodies and fittings in water or steam service", "Cast iron pump casings and piping", "Copper-nickel heat exchanger tubes"],
    materials: ["Brass (>15% zinc susceptible to dezincification)", "Cast iron in moist soils or water", "Copper-nickel alloys in acidic environments"],
    inspection: ["Visual examination for color change or soft/spongy areas", "Hardness testing to detect weakened zones", "UT or radiography where structural integrity is questioned"]
  },
  {
    id: "ammonium-bisulfide-corrosion",
    name: "Ammonium Bisulfide Corrosion",
    category: "thinning",
    severity: "high",
    description:
      "Rapid thinning in refinery sour-water and hydroprocessing effluent systems where NH3 and H2S form ammonium bisulfide. Velocity and concentration strongly influence damage rate.",
    locations: ["Hydrotreater and hydrocracker reactor effluent air coolers", "Sour water piping and exchanger outlets", "Elbows, reducers, and areas downstream of mixing points"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless steels in high-velocity or high-concentration service"],
    inspection: ["Prioritize UT at high-velocity two-phase locations", "Track NH4HS concentration, velocity, and wash-water effectiveness", "Inspect air cooler inlet headers and first-pass tubes"]
  },
  {
    id: "ammonium-chloride-corrosion",
    name: "Ammonium Chloride Corrosion",
    category: "thinning",
    severity: "high",
    description:
      "Localized corrosion or fouling from ammonium chloride salts that deposit when ammonia and chloride-containing acids condense. Damage can be severe under deposits.",
    locations: ["Crude unit overhead systems", "Hydroprocessing reactor effluent systems", "Air cooler inlet headers and low-temperature piping"],
    materials: ["Carbon steel", "Low-alloy steels", "300 series stainless steels under wet chloride deposits"],
    inspection: ["Monitor salt deposition temperature windows", "Inspect under deposits in overhead and effluent circuits", "Verify water wash distribution and chloride control"]
  },
  {
    id: "hydrochloric-acid-corrosion",
    name: "Hydrochloric Acid Corrosion",
    category: "thinning",
    severity: "high",
    description:
      "Highly localized corrosion caused by HCl dissolving in water, most often in crude unit overhead systems when chlorides hydrolyze and condense.",
    locations: ["Crude unit tower overhead lines", "Overhead condensers and receiver boot water zones", "First condensation areas upstream of neutralizer effectiveness"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless steels if chlorides and low pH are severe"],
    inspection: ["Trend overhead pH, chloride, and iron counts", "UT or RT at first condensation locations", "Review neutralizer and wash-water performance"]
  },
  {
    id: "sulfuric-acid-corrosion",
    name: "Sulfuric Acid Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Corrosion in sulfuric acid service governed by acid concentration, temperature, velocity, and contaminants. Carbon steel may rely on protective sulfate films in specific concentration ranges.",
    locations: ["Sulfuric acid alkylation units", "Acid storage tanks and transfer piping", "Spent acid handling systems"],
    materials: ["Carbon steel in controlled concentration and velocity windows", "Alloy 20 and high-silicon cast iron for severe acid service", "Stainless steels in limited concentration ranges"],
    inspection: ["UT at elbows, pumps, and acid concentration changes", "Monitor acid strength and water dilution events", "Inspect tanks near nozzles, floors, and vapor spaces"]
  },
  {
    id: "flue-gas-dew-point-corrosion",
    name: "Flue Gas Dew Point Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Acidic condensation on cool metal surfaces when flue gas drops below the acid dew point, commonly forming sulfuric acid from sulfur oxides.",
    locations: ["Boiler and heater cold-end air preheaters", "Stacks, ducts, and economizers", "Areas downstream of heat recovery equipment"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless steels if chlorides are also present"],
    inspection: ["Inspect cold-end surfaces and low-skin-temperature zones", "Monitor stack temperature above acid dew point", "Check refractory, insulation, and air in-leakage"]
  },
  {
    id: "boiler-water-condensate-corrosion",
    name: "Boiler Water and Condensate Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "General or localized corrosion from poor boiler water chemistry, oxygen ingress, carbon dioxide, low pH, or inadequate condensate treatment.",
    locations: ["Boiler feedwater piping and economizers", "Condensate return systems", "Steam drums, deaerators, and low-flow sections"],
    materials: ["Carbon steel", "Copper alloys in condensate service", "Low-alloy boiler tube materials"],
    inspection: ["Monitor dissolved oxygen, pH, conductivity, and iron transport", "Inspect deaerator welds and feedwater elbows", "Review chemical treatment and lay-up practices"]
  },
  {
    id: "fuel-ash-corrosion",
    name: "Fuel Ash Corrosion",
    category: "environmental",
    severity: "medium",
    description:
      "High-temperature corrosion from molten ash deposits containing vanadium, sodium, and sulfur compounds. Common with residual fuel oil or contaminated fuels.",
    locations: ["Fired heater tubes", "Boiler superheaters and reheaters", "Burner tiles and high-heat-flux radiant sections"],
    materials: ["Carbon steel and low-alloy steels", "Austenitic stainless steels", "High-chromium and nickel alloys for severe service"],
    inspection: ["Inspect deposit-heavy hot spots during outages", "Track fuel vanadium, sodium, and sulfur content", "Use tube skin temperature monitoring and sootblowing controls"]
  },
  {
    id: "metal-dusting",
    name: "Metal Dusting",
    category: "environmental",
    severity: "high",
    description:
      "Catastrophic carburization form that breaks metal into graphite and metal particles in high-carbon-activity gas streams, usually within a specific elevated temperature range.",
    locations: ["Syngas and reformer outlet systems", "Hydrogen production units", "Methanol and ammonia process gas equipment"],
    materials: ["Carbon steel and low-alloy steels", "Austenitic stainless steels", "High-nickel alloys with suitable protective oxides"],
    inspection: ["Look for pits, grooves, and powdery carbon-rich deposits", "Monitor carbon activity, steam-to-carbon ratio, and temperature", "Use alloy upgrades and surface treatments where risk is high"]
  },
  {
    id: "graphitization",
    name: "Graphitization",
    category: "environmental",
    severity: "medium",
    description:
      "Microstructural degradation of carbon and low-alloy steels after long-term exposure at elevated temperature, where carbides decompose into graphite and reduce strength.",
    locations: ["Long-service carbon steel piping above roughly 425 C", "Boiler components and headers", "Refinery heater outlet piping in older units"],
    materials: ["Carbon steel", "C-0.5Mo steel", "Older low-alloy steels with susceptible heat treatment history"],
    inspection: ["Metallographic replica examination", "Hardness testing and strength assessment", "Screen old hot-service circuits by temperature and service age"]
  },

  // ── CRACKING ──────────────────────────────────────────────────────────────
  {
    id: "chloride-scc",
    name: "Chloride Stress Corrosion Cracking (Cl-SCC)",
    category: "cracking",
    severity: "high",
    description:
      "Transgranular cracking of austenitic stainless steels under concurrent tensile stress, chloride exposure, and temperatures typically above 60 °C (140 °F). Often hidden under insulation (external) or in process streams.",
    locations: ["Insulated 300 series SS piping (external)", "Cooling water exchanger tubes (internal)", "Overhead condensers and wash-water systems"],
    materials: ["300 series austenitic stainless steels (304, 316, 321, 347)", "Duplex SS less susceptible but not immune", "Nickel alloys generally resistant above ~40% Ni"],
    inspection: ["PT (wet fluorescent) on susceptible surfaces", "Infrared scanning to detect moisture under insulation", "Control chloride levels in process and wash water; use low-Cl insulation"]
  },
  {
    id: "caustic-cracking",
    name: "Caustic Stress Corrosion Cracking",
    category: "cracking",
    severity: "high",
    description:
      "Intergranular or transgranular SCC of carbon steel in caustic (NaOH or KOH) environments, especially at elevated concentration or temperature, often near welds and HAZ.",
    locations: ["Caustic injection and mixing points", "Boiler steam drums and economizers", "Alkaline sour water stripper overhead systems"],
    materials: ["Carbon steel and low-alloy steels", "Some nickel-base alloys in concentrated caustic at high temperature", "Austenitic SS (transgranular cracking at very high concentrations)"],
    inspection: ["WFMT or ACFM inspection of welds and HAZ", "Review PWHT compliance for caustic service per API 571 limits", "Monitor caustic concentration and temperature against safe operating envelope"]
  },
  {
    id: "amine-cracking",
    name: "Amine Stress Corrosion Cracking",
    category: "cracking",
    severity: "high",
    description:
      "Alkaline SCC of carbon steel in amine treating systems (MEA, DEA, MDEA, etc.), usually at welds without PWHT. Morphology is similar to caustic cracking.",
    locations: ["Amine absorber and stripper vessels", "Rich and lean amine piping and heat exchangers", "Flash drums and reboiler circuits"],
    materials: ["Carbon steel (particularly non-PWHT welds)", "Low-alloy steels"],
    inspection: ["WFMT of all welds in amine service", "Ensure PWHT per API 945 requirements", "Monitor amine quality, heat stable salts, and contamination levels"]
  },
  {
    id: "wet-h2s",
    name: "Wet H₂S Damage (HIC/SOHIC/SSC/Blistering)",
    category: "cracking",
    severity: "high",
    description:
      "Family of hydrogen-related damage in wet H₂S environments: hydrogen blistering, hydrogen induced cracking (HIC), stress-oriented HIC (SOHIC), and sulfide stress cracking (SSC). Driven by atomic hydrogen absorption.",
    locations: ["Sour water and amine system vessels and piping", "Hydroprocessing unit separators and drums", "Wet sour gas gathering and compression systems"],
    materials: ["Carbon steel (particularly with hard HAZ >200 HB)", "High-strength low-alloy steels", "Hard weld deposits; non-PWHT welds"],
    inspection: ["Angle-beam UT or phased array for HIC/SOHIC", "WFMT for SSC surface cracking", "Control H₂S partial pressure, pH, and comply with NACE MR0103/MR0175"]
  },
  {
    id: "htha",
    name: "High Temperature Hydrogen Attack (HTHA)",
    category: "cracking",
    severity: "high",
    description:
      "Atomic hydrogen reacts with carbon in steel at elevated temperature and H₂ partial pressure, forming methane bubbles that cause fissuring and decarburization. Irreversible damage. Governed by Nelson curves.",
    locations: ["Hydroprocessing reactors and high-pressure separators", "Catalytic reforming reactors and charge heaters", "Hot hydrogen piping above 200 °C / 400 °F"],
    materials: ["Carbon steel (susceptible per Nelson curves)", "C-0.5Mo steel (no longer recommended per API 941)", "1.25Cr–0.5Mo and 2.25Cr–1Mo generally acceptable within curves"],
    inspection: ["Verify operating conditions against Nelson curves (API 941)", "Advanced UT (TOFD, phased array) and velocity ratio measurements", "No reliable in-service NDE to detect early-stage HTHA; focus on prevention"]
  },
  {
    id: "polythionic-acid-scc",
    name: "Polythionic Acid SCC (PASCC)",
    category: "cracking",
    severity: "high",
    description:
      "Intergranular SCC of sensitized austenitic SS when exposed to polythionic acids (formed from sulfide scales + oxygen + moisture during shutdowns). Primarily a turnaround risk.",
    locations: ["Hydroprocessing unit heat exchangers and piping during shutdown", "Catalytic reformer internals exposed to H₂S service", "Any sensitized 300 series SS in sulfur-containing service"],
    materials: ["Sensitized 300 series austenitic SS (304, 316, 321)", "321 and 347 SS (stabilized grades) are more resistant", "Fully annealed or solution-annealed material is resistant"],
    inspection: ["PT inspection during shutdowns before exposure to air", "Maintain nitrogen purge or soda ash wash to neutralize acids during outages", "Use stabilized or low-carbon (L) grades to minimize sensitization"]
  },
  {
    id: "carbonate-cracking",
    name: "Carbonate Cracking",
    category: "cracking",
    severity: "medium",
    description:
      "Intergranular SCC of carbon steel in carbonate/bicarbonate solutions (pH 8–11), often associated with CO₂ absorption in amine or sour water systems.",
    locations: ["Amine unit absorbers at high CO₂ loading", "Sour water systems with carbonate buffering", "Flue gas desulfurization equipment"],
    materials: ["Carbon steel (non-PWHT welds most susceptible)", "Low-alloy steels"],
    inspection: ["WFMT of welds in carbonate service", "Ensure PWHT of pressure vessels and piping", "Control carbonate concentration and monitor pH"]
  },
  {
    id: "dissimilar-weld-cracking",
    name: "Dissimilar Weld Metal Cracking",
    category: "cracking",
    severity: "medium",
    description:
      "Cracking at or near welds joining ferritic and austenitic materials due to differential thermal expansion and carbon migration across the weld fusion line. Often occurs after long-term high-temperature service.",
    locations: ["Transition welds in reformer and cracking furnace piping", "Stainless steel to carbon steel nozzle welds on high-temperature vessels", "Heater tube to return bend connections"],
    materials: ["Carbon or low-alloy steel welded to 300 series SS", "Nickel-base filler metal transitions (less susceptible to carbon migration)", "Ferritic-austenitic DMWs in creep range"],
    inspection: ["RT or UT of dissimilar metal welds at turnarounds", "Review service temperature against design life predictions", "Consider Alloy 82/182 or Alloy 625 filler metal for better performance"]
  },
  {
    id: "corrosion-fatigue",
    name: "Corrosion Fatigue",
    category: "cracking",
    severity: "medium",
    description:
      "Cracking from combined cyclic mechanical stress and corrosive environment, with lower fatigue threshold than in air. Often initiates at pits or surface discontinuities.",
    locations: ["Overhead condenser tubes and piping subject to flow-induced vibration", "Rotating equipment nozzle connections", "Heat exchanger tube-to-tubesheet joints"],
    materials: ["Carbon steel in aqueous environments", "Stainless steels in chloride service", "Copper alloys in corrosive water"],
    inspection: ["Visual and PT/MT at stress concentrations after vibration events", "Monitor vibration levels on susceptible piping systems", "Address corrosion sources and reduce stress concentration geometry"]
  },
  {
    id: "thermal-fatigue",
    name: "Thermal Fatigue",
    category: "cracking",
    severity: "medium",
    description:
      "Cracking from cyclic thermal stresses due to repeated temperature fluctuations, rapid quenching, or large thermal gradients. Cracks are typically surface-initiated, parallel to the thermal gradient.",
    locations: ["Fluid catalytic cracking (FCC) unit cyclones and regenerator internals", "Mixing tees and injection quench points", "Cyclic-service heat exchanger tube sheets"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless steels and high-alloy materials in high-temperature service"],
    inspection: ["PT/MT at stress risers (nozzle welds, thickness transitions)", "Review startup/shutdown temperature ramp rates", "Assess thermal gradient severity with process data and FEA if needed"]
  },
  {
    id: "liquid-metal-embrittlement",
    name: "Liquid Metal Embrittlement (LME)",
    category: "cracking",
    severity: "high",
    description:
      "Brittle cracking of a normally ductile metal when in contact with a specific liquid metal under tensile stress. Can be sudden and catastrophic with little warning.",
    locations: ["Stainless steel equipment exposed to molten zinc (galvanized steel fire suppression piping in contact with hot SS)", "Copper alloy equipment near molten metals", "Titanium equipment near mercury"],
    materials: ["300 series SS contacted by molten zinc or copper", "High-strength steels contacted by cadmium or indium", "Titanium and its alloys contacted by mercury"],
    inspection: ["Pre-inspection before any hot work near galvanized structures adjacent to SS", "Remove zinc-containing materials before heating SS", "Strict mercury control in hydrocarbon streams contacting titanium or aluminum"]
  },

  // ── ENVIRONMENTAL ─────────────────────────────────────────────────────────
  {
    id: "co2-corrosion",
    name: "CO₂ Corrosion",
    category: "environmental",
    severity: "medium",
    description:
      "Corrosion by carbonic acid formed when CO₂ dissolves in water, producing mesa attack, pitting, or groove corrosion in carbon steel. Common in gas processing and pipeline systems.",
    locations: ["Natural gas gathering and processing piping", "Gas compression suction scrubbers and separators", "CO₂ injection and EOR systems"],
    materials: ["Carbon steel (major susceptibility)", "13 Cr SS resistant at moderate severity", "Duplex SS and Alloy 825 for severe conditions"],
    inspection: ["UT monitoring at low points, elbows, and water accumulation zones", "Monitor CO₂ partial pressure, temperature, and pH", "Assess corrosion inhibitor effectiveness with corrosion coupons and ER probes"]
  },
  {
    id: "ammonia-scc",
    name: "Ammonia Stress Corrosion Cracking",
    category: "environmental",
    severity: "medium",
    description:
      "SCC of copper and copper alloys in aqueous ammonia environments. Also known as season cracking. Requires tensile stress plus ammonia or nitrogen compound exposure.",
    locations: ["Ammonia refrigeration systems using copper tubing", "Cooling water systems with biamine treatments", "Fertilizer and chemical plant copper alloy equipment"],
    materials: ["Copper alloys (brass is highly susceptible)", "Admiralty metal and naval brass", "Pure copper (less susceptible)"],
    inspection: ["Visual and PT inspection of copper alloy equipment in ammonia service", "Eliminate ammonia contamination in cooling water systems", "Substitute non-copper alloys where ammonia exposure is unavoidable"]
  },
  {
    id: "hydrogen-embrittlement",
    name: "Hydrogen Embrittlement",
    category: "environmental",
    severity: "high",
    description:
      "Loss of ductility and fracture toughness in high-strength steels due to absorbed hydrogen, typically from electrochemical processes, acid pickling, or cathodic protection. Distinct from HTHA.",
    locations: ["High-strength bolting exposed to cathodic protection current", "Steel after acid cleaning or pickling operations", "Hydrogen service equipment with hard weld zones"],
    materials: ["High-strength steels (>150 ksi yield strength most susceptible)", "High-hardness welds and HAZ (>22 HRC per NACE)", "Martensitic and bainitic alloy steels"],
    inspection: ["Review bolting material specification and cathodic protection levels", "Control PWHT and hardness in welds per NACE MR0175/MR0103", "Bake-out at low temperature after electroplating or pickling to remove hydrogen"]
  },
  {
    id: "oxidation",
    name: "High Temperature Oxidation",
    category: "environmental",
    severity: "medium",
    description:
      "Formation of oxide scales on metal surfaces at elevated temperatures, causing metal loss. Rate depends on temperature, alloy chromium content, and cycle frequency.",
    locations: ["Fired heater tubes and tube supports", "Furnace internals, burner tips, and refractory anchors", "Boiler superheater and reheater tubes"],
    materials: ["Carbon steel above ~480 °C (900 °F)", "Low-alloy steels with insufficient Cr", "300 series SS resistant to higher temperatures; Alloy 800/625 for severe service"],
    inspection: ["Visual inspection for scale formation and metal loss", "UT thickness monitoring of heater tubes", "Verify alloy selection against maximum operating temperature and cycle frequency"]
  },
  {
    id: "carburization",
    name: "Carburization",
    category: "environmental",
    severity: "medium",
    description:
      "Absorption of carbon into the metal surface at high temperatures (above ~815 °C / 1500 °F) in carbon-rich atmospheres, forming carbides that embrittle the affected zone.",
    locations: ["Ethylene furnace cracking tubes", "Reformer furnace tubes and pigtails", "High-temperature process gas lines in hydrocarbon service"],
    materials: ["Austenitic stainless steels (304H, 316H) in high-temperature hydrocarbon service", "High-alloy HP and HK cast alloys", "Carbon steel and low-alloy steels below their carburization threshold"],
    inspection: ["Metallographic examination of tube bore samples at turnarounds", "Magnetic permeability testing (carburized austenitic SS becomes magnetic)", "Monitor process temperatures and hydrocarbon/steam ratios"]
  },
  {
    id: "decarburization",
    name: "Decarburization",
    category: "environmental",
    severity: "medium",
    description:
      "Loss of carbon from the steel surface in high-temperature, oxidizing, or hydrogen-rich environments, reducing surface hardness and tensile strength and affecting fatigue life.",
    locations: ["Pressure vessel and piping external surfaces during heat treatment", "Spring steels and high-strength components in elevated-temperature service", "Hydrogen service equipment at high temperature"],
    materials: ["Carbon steel and alloy steels in oxidizing/H₂ atmospheres above ~700 °C", "High-carbon tool steels", "Spring and high-strength fastener materials"],
    inspection: ["Metallographic examination of cross-section samples for depth of decarburized layer", "Hardness profile measurements from surface to core", "Control furnace atmosphere chemistry during heat treatment"]
  },
  {
    id: "creep",
    name: "Creep and Stress Rupture",
    category: "environmental",
    severity: "high",
    description:
      "Time-dependent plastic deformation under sustained stress at elevated temperature (above ~40% of absolute melting point). Ultimately leads to stress rupture if unchecked.",
    locations: ["Fired heater tubes operating above design temperature", "Reformer and cracking furnace pigtails", "High-temperature piping systems operating in the creep range"],
    materials: ["Carbon steel above ~370 °C (700 °F)", "Low-alloy Cr-Mo steels (service limit varies by alloy)", "Stainless steels and high-alloy materials at their respective temperature limits"],
    inspection: ["Dimensional checks for tube bulging or sagging", "Metallographic sampling to assess microstructural damage", "Remaining life assessment per API 579 using Larson-Miller parameters"]
  },
  {
    id: "sigma-phase-embrittlement",
    name: "Sigma Phase Embrittlement",
    category: "environmental",
    severity: "medium",
    description:
      "Formation of brittle sigma phase in duplex and some austenitic stainless steels after prolonged exposure at 565–980 °C (1050–1800 °F), severely reducing toughness and ductility.",
    locations: ["FCC reactor and regenerator internals", "High-temperature piping in duplex SS", "Weld heat-affected zones in duplex stainless steels"],
    materials: ["Duplex stainless steels (2205, 2507) — highly susceptible", "High-ferrite 300 series SS", "Cast CF3M and CF8M stainless steels"],
    inspection: ["Impact testing of representative samples", "Metallographic examination for sigma phase presence", "Avoid long-term operation in sensitization temperature range; verify alloy suitability"]
  },
  {
    id: "temper-embrittlement",
    name: "Temper Embrittlement",
    category: "environmental",
    severity: "medium",
    description:
      "Reduction in impact toughness of Cr-Mo low-alloy steels after prolonged exposure or slow cooling through 370–565 °C (700–1050 °F), caused by grain boundary segregation of impurities.",
    locations: ["Hydroprocessing reactor vessels (2.25Cr-1Mo, 3Cr-1Mo)", "Hot high-pressure separator shells", "Heavy-wall low-alloy steel piping in high-temperature H₂ service"],
    materials: ["1.25Cr-0.5Mo and 2.25Cr-1Mo steels most susceptible", "3Cr-1Mo-V steel", "Carbon steel less susceptible; 9Cr-1Mo-V (Grade 91) different concern"],
    inspection: ["Impact testing of base metal and weld samples after long service", "Beltline weld and HAZ sampling during major turnarounds", "Apply Step-Cooling test and J-factor/X-bar assessment for new materials; use warm-up procedures before pressurization"]
  },

  // ── MECHANICAL ────────────────────────────────────────────────────────────
  {
    id: "brittle-fracture",
    name: "Brittle Fracture",
    category: "mechanical",
    severity: "high",
    description:
      "Sudden, rapid fracture with little or no plastic deformation, occurring when fracture toughness is exceeded. Risk is highest at low temperatures or in the ductile-to-brittle transition zone.",
    locations: ["Pressure vessels and storage tanks during cold-weather startup or emergency depressurization", "LPG and refrigerated service vessels", "Heavy-wall equipment with inadequate impact test requirements"],
    materials: ["Carbon steel below its DBTT (typically −12 °C / 10 °F for plate without impact testing)", "High-strength low-alloy steels with insufficient toughness", "Cast irons — inherently brittle at all temperatures"],
    inspection: ["Review equipment design temperature vs. minimum operating temperature", "Verify impact test certification per ASME UCS-66 or equivalent", "Assess using API 579 MAWP/temperature envelope before low-temperature operation"]
  },
  {
    id: "mechanical-fatigue",
    name: "Mechanical Fatigue",
    category: "mechanical",
    severity: "medium",
    description:
      "Progressive cracking from cyclic stresses that are below the static yield strength. Cracks initiate at stress concentrations and grow with each load cycle until fracture.",
    locations: ["Vibrating piping and small-bore branch connections", "Rotating equipment shafts, impellers, and coupling hubs", "Heat exchanger tubes subject to flow-induced vibration"],
    materials: ["All structural metals — fatigue is not material-specific but endurance limits vary", "Weld toes and mismatches are common initiation sites", "High-strength materials have higher fatigue strength but are more notch-sensitive"],
    inspection: ["Visual and PT/MT at stress concentrations and weld toes", "Vibration measurement on susceptible piping (compare to ASME OM or Energy Institute guidelines)", "Resolve vibration root causes: supports, flow pulsation, acoustic resonance"]
  },
  {
    id: "cavitation",
    name: "Cavitation",
    category: "mechanical",
    severity: "medium",
    description:
      "Surface damage from formation and collapse of vapor bubbles in high-velocity, low-pressure regions, producing pitting, noise, and rapid material loss.",
    locations: ["Centrifugal pump impellers and casings", "Control valve bodies and trim", "Hydraulic turbine runners and piping downstream of restrictions"],
    materials: ["Carbon steel (severe damage rate)", "Cast iron and bronze pump components", "Stainless steels and cobalt alloys more resistant but not immune"],
    inspection: ["Visual inspection of pump internals at overhaul for characteristic orange-peel pitting", "Monitor pump NPSH margin vs. required NPSHR", "Assess valve pressure drop and consider anti-cavitation trim or backpressure"]
  },
  {
    id: "vibration-fatigue",
    name: "Vibration-Induced Fatigue",
    category: "mechanical",
    severity: "medium",
    description:
      "High-cycle fatigue from sustained mechanical vibration, often at or near resonant frequencies. Small-bore connections and instrument taps are particularly vulnerable.",
    locations: ["Small-bore connections and instrument taps on vibrating headers", "Piping near reciprocating compressors or pumps", "Heat exchanger tube bundles (flow-induced vibration)"],
    materials: ["All metals — susceptibility governed by geometry and stress concentration", "Socket welds and fillet welds at branch connections (poor fatigue performance)", "Threaded connections without seal welds"],
    inspection: ["Visual for cracking at branch connections during operating inspections", "Screen with hand-held vibration meter against ASME OM / EI guidelines", "Add supports, clamps, or change acoustic resonance conditions to mitigate"]
  },
  {
    id: "thermal-shock",
    name: "Thermal Shock",
    category: "mechanical",
    severity: "medium",
    description:
      "Cracking or fracture from sudden, extreme temperature differentials creating instantaneous high thermal stresses. More severe than thermal fatigue due to rate of change.",
    locations: ["Steam injection and quench connections entering hot process lines", "Coke drum shells during water quench cycle", "Refractory-lined vessels where lining is damaged"],
    materials: ["Carbon steel and low-alloy steels (low thermal conductivity increases gradient)", "Cast iron (brittle, highly susceptible)", "Refractory ceramics"],
    inspection: ["UT and RT of quench nozzle welds and adjacent shell areas", "Review quench procedures and temperature differential limits", "Inspect refractory integrity; replace damaged sections to protect metal shell"]
  },
  {
    id: "spheroidization",
    name: "Spheroidization",
    category: "mechanical",
    severity: "low",
    description:
      "Transformation of pearlitic carbides into spheroids during prolonged exposure above 430 °C (800 °F), reducing hardness, tensile strength, and creep resistance of carbon and low-alloy steels.",
    locations: ["Fired heater convection section tubes", "Long-term service piping in intermediate-temperature steam or hydrocarbon service", "Pressure vessels operating continuously in the 430–650 °C range"],
    materials: ["Carbon steel and C-0.5Mo steel", "1.25Cr-0.5Mo and 2.25Cr-1Mo steels (occur at higher temperatures)", "Low-alloy steels with predominantly pearlitic microstructure"],
    inspection: ["Metallographic examination of tube or pipe samples", "Hardness testing to detect softening relative to original specification", "Assess remaining creep life using API 579 methods if significant spheroidization is found"]
  },
  {
    id: "strain-aging",
    name: "Strain Aging",
    category: "mechanical",
    severity: "medium",
    description:
      "Loss of ductility and toughness caused by plastic deformation followed by aging, commonly associated with carbon and low-alloy steels exposed to intermediate temperatures.",
    locations: ["Cold-formed pressure parts", "Bent piping and formed heads", "Areas with prior plastic deformation followed by thermal exposure"],
    materials: ["Carbon steel", "Low-alloy steels", "Older steels with higher nitrogen content"],
    inspection: ["Review fabrication history for cold work", "Verify impact toughness where brittle fracture risk exists", "Use hardness and metallurgical review for suspect components"]
  },
  {
    id: "885f-embrittlement",
    name: "885F (475C) Embrittlement",
    category: "mechanical",
    severity: "medium",
    description:
      "Embrittlement of ferritic phases after exposure near 885 F (475 C), reducing toughness in ferritic stainless steels, duplex stainless steels, and weld ferrite.",
    locations: ["Duplex stainless steel piping and vessels", "Ferritic stainless steel components", "Austenitic stainless welds with significant ferrite"],
    materials: ["Duplex stainless steels", "Ferritic stainless steels", "High-ferrite stainless steel weld metal"],
    inspection: ["Review time at temperature in the embrittlement range", "Use impact testing or metallography on representative samples", "Avoid long service exposure near 475 C for susceptible alloys"]
  },
  {
    id: "short-term-overheating",
    name: "Short Term Overheating",
    category: "mechanical",
    severity: "high",
    description:
      "Rapid loss of strength and deformation from temporary operation above design metal temperature, often leading to bulging, swelling, or rupture.",
    locations: ["Fired heater radiant tubes", "Boiler tubes with restricted flow", "Hot spots caused by flame impingement or fouling"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless and high-alloy heater tube materials"],
    inspection: ["Look for bulging, sagging, oxidation color, and local swelling", "Review burner operation and tube skin temperature history", "Inspect suspected hot spots with dimensional checks and UT"]
  },
  {
    id: "steam-blanketing",
    name: "Steam Blanketing",
    category: "mechanical",
    severity: "high",
    description:
      "Localized boiler tube overheating where steam blankets the metal surface and prevents effective water cooling, causing rapid temperature rise and possible rupture.",
    locations: ["Boiler waterwall tubes", "High heat-flux evaporator tubes", "Areas with poor circulation or deposits"],
    materials: ["Carbon steel boiler tubes", "Low-alloy boiler tube steels"],
    inspection: ["Inspect high heat-flux zones for bulging and creep damage", "Review water circulation and deposit control", "Monitor boiler water chemistry and heat flux distribution"]
  },
  {
    id: "refractory-degradation",
    name: "Refractory Degradation",
    category: "mechanical",
    severity: "medium",
    description:
      "Loss, cracking, spalling, or chemical degradation of refractory lining that exposes metal shells or internals to excessive temperature or erosion.",
    locations: ["FCC cyclones and transfer lines", "Fired heater floors, walls, and burner quarls", "Reactors and vessels with refractory linings"],
    materials: ["Refractory castables", "Anchors and support hardware", "Protected carbon steel shells behind refractory"],
    inspection: ["Visual inspection for spalling, cracking, and hot spots", "Thermography of shells during operation", "Inspect anchors and lining thickness during outages"]
  },
  {
    id: "reheat-cracking",
    name: "Reheat Cracking",
    category: "mechanical",
    severity: "medium",
    description:
      "Intergranular cracking in heat-affected zones of susceptible low-alloy steels during postweld heat treatment or later high-temperature exposure.",
    locations: ["Heavy-wall Cr-Mo pressure vessel welds", "Nozzle attachment welds", "Highly restrained weldments after PWHT"],
    materials: ["2.25Cr-1Mo steels", "V-bearing low-alloy steels", "Other precipitation-strengthened low-alloy steels"],
    inspection: ["Examine HAZ with MT/PT and advanced UT", "Review weld restraint, PWHT cycle, and heat input", "Control impurities, welding procedure, and repair sequencing"]
  },
  {
    id: "nitriding",
    name: "Nitriding",
    category: "environmental",
    severity: "medium",
    description:
      "High-temperature absorption of nitrogen into metal surfaces in ammonia or nitrogen-bearing environments, forming hard brittle nitrides.",
    locations: ["Ammonia plant equipment", "Reformer and synthesis gas components", "High-temperature nitrogen-bearing process piping"],
    materials: ["Carbon steel and low-alloy steels", "Austenitic stainless steels", "High-chromium alloys depending on temperature and nitrogen activity"],
    inspection: ["Check for hardened brittle surface layers", "Use metallography and hardness profiles", "Review ammonia dissociation and high-temperature exposure history"]
  },
  {
    id: "caustic-corrosion",
    name: "Caustic Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "General or localized metal loss caused by concentrated caustic solutions, often under deposits or where evaporation concentrates caustic.",
    locations: ["Caustic injection points", "Boiler and steam generation systems", "Alkaline wash and treating systems"],
    materials: ["Carbon steel", "Low-alloy steels", "Austenitic stainless steels in severe hot caustic service"],
    inspection: ["Inspect injection points and dead legs for localized thinning", "Monitor caustic concentration and temperature", "Review mixing design and deposit control"]
  },
  {
    id: "graphitic-corrosion",
    name: "Graphitic Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Selective corrosion of cast iron where iron is leached away and a weak graphite network remains. The part can keep its shape while losing pressure-boundary strength.",
    locations: ["Buried cast iron piping", "Pump casings in soil or water service", "Older cast iron valves and fittings"],
    materials: ["Gray cast iron", "Ductile iron in severe stagnant environments", "Cast iron components with coating holidays"],
    inspection: ["Probe suspect cast iron for soft or spongy surface", "Use hardness checks and UT where geometry allows", "Prioritize replacement where pressure containment depends on degraded cast iron"]
  },
  {
    id: "amine-corrosion",
    name: "Amine Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Uniform thinning in low-velocity amine service that can become localized where high velocity, turbulence, acid gas loading, or heat-stable salts strip protective films.",
    locations: ["Rich amine piping and exchangers", "Amine regenerator bottoms and reboiler circuits", "Pump discharge lines and downstream elbows"],
    materials: ["Carbon steel", "Low-alloy steels", "300 series stainless steels in severe hot amine service"],
    inspection: ["UT at turbulent zones and rich amine circuits", "Monitor acid gas loading and heat-stable salts", "Review velocity, filtration, and amine reclaiming performance"]
  },
  {
    id: "high-temp-h2-h2s-corrosion",
    name: "High Temp H2/H2S Corrosion",
    category: "thinning",
    severity: "high",
    description:
      "High-temperature sulfidic corrosion in hydrogen and hydrogen sulfide service, especially in hydroprocessing circuits where H2 affects sulfide scale behavior.",
    locations: ["Hydrotreater reactor effluent piping", "Hot high-pressure separators", "Hydrocracker feed and effluent exchangers"],
    materials: ["Carbon steel", "Low-alloy Cr-Mo steels", "Stainless steels selected by sulfur, hydrogen, and temperature severity"],
    inspection: ["Segment UT corrosion loops by temperature and H2S/H2 content", "Verify alloy with PMI", "Compare operating conditions against sulfidation guidance and historical thickness trends"]
  },
  {
    id: "phenol-corrosion",
    name: "Phenol (Carbolic Acid) Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Metal loss in phenol extraction or phenolic water service, controlled by water content, temperature, contaminants, and alloy selection.",
    locations: ["Phenol extraction units", "Wastewater systems containing phenolic compounds", "Reboilers, exchangers, and low points where water separates"],
    materials: ["Carbon steel in limited dry phenol service", "Stainless steels", "Nickel alloys for severe wet phenol service"],
    inspection: ["UT at water-dropout and low-flow locations", "Monitor water and contaminant levels", "Inspect exchanger tubes and reboiler circuits during outages"]
  },
  {
    id: "phosphoric-acid-corrosion",
    name: "Phosphoric Acid Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Corrosion from phosphoric acid that often concentrates as localized thinning where acid droplets settle, especially in low-velocity carbon steel areas.",
    locations: ["Polymerization and treating units using phosphoric acid", "Low points and stagnant piping", "Injection and mixing points"],
    materials: ["Carbon steel", "Austenitic stainless steels", "High-nickel alloys for severe acid concentration or temperature"],
    inspection: ["Inspect low-velocity zones for localized thinning", "Monitor acid concentration and water content", "Review injection quill design and mixing effectiveness"]
  },
  {
    id: "sour-water-corrosion-acidic",
    name: "Sour Water Corrosion (Acidic)",
    category: "thinning",
    severity: "medium",
    description:
      "Aqueous corrosion in acidic sour water containing H2S, CO2, cyanides, ammonia, or chlorides, producing general or localized wall loss depending on chemistry and velocity.",
    locations: ["Sour water stripper feed and overhead systems", "Overhead receiver boot water zones", "Low points in wet sour piping"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless steels where chlorides or pH create additional risk"],
    inspection: ["Trend pH, sulfide, chloride, ammonia, and iron counts", "UT low points and water-wet zones", "Review neutralization, wash water, and dead-leg management"]
  },
  {
    id: "aqueous-organic-acid-corrosion",
    name: "Aqueous Organic Acid Corrosion",
    category: "thinning",
    severity: "medium",
    description:
      "Localized or general corrosion where organic acids dissolve into a condensed water phase, often in distillation overhead systems.",
    locations: ["Crude and vacuum tower overheads", "Condensers and receiver water boots", "First-condensation zones in fractionation systems"],
    materials: ["Carbon steel", "Low-alloy steels", "Stainless steels depending on chloride and acid concentration"],
    inspection: ["Inspect first water-condensation locations", "Monitor organic acid, pH, and iron counts", "Verify neutralizer and wash-water distribution"]
  },
  {
    id: "ethanol-scc",
    name: "Ethanol Stress Corrosion Cracking",
    category: "cracking",
    severity: "medium",
    description:
      "Cracking of carbon steel under tensile stress in fuel-grade ethanol or ethanol blends, influenced by dissolved oxygen, chloride, water, and inhibitor control.",
    locations: ["Fuel ethanol storage tanks", "Transfer piping and terminals", "Welded attachments and stressed regions in ethanol service"],
    materials: ["Carbon steel", "Low-alloy steels", "Weld HAZ with high residual stress"],
    inspection: ["WFMT or ACFM of tank welds and piping welds", "Control oxygen, chloride, water, and inhibitor treatment", "Review stress relief and coating practices for ethanol assets"]
  },
  {
    id: "sulfate-scc",
    name: "Sulfate Stress Corrosion Cracking",
    category: "cracking",
    severity: "medium",
    description:
      "Stress corrosion cracking of copper alloys exposed to sulfate-based chemicals under sustained stress, commonly associated with heat exchanger service.",
    locations: ["Copper alloy heat exchanger tubes", "Cooling water systems using sulfate treatment chemicals", "Tube bends and expanded tube-to-tubesheet joints"],
    materials: ["Copper alloys", "Brasses", "Admiralty metal and similar exchanger tube alloys"],
    inspection: ["Eddy-current tube inspection", "Review cooling-water chemical treatment", "Reduce sustained stress and substitute resistant alloys where needed"]
  },
  {
    id: "hydrogen-stress-cracking-hf",
    name: "Hydrogen Stress Cracking - HF",
    category: "cracking",
    severity: "high",
    description:
      "Hydrogen-assisted cracking in HF acid environments, typically affecting hard weld deposits, HAZ regions, or high-strength areas charged by corrosion reactions.",
    locations: ["HF alkylation welds and HAZ", "Acid rerun and regeneration systems", "High-hardness repair welds in HF service"],
    materials: ["Carbon steel with hard HAZ", "Low-alloy steels", "High-strength bolting or weld metal in HF exposure"],
    inspection: ["WFMT of welds in HF service", "Verify hardness limits and PWHT records", "Monitor acid water content and corrosion conditions that promote hydrogen charging"]
  },
  {
    id: "titanium-hydriding",
    name: "Titanium Hydriding",
    category: "environmental",
    severity: "high",
    description:
      "Hydrogen diffuses into titanium and forms brittle hydride phases, causing severe loss of ductility and possible cracking without obvious metal loss.",
    locations: ["Titanium heat exchanger tubes", "Wet hydrogen sulfide or acid services using titanium", "Cathodically protected titanium equipment"],
    materials: ["Titanium and titanium alloys", "Titanium welds and cold-worked regions", "Titanium exposed to excessive cathodic charging"],
    inspection: ["Review service chemistry and cathodic protection potentials", "Use metallography or bend testing on representative samples", "Avoid conditions that generate atomic hydrogen on titanium surfaces"]
  },

  // ── CUI KNOWLEDGE GRAPH NODES ─────────────────────────────────────────────
  {
    id: "cui-carbon-low-alloy-steels",
    name: "Carbon Steel & Low Alloy Steels",
    category: "cui",
    severity: "high",
    description:
      "Baja karbon dan baja paduan rendah rentan mengalami CUI saat air terjebak di bawah insulasi atau fireproofing.",
    locations: ["Insulated piping and pressure equipment", "Damaged jacketing, open termination, or support ring areas", "Intermittent systems that pass through wet temperature ranges"],
    materials: ["Carbon steel", "Low alloy steels"],
    inspection: ["Prioritaskan inspeksi pada 10 F (-12 C) hingga 350 F (175 C)", "Periksa coating breakdown, rust scale, dan metal loss lokal", "Gunakan UT, profile radiography, atau pulsed eddy current sesuai akses"],
    detailSections: [
      { label: "Kondisi Kritis", items: ["Rentan berkarat saat beroperasi pada suhu 10 F (-12 C) hingga 350 F (175 C)."] },
      { label: "Kerusakan Umum", items: ["Localized pitting", "Localized thinning", "Loose, flaky rust scale di bawah insulasi"] },
      { label: "Fokus Inspeksi", items: ["Jacket penetration", "Low point dan deadleg", "Support ring dan insulation termination"] }
    ]
  },
  {
    id: "cui-300-series-ss",
    name: "300 Series Stainless Steel (SS)",
    category: "cui",
    severity: "high",
    description:
      "Austenitic stainless steel seri 300 rentan terhadap pitting dan chloride stress corrosion cracking saat kelembaban dan klorida terperangkap di bawah insulasi.",
    locations: ["Insulated stainless steel piping", "Area dengan calcium silicate insulation lama", "Equipment dekat cooling tower drift atau lingkungan laut"],
    materials: ["304/304L SS", "316/316L SS", "300 series austenitic stainless steels"],
    inspection: ["Cari indikasi pitting dan external Cl-SCC", "Gunakan PT, EC, atau UT sesuai akses dan geometri", "Verifikasi kandungan klorida pada insulation system lama"],
    detailSections: [
      { label: "Kondisi Kritis", items: ["Rentan pada suhu 140 F (60 C) hingga 400 F (205 C)."] },
      { label: "Manifestasi", items: ["Pitting", "Chloride stress corrosion cracking", "Serangan di bawah insulation yang mengandung klorida"] },
      { label: "Catatan Material", items: ["Risiko meningkat pada area basah, cyclic service, dan paparan klorida dari insulation atau cooling tower drift."] }
    ]
  },
  {
    id: "cui-duplex-ss",
    name: "Duplex Stainless Steels",
    category: "cui",
    severity: "medium",
    description:
      "Duplex stainless steels dapat terdampak CUI pada rentang temperatur yang sama dengan 300 Series SS, tetapi umumnya tidak serentan 300 Series SS.",
    locations: ["Insulated duplex stainless steel piping", "Marine atau coastal process areas", "Area dengan wet insulation dan damaged jacketing"],
    materials: ["Duplex stainless steels", "Lean duplex stainless steels", "Super duplex stainless steels"],
    inspection: ["Periksa area wet insulation dan breach pada weatherproofing", "Gunakan NDE yang sesuai untuk pitting atau cracking eksternal", "Tinjau chloride loading dan riwayat temperatur operasi"],
    detailSections: [
      { label: "Kondisi Kritis", items: ["Terdampak pada suhu 140 F (60 C) hingga 400 F (205 C)."] },
      { label: "Perbandingan Risiko", items: ["Tidak serentan 300 Series SS, tetapi tetap perlu diprioritaskan pada lingkungan basah dan berklorida."] },
      { label: "Fokus Inspeksi", items: ["Damaged jacketing", "Insulation termination", "Area yang sering mengalami wet/dry cycling"] }
    ]
  },
  {
    id: "cui-temperature-range",
    name: "Temperature Range",
    category: "cui",
    severity: "high",
    description:
      "Rentang suhu operasi menentukan apakah air di bawah insulasi bertahan cukup lama untuk mendorong CUI atau cepat menguap dari permukaan logam.",
    locations: ["Piping yang sering melewati dewpoint air", "Equipment dengan cyclic atau intermittent operation", "Area panas yang masih memungkinkan insulation tetap basah"],
    materials: ["Carbon steel", "Low alloy steels", "Austenitic and duplex stainless steels"],
    inspection: ["Gunakan operating temperature sebagai parameter RBI CUI", "Tinjau temperatur aktual, bukan hanya design temperature", "Prioritaskan area dengan thermal cycling"],
    detailSections: [
      { label: "Deskripsi", items: ["CUI sangat parah saat metal temperature berada di antara titik didih air 212 F (100 C) hingga 350 F (121 C), karena air tidak cepat menguap dan insulation tetap basah lebih lama."] },
      { label: "Kondisi Pemicu", items: ["Thermal cycling", "Startup/shutdown berulang", "Equipment yang beroperasi di bawah dewpoint air"] },
      { label: "Implikasi Inspeksi", items: ["Segmentasikan CUI circuit berdasarkan temperatur aktual dan riwayat operasi."] }
    ]
  },
  {
    id: "cui-environment-moisture",
    name: "Environment & Moisture",
    category: "cui",
    severity: "high",
    description:
      "Lingkungan basah, marine, curah hujan tinggi, dan operasi intermiten meningkatkan peluang air masuk dan bertahan di bawah insulasi.",
    locations: ["Marine/coastal units", "Area dekat cooling tower", "Unit dengan rain exposure tinggi atau frequent washdown"],
    materials: ["Carbon steel", "Low alloy steels", "300 series stainless steels", "Duplex stainless steels"],
    inspection: ["Prioritaskan area dengan water ingress path", "Periksa jacketing lap, sealant, dan penetration", "Tinjau riwayat wet insulation saat maintenance"],
    detailSections: [
      { label: "Deskripsi", items: ["Operasi termal siklik atau intermiten, curah hujan tinggi, area marin, dan equipment di bawah dewpoint air meningkatkan risiko CUI."] },
      { label: "Sumber Kelembaban", items: ["Rainwater ingress", "Cooling tower drift", "Condensation", "Steam tracing leak atau washdown"] },
      { label: "Fokus Inspeksi", items: ["Weatherproofing damage", "Insulation seams", "Low point dan horizontal run"] }
    ]
  },
  {
    id: "cui-contaminants",
    name: "Contaminants",
    category: "cui",
    severity: "medium",
    description:
      "Kontaminan seperti klorida, SO2, dan garam dari cooling tower atau lingkungan laut dapat meningkatkan agresivitas air yang terjebak di bawah insulasi.",
    locations: ["Area dekat stack emission", "Coastal atau offshore facilities", "Piping dekat cooling tower drift"],
    materials: ["Carbon steel", "300 series stainless steels", "Duplex stainless steels"],
    inspection: ["Uji kontaminan insulation bila dicurigai", "Periksa area dengan chloride deposition tinggi", "Evaluasi insulation lama yang dapat meluluhkan klorida"],
    detailSections: [
      { label: "Deskripsi", items: ["Klorida dari insulasi, SO2 dari emisi cerobong, dan klorida dari cooling tower drift atau lingkungan laut dapat mempercepat CUI."] },
      { label: "Dampak", items: ["Meningkatkan corrosion rate pada carbon steel", "Mendorong pitting dan Cl-SCC pada 300 Series SS"] },
      { label: "Kontrol", items: ["Gunakan insulation rendah klorida untuk stainless steel", "Kurangi ingress air dan kontaminan melalui jacketing yang baik"] }
    ]
  },
  {
    id: "cui-insulation-design-features",
    name: "Insulation & Design Features",
    category: "cui",
    severity: "high",
    description:
      "Jenis insulasi dan detail desain yang menjebak air sangat menentukan tingkat risiko CUI.",
    locations: ["Support ring vertikal tanpa drainage gap", "Deadlegs", "Penetration, nozzle, flange, dan insulation termination"],
    materials: ["Mineral wool systems", "Calcium silicate insulation", "Closed-cell foam glass systems"],
    inspection: ["Periksa desain yang dapat menahan air", "Audit damaged weather jacket dan sealant failure", "Prioritaskan insulation yang bersifat wicking"],
    detailSections: [
      { label: "Deskripsi", items: ["Desain yang menjebak air, bahan insulation yang mampu menyedot air seperti mineral wool, dan kerusakan weather jacket mendorong CUI."] },
      { label: "Fitur Berisiko", items: ["Support ring tanpa celah", "Deadlegs", "Damaged jacketing", "Poorly sealed penetration"] },
      { label: "Kontrol Desain", items: ["Sediakan drainage path", "Gunakan detailing jacket yang mencegah ingress air", "Pilih insulation dengan water retention rendah"] }
    ]
  },
  {
    id: "cui-localized-pitting-thinning",
    name: "Localized Pitting & Thinning",
    category: "cui",
    severity: "high",
    description:
      "Morfologi CUI pada carbon steel dan low alloy steel umumnya berupa pitting lokal atau penipisan lokal yang tertutup scale longgar dan bersisik.",
    locations: ["Bawah wet insulation", "Di bawah coating yang rusak", "Area low point, support, dan termination"],
    materials: ["Carbon steel", "Low alloy steels"],
    inspection: ["Buka insulation pada area prioritas", "Gunakan UT grid atau profile radiography", "Cari carbuncle type pitting di bawah coating rusak"],
    detailSections: [
      { label: "Deskripsi", items: ["Pada baja karbon dan paduan rendah, CUI tampak sebagai pitting lokal atau thinning dengan loose, flaky scale."] },
      { label: "Tampilan Kerusakan", items: ["Localized pits", "Wall thinning", "Carbuncle type pitting di bawah lapisan cat yang rusak"] },
      { label: "Metode Deteksi", items: ["Visual setelah insulation removal", "UT thickness", "Profile radiography", "Pulsed eddy current screening"] }
    ]
  },
  {
    id: "cui-high-quality-coatings",
    name: "High Quality Coatings",
    category: "cui",
    severity: "low",
    description:
      "Coating berkualitas tinggi adalah pertahanan utama untuk mencegah air di bawah insulasi langsung menyerang permukaan logam.",
    locations: ["External surface sebelum insulation dipasang", "Area repair setelah insulation removal", "High-risk CUI circuits"],
    materials: ["Non-metallic coating systems", "Thermal spray aluminum (TSA)", "Carbon steel substrate"],
    inspection: ["Verifikasi surface preparation dan application quality", "Periksa coating holiday atau breakdown", "Gunakan TSA untuk carbon steel pada layanan CUI berisiko tinggi"],
    detailSections: [
      { label: "Metode Pencegahan", items: ["Gunakan cat/pelapis non-logam berkualitas tinggi yang diaplikasikan benar atau Flame-Sprayed Aluminum/TSA pada carbon steel."] },
      { label: "Fungsi", items: ["Mencegah kontak air dengan logam", "TSA dapat bertindak sebagai pelindung anoda galvanik pada baja karbon"] },
      { label: "Fokus QA/QC", items: ["Surface preparation", "Dry film thickness", "Holiday testing", "Repair coating setelah inspeksi"] }
    ]
  },
  {
    id: "cui-insulation-selection",
    name: "Insulation Selection",
    category: "cui",
    severity: "low",
    description:
      "Pemilihan insulation mempengaruhi seberapa banyak air tertahan, seberapa mudah kontaminan masuk, dan risiko Cl-SCC pada stainless steel.",
    locations: ["New insulation installation", "CUI repair scope", "Stainless steel systems requiring chloride control"],
    materials: ["Closed-cell foam glass", "Mineral wool", "Low-chloride insulation for 300 Series SS"],
    inspection: ["Evaluasi water retention insulation", "Pastikan insulation stainless steel rendah klorida", "Review specification saat replacement"],
    detailSections: [
      { label: "Metode Pencegahan", items: ["Gunakan closed-cell foam glass yang menahan lebih sedikit air dibanding mineral wool, dan pastikan insulation untuk 300 Series SS bertipe bebas/rendah klorida."] },
      { label: "Tradeoff", items: ["Mineral wool dapat menyerap dan menahan air", "Foam glass membantu mengurangi water retention"] },
      { label: "Fokus Spesifikasi", items: ["Water absorption", "Chloride content", "Compatibility dengan service temperature dan jacketing system"] }
    ]
  },
  {
    id: "cui-aluminum-foil-wrapping",
    name: "Aluminum Foil Wrapping",
    category: "cui",
    severity: "low",
    description:
      "Pembungkus foil aluminium dapat digunakan pada stainless steel sebagai barrier tambahan di bawah insulasi untuk mengurangi risiko chloride SCC.",
    locations: ["Insulated stainless steel piping", "Equipment stainless steel dengan risiko Cl-SCC", "Area dengan insulation chloride concern"],
    materials: ["300 series stainless steels", "Aluminum foil barrier", "Insulation systems over stainless steel"],
    inspection: ["Pastikan wrapping kontinu dan tidak rusak", "Periksa saat insulation removal", "Gunakan bersama jacketing dan sealing yang baik"],
    detailSections: [
      { label: "Metode Pencegahan", items: ["Gunakan lapisan tipis foil aluminium yang dibalutkan pada perpipaan dan equipment stainless steel sebagai barrier di bawah insulation."] },
      { label: "Fungsi", items: ["Mengurangi kontak langsung kontaminan/klorida dengan stainless steel", "Menambah penghalang fisik di bawah insulation"] },
      { label: "Fokus Instalasi", items: ["Overlap foil", "Continuity", "Avoid tearing saat insulation dipasang"] }
    ]
  }
];

const categoryLabels = {
  "uniform-thinning": "Uniform Thinning",
  "localized-thinning": "Localized Thinning",
  cracking: "Cracking",
  "metallurgical-degradation": "Metallurgical Degradation",
  "high-temperature-failure": "High Temperature Failure",
  "cui-graph": "Corrosion Under Insulation (CUI)"
};

const legacyCategoryLabels = {
  thinning: "Uniform Thinning",
  cracking: "Cracking",
  environmental: "Lingkungan",
  mechanical: "Mekanik",
  cui: "Corrosion Under Insulation (CUI)"
};

const branchMechanismIds = {
  "uniform-thinning": [
    "galvanic-corrosion",
    "atmospheric-corrosion",
    "cui",
    "cooling-water-corrosion",
    "boiler-water-condensate-corrosion",
    "co2-corrosion",
    "flue-gas-dew-point-corrosion",
    "mic",
    "soil-corrosion",
    "caustic-corrosion",
    "dealloying",
    "graphitic-corrosion",
    "amine-corrosion",
    "ammonium-bisulfide-corrosion",
    "ammonium-chloride-corrosion",
    "hydrochloric-acid-corrosion",
    "high-temp-h2-h2s-corrosion",
    "hf-acid-corrosion",
    "naphthenic-acid",
    "phenol-corrosion",
    "phosphoric-acid-corrosion",
    "sour-water-corrosion-acidic",
    "sulfuric-acid-corrosion",
    "aqueous-organic-acid-corrosion",
    "erosion-corrosion",
    "cavitation",
    "short-term-overheating"
  ],
  "localized-thinning": [
    "galvanic-corrosion",
    "cui",
    "cooling-water-corrosion",
    "co2-corrosion",
    "mic",
    "soil-corrosion",
    "caustic-corrosion",
    "amine-corrosion",
    "ammonium-bisulfide-corrosion",
    "ammonium-chloride-corrosion",
    "hydrochloric-acid-corrosion",
    "hf-acid-corrosion",
    "naphthenic-acid",
    "phosphoric-acid-corrosion",
    "aqueous-organic-acid-corrosion",
    "erosion-corrosion",
    "cavitation",
    "short-term-overheating"
  ],
  cracking: [
    "chloride-scc",
    "corrosion-fatigue",
    "caustic-cracking",
    "ammonia-scc",
    "liquid-metal-embrittlement",
    "hydrogen-embrittlement",
    "ethanol-scc",
    "sulfate-scc",
    "polythionic-acid-scc",
    "amine-cracking",
    "wet-h2s",
    "hydrogen-stress-cracking-hf",
    "carbonate-cracking",
    "brittle-fracture",
    "thermal-fatigue",
    "dissimilar-weld-cracking",
    "mechanical-fatigue",
    "vibration-fatigue",
    "reheat-cracking",
    "htha",
    "titanium-hydriding"
  ],
  "metallurgical-degradation": [
    "graphitization",
    "spheroidization",
    "decarburization",
    "temper-embrittlement",
    "strain-aging",
    "885f-embrittlement",
    "sigma-phase-embrittlement",
    "htha",
    "titanium-hydriding"
  ],
  "high-temperature-failure": [
    "oxidation",
    "sulfidation",
    "carburization",
    "metal-dusting",
    "decarburization",
    "fuel-ash-corrosion",
    "nitriding",
    "creep",
    "short-term-overheating",
    "steam-blanketing",
    "thermal-fatigue",
    "thermal-shock",
    "dissimilar-weld-cracking",
    "reheat-cracking",
    "high-temp-h2-h2s-corrosion",
    "htha"
  ],
  "cui-graph": [
    "cui",
    "cui-carbon-low-alloy-steels",
    "cui-300-series-ss",
    "cui-duplex-ss",
    "cui-temperature-range",
    "cui-environment-moisture",
    "cui-contaminants",
    "cui-insulation-design-features",
    "cui-localized-pitting-thinning",
    "chloride-scc",
    "cui-high-quality-coatings",
    "cui-insulation-selection",
    "cui-aluminum-foil-wrapping",
    "atmospheric-corrosion",
    "oxidation"
  ]
};

const relationGroups = {
  uniformGeneral: [
    "galvanic-corrosion",
    "atmospheric-corrosion",
    "cui",
    "cooling-water-corrosion",
    "boiler-water-condensate-corrosion",
    "co2-corrosion",
    "flue-gas-dew-point-corrosion",
    "mic",
    "soil-corrosion",
    "caustic-corrosion",
    "dealloying",
    "graphitic-corrosion"
  ],
  uniformRefining: [
    "amine-corrosion",
    "ammonium-bisulfide-corrosion",
    "ammonium-chloride-corrosion",
    "hydrochloric-acid-corrosion",
    "high-temp-h2-h2s-corrosion",
    "hf-acid-corrosion",
    "naphthenic-acid",
    "phenol-corrosion",
    "phosphoric-acid-corrosion",
    "sour-water-corrosion-acidic",
    "sulfuric-acid-corrosion",
    "aqueous-organic-acid-corrosion"
  ],
  thinningMechanical: ["erosion-corrosion", "cavitation", "short-term-overheating"],
  localizedGeneral: [
    "galvanic-corrosion",
    "cui",
    "cooling-water-corrosion",
    "co2-corrosion",
    "mic",
    "soil-corrosion",
    "caustic-corrosion"
  ],
  localizedRefining: [
    "amine-corrosion",
    "ammonium-bisulfide-corrosion",
    "ammonium-chloride-corrosion",
    "hydrochloric-acid-corrosion",
    "hf-acid-corrosion",
    "naphthenic-acid",
    "phosphoric-acid-corrosion",
    "aqueous-organic-acid-corrosion"
  ],
  localizedMechanical: ["erosion-corrosion", "cavitation", "short-term-overheating"],
  crackingGeneral: [
    "chloride-scc",
    "corrosion-fatigue",
    "caustic-cracking",
    "ammonia-scc",
    "liquid-metal-embrittlement",
    "hydrogen-embrittlement",
    "ethanol-scc",
    "sulfate-scc"
  ],
  crackingRefining: [
    "polythionic-acid-scc",
    "amine-cracking",
    "wet-h2s",
    "hydrogen-stress-cracking-hf",
    "carbonate-cracking"
  ],
  crackingMechanical: [
    "brittle-fracture",
    "thermal-fatigue",
    "dissimilar-weld-cracking",
    "mechanical-fatigue",
    "vibration-fatigue",
    "reheat-cracking"
  ],
  crackingOther: ["htha", "titanium-hydriding"],
  metallurgicalMicrostructure: ["graphitization", "spheroidization", "decarburization"],
  metallurgicalEmbrittlement: [
    "temper-embrittlement",
    "strain-aging",
    "885f-embrittlement",
    "sigma-phase-embrittlement"
  ],
  metallurgicalEnvironment: ["htha", "titanium-hydriding"],
  highTempCorrosion: [
    "oxidation",
    "sulfidation",
    "carburization",
    "metal-dusting",
    "decarburization",
    "fuel-ash-corrosion",
    "nitriding"
  ],
  highTempMechanical: [
    "creep",
    "short-term-overheating",
    "steam-blanketing",
    "thermal-fatigue",
    "thermal-shock",
    "dissimilar-weld-cracking",
    "reheat-cracking"
  ],
  highTempRefining: ["high-temp-h2-h2s-corrosion", "htha"],
  cuiMaterials: ["cui-carbon-low-alloy-steels", "cui-300-series-ss", "cui-duplex-ss"],
  cuiCriticalFactors: [
    "cui-temperature-range",
    "cui-environment-moisture",
    "cui-contaminants",
    "cui-insulation-design-features"
  ],
  cuiManifestations: ["cui-localized-pitting-thinning", "chloride-scc"],
  cuiMitigation: [
    "cui-high-quality-coatings",
    "cui-insulation-selection",
    "cui-aluminum-foil-wrapping"
  ],
  cuiRelated: ["atmospheric-corrosion", "chloride-scc", "oxidation"]
};

const failureModeMenuSections = [
  {
    id: "uniform-thinning",
    label: "Uniform Thinning",
    description:
      "Loss of Thickness / Metal Loss: hilangnya ketebalan logam secara seragam maupun umum akibat korosi dan/atau erosi pada peralatan proses.",
    children: [
      {
        id: "uniform-general",
        label: "HAS_GENERAL_MECHANISM",
        description:
          "Mekanisme kehilangan ketebalan lintas industri akibat lingkungan operasional dan kondisi alam secara umum.",
        mechanismIds: relationGroups.uniformGeneral
      },
      {
        id: "uniform-refining",
        label: "HAS_REFINING_MECHANISM",
        description:
          "Fenomena hilangnya ketebalan pada unit pengilangan minyak dan petrokimia.",
        mechanismIds: relationGroups.uniformRefining
      },
      {
        id: "uniform-mechanical",
        label: "ASSOCIATED_WITH_MECHANICAL_FAILURE",
        description:
          "Mekanisme mekanis yang menghasilkan penghilangan permukaan atau penipisan material di bawah tekanan dan pergerakan fisik.",
        mechanismIds: relationGroups.thinningMechanical
      }
    ]
  },
  {
    id: "localized-thinning",
    label: "Localized Thinning",
    description:
      "Localized Loss of Thickness / Localized Metal Loss: hilangnya ketebalan material di area tertentu akibat kondensasi, turbulensi, endapan, atau sel korosi galvanik.",
    children: [
      {
        id: "localized-general",
        label: "HAS_GENERAL_MECHANISM",
        description:
          "Mekanisme umum yang termanifestasi sebagai pitting, grooving, crevice corrosion, atau under-deposit attack.",
        mechanismIds: relationGroups.localizedGeneral
      },
      {
        id: "localized-refining",
        label: "HAS_REFINING_MECHANISM",
        description:
          "Mekanisme pengilangan yang menghasilkan serangan terkonsentrasi pada area kecil, titik kondensasi, deadleg, atau area turbulen.",
        mechanismIds: relationGroups.localizedRefining
      },
      {
        id: "localized-mechanical",
        label: "ASSOCIATED_WITH_MECHANICAL_FAILURE",
        description:
          "Kehilangan ketebalan lokal yang terfokus pada titik kelemahan aliran, benturan, kavitasi, atau overheating lokal.",
        mechanismIds: relationGroups.localizedMechanical
      }
    ]
  },
  {
    id: "cracking",
    label: "Cracking",
    description:
      "Retak adalah diskontinuitas atau patahan yang dapat berawal di permukaan maupun bawah permukaan akibat lingkungan, kelelahan, panas, atau cacat fabrikasi.",
    children: [
      {
        id: "cracking-general",
        label: "HAS_ENVIRONMENT_ASSISTED_CRACKING_GENERAL",
        description:
          "Retak lingkungan lintas industri akibat paparan lingkungan yang memfasilitasi peretakan di bawah tegangan.",
        mechanismIds: relationGroups.crackingGeneral
      },
      {
        id: "cracking-refining",
        label: "HAS_ENVIRONMENT_ASSISTED_CRACKING_REFINING",
        description:
          "Retak lingkungan spesifik fasilitas pengilangan, terutama pada amine, wet H2S, HF, carbonate, dan shutdown sulfur service.",
        mechanismIds: relationGroups.crackingRefining
      },
      {
        id: "cracking-mechanical",
        label: "ASSOCIATED_WITH_MECHANICAL_AND_METALLURGICAL_FAILURE",
        description:
          "Retak akibat kelelahan fisik, perubahan temperatur drastis, atau perubahan struktur metalurgi tanpa korosi dominan.",
        mechanismIds: relationGroups.crackingMechanical
      },
      {
        id: "cracking-other",
        label: "OTHER_REFINING_CRACKING_MECHANISMS",
        description:
          "Mekanisme spesifik lain yang menghasilkan retak internal atau penggetasan akibat difusi kimiawi di suhu tinggi.",
        mechanismIds: relationGroups.crackingOther
      }
    ]
  },
  {
    id: "metallurgical-degradation",
    label: "Metallurgical Degradation",
    description:
      "Perubahan struktur mikro atau sifat material akibat suhu, waktu, dan/atau interaksi lingkungan yang menurunkan ductility, toughness, atau creep resistance.",
    children: [
      {
        id: "metallurgical-microstructure",
        label: "HAS_MICROSTRUCTURAL_ALTERATION",
        description:
          "Perubahan struktur mikro dan pelunakan karena fase karbida termodifikasi atau terdekomposisi pada suhu tinggi.",
        mechanismIds: relationGroups.metallurgicalMicrostructure
      },
      {
        id: "metallurgical-embrittlement",
        label: "HAS_EMBRITTLEMENT_MECHANISM",
        description:
          "Penggetasan atau penurunan toughness yang membuat material rentan brittle fracture saat startup, shutdown, atau suhu rendah.",
        mechanismIds: relationGroups.metallurgicalEmbrittlement
      },
      {
        id: "metallurgical-environment",
        label: "HAS_ENVIRONMENT_METALLURGICAL_INTERACTION",
        description:
          "Difusi unsur lingkungan ke dalam logam yang secara permanen mengubah atau merusak struktur metalurginya.",
        mechanismIds: relationGroups.metallurgicalEnvironment
      }
    ]
  },
  {
    id: "high-temperature-failure",
    label: "High Temperature Failure",
    description:
      "Kerusakan akibat paparan suhu tinggi secara terus-menerus atau siklik, baik melalui metal loss, perubahan metalurgi, maupun retak karena kombinasi suhu, tekanan, dan lingkungan korosif.",
    children: [
      {
        id: "high-temp-corrosion",
        label: "HAS_HIGH_TEMP_CORROSION_MECHANISM",
        description:
          "Korosi lingkungan suhu tinggi di mana reaktivitas kimia permukaan logam dengan gas proses meningkat drastis, umumnya di atas 400 °F / 204 °C.",
        mechanismIds: relationGroups.highTempCorrosion
      },
      {
        id: "high-temp-mechanical",
        label: "HAS_HIGH_TEMP_MECHANICAL_FAILURE",
        description:
          "Kegagalan termal dan mekanis saat tegangan, siklus temperatur, atau overheating menyebabkan deformasi, retak, atau rupture pada suhu tinggi.",
        mechanismIds: relationGroups.highTempMechanical
      },
      {
        id: "high-temp-refining",
        label: "HAS_SPECIFIC_REFINING_HIGH_TEMP_MECHANISM",
        description:
          "Mekanisme suhu tinggi spesifik pengilangan akibat reaksi kimia proses hidrokarbon, sulfur, hidrogen, dan H2S.",
        mechanismIds: relationGroups.highTempRefining
      }
    ]
  },
  {
    id: "cui-graph",
    label: "Corrosion Under Insulation (CUI)",
    description:
      "Korosi pada perpipaan, bejana tekan, dan komponen struktural akibat air atau kelembaban yang terjebak di bawah insulasi atau fireproofing.",
    mechanismIds: ["cui"],
    children: [
      {
        id: "cui-affects-material",
        label: "AFFECTS_MATERIAL",
        description:
          "Material yang rentan mengalami CUI dengan rentang suhu kritis berbeda saat operasi atau kondisi intermiten.",
        mechanismIds: relationGroups.cuiMaterials
      },
      {
        id: "cui-critical-factor",
        label: "DRIVEN_BY_CRITICAL_FACTOR",
        description:
          "Faktor yang mempercepat atau memicu korosi di bawah insulasi, termasuk suhu, kelembaban, kontaminan, dan desain.",
        mechanismIds: relationGroups.cuiCriticalFactors
      },
      {
        id: "cui-manifests-as",
        label: "MANIFESTS_AS",
        description:
          "Morfologi atau tampilan kerusakan CUI pada baja karbon, baja paduan rendah, dan stainless steel.",
        mechanismIds: relationGroups.cuiManifestations
      },
      {
        id: "cui-mitigated-by",
        label: "MITIGATED_BY",
        description:
          "Metode pencegahan dan mitigasi untuk mengurangi water ingress, kontak elektrolit, dan chloride SCC.",
        mechanismIds: relationGroups.cuiMitigation
      },
      {
        id: "cui-related-to",
        label: "RELATED_TO",
        description:
          "Mekanisme lain yang memiliki gejala, lingkungan paparan, atau hubungan teknis dengan CUI.",
        mechanismIds: relationGroups.cuiRelated
      }
    ]
  }
];

const menuSections = [
  {
    id: "failure-mode",
    label: "Failure Mode",
    description:
      "Kelompok failure mode utama API 571. Buka submenu untuk memilih uniform thinning, localized thinning, cracking, metallurgical degradation, high temperature failure, atau CUI.",
    children: failureModeMenuSections
  },
  {
    id: "pfd-menu",
    label: "PFD Damage Mechanism",
    description: "Peta PFD interaktif untuk damage mechanism per unit proses.",
    view: "pfd"
  }
];

const pfdKeyCatalog = {
  "1": { label: "Sulfidation", mechanismId: "sulfidation" },
  "2": { label: "Wet H2S Damage (Blistering/HIC/SOHIC/SSC)", mechanismId: "wet-h2s" },
  "3": { label: "Creep / Stress Rupture", mechanismId: "creep" },
  "4": { label: "High Temp H2/H2S Corrosion", mechanismId: "high-temp-h2-h2s-corrosion" },
  "5": { label: "Polythionic Acid Cracking", mechanismId: "polythionic-acid-scc" },
  "6": { label: "Naphthenic Acid Corrosion", mechanismId: "naphthenic-acid" },
  "7": { label: "Ammonium Bisulfide Corrosion", mechanismId: "ammonium-bisulfide-corrosion" },
  "8": { label: "Ammonium Chloride Corrosion", mechanismId: "ammonium-chloride-corrosion" },
  "9": { label: "HCl Corrosion", mechanismId: "hydrochloric-acid-corrosion" },
  "10": { label: "High Temperature Hydrogen Attack (HTHA)", mechanismId: "htha" },
  "11": { label: "Oxidation", mechanismId: "oxidation" },
  "12": { label: "Thermal Fatigue", mechanismId: "thermal-fatigue" },
  "13": { label: "Sour Water Corrosion", mechanismId: "sour-water-corrosion-acidic" },
  "14": { label: "Refractory Degradation", mechanismId: "refractory-degradation" },
  "15": { label: "Graphitization", mechanismId: "graphitization" },
  "16": { label: "Temper Embrittlement", mechanismId: "temper-embrittlement" },
  "17": { label: "Decarburization", mechanismId: "decarburization" },
  "18": { label: "Caustic Cracking / Caustic SCC", mechanismId: "caustic-cracking" },
  "19": { label: "Caustic Corrosion", mechanismId: "caustic-corrosion" },
  "20": { label: "Erosion / Erosion-Corrosion", mechanismId: "erosion-corrosion" },
  "21": { label: "Carbonate SCC", mechanismId: "carbonate-cracking" },
  "22": { label: "Amine Cracking", mechanismId: "amine-cracking" },
  "23": { label: "Chloride Stress Corrosion Cracking", mechanismId: "chloride-scc" },
  "24": { label: "Carburization", mechanismId: "carburization" },
  "25": { label: "Hydrogen Embrittlement", mechanismId: "hydrogen-embrittlement" },
  "26": { label: "Steam Blanketing", mechanismId: "steam-blanketing" },
  "27": { label: "Thermal Shock", mechanismId: "thermal-shock" },
  "30": { label: "Short Term Overheating - Stress Rupture", mechanismId: "short-term-overheating" },
  "31": { label: "Brittle Fracture", mechanismId: "brittle-fracture" },
  "32": { label: "Sigma Phase / Chi Embrittlement", mechanismId: "sigma-phase-embrittlement" },
  "33": { label: "885 F Embrittlement", mechanismId: "885f-embrittlement" },
  "35": { label: "Reheat Cracking", mechanismId: "reheat-cracking" },
  "36": { label: "Sulfuric Acid Corrosion", mechanismId: "sulfuric-acid-corrosion" },
  "37": { label: "Hydrofluoric Acid Corrosion", mechanismId: "hf-acid-corrosion" },
  "38": { label: "Flue Gas Dew Point Corrosion", mechanismId: "flue-gas-dew-point-corrosion" },
  "39": { label: "Dissimilar Metal Weld (DMW) Cracking", mechanismId: "dissimilar-weld-cracking" },
  "40": { label: "Hydrogen Stress Cracking - HF", mechanismId: "hydrogen-stress-cracking-hf" },
  "41": { label: "Dealloying (Dezincification / Denickelification)", mechanismId: "dealloying" },
  "42": { label: "CO2 Corrosion", mechanismId: "co2-corrosion" },
  "44": { label: "Fuel Ash Corrosion", mechanismId: "fuel-ash-corrosion" },
  "45": { label: "Amine Corrosion", mechanismId: "amine-corrosion" },
  "46": { label: "Corrosion Under Insulation (CUI)", mechanismId: "cui" },
  "48": { label: "Ammonia Stress Corrosion Cracking", mechanismId: "ammonia-scc" },
  "49": { label: "Cooling Water Corrosion", mechanismId: "cooling-water-corrosion" },
  "50": { label: "Boiler Water / Condensate Corrosion", mechanismId: "boiler-water-condensate-corrosion" },
  "51": { label: "Microbiologically Induced Corrosion (MIC)", mechanismId: "mic" },
  "52": { label: "Liquid Metal Embrittlement", mechanismId: "liquid-metal-embrittlement" },
  "53": { label: "Galvanic Corrosion", mechanismId: "galvanic-corrosion" },
  "54": { label: "Mechanical Fatigue", mechanismId: "mechanical-fatigue" },
  "57": { label: "Titanium Hydriding", mechanismId: "titanium-hydriding" },
  "59": { label: "Metal Dusting", mechanismId: "metal-dusting" },
  "66": { label: "Organic Acid Corrosion", mechanismId: "aqueous-organic-acid-corrosion" },
  xx: {
    label: "Sulfonic Acid (future)",
    mechanismId: null,
    note: "Key future pada PFD Caustic Treating; belum ada card mekanisme resmi di library saat ini."
  }
};

function buildPfdLegendRows(codes, config) {
  return codes.map((code, index) => ({
    code,
    x: config.x,
    y: config.y + index * config.rowHeight,
    width: config.width,
    height: config.height
  }));
}

function buildPfdHotspotRow(codes, x, y, dx = 16) {
  return codes.map((code, index) => ({ code, x: x + index * dx, y }));
}

function buildPfdHotspotGrid(rows, x, y, dx = 16, dy = 16) {
  return rows.flatMap((codes, rowIndex) =>
    buildPfdHotspotRow(codes, x, y + rowIndex * dy, dx)
  );
}

const pfdPages = [
  {
    id: "crude-vacuum",
    figure: "5-65",
    page: 348,
    title: "Crude Unit / Vacuum",
    image: "assets/pfd/api571-pfd-p348.jpg",
    keys: ["1", "2", "3", "5", "6", "8", "9", "11", "18", "19", "20", "23", "30", "33", "39", "42", "44", "48", "52", "66"],
    legendOnlyKeys: ["39"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: [
      { code: "1", x: 60, y: 481, width: 255, height: 15 },
      { code: "2", x: 60, y: 497, width: 255, height: 15 },
      { code: "3", x: 60, y: 513, width: 255, height: 15 },
      { code: "5", x: 60, y: 529, width: 255, height: 15 },
      { code: "6", x: 60, y: 545, width: 255, height: 15 },
      { code: "8", x: 60, y: 560, width: 255, height: 15 },
      { code: "9", x: 60, y: 575, width: 255, height: 15 },
      { code: "11", x: 60, y: 590, width: 255, height: 15 },
      { code: "18", x: 60, y: 606, width: 255, height: 15 },
      { code: "19", x: 60, y: 621, width: 255, height: 15 },
      { code: "20", x: 60, y: 636, width: 255, height: 15 },
      { code: "23", x: 60, y: 651, width: 255, height: 15 },
      { code: "30", x: 60, y: 666, width: 255, height: 15 },
      { code: "33", x: 60, y: 682, width: 255, height: 15 },
      { code: "39", x: 60, y: 697, width: 255, height: 15 },
      { code: "42", x: 60, y: 712, width: 255, height: 15 },
      { code: "44", x: 60, y: 727, width: 255, height: 15 },
      { code: "48", x: 60, y: 742, width: 255, height: 15 },
      { code: "52", x: 60, y: 757, width: 255, height: 15 },
      { code: "66", x: 60, y: 772, width: 255, height: 15 }
    ],
    hotspots: [
      { code: "2", x: 357, y: 71 }, { code: "8", x: 373, y: 71 }, { code: "9", x: 390, y: 71 }, { code: "20", x: 406, y: 71 }, { code: "42", x: 423, y: 71 },
      { code: "48", x: 356, y: 88 }, { code: "52", x: 373, y: 88 }, { code: "66", x: 389, y: 88 },
      { code: "8", x: 531, y: 82 }, { code: "9", x: 548, y: 82 }, { code: "20", x: 565, y: 82 },
      { code: "9", x: 171, y: 137 }, { code: "8", x: 349, y: 140 }, { code: "9", x: 365, y: 140 }, { code: "2", x: 789, y: 150 },
      { code: "8", x: 449, y: 200 }, { code: "9", x: 466, y: 200 }, { code: "8", x: 501, y: 215 }, { code: "9", x: 518, y: 215 },
      { code: "2", x: 586, y: 218 }, { code: "8", x: 603, y: 218 }, { code: "9", x: 619, y: 218 }, { code: "20", x: 636, y: 218 }, { code: "42", x: 652, y: 218 }, { code: "66", x: 669, y: 218 },
      { code: "18", x: 278, y: 247 }, { code: "19", x: 294, y: 247 }, { code: "1", x: 277, y: 300 }, { code: "18", x: 294, y: 300 }, { code: "19", x: 311, y: 300 },
      { code: "8", x: 454, y: 294 }, { code: "9", x: 472, y: 294 }, { code: "8", x: 553, y: 310 }, { code: "9", x: 570, y: 310 },
      { code: "9", x: 914, y: 278 }, { code: "20", x: 931, y: 278 }, { code: "42", x: 949, y: 278 }, { code: "9", x: 873, y: 374 },
      { code: "1", x: 207, y: 386 }, { code: "1", x: 300, y: 397 }, { code: "6", x: 316, y: 397 }, { code: "20", x: 333, y: 397 }, { code: "23", x: 349, y: 397 },
      { code: "1", x: 450, y: 431 }, { code: "6", x: 466, y: 431 },
      { code: "1", x: 87, y: 430 }, { code: "3", x: 103, y: 430 }, { code: "5", x: 119, y: 430 }, { code: "6", x: 136, y: 430 }, { code: "11", x: 153, y: 430 },
      { code: "19", x: 87, y: 447 }, { code: "20", x: 103, y: 447 }, { code: "23", x: 119, y: 447 }, { code: "30", x: 136, y: 447 }, { code: "44", x: 153, y: 447 },
      { code: "1", x: 388, y: 501 }, { code: "6", x: 404, y: 501 }, { code: "20", x: 388, y: 518 }, { code: "23", x: 405, y: 518 }, { code: "33", x: 387, y: 537 },
      { code: "1", x: 450, y: 494 }, { code: "6", x: 466, y: 494 }, { code: "1", x: 449, y: 589 }, { code: "6", x: 465, y: 589 },
      { code: "1", x: 580, y: 474 }, { code: "6", x: 598, y: 474 }, { code: "1", x: 554, y: 511 }, { code: "6", x: 570, y: 511 },
      { code: "1", x: 580, y: 546 }, { code: "6", x: 598, y: 546 }, { code: "1", x: 678, y: 543 }, { code: "6", x: 695, y: 543 },
      { code: "1", x: 557, y: 583 }, { code: "6", x: 573, y: 583 },
      { code: "6", x: 800, y: 500 }, { code: "1", x: 800, y: 597 }, { code: "6", x: 800, y: 614 },
      { code: "6", x: 889, y: 479 }, { code: "6", x: 996, y: 490 }, { code: "1", x: 872, y: 595 }, { code: "6", x: 888, y: 595 },
      { code: "6", x: 996, y: 572 }, { code: "1", x: 990, y: 611 }, { code: "6", x: 1006, y: 611 }, { code: "1", x: 990, y: 660 }, { code: "6", x: 1006, y: 660 },
      { code: "1", x: 466, y: 690 }, { code: "6", x: 482, y: 690 },
      { code: "1", x: 682, y: 690 }, { code: "5", x: 699, y: 690 }, { code: "6", x: 716, y: 690 }, { code: "20", x: 686, y: 706 }, { code: "23", x: 704, y: 706 },
      { code: "1", x: 534, y: 718 }, { code: "3", x: 550, y: 718 }, { code: "5", x: 566, y: 718 }, { code: "6", x: 583, y: 718 }, { code: "11", x: 599, y: 718 },
      { code: "20", x: 534, y: 735 }, { code: "23", x: 550, y: 735 }, { code: "30", x: 566, y: 735 }, { code: "33", x: 583, y: 735 }, { code: "44", x: 599, y: 735 },
      { code: "1", x: 801, y: 784 }, { code: "5", x: 818, y: 784 }, { code: "6", x: 836, y: 784 }, { code: "23", x: 854, y: 784 }
    ]
  },
  {
    id: "delayed-coker",
    figure: "5-66",
    page: 349,
    title: "Delayed Coker",
    image: "assets/pfd/api571-pfd-p349.jpg",
    keys: ["1", "2", "3", "6", "7", "8", "11", "12", "20", "21", "24", "27", "30", "33", "41", "46", "48", "51", "66"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: [
      ...buildPfdLegendRows(["1", "2", "3", "6", "7", "8", "11", "12", "20", "21"], { x: 84, y: 635, width: 228, height: 13, rowHeight: 15.5 }),
      ...buildPfdLegendRows(["24", "27", "30", "33", "41", "46", "48", "51", "66"], { x: 330, y: 654, width: 232, height: 13, rowHeight: 15.4 })
    ],
    hotspots: [
      ...buildPfdHotspotRow(["1", "3", "12"], 306, 68),
      ...buildPfdHotspotGrid([["1", "3", "12", "27"], ["33", "46"]], 306, 331),
      ...buildPfdHotspotRow(["20", "51"], 245, 498),
      { code: "20", x: 300, y: 498 },
      ...buildPfdHotspotRow(["1", "12"], 306, 480),
      ...buildPfdHotspotGrid([["1", "3", "6", "11"], ["20", "24", "30"]], 358, 481),
      { code: "33", x: 491, y: 349 },
      ...buildPfdHotspotRow(["2", "8"], 600, 187),
      { code: "1", x: 605, y: 345 },
      ...buildPfdHotspotRow(["1", "6"], 565, 466),
      ...buildPfdHotspotRow(["1", "6"], 600, 591),
      ...buildPfdHotspotRow(["2", "7", "8", "41", "48", "21", "66"], 592, 89),
      { code: "21", x: 738, y: 99 },
      ...buildPfdHotspotGrid([["2", "7", "8"], ["21", "66"]], 664, 171),
      { code: "2", x: 837, y: 91 },
      { code: "2", x: 930, y: 91 },
      ...buildPfdHotspotGrid([["2", "7"], ["8", "21"]], 874, 166),
      { code: "21", x: 704, y: 400 },
      ...buildPfdHotspotRow(["1", "6"], 704, 487),
      { code: "1", x: 758, y: 376 },
      { code: "1", x: 866, y: 437 }
    ]
  },
  {
    id: "fcc",
    figure: "5-67",
    page: 350,
    title: "Fluid Catalytic Cracking",
    image: "assets/pfd/api571-pfd-p350.jpg",
    keys: ["1", "2", "3", "5", "6", "8", "11", "12", "14", "15", "16", "17", "20", "21", "23", "24", "26", "30", "32", "33", "35", "50"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["1", "2", "3", "5", "6", "8", "11", "12", "14", "15", "16", "17", "20", "21", "23", "24", "26", "30", "32", "33", "35", "50"], { x: 84, y: 523, width: 272, height: 12, rowHeight: 13 }),
    hotspots: [
      ...buildPfdHotspotRow(["2", "21", "8"], 276, 80),
      { code: "8", x: 282, y: 148 },
      { code: "8", x: 248, y: 164 },
      { code: "8", x: 139, y: 235 },
      { code: "1", x: 157, y: 282 },
      { code: "1", x: 142, y: 328 },
      { code: "1", x: 287, y: 209 },
      ...buildPfdHotspotRow(["1", "20"], 287, 272),
      ...buildPfdHotspotRow(["1", "20"], 286, 377),
      ...buildPfdHotspotRow(["1", "20"], 375, 426),
      { code: "33", x: 401, y: 260 },
      ...buildPfdHotspotRow(["3", "15"], 401, 347),
      ...buildPfdHotspotRow(["1", "3", "20", "15"], 393, 407),
      ...buildPfdHotspotRow(["1", "20"], 218, 462),
      ...buildPfdHotspotRow(["3", "5", "6", "11"], 390, 545),
      { code: "6", x: 374, y: 486 },
      ...buildPfdHotspotGrid([["1", "6", "14"], ["12", "15", "26"], ["32", "33", "35"]], 475, 163),
      ...buildPfdHotspotRow(["3", "5", "11", "12", "26", "16"], 590, 69),
      { code: "3", x: 655, y: 116 },
      ...buildPfdHotspotGrid([["3", "14"], ["15", "20"]], 660, 207),
      ...buildPfdHotspotRow(["14", "33"], 650, 412),
      ...buildPfdHotspotRow(["1", "20", "15"], 526, 466),
      ...buildPfdHotspotRow(["1", "6"], 508, 492),
      ...buildPfdHotspotRow(["1", "20"], 522, 548),
      { code: "12", x: 522, y: 564 },
      ...buildPfdHotspotRow(["12", "14", "20"], 625, 532),
      ...buildPfdHotspotRow(["5", "14", "20"], 618, 623),
      ...buildPfdHotspotRow(["20", "11", "14", "15"], 815, 84),
      ...buildPfdHotspotRow(["3", "12"], 913, 214),
      ...buildPfdHotspotRow(["14", "20", "11", "3"], 772, 299),
      ...buildPfdHotspotGrid([["32", "17", "20"], ["24", "15"], ["11", "3"]], 905, 287),
      ...buildPfdHotspotRow(["11", "14", "20"], 916, 358),
      ...buildPfdHotspotRow(["5", "14"], 939, 85),
      ...buildPfdHotspotGrid([["11", "3", "30"], ["50", "23"]], 1008, 203),
      ...buildPfdHotspotRow(["5", "12"], 952, 533),
      ...buildPfdHotspotRow(["14", "15", "20"], 715, 629),
      ...buildPfdHotspotRow(["5", "14", "20"], 787, 681),
      ...buildPfdHotspotRow(["12", "14", "20"], 930, 700),
      ...buildPfdHotspotRow(["5", "14", "20"], 806, 716),
      ...buildPfdHotspotRow(["12", "14", "20"], 750, 688)
    ]
  },
  {
    id: "fcc-light-ends",
    figure: "5-68",
    page: 351,
    title: "FCC Light Ends Recovery",
    image: "assets/pfd/api571-pfd-p351.jpg",
    keys: ["2", "7", "8", "20", "21"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["2", "7", "8", "20", "21"], { x: 94, y: 699, width: 252, height: 13, rowHeight: 16 }),
    hotspots: [
      ...buildPfdHotspotRow(["2", "7", "8", "21"], 100, 245),
      ...buildPfdHotspotGrid([["2", "7", "8"], ["20", "21"]], 196, 172),
      { code: "21", x: 246, y: 289 },
      { code: "21", x: 246, y: 424 },
      ...buildPfdHotspotRow(["2", "7", "21"], 250, 335),
      ...buildPfdHotspotRow(["7", "20", "21"], 335, 172),
      { code: "21", x: 337, y: 289 },
      ...buildPfdHotspotRow(["2", "21"], 375, 246),
      { code: "21", x: 377, y: 423 },
      ...buildPfdHotspotRow(["2", "7", "21"], 375, 335),
      ...buildPfdHotspotRow(["2", "21"], 454, 246),
      ...buildPfdHotspotRow(["7", "20", "21"], 484, 174),
      { code: "21", x: 482, y: 286 },
      { code: "21", x: 531, y: 285 },
      ...buildPfdHotspotRow(["2", "7", "21"], 532, 335),
      { code: "21", x: 603, y: 335 },
      { code: "2", x: 680, y: 264 },
      { code: "2", x: 704, y: 412 },
      { code: "21", x: 735, y: 412 },
      { code: "21", x: 530, y: 555 },
      { code: "21", x: 620, y: 540 },
      ...buildPfdHotspotRow(["7", "21"], 695, 591),
      { code: "2", x: 784, y: 264 },
      { code: "2", x: 945, y: 286 },
      { code: "2", x: 850, y: 420 }
    ]
  },
  {
    id: "catalytic-reforming-ccr",
    figure: "5-69",
    page: 352,
    title: "Catalytic Reforming - CCR",
    image: "assets/pfd/api571-pfd-p352.jpg",
    keys: ["3", "8", "9", "10", "11", "16", "20", "24", "25", "30", "35", "48", "49", "54", "59"],
    legendOnlyKeys: ["49"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: [
      ...buildPfdLegendRows(["3", "8", "9", "10", "11"], { x: 80, y: 714, width: 184, height: 13, rowHeight: 15.5 }),
      ...buildPfdLegendRows(["16", "20", "24", "25", "30"], { x: 280, y: 714, width: 205, height: 13, rowHeight: 15.5 }),
      ...buildPfdLegendRows(["35", "48", "49", "54", "59"], { x: 510, y: 714, width: 196, height: 13, rowHeight: 15.5 })
    ],
    hotspots: [
      ...buildPfdHotspotGrid([["3", "16", "25"], ["10", "35"]], 111, 163),
      ...buildPfdHotspotGrid([["3", "16", "25"], ["10", "35"]], 114, 316),
      ...buildPfdHotspotGrid([["3", "10", "16"], ["10", "35"]], 114, 451),
      ...buildPfdHotspotGrid([["3", "16", "25"], ["10", "35"]], 112, 577),
      { code: "20", x: 115, y: 667 },
      ...buildPfdHotspotGrid([["11", "24", "30"], ["59", "3", "10"]], 337, 70),
      ...buildPfdHotspotGrid([["11", "24", "30"], ["59", "3", "10"]], 337, 153),
      ...buildPfdHotspotGrid([["11", "24", "30"], ["59", "3", "10"]], 337, 291),
      ...buildPfdHotspotGrid([["11", "24", "30"], ["59", "3", "10"]], 337, 438),
      { code: "3", x: 258, y: 84 },
      { code: "3", x: 266, y: 267 },
      { code: "3", x: 282, y: 405 },
      { code: "3", x: 286, y: 548 },
      ...buildPfdHotspotRow(["8", "9"], 455, 260),
      ...buildPfdHotspotGrid([["3", "10", "16"], ["25"]], 520, 522),
      ...buildPfdHotspotRow(["8", "9", "54"], 607, 228),
      ...buildPfdHotspotRow(["8", "9"], 625, 260),
      ...buildPfdHotspotRow(["8", "9", "48"], 900, 183),
      ...buildPfdHotspotRow(["8", "9"], 850, 254),
      ...buildPfdHotspotRow(["8", "9"], 988, 285),
      ...buildPfdHotspotRow(["8", "9"], 675, 401),
      { code: "8", x: 612, y: 699 }
    ]
  },
  {
    id: "catalytic-reforming-fixed-bed",
    figure: "5-70",
    page: 353,
    title: "Catalytic Reforming - Fixed Bed",
    image: "assets/pfd/api571-pfd-p353.jpg",
    keys: ["3", "8", "9", "10", "11", "12", "14", "24", "54", "59"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["3", "8", "9", "10", "11", "12", "14", "24", "54", "59"], { x: 848, y: 615, width: 190, height: 13, rowHeight: 16 }),
    hotspots: [
      ...buildPfdHotspotRow(["8", "54"], 381, 215),
      ...buildPfdHotspotRow(["8", "54"], 836, 125),
      { code: "9", x: 960, y: 130 },
      { code: "8", x: 960, y: 147 },
      ...buildPfdHotspotRow(["8", "9"], 1016, 220),
      ...buildPfdHotspotRow(["8", "9"], 814, 282),
      { code: "9", x: 690, y: 624 },
      ...buildPfdHotspotGrid([["3", "10", "11"], ["12", "14", "24"]], 337, 337),
      ...buildPfdHotspotRow(["3", "10", "12"], 283, 502),
      ...buildPfdHotspotGrid([["3", "10", "11"], ["24", "59"]], 237, 532),
      ...buildPfdHotspotGrid([["3", "10", "11"], ["12", "14", "24"]], 500, 337),
      ...buildPfdHotspotRow(["3", "10", "12"], 445, 508),
      ...buildPfdHotspotGrid([["3", "10", "11"], ["24", "59"]], 397, 532),
      ...buildPfdHotspotGrid([["3", "10", "11"], ["12", "14", "24"]], 662, 337),
      ...buildPfdHotspotRow(["3", "10", "12"], 578, 526),
      ...buildPfdHotspotGrid([["3", "10", "11"], ["24", "59"]], 500, 532)
    ]
  },
  {
    id: "hydroprocessing",
    figure: "5-71",
    page: 354,
    title: "Hydroprocessing Units - Hydrotreating, Hydrocracking",
    image: "assets/pfd/api571-pfd-p354.jpg",
    keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "16", "20", "22", "23", "25", "30", "31", "32", "35", "45", "46"],
    legendOnlyKeys: ["46"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "16", "20", "22", "23", "25", "30", "31", "32", "35", "45", "46"], { x: 794, y: 468, width: 255, height: 12, rowHeight: 15 }),
    hotspots: [
      { code: "6", x: 229, y: 268 },
      ...buildPfdHotspotGrid([["1", "4", "5"], ["8", "10", "16"], ["23", "25", "32"]], 256, 314),
      { code: "4", x: 285, y: 211 },
      ...buildPfdHotspotGrid([["1", "3", "4"], ["5", "23", "30"], ["6"]], 358, 180),
      ...buildPfdHotspotGrid([["4", "5"], ["10", "23"]], 421, 140),
      ...buildPfdHotspotGrid([["4", "5"], ["10", "23"]], 420, 316),
      ...buildPfdHotspotGrid([["1", "5", "10", "4"], ["16", "25", "31"], ["23", "35"]], 575, 224),
      { code: "4", x: 640, y: 185 },
      ...buildPfdHotspotRow(["7", "8", "9", "20"], 560, 75),
      ...buildPfdHotspotGrid([["2", "7", "8"], ["9", "20", "23"]], 665, 87),
      { code: "2", x: 886, y: 75 },
      ...buildPfdHotspotRow(["2", "7"], 728, 223),
      ...buildPfdHotspotRow(["7", "20"], 660, 300),
      ...buildPfdHotspotRow(["7", "20"], 805, 293),
      ...buildPfdHotspotRow(["7", "8", "9", "20"], 742, 182),
      ...buildPfdHotspotRow(["22", "45"], 850, 139),
      ...buildPfdHotspotRow(["2", "22", "45"], 900, 196),
      ...buildPfdHotspotRow(["2", "22", "45"], 888, 230),
      ...buildPfdHotspotGrid([["2"], ["22"]], 1030, 111),
      { code: "2", x: 980, y: 360 },
      { code: "8", x: 970, y: 309 },
      ...buildPfdHotspotRow(["7", "20"], 802, 404),
      ...buildPfdHotspotRow(["2", "4", "8", "23"], 355, 403),
      ...buildPfdHotspotRow(["2", "8"], 325, 494),
      { code: "8", x: 354, y: 468 },
      ...buildPfdHotspotRow(["2", "4", "8", "23"], 470, 405),
      { code: "1", x: 461, y: 576 },
      { code: "1", x: 381, y: 620 },
      { code: "1", x: 381, y: 716 }
    ]
  },
  {
    id: "sulfuric-acid-alkylation",
    figure: "5-72",
    page: 355,
    title: "Sulfuric Acid Alkylation",
    image: "assets/pfd/api571-pfd-p355.jpg",
    keys: ["18", "19", "36", "46"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["18", "19", "36", "46"], { x: 88, y: 724, width: 196, height: 13, rowHeight: 15 }),
    hotspots: [
      { code: "46", x: 238, y: 105 },
      { code: "46", x: 272, y: 120 },
      ...buildPfdHotspotRow(["36", "46"], 317, 110),
      ...buildPfdHotspotRow(["36", "46"], 414, 85),
      { code: "46", x: 563, y: 85 },
      ...buildPfdHotspotRow(["36", "46"], 499, 128),
      ...buildPfdHotspotRow(["36", "46"], 503, 166),
      ...buildPfdHotspotRow(["36", "46"], 590, 165),
      ...buildPfdHotspotRow(["18", "19", "36"], 650, 170),
      ...buildPfdHotspotRow(["18", "19", "36"], 746, 170),
      { code: "36", x: 902, y: 105 },
      ...buildPfdHotspotRow(["18", "19", "36"], 568, 271),
      ...buildPfdHotspotRow(["18", "19", "36"], 724, 274),
      ...buildPfdHotspotRow(["18", "19", "36"], 925, 275),
      ...buildPfdHotspotRow(["36", "46"], 375, 225),
      ...buildPfdHotspotRow(["18", "19", "36"], 375, 306),
      ...buildPfdHotspotRow(["36", "46"], 325, 345),
      ...buildPfdHotspotRow(["36", "46"], 630, 345),
      ...buildPfdHotspotRow(["36", "46"], 708, 390),
      ...buildPfdHotspotRow(["36", "46"], 935, 343),
      ...buildPfdHotspotRow(["36", "46"], 990, 390),
      ...buildPfdHotspotRow(["18", "19", "36"], 180, 409),
      { code: "36", x: 162, y: 429 }
    ]
  },
  {
    id: "hf-alkylation",
    figure: "5-73",
    page: 356,
    title: "HF Alkylation",
    image: "assets/pfd/api571-pfd-p356.jpg",
    keys: ["18", "20", "37", "39", "40", "53"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["18", "20", "37", "39", "40", "53"], { x: 112, y: 699, width: 236, height: 13, rowHeight: 15.5 }),
    hotspots: [
      ...buildPfdHotspotRow(["37", "40"], 250, 174),
      ...buildPfdHotspotRow(["37", "40"], 220, 291),
      ...buildPfdHotspotRow(["37", "53"], 264, 337),
      ...buildPfdHotspotRow(["18", "37"], 279, 459),
      { code: "37", x: 236, y: 371 },
      { code: "20", x: 212, y: 440 },
      { code: "37", x: 312, y: 617 },
      ...buildPfdHotspotRow(["20", "53"], 290, 638),
      { code: "53", x: 397, y: 290 },
      ...buildPfdHotspotRow(["39", "37"], 397, 309),
      ...buildPfdHotspotRow(["37", "20", "40", "53"], 423, 287),
      ...buildPfdHotspotRow(["37", "20", "40", "53"], 502, 254),
      ...buildPfdHotspotRow(["37", "40"], 499, 310),
      ...buildPfdHotspotRow(["37", "40"], 497, 335),
      { code: "40", x: 458, y: 359 },
      ...buildPfdHotspotRow(["37", "39"], 334, 421),
      ...buildPfdHotspotRow(["37", "39"], 565, 445),
      ...buildPfdHotspotRow(["37", "40"], 673, 323),
      { code: "37", x: 674, y: 256 },
      ...buildPfdHotspotRow(["37", "53"], 745, 393),
      ...buildPfdHotspotRow(["37", "40"], 746, 460),
      { code: "37", x: 918, y: 160 },
      { code: "37", x: 1002, y: 160 },
      { code: "37", x: 885, y: 435 },
      { code: "37", x: 1005, y: 435 },
      { code: "37", x: 580, y: 673 }
    ]
  },
  {
    id: "amine-treating",
    figure: "5-74",
    page: 357,
    title: "Amine Treating",
    image: "assets/pfd/api571-pfd-p357.jpg",
    keys: ["2", "7", "20", "22", "45", "57"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["2", "7", "20", "22", "45", "57"], { x: 98, y: 699, width: 246, height: 13, rowHeight: 15.5 }),
    hotspots: [
      ...buildPfdHotspotRow(["2", "22"], 430, 167),
      { code: "22", x: 242, y: 220 },
      ...buildPfdHotspotRow(["2", "22"], 220, 357),
      ...buildPfdHotspotRow(["2", "22"], 330, 340),
      ...buildPfdHotspotRow(["20", "45"], 310, 552),
      ...buildPfdHotspotRow(["2", "45"], 485, 525),
      { code: "45", x: 475, y: 448 },
      { code: "22", x: 590, y: 310 },
      ...buildPfdHotspotRow(["20", "45"], 600, 365),
      ...buildPfdHotspotRow(["20", "22", "45"], 590, 438),
      ...buildPfdHotspotRow(["22", "45"], 646, 540),
      ...buildPfdHotspotRow(["22", "45"], 675, 665),
      ...buildPfdHotspotRow(["2", "7", "57"], 815, 210),
      ...buildPfdHotspotRow(["7", "20"], 870, 260),
      ...buildPfdHotspotRow(["2", "7"], 996, 309),
      { code: "2", x: 730, y: 353 },
      ...buildPfdHotspotRow(["22", "45"], 730, 370),
      ...buildPfdHotspotRow(["7", "20"], 816, 386),
      ...buildPfdHotspotRow(["22", "45"], 750, 443),
      ...buildPfdHotspotRow(["22", "45"], 815, 477),
      ...buildPfdHotspotRow(["22", "45"], 840, 555),
      ...buildPfdHotspotRow(["22", "45"], 980, 505)
    ]
  },
  {
    id: "sulfur-recovery",
    figure: "5-75",
    page: 358,
    title: "Sulfur Recovery",
    image: "assets/pfd/api571-pfd-p358.jpg",
    keys: ["1", "2", "11", "14", "26", "36", "38", "50"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["1", "2", "11", "14", "26", "36", "38", "50"], { x: 104, y: 663, width: 236, height: 13, rowHeight: 16 }),
    hotspots: [
      { code: "2", x: 260, y: 192 },
      { code: "2", x: 260, y: 366 },
      { code: "50", x: 507, y: 98 },
      ...buildPfdHotspotRow(["50", "26"], 515, 188),
      ...buildPfdHotspotRow(["1", "11", "14", "38"], 372, 342),
      ...buildPfdHotspotRow(["36", "38"], 488, 393),
      ...buildPfdHotspotRow(["1", "14"], 700, 177),
      ...buildPfdHotspotRow(["1", "14"], 790, 177),
      ...buildPfdHotspotRow(["1", "11"], 625, 253),
      ...buildPfdHotspotRow(["1", "11"], 930, 253),
      ...buildPfdHotspotRow(["36", "38"], 657, 393),
      ...buildPfdHotspotRow(["36", "38"], 785, 393),
      { code: "36", x: 856, y: 500 },
      { code: "36", x: 854, y: 527 },
      { code: "36", x: 943, y: 511 },
      ...buildPfdHotspotRow(["36", "38"], 960, 545)
    ]
  },
  {
    id: "sour-water-stripper",
    figure: "5-76",
    page: 359,
    title: "Sour Water Stripper",
    image: "assets/pfd/api571-pfd-p359.jpg",
    keys: ["2", "7", "20", "23", "57"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["2", "7", "20", "23", "57"], { x: 100, y: 694, width: 260, height: 13, rowHeight: 15 }),
    hotspots: [
      ...buildPfdHotspotRow(["2", "7"], 296, 405),
      { code: "7", x: 333, y: 405 },
      ...buildPfdHotspotRow(["2", "7", "23"], 382, 506),
      ...buildPfdHotspotRow(["7", "20"], 500, 335),
      { code: "7", x: 494, y: 386 },
      ...buildPfdHotspotRow(["2", "7", "57"], 590, 187),
      ...buildPfdHotspotRow(["7", "20"], 740, 180),
      ...buildPfdHotspotRow(["7", "20"], 680, 253),
      ...buildPfdHotspotRow(["2", "7"], 660, 309),
      ...buildPfdHotspotRow(["2", "7", "20"], 835, 280),
      { code: "7", x: 845, y: 238 }
    ]
  },
  {
    id: "isomerization",
    figure: "5-77",
    page: 360,
    title: "Isomerization",
    image: "assets/pfd/api571-pfd-p360.jpg",
    keys: ["9", "10", "18", "19", "46"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["9", "10", "18", "19", "46"], { x: 104, y: 704, width: 210, height: 13, rowHeight: 15 }),
    hotspots: [
      { code: "46", x: 115, y: 160 },
      { code: "46", x: 246, y: 160 },
      { code: "46", x: 120, y: 424 },
      { code: "46", x: 254, y: 424 },
      { code: "10", x: 475, y: 190 },
      { code: "10", x: 520, y: 228 },
      { code: "10", x: 508, y: 447 },
      { code: "10", x: 563, y: 190 },
      { code: "10", x: 610, y: 230 },
      { code: "10", x: 600, y: 435 },
      { code: "9", x: 804, y: 148 },
      ...buildPfdHotspotRow(["9", "18", "19"], 912, 161),
      ...buildPfdHotspotRow(["9", "18", "19"], 994, 180),
      ...buildPfdHotspotRow(["9", "18", "19"], 991, 213),
      ...buildPfdHotspotRow(["9", "18", "19"], 993, 270)
    ]
  },
  {
    id: "hydrogen-reforming",
    figure: "5-78",
    page: 361,
    title: "Hydrogen Reforming",
    image: "assets/pfd/api571-pfd-p361.jpg",
    keys: ["3", "10", "11", "12", "14", "16", "21", "22", "23", "26", "27", "30", "32", "35", "39", "42", "45", "50", "59"],
    legendOnlyKeys: ["35"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["3", "10", "11", "12", "14", "16", "21", "22", "23", "26", "27", "30", "32", "35", "39", "42", "45", "50", "59"], { x: 84, y: 493, width: 254, height: 13, rowHeight: 15.7 }),
    hotspots: [
      { code: "10", x: 490, y: 139 },
      ...buildPfdHotspotRow(["11", "30", "50"], 370, 157),
      ...buildPfdHotspotGrid([["3", "27", "32", "11"], ["30", "39", "59", "12"]], 388, 190),
      ...buildPfdHotspotRow(["10", "14", "26", "50"], 455, 230),
      ...buildPfdHotspotRow(["3", "10", "16"], 611, 175),
      ...buildPfdHotspotRow(["10", "16"], 780, 160),
      { code: "10", x: 596, y: 268 },
      ...buildPfdHotspotRow(["3", "10", "14", "32"], 323, 334),
      { code: "30", x: 323, y: 350 },
      ...buildPfdHotspotGrid([["10", "11", "14"], ["27", "39"]], 342, 378),
      { code: "10", x: 690, y: 352 },
      { code: "10", x: 458, y: 478 },
      { code: "10", x: 448, y: 511 },
      ...buildPfdHotspotGrid([["21", "22"], ["42", "45"]], 496, 506),
      ...buildPfdHotspotRow(["21", "22", "32", "42", "45"], 635, 502),
      ...buildPfdHotspotRow(["23", "42"], 925, 431),
      ...buildPfdHotspotRow(["23", "42"], 927, 498),
      ...buildPfdHotspotRow(["23", "42"], 875, 615),
      ...buildPfdHotspotGrid([["22", "23"], ["42", "45"]], 581, 548),
      ...buildPfdHotspotRow(["21", "22", "23", "42", "45"], 545, 682),
      ...buildPfdHotspotRow(["21", "22", "23", "42", "45"], 652, 682),
      ...buildPfdHotspotRow(["21", "22", "42", "45"], 760, 509)
    ]
  },
  {
    id: "visbreaker",
    figure: "5-79",
    page: 362,
    title: "Visbreaker",
    image: "assets/pfd/api571-pfd-p362.jpg",
    keys: ["1", "2", "3", "5", "6", "7", "8", "9", "11", "12", "13", "20", "23", "24", "66"],
    legendOnlyKeys: ["13"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["1", "2", "3", "5", "6", "7", "8", "9", "11", "12", "13", "20", "23", "24", "66"], { x: 84, y: 532, width: 268, height: 13, rowHeight: 17.4 }),
    hotspots: [
      ...buildPfdHotspotGrid([["1", "5", "6"], ["20", "23"]], 195, 414),
      ...buildPfdHotspotGrid([["1", "3", "5", "6"], ["23", "11", "20", "24"]], 340, 348),
      ...buildPfdHotspotRow(["1", "5"], 380, 423),
      { code: "23", x: 394, y: 444 },
      { code: "1", x: 480, y: 466 },
      { code: "12", x: 509, y: 444 },
      ...buildPfdHotspotRow(["2", "8"], 620, 207),
      ...buildPfdHotspotRow(["1", "6"], 660, 335),
      ...buildPfdHotspotRow(["1", "6"], 626, 335),
      { code: "1", x: 580, y: 455 },
      { code: "1", x: 706, y: 486 },
      ...buildPfdHotspotGrid([["1", "5"], ["23"]], 670, 666),
      ...buildPfdHotspotRow(["1", "6"], 705, 263),
      ...buildPfdHotspotGrid([["2", "7", "8"], ["9", "66"]], 740, 165),
      ...buildPfdHotspotRow(["8", "9"], 817, 87),
      ...buildPfdHotspotGrid([["2", "7", "8"], ["9", "66"]], 888, 151),
      { code: "8", x: 797, y: 235 }
    ]
  },
  {
    id: "caustic-treating",
    figure: "5-80",
    page: 363,
    title: "Caustic Treating",
    image: "assets/pfd/api571-pfd-p363.jpg",
    keys: ["18", "xx"],
    hotspotSize: { width: 1080, height: 850 },
    legendRows: buildPfdLegendRows(["18", "xx"], { x: 82, y: 699, width: 210, height: 13, rowHeight: 17 }),
    hotspots: [
      { code: "18", x: 530, y: 86 },
      { code: "18", x: 483, y: 150 },
      { code: "18", x: 350, y: 250 },
      { code: "18", x: 232, y: 496 },
      { code: "18", x: 475, y: 575 },
      { code: "18", x: 615, y: 492 },
      { code: "18", x: 662, y: 590 },
      { code: "18", x: 715, y: 268 },
      { code: "18", x: 704, y: 352 },
      { code: "18", x: 755, y: 181 },
      { code: "18", x: 839, y: 152 },
      { code: "18", x: 827, y: 329 },
      { code: "18", x: 950, y: 253 },
      { code: "18", x: 856, y: 582 },
      { code: "18", x: 880, y: 647 },
      { code: "18", x: 986, y: 501 },
      { code: "xx", x: 856, y: 428 }
    ]
  }
];

const listEl = document.querySelector("#mechanismList");
const searchInput = document.querySelector("#searchInput");
const listTitle = document.querySelector("#listTitle");
const resultSummary = document.querySelector("#resultSummary");
const menuDescription = document.querySelector("#menuDescription");
const totalMechanisms = document.querySelector("#totalMechanisms");
const visibleMechanisms = document.querySelector("#visibleMechanisms");
const highRiskMechanisms = document.querySelector("#highRiskMechanisms");
const categoryCount = document.querySelector("#categoryCount");
const categoryBreakdown = document.querySelector("#categoryBreakdown");
const locationBreakdown = document.querySelector("#locationBreakdown");
const materialBreakdown = document.querySelector("#materialBreakdown");
const menuTree = document.querySelector("#menuTree");
const menuBreadcrumb = document.querySelector("#menuBreadcrumb");
const categoryButtons = [...document.querySelectorAll("[data-category]")];
const severityButtons = [...document.querySelectorAll("[data-severity]")];
const viewButtons = [...document.querySelectorAll("[data-view]")];
const mechanismView = document.querySelector("#mechanismView");
const pfdView = document.querySelector("#pfdView");
const pfdCounter = document.querySelector("#pfdCounter");
const pfdList = document.querySelector("#pfdList");
const pfdSelectedTitle = document.querySelector("#pfdSelectedTitle");
const pfdKeyCount = document.querySelector("#pfdKeyCount");
const pfdKeyList = document.querySelector("#pfdKeyList");
const pfdImage = document.querySelector("#pfdImage");
const pfdHotspots = document.querySelector("#pfdHotspots");
const pfdCaption = document.querySelector("#pfdCaption");
const pfdLinkedDetail = document.querySelector("#pfdLinkedDetail");

const detailCategory = document.querySelector("#detailCategory");
const detailTitle = document.querySelector("#detailTitle");
const detailSeverity = document.querySelector("#detailSeverity");
const detailDescription = document.querySelector("#detailDescription");
const detailLocations = document.querySelector("#detailLocations");
const detailMaterials = document.querySelector("#detailMaterials");
const detailInspection = document.querySelector("#detailInspection");
const detailPanel = document.querySelector(".detail-panel");
const detailContent = document.querySelector("#detailContent");
const detailEmptyState = document.querySelector("#detailEmptyState");
const detailCloseBtn = document.querySelector(".detail-close");

detailCloseBtn.addEventListener("click", () => {
  detailPanel.classList.add("hidden");
  selectedId = null;
  listEl.querySelectorAll(".mechanism-card").forEach(c => c.classList.remove("is-selected"));
});

let selectedCategory = "all";
let selectedSeverity = "all";
let selectedId = null;
let selectedBranchContext = null;
let expandedMenuIds = new Set(["failure-mode"]);
let selectedNavigationPath = ["Failure Mode"];
let activeView = "mechanisms";
let selectedPfdId = pfdPages[0].id;
let selectedPfdKeyCode = null;

const mechanismById = new Map(mechanisms.map((mechanism) => [mechanism.id, mechanism]));

function normalize(value) {
  return value.toLowerCase().trim();
}

function getMechanismFigures(mechanism) {
  const apiFigures = (window.api571Figures && window.api571Figures[mechanism.id]) || [];
  const atlasFigures = (window.armAtlasFigures && window.armAtlasFigures[mechanism.id]) || [];
  return [...apiFigures, ...atlasFigures];
}

function mechanismMatches(mechanism, query) {
  if (!query) {
    return true;
  }

  const figureText = getMechanismFigures(mechanism).flatMap((figure) => [
    `Figure ${figure.figure}`,
    figure.caption,
    figure.source,
    figure.relation,
    figure.phenomenon,
    figure.caseHistory,
    `PDF page ${figure.page}`
  ]);

  const haystack = [
    mechanism.name,
    mechanism.category,
    mechanism.severity,
    getPrimaryBranchLabel(mechanism),
    mechanism.description,
    ...mechanism.locations,
    ...mechanism.materials,
    ...mechanism.inspection,
    ...(mechanism.detailSections || []).flatMap((section) => [section.label, ...section.items]),
    ...figureText
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

function getFilteredMechanisms() {
  const query = normalize(searchInput.value);
  const allowedMechanismIds = getMenuMechanismIds(selectedCategory);

  return mechanisms.filter((mechanism) => {
    const categoryMatch = !allowedMechanismIds || allowedMechanismIds.includes(mechanism.id);
    const severityMatch = selectedSeverity === "all" || mechanism.severity === selectedSeverity;
    return categoryMatch && severityMatch && mechanismMatches(mechanism, query);
  });
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    acc[item[key]] = (acc[item[key]] || 0) + 1;
    return acc;
  }, {});
}

function flattenMenu(items) {
  return items.flatMap((item) => [item, ...(item.children ? flattenMenu(item.children) : [])]);
}

const flatMenuItems = flattenMenu(menuSections);

function findMenuItem(menuId) {
  if (menuId && menuId.startsWith("node:")) {
    const mechanism = mechanismById.get(menuId.slice(5));
    return mechanism
      ? { id: menuId, label: mechanism.name, mechanismId: mechanism.id, description: mechanism.description }
      : null;
  }

  return flatMenuItems.find((item) => item.id === menuId);
}

function getMechanismIdsFromMenuItem(item) {
  if (!item) {
    return [];
  }

  const ownIds = item.mechanismId ? [item.mechanismId] : item.mechanismIds || [];
  const childIds = item.children ? item.children.flatMap(getMechanismIdsFromMenuItem) : [];
  return [...new Set([...ownIds, ...childIds])];
}

function getMenuMechanismIds(menuId) {
  if (menuId === "all") {
    return null;
  }

  return getMechanismIdsFromMenuItem(findMenuItem(menuId));
}

function findMenuPath(menuId, items = menuSections, path = []) {
  for (const item of items) {
    const nextPath = [...path, item];
    if (item.id === menuId) {
      return nextPath;
    }
    if (item.children) {
      const childPath = findMenuPath(menuId, item.children, nextPath);
      if (childPath) {
        return childPath;
      }
    }
  }
  return null;
}

function getRootMenuId(menuId) {
  if (menuId && menuId.startsWith("node:")) {
    return selectedBranchContext;
  }

  const path = findMenuPath(menuId);
  const branchItem = path && path.find((item) => branchMechanismIds[item.id]);
  return branchItem ? branchItem.id : null;
}

function getMenuPathLabels(menuId) {
  if (menuId && menuId.startsWith("node:")) {
    const mechanism = mechanismById.get(menuId.slice(5));
    return mechanism ? [...selectedNavigationPath, mechanism.name] : selectedNavigationPath;
  }

  const path = findMenuPath(menuId);
  return path && path.length ? path.map((item) => item.label) : [];
}

function renderMenuBreadcrumb() {
  const fallbackPath = activeView === "pfd" ? ["PFD Damage Mechanism"] : ["Failure Mode"];
  const path = selectedNavigationPath.length ? selectedNavigationPath : fallbackPath;

  menuBreadcrumb.innerHTML = "";
  path.forEach((label, index) => {
    if (index > 0) {
      const separator = document.createElement("span");
      separator.className = "menu-breadcrumb-separator";
      separator.textContent = ">";
      menuBreadcrumb.appendChild(separator);
    }

    const item = document.createElement("span");
    item.className = "menu-breadcrumb-item";
    item.textContent = label;
    menuBreadcrumb.appendChild(item);
  });
}

function getPrimaryBranchId(mechanism, preferActiveContext = true) {
  if (
    preferActiveContext &&
    selectedBranchContext &&
    branchMechanismIds[selectedBranchContext] &&
    branchMechanismIds[selectedBranchContext].includes(mechanism.id)
  ) {
    return selectedBranchContext;
  }

  const priority = [
    "cracking",
    "localized-thinning",
    "uniform-thinning",
    "metallurgical-degradation",
    "high-temperature-failure",
    "cui-graph"
  ];
  return priority.find((branchId) => branchMechanismIds[branchId].includes(mechanism.id)) || mechanism.category;
}

function getPrimaryBranchLabel(mechanism) {
  const branchId = getPrimaryBranchId(mechanism);
  return categoryLabels[branchId] || legacyCategoryLabels[mechanism.category] || "Unmapped";
}

function renderDashboard() {
  const categoryTotals = Object.fromEntries(
    Object.entries(branchMechanismIds).map(([branchId, ids]) => [branchId, ids.length])
  );
  const severityTotals = countBy(mechanisms, "severity");
  const maxCategoryCount = Math.max(1, ...Object.values(categoryTotals));

  totalMechanisms.textContent = mechanisms.length;
  highRiskMechanisms.textContent = severityTotals.high || 0;
  categoryCount.textContent = failureModeMenuSections.length;

  categoryBreakdown.innerHTML = "";
  Object.entries(categoryLabels).forEach(([key, label]) => {
    const count = categoryTotals[key] || 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span>${label}</span>
      <span class="bar-track"><span class="bar-fill" style="--bar-width: ${(count / maxCategoryCount) * 100}%"></span></span>
      <span class="bar-count">${count}</span>
    `;
    categoryBreakdown.appendChild(row);
  });

  const LOCATION_KEYWORDS = [
    { key: "heat exchanger", label: "Heat Exchanger" },
    { key: "piping",         label: "Piping" },
    { key: "vessel",         label: "Vessel / Drum" },
    { key: "heater",         label: "Fired Heater" },
    { key: "column",         label: "Column / Tower" },
    { key: "tank",           label: "Storage Tank" },
    { key: "pump",           label: "Pump" },
    { key: "cooler",         label: "Air Cooler" },
  ];

  const locationCounts = LOCATION_KEYWORDS.map(({ key, label }) => ({
    label,
    count: mechanisms.filter(m =>
      m.locations.some(loc => loc.toLowerCase().includes(key))
    ).length
  })).sort((a, b) => b.count - a.count);

  const maxLocCount = Math.max(1, locationCounts[0].count);
  locationBreakdown.innerHTML = "";
  locationCounts.forEach(({ label, count }) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span>${label}</span>
      <span class="bar-track"><span class="bar-fill" style="--bar-width: ${(count / maxLocCount) * 100}%"></span></span>
      <span class="bar-count">${count}</span>
    `;
    locationBreakdown.appendChild(row);
  });

  const MATERIAL_KEYWORDS = [
    { key: "carbon steel",              label: "Carbon Steel" },
    { key: "stainless steel",           label: "Stainless Steel" },
    { key: "low-alloy",                 label: "Low-Alloy Steel" },
    { key: "copper",                    label: "Copper Alloys" },
    { key: "nickel",                    label: "Nickel Alloys" },
    { key: "aluminum",                  label: "Aluminum" },
    { key: "duplex",                    label: "Duplex SS" },
    { key: "cast iron",                 label: "Cast Iron" },
  ];

  const materialCounts = MATERIAL_KEYWORDS.map(({ key, label }) => ({
    label,
    count: mechanisms.filter(m =>
      m.materials.some(mat => mat.toLowerCase().includes(key))
    ).length
  })).sort((a, b) => b.count - a.count);

  const maxMatCount = Math.max(1, materialCounts[0].count);
  materialBreakdown.innerHTML = "";
  materialCounts.forEach(({ label, count }) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span>${label}</span>
      <span class="bar-track"><span class="bar-fill" style="--bar-width: ${(count / maxMatCount) * 100}%"></span></span>
      <span class="bar-count">${count}</span>
    `;
    materialBreakdown.appendChild(row);
  });
}

function handleMenuSelection(menuId, pathLabels = null) {
  const item = findMenuItem(menuId);
  const nextNavigationPath = pathLabels || getMenuPathLabels(menuId);

  if (item && item.view === "pfd") {
    selectedNavigationPath = nextNavigationPath.length ? nextNavigationPath : ["PFD Damage Mechanism"];
    setActiveView("pfd", true);
    renderMenu();
    syncFilterButtons();
    return;
  }

  setActiveView("mechanisms", false);
  selectedCategory = menuId;
  selectedNavigationPath = nextNavigationPath.length ? nextNavigationPath : ["Failure Mode"];
  selectedBranchContext = getRootMenuId(menuId);
  const hasDropdown = Boolean(
    item && ((item.children && item.children.length) || (item.mechanismIds && item.mechanismIds.length))
  );

  if (hasDropdown) {
    if (expandedMenuIds.has(menuId) && selectedCategory === menuId) {
      expandedMenuIds.delete(menuId);
    } else {
      expandedMenuIds.add(menuId);
    }
  }

  const targetMechanismId = item
    ? item.mechanismId || (item.mechanismIds && item.mechanismIds[0])
    : null;

  renderMenu();
  syncFilterButtons();
  renderList();

  if (targetMechanismId) {
    selectMechanism(targetMechanismId, true, true);
    return;
  }
}

function createMenuButton(item, className, hasDropdown = false, pathLabels = null) {
  const button = document.createElement("button");
  button.className = hasDropdown ? `${className} has-dropdown` : className;
  button.type = "button";
  button.dataset.menuId = item.id;
  button.setAttribute("aria-expanded", hasDropdown ? String(expandedMenuIds.has(item.id)) : "false");

  const label = document.createElement("span");
  label.textContent = item.label;
  button.appendChild(label);

  if (hasDropdown) {
    const chevron = document.createElement("span");
    chevron.className = "menu-chevron";
    chevron.textContent = ">";
    button.appendChild(chevron);
  }

  button.addEventListener("click", () => handleMenuSelection(item.id, pathLabels));
  return button;
}

function buildMechanismLeaf(mechanismId, parentPath = []) {
  const mechanism = mechanismById.get(mechanismId);
  if (!mechanism) {
    return null;
  }

  const item = {
    id: `node:${mechanism.id}`,
    label: mechanism.name,
    mechanismId: mechanism.id,
    description: mechanism.description
  };
  return createMenuButton(item, "menu-leaf", false, [...parentPath, item].map((pathItem) => pathItem.label));
}

function renderMenuItems(items, depth = 0, parentPath = []) {
  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const itemPath = [...parentPath, item];
    const sectionEl = document.createElement("section");
    sectionEl.className = `menu-section menu-depth-${depth}`;
    const hasDropdown = Boolean(
      (item.children && item.children.length) || (item.mechanismIds && item.mechanismIds.length)
    );
    const buttonClass = depth === 0 ? "menu-parent" : "menu-relation";

    sectionEl.appendChild(createMenuButton(item, buttonClass, hasDropdown, itemPath.map((pathItem) => pathItem.label)));

    if (hasDropdown && expandedMenuIds.has(item.id)) {
      const children = document.createElement("div");
      children.className = "menu-children";

      if (item.children && item.children.length) {
        children.appendChild(renderMenuItems(item.children, depth + 1, itemPath));
      } else if (item.mechanismIds && item.mechanismIds.length) {
        item.mechanismIds.forEach((mechanismId) => {
          const leaf = buildMechanismLeaf(mechanismId, itemPath);
          if (leaf) {
            children.appendChild(leaf);
          }
        });
      }

      sectionEl.appendChild(children);
    }

    fragment.appendChild(sectionEl);
  });

  return fragment;
}

function renderMenu() {
  menuTree.innerHTML = "";
  menuTree.appendChild(renderMenuItems(menuSections));
  renderMenuBreadcrumb();
}

function syncFilterButtons() {
  categoryButtons.forEach((button) => {
    const category = button.dataset.category;
    button.classList.toggle(
      "is-active",
      category === selectedCategory || (category !== "all" && category === selectedBranchContext)
    );
  });
  severityButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.severity === selectedSeverity);
  });
  document.querySelectorAll("[data-menu-id]").forEach((button) => {
    const menuId = button.dataset.menuId;
    button.classList.toggle(
      "is-active",
      menuId === selectedCategory || (menuId === "pfd-menu" && activeView === "pfd")
    );
  });
}

function buildCard(mechanism) {
  const card = document.createElement("article");
  card.className = "mechanism-card";
  card.dataset.id = mechanism.id;
  const figures = getMechanismFigures(mechanism);

  const summary = document.createElement("button");
  summary.className = "card-summary";
  summary.type = "button";
  summary.setAttribute("aria-expanded", String(mechanism.id === selectedId));

  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.textContent = mechanism.name;
  const desc = document.createElement("p");
  desc.textContent = mechanism.description;
  body.appendChild(title);
  body.appendChild(desc);

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";
  const catTag = document.createElement("span");
  catTag.className = "tag";
  catTag.textContent = getPrimaryBranchLabel(mechanism);
  const sevTag = document.createElement("span");
  sevTag.className = `tag severity-${mechanism.severity}`;
  sevTag.textContent = `${mechanism.severity} risk`;
  tagRow.appendChild(catTag);
  tagRow.appendChild(sevTag);
  if (figures.length) {
    const figTag = document.createElement("span");
    figTag.className = "tag figure-tag";
    figTag.textContent = `${figures.length} figure${figures.length === 1 ? "" : "s"}`;
    tagRow.appendChild(figTag);
  }

  const expandHint = document.createElement("span");
  expandHint.className = "card-expand-icon";
  expandHint.textContent = "+";
  tagRow.appendChild(expandHint);

  summary.appendChild(body);
  summary.appendChild(tagRow);
  card.appendChild(summary);

  summary.addEventListener("click", () => {
    selectMechanism(mechanism.id);
  });

  if (mechanism.id === selectedId) {
    card.appendChild(buildExpandedDetail(mechanism));
  }

  return card;
}

function buildExpandedDetail(mechanism) {
  const detail = document.createElement("div");
  detail.className = "card-detail";

  const description = document.createElement("p");
  description.className = "card-detail-desc";
  description.textContent = mechanism.description;
  detail.appendChild(description);

  const detailGrid = document.createElement("div");
  detailGrid.className = "card-detail-grid";
  const sections = mechanism.detailSections || [
    { label: "Common Locations", items: mechanism.locations },
    { label: "Susceptible Materials", items: mechanism.materials },
    { label: "Inspection Focus", items: mechanism.inspection }
  ];
  sections.forEach((section) => {
    detailGrid.appendChild(buildDetailList(section.label, section.items));
  });
  detail.appendChild(detailGrid);

  const figures = getMechanismFigures(mechanism);
  if (figures.length) {
    detail.appendChild(buildFigureGallery(figures));
  }

  return detail;
}

function buildFigureGallery(figures) {
  const section = document.createElement("section");
  section.className = "figure-gallery-section";

  const title = document.createElement("h4");
  title.textContent = "Reference Figures";
  section.appendChild(title);

  const gallery = document.createElement("div");
  gallery.className = "figure-gallery";

  figures.forEach((figure) => {
    const item = document.createElement("figure");
    item.className = "figure-card";

    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = figure.src;
    img.alt = `${figure.source || "API RP 571"} Figure ${figure.figure}`;
    item.appendChild(img);

    const caption = document.createElement("figcaption");
    const label = document.createElement("span");
    label.className = "figure-label";
    if (figure.source === "Corrosion Atlas") {
      const phenomenonLabel = figure.phenomenon ? ` - ${figure.phenomenon}` : "";
      label.textContent = `${figure.source} - page ${figure.page}${phenomenonLabel}`;
    } else {
      label.textContent = `API 571 Figure ${figure.figure} - page ${figure.page}`;
    }
    const text = document.createElement("span");
    text.textContent = figure.caption;
    caption.appendChild(label);
    caption.appendChild(text);
    item.appendChild(caption);

    gallery.appendChild(item);
  });

  section.appendChild(gallery);
  return section;
}

function buildDetailList(label, items) {
  const section = document.createElement("section");
  section.className = "card-detail-section";

  const title = document.createElement("h4");
  title.textContent = label;
  section.appendChild(title);

  const list = document.createElement("ul");
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  section.appendChild(list);

  return section;
}

function getSelectedPfdPage() {
  return pfdPages.find((page) => page.id === selectedPfdId) || pfdPages[0];
}

function syncViewButtons() {
  viewButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === activeView);
  });
}

function setActiveView(view, shouldRender = true) {
  activeView = view === "pfd" ? "pfd" : "mechanisms";
  mechanismView.classList.toggle("hidden", activeView !== "mechanisms");
  pfdView.classList.toggle("hidden", activeView !== "pfd");
  syncViewButtons();

  if (!shouldRender) {
    return;
  }

  if (activeView === "pfd") {
    renderPfd();
  } else {
    renderList();
  }
}

function renderPfdList(selectedPage) {
  pfdList.innerHTML = "";

  pfdPages.forEach((page) => {
    const button = document.createElement("button");
    button.className = "pfd-nav-item";
    button.type = "button";
    button.classList.toggle("is-active", page.id === selectedPage.id);

    const title = document.createElement("span");
    title.className = "pfd-nav-title";
    title.textContent = page.title;

    const meta = document.createElement("span");
    meta.className = "pfd-nav-meta";
    meta.textContent = `Figure ${page.figure} / page ${page.page} / ${page.keys.length} keys`;

    button.appendChild(title);
    button.appendChild(meta);
    button.addEventListener("click", () => {
      selectedPfdId = page.id;
      selectedPfdKeyCode = null;
      renderPfd();
    });

    pfdList.appendChild(button);
  });
}

function buildPfdKeyButton(code) {
  const key = pfdKeyCatalog[code];
  const button = document.createElement("button");
  button.className = "pfd-key-button";
  button.type = "button";
  button.classList.toggle("is-active", selectedPfdKeyCode === code);
  button.classList.toggle("is-unmapped", !key || !key.mechanismId);

  const number = document.createElement("span");
  number.className = "pfd-key-number";
  number.textContent = code.toUpperCase();

  const label = document.createElement("span");
  label.className = "pfd-key-label";
  label.textContent = key ? key.label : `Unmapped key ${code}`;

  const status = document.createElement("span");
  status.className = "pfd-key-status";
  status.textContent = key && key.mechanismId ? "Open card" : "Future";

  button.appendChild(number);
  button.appendChild(label);
  button.appendChild(status);
  button.addEventListener("click", () => selectPfdKey(code));
  button.addEventListener("mouseenter", () => highlightPfdCode(code, true));
  button.addEventListener("mouseleave", () => highlightPfdCode(code, false));

  return button;
}

function selectPfdKey(code) {
  if (selectedPfdKeyCode === code) {
    selectedPfdKeyCode = null;
    selectedId = null;
    renderList();
    renderPfd();
    return;
  }

  selectedPfdKeyCode = code;
  const key = pfdKeyCatalog[code];

  if (key && key.mechanismId && mechanismById.has(key.mechanismId)) {
    selectedId = key.mechanismId;
    selectedCategory = "all";
    selectedSeverity = "all";
    selectedBranchContext = null;
    searchInput.value = "";
    renderMenu();
    syncFilterButtons();
    renderList();
  }

  renderPfd();
  requestAnimationFrame(() => {
    pfdLinkedDetail.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderPfd() {
  const page = getSelectedPfdPage();
  const selectedKey = selectedPfdKeyCode ? pfdKeyCatalog[selectedPfdKeyCode] : null;

  pfdCounter.textContent = `${pfdPages.length} PFD`;
  renderPfdList(page);

  pfdSelectedTitle.textContent = page.title;
  pfdKeyCount.textContent = `${page.keys.length} keys`;
  pfdImage.src = page.image;
  pfdImage.alt = `Figure ${page.figure} - ${page.title}`;
  pfdCaption.textContent = `API RP 571 Figure ${page.figure} - ${page.title}, PDF page ${page.page}.`;

  pfdKeyList.innerHTML = "";
  page.keys.forEach((code) => {
    pfdKeyList.appendChild(buildPfdKeyButton(code));
  });

  renderPfdHotspots(page);
  renderPfdLinkedDetail(selectedKey);
}

function renderPfdHotspots(page) {
  pfdHotspots.innerHTML = "";

  const hasHotspots = page.hotspots && page.hotspots.length;
  const hasLegendRows = page.legendRows && page.legendRows.length;
  if (!hasHotspots && !hasLegendRows) {
    pfdHotspots.classList.add("is-empty");
    return;
  }

  pfdHotspots.classList.remove("is-empty");
  const width = page.hotspotSize ? page.hotspotSize.width : 100;
  const height = page.hotspotSize ? page.hotspotSize.height : 100;
  const legendOffsetY = Object.prototype.hasOwnProperty.call(page, "legendOffsetY")
    ? page.legendOffsetY
    : 0;

  if (hasLegendRows) {
    page.legendRows.forEach((row) => {
      const highlight = document.createElement("div");
      highlight.className = "pfd-legend-highlight";
      highlight.dataset.code = row.code;
      highlight.style.left = `${(row.x / width) * 100}%`;
      highlight.style.top = `${((row.y + legendOffsetY) / height) * 100}%`;
      highlight.style.width = `${(row.width / width) * 100}%`;
      highlight.style.height = `${(row.height / height) * 100}%`;
      highlight.setAttribute("aria-hidden", "true");
      highlight.classList.toggle("is-active", selectedPfdKeyCode === row.code);
      pfdHotspots.appendChild(highlight);
    });
  }

  if (!hasHotspots) {
    return;
  }

  page.hotspots.forEach((hotspot, index) => {
    const key = pfdKeyCatalog[hotspot.code];
    const button = document.createElement("button");
    button.className = "pfd-hotspot";
    button.type = "button";
    button.dataset.code = hotspot.code;
    button.style.left = `${(hotspot.x / width) * 100}%`;
    button.style.top = `${(hotspot.y / height) * 100}%`;
    button.classList.toggle("is-active", selectedPfdKeyCode === hotspot.code);
    button.setAttribute(
      "aria-label",
      `PFD callout ${hotspot.code}: ${key ? key.label : "unmapped key"}`
    );
    button.title = key ? `${hotspot.code} - ${key.label}` : `Key ${hotspot.code}`;
    button.textContent = hotspot.code.toUpperCase();
    button.addEventListener("click", () => selectPfdKey(hotspot.code));
    button.addEventListener("mouseenter", () => highlightPfdCode(hotspot.code, true));
    button.addEventListener("mouseleave", () => highlightPfdCode(hotspot.code, false));
    button.style.setProperty("--hotspot-index", index);
    pfdHotspots.appendChild(button);
  });
}

function highlightPfdCode(code, active) {
  pfdHotspots
    .querySelectorAll(`[data-code="${code}"]`)
    .forEach((button) => button.classList.toggle("is-related", active));
}

function renderPfdLinkedDetail(key) {
  pfdLinkedDetail.innerHTML = "";

  if (!key) {
    const empty = document.createElement("div");
    empty.className = "pfd-linked-empty";
    empty.innerHTML = `
      <h3>Pilih key damage mechanism</h3>
      <p>Key yang dipilih akan membuka card detail mekanisme di area ini.</p>
    `;
    pfdLinkedDetail.appendChild(empty);
    return;
  }

  if (!key.mechanismId || !mechanismById.has(key.mechanismId)) {
    const placeholder = document.createElement("div");
    placeholder.className = "pfd-linked-empty pfd-linked-warning";
    placeholder.innerHTML = `
      <h3>${key.label}</h3>
      <p>${key.note || "Key ini belum memiliki card detail di library mekanisme."}</p>
    `;
    pfdLinkedDetail.appendChild(placeholder);
    return;
  }

  const mechanism = mechanismById.get(key.mechanismId);
  const head = document.createElement("div");
  head.className = "pfd-linked-head";

  const text = document.createElement("div");
  const label = document.createElement("span");
  label.className = "dash-panel-label";
  label.textContent = "Linked Detail Card";
  const title = document.createElement("h3");
  title.textContent = key.label;
  text.appendChild(label);
  text.appendChild(title);

  const openButton = document.createElement("button");
  openButton.className = "pfd-open-explorer";
  openButton.type = "button";
  openButton.textContent = "Buka di Explorer";
  openButton.addEventListener("click", () => {
    setActiveView("mechanisms");
    scrollToSelectedMechanism();
  });

  head.appendChild(text);
  head.appendChild(openButton);
  pfdLinkedDetail.appendChild(head);
  pfdLinkedDetail.appendChild(buildPfdMechanismDetailCard(mechanism));
}

function buildPfdMechanismDetailCard(mechanism) {
  const card = document.createElement("article");
  card.className = "mechanism-card is-selected pfd-linked-card";
  card.dataset.id = mechanism.id;

  const summary = document.createElement("div");
  summary.className = "pfd-linked-summary";

  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.textContent = mechanism.name;
  const desc = document.createElement("p");
  desc.textContent = mechanism.description;
  body.appendChild(title);
  body.appendChild(desc);

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";
  const catTag = document.createElement("span");
  catTag.className = "tag";
  catTag.textContent = getPrimaryBranchLabel(mechanism);
  const sevTag = document.createElement("span");
  sevTag.className = `tag severity-${mechanism.severity}`;
  sevTag.textContent = `${mechanism.severity} risk`;
  tagRow.appendChild(catTag);
  tagRow.appendChild(sevTag);

  summary.appendChild(body);
  summary.appendChild(tagRow);
  card.appendChild(summary);
  card.appendChild(buildExpandedDetail(mechanism));

  return card;
}

function scrollToSelectedMechanism(block = "start") {
  if (!selectedId) {
    return;
  }

  requestAnimationFrame(() => {
    const card = listEl.querySelector(`[data-id="${selectedId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block, inline: "nearest" });
    }
  });
}

function selectMechanism(id, forceOpen = false, shouldScroll = false) {
  selectedId = !forceOpen && selectedId === id ? null : id;
  renderList();
  if (shouldScroll && selectedId) {
    scrollToSelectedMechanism("start");
  }
}

function renderMenuContext() {
  const item = findMenuItem(selectedCategory);
  const branchLabel = selectedBranchContext ? categoryLabels[selectedBranchContext] : null;

  if (selectedCategory === "all" || !item) {
    listTitle.textContent = "Mechanisms";
    menuDescription.textContent = "Semua node ditampilkan. Pilih kategori atau relasi di sidebar untuk melihat failure mode yang lebih spesifik.";
    return;
  }

  listTitle.textContent = item.label;
  menuDescription.textContent = item.description || (branchLabel ? `Bagian dari ${branchLabel}.` : "");
}

function renderList() {
  const filtered = getFilteredMechanisms();
  listEl.innerHTML = "";

  renderMenuContext();
  visibleMechanisms.textContent = filtered.length;
  resultSummary.textContent = filtered.length === 1 ? "1 node ditemukan" : `${filtered.length} node ditemukan`;

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Tidak ada node yang cocok dengan filter saat ini.";
    listEl.appendChild(empty);
    return;
  }

  if (!filtered.some((mechanism) => mechanism.id === selectedId)) {
    selectedId = null;
  }

  filtered.forEach((mechanism) => {
    const card = buildCard(mechanism);
    if (mechanism.id === selectedId) card.classList.add("is-selected");
    listEl.appendChild(card);
  });
}

function renderBullets(target, items) {
  target.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    target.appendChild(li);
  });
}

function renderDetail() {
  if (!selectedId) {
    return;
  }

  const mechanism = mechanisms.find((item) => item.id === selectedId) || mechanisms[0];

  detailCategory.textContent = getPrimaryBranchLabel(mechanism);
  detailTitle.textContent = mechanism.name;
  detailSeverity.textContent = `${mechanism.severity} risk`;
  detailSeverity.className = `severity-${mechanism.severity}`;
  detailDescription.textContent = mechanism.description;
  renderBullets(detailLocations, mechanism.locations);
  renderBullets(detailMaterials, mechanism.materials);
  renderBullets(detailInspection, mechanism.inspection);
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedNavigationPath =
      button.dataset.view === "pfd" ? ["PFD Damage Mechanism"] : getMenuPathLabels(selectedCategory);
    setActiveView(button.dataset.view);
    renderMenu();
    syncFilterButtons();
  });
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveView("mechanisms", false);
    selectedCategory = button.dataset.category;
    selectedBranchContext = selectedCategory === "all" ? null : selectedCategory;
    const selectedPath = findMenuPath(selectedCategory);
    if (selectedPath) {
      selectedPath.forEach((item) => expandedMenuIds.add(item.id));
      selectedNavigationPath = selectedPath.map((item) => item.label);
    } else if (selectedBranchContext) {
      expandedMenuIds.add("failure-mode");
      expandedMenuIds.add(selectedBranchContext);
      selectedNavigationPath = getMenuPathLabels(selectedBranchContext);
    } else {
      selectedNavigationPath = ["Failure Mode"];
    }
    renderMenu();
    syncFilterButtons();
    renderList();
  });
});

severityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedSeverity = button.dataset.severity;
    syncFilterButtons();
    renderList();
  });
});

searchInput.addEventListener("input", () => {
  renderList();
});

renderMenu();
renderDashboard();
renderPfd();
syncFilterButtons();
syncViewButtons();
renderList();

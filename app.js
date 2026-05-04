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

const menuSections = [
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
const categoryButtons = [...document.querySelectorAll("[data-category]")];
const severityButtons = [...document.querySelectorAll("[data-severity]")];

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
let expandedMenuIds = new Set();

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
  return path && path[0] ? path[0].id : null;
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
  categoryCount.textContent = menuSections.length;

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

function handleMenuSelection(menuId) {
  selectedCategory = menuId;
  const item = findMenuItem(menuId);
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
    selectMechanism(targetMechanismId, true);
    return;
  }
}

function createMenuButton(item, className, hasDropdown = false) {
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

  button.addEventListener("click", () => handleMenuSelection(item.id));
  return button;
}

function buildMechanismLeaf(mechanismId) {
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
  return createMenuButton(item, "menu-leaf");
}

function renderMenuItems(items, depth = 0) {
  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = `menu-section menu-depth-${depth}`;
    const hasDropdown = Boolean(
      (item.children && item.children.length) || (item.mechanismIds && item.mechanismIds.length)
    );
    const buttonClass = depth === 0 ? "menu-parent" : "menu-relation";

    sectionEl.appendChild(createMenuButton(item, buttonClass, hasDropdown));

    if (hasDropdown && expandedMenuIds.has(item.id)) {
      const children = document.createElement("div");
      children.className = "menu-children";

      if (item.children && item.children.length) {
        children.appendChild(renderMenuItems(item.children, depth + 1));
      } else if (item.mechanismIds && item.mechanismIds.length) {
        item.mechanismIds.forEach((mechanismId) => {
          const leaf = buildMechanismLeaf(mechanismId);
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
    button.classList.toggle("is-active", button.dataset.menuId === selectedCategory);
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

function selectMechanism(id, forceOpen = false) {
  selectedId = !forceOpen && selectedId === id ? null : id;
  renderList();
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

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    selectedBranchContext = selectedCategory === "all" ? null : selectedCategory;
    if (selectedBranchContext) {
      expandedMenuIds.add(selectedBranchContext);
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
syncFilterButtons();
renderList();

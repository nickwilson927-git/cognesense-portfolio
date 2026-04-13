import { useState, useEffect } from "react";

// ─── BRAND COLORS & METADATA ─────────────────────────────────────────────────
const BRANDS = {
  lj: { name: "L&J Technologies", color: "#000000", abbr: "L&J" },
  sj: { name: "Shand & Jurs Co.", color: "#000000", abbr: "S&J" },
  varec: { name: "Varec", color: "#000000", abbr: "Varec" },
  sonitus: { name: "Sonitus Systems", color: "#000000", abbr: "Sonitus" },
  biogas: { name: "S&J Biogas", color: "#000000", abbr: "Biogas" },
  cognesense: { name: "Cognesense", color: "#000000", abbr: "CGS" },
};

// ─── PRODUCT DATABASE ─────────────────────────────────────────────────────────
// ─── PRODUCT DATABASE ─────────────────────────────────────────────────────────
const PRODUCTS = {
  // MEASURE — Level Gauges
  mcg1500sfi: {
    name: "MCG 1500SFI Servo Gauge",
    brand: "lj",
    description: "Servo gauge with interface and BS&W measurement — the gold standard for custody transfer with multiphase detection.",
    link: "#",
    showConfig: false,
    tags: ["Servo", "Custody Transfer", "BS&W", "Interface"],
  },
  evo1610: {
    name: "evo 1610 Radar",
    brand: "lj",
    description: "OIML-certified high-accuracy radar level gauge for custody transfer and high-value inventory management.",
    link: "#",
    showConfig: true,
    tags: ["Radar", "OIML", "Custody Transfer"],
  },
  mcg1600sfi: {
    name: "MCG 1600SFI Radar",
    brand: "lj",
    description: "High-accuracy guided wave radar for custody transfer without OIML requirements.",
    link: "#",
    showConfig: true,
    tags: ["Radar", "Custody Transfer"],
  },
  magLevel: {
    name: "Magnetostrictive Level Gauges",
    brand: "lj",
    description: "Ideal for underground storage tank monitoring — precise, reliable, and corrosion-resistant.",
    link: "#",
    showConfig: false,
    tags: ["Magnetostrictive", "Underground"],
  },
  evo2600: {
    name: "evo 2600 Non-contact Radar",
    brand: "lj",
    description: "Non-contact radar for above-ground tanks — no nozzle penetration required, suitable for most liquids.",
    link: "#",
    showConfig: true,
    tags: ["Radar", "Non-contact", "Above Ground"],
  },
  capAnalog: {
    name: "Cap-Analog Capacitance Probes",
    brand: "lj",
    description: "Capacitance-based continuous level measurement for viscous, coating-prone, or sticky products.",
    link: "#",
    showConfig: true,
    tags: ["Capacitance", "Viscous", "Contact"],
  },
  assurance: {
    name: "Cognesense Assurance Package",
    brand: "cognesense",
    description: "Dual independent level verification — inventory accuracy, power-loss protection, and full auditability. Float + tape paired with a secondary sensor.",
    link: "#",
    showConfig: false,
    tags: ["Dual Verification", "Assurance", "Audit"],
  },
  varec2500: {
    name: "Varec 2500 Float & Tape",
    brand: "varec",
    description: "Proven mechanical float-and-tape gauge for standard above-ground tank level measurement.",
    link: "#",
    showConfig: false,
    tags: ["Float & Tape", "Mechanical", "ATG"],
  },
  // MEASURE — Limit Switches
  mcg1900: {
    name: "MCG 1900 Level Alarm Probe",
    brand: "lj",
    description: "Wired safety-critical level alarm probe — designed for overfill prevention and shutdown applications.",
    link: "#",
    showConfig: false,
    tags: ["Alarm", "Safety", "Wired", "Overfill"],
  },
  mcg1095: {
    name: "MCG 1095 Wireless Level Alarm Probe",
    brand: "lj",
    description: "Wireless safety alarm probe for locations where cabling is impractical — battery-powered, certified for hazardous areas.",
    link: "#",
    showConfig: false,
    tags: ["Alarm", "Safety", "Wireless", "Overfill"],
  },
  omnitrolChamber: {
    name: "Omnitrol Chamber Mount Series",
    brand: "lj",
    description: "Side-of-tank chamber-mounted level switches — suited for process isolation and float-based switching.",
    link: "#",
    showConfig: false,
    tags: ["Chamber Mount", "Switch", "Side-entry"],
  },
  captrol500: {
    name: "Captrol 500 Series",
    brand: "lj",
    description: "RF capacitance probe switch for liquids, bulk solids, and challenging materials — handles foam, buildup, and coating.",
    link: "#",
    showConfig: true,
    tags: ["Capacitance", "Switch", "Solids", "Foam"],
  },
  microwave320: {
    name: "Microwave 320",
    brand: "lj",
    description: "Non-contact microwave presence detection for harsh, abrasive, high-temperature, or chemically aggressive environments.",
    link: "#",
    showConfig: false,
    tags: ["Microwave", "Non-contact", "Harsh Duty"],
  },
  omnitrolTop: {
    name: "Omnitrol Top-Mount Level Switches",
    brand: "lj",
    description: "Mechanical top-mounted level control switches — reliable and simple for standard liquid service.",
    link: "#",
    showConfig: false,
    tags: ["Mechanical", "Top Mount", "Switch"],
  },
  sonac110: {
    name: "Sonac 110 Ultrasonic Switch",
    brand: "lj",
    description: "Tuning fork vibrating rod switch for liquid detection — no moving parts, low maintenance.",
    link: "#",
    showConfig: false,
    tags: ["Ultrasonic", "Vibrating Fork", "Liquid"],
  },
  sonac220: {
    name: "Sonac 220 Ultrasonic Switch",
    brand: "lj",
    description: "Ultrasonic level switch for bulk solids and non-abrasive granules — non-contact gap switching.",
    link: "#",
    showConfig: false,
    tags: ["Ultrasonic", "Solids", "Non-contact"],
  },
  // MEASURE — Temperature
  tempProbe: {
    name: "Temperature Probes & Sensors",
    brand: "lj",
    description: "Multi-spot averaging temperature sensors for storage tanks — compatible with RTU and ATG systems.",
    link: "#",
    showConfig: false,
    tags: ["Temperature", "Multi-spot", "RTD"],
  },
  // MEASURE — Environmental (Sonitus)
  em2030: {
    name: "EM2030 Outdoor Sound Level Monitor",
    brand: "sonitus",
    description: "Outdoor environmental noise monitor for boundary and community noise compliance.",
    link: "#",
    showConfig: false,
    tags: ["Noise", "Outdoor", "Boundary", "Environmental"],
  },
  as180: {
    name: "AS180 SoniSens Indoor Monitor",
    brand: "sonitus",
    description: "Indoor occupational noise monitor for workplace safety and noise exposure compliance.",
    link: "#",
    showConfig: false,
    tags: ["Noise", "Indoor", "Occupational", "Environmental"],
  },
  dm30: {
    name: "DM30 DustSens Particulate Monitor",
    brand: "sonitus",
    description: "Real-time particulate matter monitor (PM2.5, PM10) for dust and air quality compliance.",
    link: "#",
    showConfig: false,
    tags: ["Dust", "PM2.5", "PM10", "Environmental"],
  },
  dm30n: {
    name: "DM30N SiteSens — Noise & Dust",
    brand: "sonitus",
    description: "Combined noise and dust monitor for comprehensive site environmental monitoring.",
    link: "#",
    showConfig: false,
    tags: ["Noise", "Dust", "Combined", "Environmental"],
  },
  vibrationMonitor: {
    name: "Vibration Monitoring",
    brand: "sonitus",
    description: "Ground and structural vibration monitoring for blast, construction, and seismic compliance.",
    link: "#",
    showConfig: false,
    tags: ["Vibration", "Blast", "Structural", "Environmental"],
  },
  // MONITOR
  hmi: {
    name: "HMI / Touch Panel",
    brand: "lj",
    description: "Panel visualization and operator interface — local data display without field data collection. Includes FuelsManager-in-a-box options.",
    link: "#",
    showConfig: false,
    tags: ["HMI", "Touch Panel", "Visualization"],
  },
  rtuLocalHmi: {
    name: "RTU + Local HMI",
    brand: "lj",
    description: "Remote Terminal Unit paired with a local HMI for on-site data collection and display — no remote communication.",
    link: "#",
    showConfig: true,
    tags: ["RTU", "HMI", "Local", "Data Collection"],
  },
  rtuComms: {
    name: "RTU + HMI + Communications",
    brand: "lj",
    description: "Full remote data collection with HMI and communication infrastructure for centralized visibility.",
    link: "#",
    showConfig: true,
    tags: ["RTU", "HMI", "Remote", "Communications"],
  },
  custodyTransfer: {
    name: "Custody Transfer Solution",
    brand: "cognesense",
    description: "Certified custody transfer measurement package — high-accuracy gauging, OIML-compliant, fully auditable.",
    link: "#",
    showConfig: false,
    tags: ["Custody Transfer", "OIML", "Audit"],
  },
  miniRtu: {
    name: "9810 miniRTU",
    brand: "lj",
    description: "Compact Tank Monitoring RTU — purpose-built for 1–32 tank monitoring without active control requirements.",
    link: "#",
    showConfig: true,
    tags: ["RTU", "Compact", "1-32 Tanks", "Monitoring"],
  },
  rtu8810: {
    name: "8810 RTU",
    brand: "lj",
    description: "Control-capable RTU for pump, valve, and alarm management at attended manned sites.",
    link: "#",
    showConfig: true,
    tags: ["RTU", "Control", "8810", "Manned"],
  },
  rtu8810fuels: {
    name: "8810 RTU + FuelsManager HMI",
    brand: "varec",
    description: "Control-capable RTU with FuelsManager HMI — designed for remote, unmanned terminal and pipeline operations.",
    link: "#",
    showConfig: true,
    tags: ["RTU", "FuelsManager", "Remote", "Unmanned"],
  },
  fuelsManager: {
    name: "FuelsManager® Software",
    brand: "varec",
    description: "Industry-leading inventory management software for terminals, tank farms, and fuel storage — real-time visibility, compliance, and reporting.",
    link: "#",
    showConfig: false,
    tags: ["FuelsManager", "Software", "Inventory", "Terminal"],
  },
  leakDetection: {
    name: "Leak Detection",
    brand: "varec",
    description: "Tank and pipeline leak detection solutions for compliance with EPA and local regulatory requirements.",
    link: "#",
    showConfig: false,
    tags: ["Leak Detection", "EPA", "Compliance"],
  },
  sonitusCloud: {
    name: "Sonitus Cloud Platform",
    brand: "sonitus",
    description: "Cloud-based environmental compliance monitoring platform — aggregate, visualise, and report noise, dust, and vibration data.",
    link: "#",
    showConfig: false,
    tags: ["Cloud", "Environmental", "Compliance", "Reporting"],
  },
  // PROTECT — Venting
  pressureVent: {
    name: "Pressure Vents",
    brand: "sj",
    description: "Conservation pressure vents for atmospheric storage tanks — prevent over-pressurization and reduce emissions.",
    link: "#",
    showConfig: false,
    tags: ["Pressure", "Vent", "Conservation"],
  },
  vacuumVent: {
    name: "Vacuum Vents",
    brand: "sj",
    description: "Vacuum relief vents to prevent tank collapse during drawdown or temperature changes.",
    link: "#",
    showConfig: false,
    tags: ["Vacuum", "Vent", "Relief"],
  },
  pvVent: {
    name: "Pressure & Vacuum Combination Vents",
    brand: "sj",
    description: "Dual-function P&V vents providing both pressure and vacuum protection in a single unit.",
    link: "#",
    showConfig: false,
    tags: ["P&V", "Combination", "Vent"],
  },
  emergencyVent: {
    name: "Emergency Vents",
    brand: "sj",
    description: "High-capacity emergency relief vents for fire scenarios and sudden overpressure events.",
    link: "#",
    showConfig: false,
    tags: ["Emergency", "Vent", "Fire", "API 2000"],
  },
  freeVent: {
    name: "Free Vents",
    brand: "sj",
    description: "Open free vents for non-volatile products where conservation is not required.",
    link: "#",
    showConfig: false,
    tags: ["Free Vent", "Non-volatile"],
  },
  frpVent: {
    name: "FRP Vents & Hatches",
    brand: "sj",
    description: "Fiberglass-reinforced plastic vents and hatches for corrosive chemical or wastewater tank applications.",
    link: "#",
    showConfig: false,
    tags: ["FRP", "Fiberglass", "Corrosive", "Chemical"],
  },
  flameArrestor: {
    name: "Flame, Deflagration & Detonation Arrestors",
    brand: "sj",
    description: "Inline and end-of-line flame arrestors to prevent flame propagation in piping and vent systems — deflagration and detonation rated.",
    link: "#",
    showConfig: false,
    tags: ["Flame Arrestor", "Deflagration", "Detonation", "Safety"],
  },
  internalSafetyValve: {
    name: "Internal Safety Valves",
    brand: "sj",
    description: "Emergency internal safety valves for storage tanks — prevent uncontrolled liquid release during fire or seismic events.",
    link: "#",
    showConfig: false,
    tags: ["Safety Valve", "Emergency", "Internal", "Fire"],
  },
  pilotValve: {
    name: "Pilot Operated Relief Valves",
    brand: "sj",
    description: "Pilot-operated valves for precise pressure control and tighter set-point accuracy on larger tanks.",
    link: "#",
    showConfig: false,
    tags: ["Pilot Operated", "Relief Valve", "Pressure Control"],
  },
  waterDrainValve: {
    name: "Water Drain Valves",
    brand: "sj",
    description: "Automatic or manual water draw-off valves for removing free water from the bottom of storage tanks.",
    link: "#",
    showConfig: false,
    tags: ["Water Drain", "Bottom Drain", "Free Water"],
  },
  blanketingValve: {
    name: "Tank Blanketing & Vapor Recovery",
    brand: "sj",
    description: "Nitrogen blanketing regulators and vapor recovery systems to protect product quality and reduce emissions.",
    link: "#",
    showConfig: false,
    tags: ["Blanketing", "Nitrogen", "Vapor Recovery", "Emissions"],
  },
  // PROTECT — Biogas
  digestorGas: {
    name: "Digester Gas Stream Equipment",
    brand: "biogas",
    description: "Equipment for controlling, measuring, and managing biogas streams from anaerobic digesters.",
    link: "#",
    showConfig: false,
    tags: ["Digester", "Gas Stream", "Biogas", "Control"],
  },
  wasteGasBurner: {
    name: "Waste Gas Burners & Flares",
    brand: "biogas",
    description: "Waste gas combustion and flaring systems for safe disposal of excess biogas.",
    link: "#",
    showConfig: false,
    tags: ["Flare", "Waste Gas", "Combustion", "Biogas"],
  },
  digestorCover: {
    name: "Digester Cover Equipment",
    brand: "biogas",
    description: "Flexible and fixed digester cover systems for gas collection and containment.",
    link: "#",
    showConfig: false,
    tags: ["Digester Cover", "Gas Collection", "Biogas"],
  },
  biogasPLC: {
    name: "Biogas T-Series Touch Panel",
    brand: "biogas",
    description: "Touch-screen control panels and PLCs designed specifically for biogas and digester plant automation.",
    link: "#",
    showConfig: false,
    tags: ["PLC", "Biogas", "Control Panel", "HMI"],
  },
};

// ─── DECISION TREES ───────────────────────────────────────────────────────────

const MEASURE_TREE = {
  q: "What are you trying to measure?",
  opts: [
    {
      label: "Continuous Level (how full is the tank?)",
      hint: "Level gauges, radar, servo, magnetostrictive",
      next: {
        q: "Do you need high-accuracy measurement for custody transfer or billing purposes?",
        opts: [
          {
            label: "Yes — custody transfer / billing accuracy",
            hint: "< 1mm accuracy, OIML, API certified",
            next: {
              q: "Do you require interface layer or BS&W (basic sediment & water) measurement?",
              opts: [
                { label: "Yes — interface or BS&W needed", product: "mcg1500sfi" },
                {
                  label: "No — level only",
                  next: {
                    q: "Do you require OIML certification for the gauge?",
                    opts: [
                      { label: "Yes — OIML certified", product: "evo1610" },
                      { label: "No — high accuracy without OIML", product: "mcg1600sfi" },
                    ],
                  },
                },
              ],
            },
          },
          {
            label: "No — operational / inventory accuracy is sufficient",
            next: {
              q: "Is this an above-ground or underground storage tank?",
              opts: [
                { label: "Underground storage tank (UST)", product: "magLevel" },
                {
                  label: "Above-ground storage tank (AST)",
                  next: {
                    q: "Do you prefer non-contact measurement, or is a probe/sensor in contact with the product acceptable?",
                    opts: [
                      { label: "Non-contact preferred", product: "evo2600" },
                      {
                        label: "Contact with product is fine",
                        next: {
                          q: "Is the product viscous, sticky, or prone to build-up on the sensor?",
                          opts: [
                            { label: "Yes — viscous or builds up", product: "capAnalog" },
                            {
                              label: "No — clean product",
                              next: {
                                q: "Would dual, independent level verification add value for inventory accuracy, audit confidence, or redundancy during power loss?",
                                opts: [
                                  { label: "Yes — dual verification", product: "assurance" },
                                  { label: "No — single measurement is fine", product: "varec2500" },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Point Level / Limit Switches (detect a specific level point)",
      hint: "High-high alarms, overfill, pump cut-off, switch triggers",
      next: {
        q: "What material are you detecting?",
        opts: [
          {
            label: "Liquids (water, oil, chemicals, fuel)",
            next: {
              q: "Is this application safety-critical (overfill alarm, shutdown, high-high) or operational switching?",
              opts: [
                {
                  label: "Safety-critical alarm / shutdown",
                  next: {
                    q: "Is running wiring to the switch location practical?",
                    opts: [
                      { label: "Yes — wired installation is feasible", product: "mcg1900" },
                      { label: "No — wireless is needed", product: "mcg1095" },
                    ],
                  },
                },
                {
                  label: "Operational switch (pump control, valve trigger, fill alarm)",
                  next: {
                    q: "Does the installation require a chamber-mount on the side of the tank?",
                    opts: [
                      { label: "Yes — side-of-tank chamber mount", product: "omnitrolChamber" },
                      {
                        label: "No — top-mount or inline",
                        next: {
                          q: "Can the sensor be in direct contact with the liquid?",
                          opts: [
                            {
                              label: "Yes — contact OK",
                              next: {
                                q: "Is the liquid at high temperature (above ~160°C) at the switch point?",
                                opts: [
                                  {
                                    label: "Yes — high temperature",
                                    next: {
                                      q: "Is the liquid non-abrasive and relatively chemically inert?",
                                      opts: [
                                        { label: "Yes — clean, non-abrasive", product: "captrol500" },
                                        { label: "No — abrasive or chemically aggressive", product: "microwave320" },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — standard temperature",
                                    next: {
                                      q: "Is the product prone to foam, coating the sensor, or buildup?",
                                      opts: [
                                        { label: "Yes — foam or buildup", product: "captrol500" },
                                        {
                                          label: "No — clean service",
                                          next: {
                                            q: "Do you prefer a mechanical float switch or an electronic (solid-state) switch?",
                                            opts: [
                                              { label: "Mechanical float switch", product: "omnitrolTop" },
                                              { label: "Electronic / solid-state", product: "sonac110" },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            { label: "No — non-contact only", product: "microwave320" },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            label: "Bulk solids or granules",
            next: {
              q: "Can the sensor be in contact with the solid material?",
              opts: [
                { label: "Yes — contact is acceptable", product: "captrol500" },
                {
                  label: "No — non-contact required",
                  next: {
                    q: "Is the material abrasive, erosive, or high temperature?",
                    opts: [
                      { label: "Yes — harsh material", product: "microwave320" },
                      { label: "No — standard bulk solid", product: "sonac220" },
                    ],
                  },
                },
              ],
            },
          },
          {
            label: "Object detection / path blockage",
            next: {
              q: "Is this a harsh environment (dusty, hot, aggressive vapors, outdoor exposure)?",
              opts: [
                { label: "Yes — harsh environment", product: "microwave320" },
                { label: "No — standard indoor/enclosed", product: "sonac220" },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Temperature",
      product: "tempProbe",
    },
    {
      label: "Environmental — Noise, Dust, Vibration",
      hint: "Boundary noise, occupational noise, particulate matter, blast vibration",
      next: {
        q: "What type of environmental parameter do you need to measure?",
        opts: [
          { label: "Outdoor noise / boundary noise", product: "em2030" },
          { label: "Indoor noise / occupational noise", product: "as180" },
          { label: "Dust / particulate matter (PM2.5, PM10)", product: "dm30" },
          { label: "Combined noise and dust monitoring", product: "dm30n" },
          { label: "Vibration (blast, ground, structural)", product: "vibrationMonitor" },
        ],
      },
    },
  ],
};

const MONITOR_TREE = {
  q: "What are you trying to accomplish?",
  opts: [
    {
      label: "View data locally on-site only",
      next: {
        q: "Do you need to collect data from field instruments, or just display data that already exists?",
        opts: [
          { label: "Just display data — no field data collection", product: "hmi" },
          {
            label: "I need to collect data from field devices",
            next: {
              q: "Is remote access or communication outside the site required?",
              opts: [
                { label: "No — strictly local", product: "rtuLocalHmi" },
                { label: "Yes — remote access needed", product: "rtuComms" },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Monitor tank levels and inventory",
      next: {
        q: "What level of measurement accuracy is required?",
        opts: [
          { label: "Custody transfer / billing accuracy (certified, auditable)", product: "custodyTransfer" },
          {
            label: "Operational inventory monitoring",
            next: {
              q: "How many tanks are in scope?",
              opts: [
                {
                  label: "1 – 32 tanks",
                  next: {
                    q: "Do you require pump, valve, or alarm control in addition to monitoring?",
                    opts: [
                      { label: "No — monitoring only", product: "miniRtu" },
                      {
                        label: "Yes — monitoring + control",
                        next: {
                          q: "Is this a remote or unmanned site?",
                          opts: [
                            { label: "Yes — remote / unmanned", product: "rtu8810fuels" },
                            { label: "No — attended site", product: "rtu8810" },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  label: "33+ tanks (large tank farm or terminal)",
                  next: {
                    q: "Do you require centralized SCADA integration?",
                    opts: [
                      { label: "No — standalone tank farm system", product: "rtu8810" },
                      { label: "Yes — SCADA / enterprise integration", product: "rtu8810fuels" },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Manage inventory and compliance reporting",
      next: {
        q: "What is your primary need?",
        opts: [
          {
            label: "Single terminal or smaller tank farm",
            product: "fuelsManager",
          },
          {
            label: "Multi-terminal or large fuel / petrochemical operation",
            product: "fuelsManager",
          },
          {
            label: "I need leak detection and EPA compliance",
            product: "leakDetection",
          },
        ],
      },
    },
    {
      label: "Environmental compliance monitoring",
      product: "sonitusCloud",
    },
    {
      label: "Not sure — connect me with sales",
      isSales: true,
    },
  ],
};

const PROTECT_TREE = {
  q: "What are you looking for?",
  opts: [
    // ── 1. ROUTINE VENTING ─────────────────────────────────────────────────────
    {
      label: "Routine Venting and Pressure Relief",
      hint: "Conservation vents, P&V vents, vacuum vents for storage tanks",
      next: {
        q: "What type of relief is required?",
        opts: [

          // ── PRESSURE ONLY ────────────────────────────────────────────────────
          {
            label: "Pressure only",
            next: {
              q: "Are you looking for a rim vent (floating roof) or a standard tank vent?",
              opts: [
                {
                  label: "Rim Vent (floating roof tank)",
                  specificResult: {
                    model: "94126 Pressure Vent",
                    productPageUrl: "#",
                    datasheetUrl: "#",
                  },
                },
                {
                  label: "Standard Tank Vent",
                  next: {
                    q: "Do you require a bubble-tight seal or zero leakage?",
                    opts: [
                      {
                        label: "Yes — bubble-tight / zero leakage",
                        specificResult: {
                          model: "94640 Pilot Operated Relief Valve (Diaphragm Pilot)",
                          productPageUrl: "#",
                          datasheetUrl: "#",
                        },
                      },
                      {
                        label: "No",
                        next: {
                          q: "Is the stored product or environment corrosive, or does the tank contain acids or caustics?",
                          opts: [
                            {
                              label: "Yes — corrosive product",
                              next: {
                                q: "Does the tank vent to the atmosphere or into a piping system?",
                                opts: [
                                  {
                                    label: "Atmosphere",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94061 FRP Conservation Vent (Pressure Only)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94061 FRP Conservation Vent (Pressure Only)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "Piping System",
                                    next: {
                                      q: "Is the outlet piping the same size as the inlet piping?",
                                      opts: [
                                        {
                                          label: "Yes — same size",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94073 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94073 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — different sizes",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94072 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94072 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "No — standard product",
                              next: {
                                q: "Is your tank at higher pressures (between 1 and 15 psig)?",
                                opts: [
                                  {
                                    label: "Yes — high pressure (1–15 psig)",
                                    next: {
                                      q: "Does the tank vent to the atmosphere or into a piping system?",
                                      opts: [
                                        {
                                          label: "Atmosphere",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94140o with Expanda-Seal / Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94140o with Expanda-Seal / Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94140o Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94140o Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "Piping System",
                                          next: {
                                            q: "Is the outlet piping the same size as the inlet piping?",
                                            opts: [
                                              {
                                                label: "Yes — same size",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94140s with Expanda-Seal / Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94140s with Expanda-Seal / Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94140s Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94140s Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No — different sizes",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94140c with Expanda-Seal / Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94140c with Expanda-Seal / Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94140c Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94140c Spring Loaded Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — standard pressure",
                                    next: {
                                      q: "Is the connection larger than 12\" or is a flanged connection preferred without pipe nipple?",
                                      opts: [
                                        {
                                          label: "Yes — large / flanged connection",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94160 with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94160 with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94160 Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94160 Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — standard connection",
                                          next: {
                                            q: "Does the tank vent to the atmosphere or into a piping system?",
                                            opts: [
                                              {
                                                label: "Atmosphere",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94130o with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94130o with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94130o Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94130o Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "Piping System",
                                                next: {
                                                  q: "Is the outlet piping the same size as the inlet piping?",
                                                  opts: [
                                                    {
                                                      label: "Yes — same size",
                                                      next: {
                                                        q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                        opts: [
                                                          {
                                                            label: "Yes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94130s with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94130s with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94130s Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94130s Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No — different sizes",
                                                      next: {
                                                        q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                        opts: [
                                                          {
                                                            label: "Yes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94130c with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94130c with Expanda-Seal / Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94130c Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94130c Pressure Relief Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },

          // ── VACUUM ONLY ──────────────────────────────────────────────────────
          {
            label: "Vacuum only",
            next: {
              q: "Is the stored product or environment corrosive, or does the tank contain acids or caustics?",
              opts: [
                {
                  label: "Yes — corrosive product",
                  next: {
                    q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                    opts: [
                      { label: "API 6th Edition", specificResult: { model: "94080 FRP Vacuum Vent Only", productPageUrl: "#", datasheetUrl: "#" } },
                      { label: "API 7th Edition", specificResult: { model: "94080 FRP Vacuum Vent Only", productPageUrl: "#", datasheetUrl: "#" } },
                    ],
                  },
                },
                {
                  label: "No — standard product",
                  next: {
                    q: "Do you require a bubble-tight seal or zero leakage?",
                    opts: [
                      {
                        label: "Yes — bubble-tight / zero leakage",
                        specificResult: {
                          model: "94645 Pilot Operated Vacuum Relief Valve (Diaphragm Pilot)",
                          productPageUrl: "#",
                          datasheetUrl: "#",
                        },
                      },
                      {
                        label: "No",
                        next: {
                          q: "Do you need a side-mounted configuration?",
                          opts: [
                            {
                              label: "Yes — side mounted",
                              next: {
                                q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                opts: [
                                  { label: "API 6th Edition", specificResult: { model: "94115 Vacuum Vent (Side Mounted)", productPageUrl: "#", datasheetUrl: "#" } },
                                  { label: "API 7th Edition", specificResult: { model: "94115 Vacuum Vent (Side Mounted)", productPageUrl: "#", datasheetUrl: "#" } },
                                ],
                              },
                            },
                            {
                              label: "No — standard top mount",
                              next: {
                                q: "Do you require high pressure operation (up to 150 psig) or standard (up to 3 psig)?",
                                opts: [
                                  {
                                    label: "High Pressure (up to 150 psig)",
                                    next: {
                                      q: "Is the vent connection 4 inches and you need static pressure over 125 psig?",
                                      opts: [
                                        {
                                          label: "Yes",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94103 Static Pressure Vacuum Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94103 Static Pressure Vacuum Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94100 Vacuum Vent (High Pressure)", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94100 Vacuum Vent (High Pressure)", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "Standard Pressures (up to 3 psig)",
                                    next: {
                                      q: "Do you need rapid vacuum relief via a snap-action mechanism?",
                                      opts: [
                                        {
                                          label: "Yes — snap action needed",
                                          next: {
                                            q: "Is the static pressure over 2 psig?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94530 Snap Action Vacuum Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94530 Snap Action Vacuum Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94116 Snap Action Vacuum Breaker", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94116 Snap Action Vacuum Breaker", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — standard relief",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94110 Vacuum Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94110 Vacuum Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },

          // ── PRESSURE + VACUUM COMBINED ────────────────────────────────────────
          {
            label: "Both pressure and vacuum (P&V)",
            next: {
              q: "Is the stored product or environment corrosive, or does the tank contain acids or caustics?",
              opts: [
                {
                  label: "Yes — corrosive product",
                  next: {
                    q: "Will the product be over 140°F (60°C), have a P/V setpoint over 8 oz/sq.in, or otherwise require FRP?",
                    opts: [
                      {
                        label: "Yes — FRP required",
                        next: {
                          q: "Does the tank vent to the atmosphere or into a piping system?",
                          opts: [
                            {
                              label: "Atmosphere",
                              next: {
                                q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                opts: [
                                  { label: "API 6th Edition", specificResult: { model: "94060 FRP Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                  { label: "API 7th Edition", specificResult: { model: "94060 FRP Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                ],
                              },
                            },
                            {
                              label: "Piping System",
                              next: {
                                q: "Is the outlet piping the same size as the inlet piping?",
                                opts: [
                                  {
                                    label: "Yes — same size",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94071 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94071 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — different sizes",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94070 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94070 FRP Conservation Closed Vent (Outlet > Inlet)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        label: "No — standard FRP conditions",
                        next: {
                          q: "Does the tank vent to the atmosphere or into a piping system?",
                          opts: [
                            {
                              label: "Atmosphere",
                              next: {
                                q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                opts: [
                                  { label: "API 6th Edition", specificResult: { model: "94050o Polyvinyl Chloride Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                  { label: "API 7th Edition", specificResult: { model: "94050o Polyvinyl Chloride Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                ],
                              },
                            },
                            {
                              label: "Piping System",
                              next: {
                                q: "Is the outlet piping the same size as the inlet piping?",
                                opts: [
                                  {
                                    label: "Yes — same size",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94050s Polyvinyl Chloride Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94050s Polyvinyl Chloride Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — different sizes",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94050c Polyvinyl Chloride Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94050c Polyvinyl Chloride Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  label: "No — standard product",
                  next: {
                    q: "Do you require a combination P/V Vent with a Flame Arrester?",
                    opts: [
                      {
                        label: "Yes — combination P/V + flame arrester",
                        next: {
                          q: "Is this for a biogas or wastewater application?",
                          opts: [
                            {
                              label: "Yes — biogas / wastewater",
                              next: {
                                q: "Do you require static pressure of the biogas over 5 psig?",
                                opts: [
                                  {
                                    label: "Yes — over 5 psig",
                                    next: {
                                      q: "Does the tank vent to the atmosphere or into a piping system?",
                                      opts: [
                                        {
                                          label: "Atmosphere",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "97571o with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "97571o with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "97571o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "97571o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "Piping System",
                                          next: {
                                            q: "Is the outlet piping the same size as the inlet piping?",
                                            opts: [
                                              {
                                                label: "Yes — same size",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97571s with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97571s with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97571s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97571s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No — different sizes",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97571c with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97571c with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97571c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97571c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — under 5 psig",
                                    next: {
                                      q: "Does the tank vent to the atmosphere or into a piping system?",
                                      opts: [
                                        {
                                          label: "Atmosphere",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "97570o with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "97570o with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "97570o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "97570o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "Piping System",
                                          next: {
                                            q: "Is the outlet piping the same size as the inlet piping?",
                                            opts: [
                                              {
                                                label: "Yes — same size",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97570s with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97570s with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97570s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97570s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No — different sizes",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97570c with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97570c with Expanda-Seal / Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97570c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97570c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "No — standard application",
                              next: {
                                q: "Do you need ATEX deflagration approval or is there potential flame propagation in piping?",
                                opts: [
                                  {
                                    label: "Yes — ATEX / flame in piping",
                                    next: {
                                      q: "Does the tank vent to the atmosphere or into a piping system?",
                                      opts: [
                                        {
                                          label: "Atmosphere",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94470o with Expanda-Seal / Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94470o with Expanda-Seal / Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94470o Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94470o Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "Piping System",
                                          next: {
                                            q: "Is the outlet piping the same size as the inlet piping?",
                                            opts: [
                                              {
                                                label: "Yes — same size",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94470s with Expanda-Seal / Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94470s with Expanda-Seal / Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94470s Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94470s Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No — different sizes",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94470c with Expanda-Seal / Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94470c with Expanda-Seal / Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94470c Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94470c Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — standard P&V vent with flame arrester",
                                    next: {
                                      q: "Is the pressure setting of the tank over 1 psig?",
                                      opts: [
                                        {
                                          label: "Yes — over 1 psig",
                                          next: {
                                            q: "Does the tank vent to the atmosphere or into a piping system?",
                                            opts: [
                                              {
                                                label: "Atmosphere",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94040 with Expanda-Seal / Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94040 with Expanda-Seal / Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94040 Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94040 Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "Piping System",
                                                next: {
                                                  q: "Is the outlet piping the same size as the inlet piping?",
                                                  opts: [
                                                    {
                                                      label: "Yes — same size",
                                                      next: {
                                                        q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                        opts: [
                                                          {
                                                            label: "Yes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94042 with Expanda-Seal / Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94042 with Expanda-Seal / Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94042 Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94042 Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No — different sizes",
                                                      next: {
                                                        q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                        opts: [
                                                          {
                                                            label: "Yes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94041 with Expanda-Seal / Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94041 with Expanda-Seal / Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94041 Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94041 Spring Loaded Conservation Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — under 1 psig",
                                          next: {
                                            q: "Does the tank vent to the atmosphere or into a piping system?",
                                            opts: [
                                              {
                                                label: "Atmosphere",
                                                next: {
                                                  q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                  opts: [
                                                    {
                                                      label: "Yes",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94020 with Expanda-Seal / Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94020 with Expanda-Seal / Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94020 Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94020 Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "Piping System",
                                                next: {
                                                  q: "Is the outlet piping the same size as the inlet piping?",
                                                  opts: [
                                                    {
                                                      label: "Yes — same size",
                                                      next: {
                                                        q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                        opts: [
                                                          {
                                                            label: "Yes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94022 with Expanda-Seal / Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94022 with Expanda-Seal / Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94022 Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94022 Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "No — different sizes",
                                                      next: {
                                                        q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                                        opts: [
                                                          {
                                                            label: "Yes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94021 with Expanda-Seal / Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94021 with Expanda-Seal / Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94021 Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94021 Conservation Vent (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        label: "No — standard P/V vent without flame arrester",
                        next: {
                          q: "Does the tank vent to the atmosphere or into a piping system?",
                          opts: [
                            {
                              label: "Atmosphere",
                              next: {
                                q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                opts: [
                                  {
                                    label: "Yes",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94570o with Expanda-Seal / Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94570o with Expanda-Seal / Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94570o Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94570o Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "Piping System",
                              next: {
                                q: "Is the outlet piping the same size as the inlet piping?",
                                opts: [
                                  {
                                    label: "Yes — same size",
                                    next: {
                                      q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                      opts: [
                                        {
                                          label: "Yes",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94570s with Expanda-Seal / Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94570s with Expanda-Seal / Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94570s Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94570s Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — different sizes",
                                    next: {
                                      q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                      opts: [
                                        {
                                          label: "Yes",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94570c with Expanda-Seal / Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94570c with Expanda-Seal / Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94570c Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94570c Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },

        ],
      },
    },

    // ── 2. EMERGENCY VENTING ────────────────────────────────────────────────────
    {
      label: "Emergency Venting",
      hint: "Emergency relief vents, flame / deflagration / detonation arrestors",
      next: {
        q: "Do you need Emergency Vents or Flame Arrestors?",
        opts: [
          {
            label: "Emergency Vents",
            next: {
              q: "Is the stored product or environment corrosive, or does the tank contain acids or caustics?",
              opts: [
                {
                  label: "Yes — corrosive / FRP required",
                  next: {
                    q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                    opts: [
                      { label: "API 6th Edition", specificResult: { model: "94065 FRP Emergency Vent", productPageUrl: "#", datasheetUrl: "#" } },
                      { label: "API 7th Edition", specificResult: { model: "94065 FRP Emergency Vent", productPageUrl: "#", datasheetUrl: "#" } },
                    ],
                  },
                },
                {
                  label: "No — standard product",
                  next: {
                    q: "Do you need relief for vacuum (negative pressure) as well as overpressure?",
                    opts: [
                      {
                        label: "Yes — pressure and vacuum relief",
                        next: {
                          q: "Do you need a hinged emergency vent for maintenance access or automatic reseating?",
                          opts: [
                            {
                              label: "Yes — hinged / auto-reseating",
                              next: {
                                q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                opts: [
                                  {
                                    label: "Yes",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94225 with Expanda-Seal / Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94225 with Expanda-Seal / Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94225 Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94225 Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "No — standard (non-hinged)",
                              next: {
                                q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                opts: [
                                  {
                                    label: "Yes",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94221 with Expanda-Seal / Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94221 with Expanda-Seal / Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94221 Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94221 Emergency Vent & Manhole Cover (Pressure & Vacuum)", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        label: "No — overpressure relief only",
                        next: {
                          q: "What venting pressure range do you anticipate?",
                          opts: [
                            {
                              label: "Low (0.5 psig max)",
                              next: {
                                q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                opts: [
                                  {
                                    label: "Yes",
                                    next: {
                                      q: "Do you prefer a hinged cover for easier tank access?",
                                      opts: [
                                        {
                                          label: "Yes — hinged cover",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94210 with Expanda-Seal / Emergency Vent & Manhole Cover (Hinged)", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94210 with Expanda-Seal / Emergency Vent & Manhole Cover (Hinged)", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — standard",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94201 Emergency Vent & Manhole Cover (Hinged)", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94201 Emergency Vent & Manhole Cover (Hinged)", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No",
                                    next: {
                                      q: "Do you prefer a hinged cover for easier tank access?",
                                      opts: [
                                        {
                                          label: "Yes — hinged cover",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94210 Emergency Vent & Manhole Cover (Hinged)", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94210 Emergency Vent & Manhole Cover (Hinged)", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — standard",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94200 Emergency Vent and Manhole Cover", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94200 Emergency Vent and Manhole Cover", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "Intermediate (0.5–2.75 psig)",
                              next: {
                                q: "Do you want a combination flame arrester + emergency vent?",
                                opts: [
                                  {
                                    label: "Yes — combination",
                                    next: {
                                      q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                      opts: [
                                        {
                                          label: "Yes",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94580 with Expanda-Seal / Combination Magnavent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94580 with Expanda-Seal / Combination Magnavent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No",
                                          next: {
                                            q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                            opts: [
                                              { label: "API 6th Edition", specificResult: { model: "94580 Combination Magnavent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                              { label: "API 7th Edition", specificResult: { model: "94580 Combination Magnavent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    label: "No — emergency vent only",
                                    next: {
                                      q: "Do you want a combination emergency vent and manhole cover?",
                                      opts: [
                                        {
                                          label: "Yes — with manhole cover",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94520 with Expanda-Seal / Emergency Pressure Vent & Manhole Cover", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94520 with Expanda-Seal / Emergency Pressure Vent & Manhole Cover", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94520 Emergency Pressure Vent & Manhole Cover", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94520 Emergency Pressure Vent & Manhole Cover", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — standalone emergency vent",
                                          next: {
                                            q: "Do you need a tight seal for leak reduction or VOC minimization?",
                                            opts: [
                                              {
                                                label: "Yes",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94510 with Expanda-Seal / Magnavent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94510 with Expanda-Seal / Magnavent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No",
                                                next: {
                                                  q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                  opts: [
                                                    { label: "API 6th Edition", specificResult: { model: "94510 Magnavent", productPageUrl: "#", datasheetUrl: "#" } },
                                                    { label: "API 7th Edition", specificResult: { model: "94510 Magnavent", productPageUrl: "#", datasheetUrl: "#" } },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "High (1–15 psig)",
                              next: {
                                q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                opts: [
                                  { label: "API 6th Edition", specificResult: { model: "94250 Spring Loaded Emergency Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                  { label: "API 7th Edition", specificResult: { model: "94250 Spring Loaded Emergency Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },

          // ── FLAME / DEFLAGRATION / DETONATION ARRESTORS ──────────────────────
          {
            label: "Flame / Deflagration / Detonation Arrestors",
            next: {
              q: "How will this arrestor be installed?",
              opts: [
                {
                  label: "End of Line / Vent / Tank Termination (prevent flashback from atmosphere)",
                  hint: "For use within 10 pipe diameters of the atmosphere",
                  next: {
                    q: "What is the orientation and mounting for this EOL arrester?",
                    opts: [
                      {
                        label: "Vertical",
                        next: {
                          q: "Do you require relief venting in combination with the EOL flame arrester?",
                          opts: [
                            {
                              label: "Yes — combined vent + EOL arrester",
                              next: {
                                q: "What type of vent do you need with the EOL arrester?",
                                opts: [
                                  {
                                    label: "Free vent (to atmosphere)",
                                    next: {
                                      q: "Do you need ATEX deflagration approval?",
                                      opts: [
                                        { label: "Yes — ATEX approved", specificResult: { model: "94450 Combination Deflagration Flame Arrester & Free Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "No — standard", specificResult: { model: "94550 Combination Flame Arrester and Free Vent", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "Emergency Vent",
                                    next: {
                                      q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                      opts: [
                                        { label: "API 6th Edition", specificResult: { model: "94580 Combination Magnavent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                        { label: "API 7th Edition", specificResult: { model: "94580 Combination Magnavent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                      ],
                                    },
                                  },
                                  {
                                    label: "Pressure / Vacuum combination vent",
                                    next: {
                                      q: "Is this a biogas or wastewater application?",
                                      opts: [
                                        {
                                          label: "Yes — biogas / wastewater",
                                          next: {
                                            q: "Do you require static pressure of the biogas over 5 psig?",
                                            opts: [
                                              {
                                                label: "Yes — over 5 psig",
                                                next: {
                                                  q: "Does the tank vent to the atmosphere or into a piping system?",
                                                  opts: [
                                                    {
                                                      label: "Atmosphere",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97571o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97571o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "Piping System",
                                                      next: {
                                                        q: "Is the outlet piping the same size as the inlet piping?",
                                                        opts: [
                                                          {
                                                            label: "Yes — same size",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "97571s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "97571s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No — different sizes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "97571c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "97571c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No — under 5 psig",
                                                next: {
                                                  q: "Does the tank vent to the atmosphere or into a piping system?",
                                                  opts: [
                                                    {
                                                      label: "Atmosphere",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "97570o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "97570o Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "Piping System",
                                                      next: {
                                                        q: "Is the outlet piping the same size as the inlet piping?",
                                                        opts: [
                                                          {
                                                            label: "Yes — same size",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "97570s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "97570s Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No — different sizes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "97570c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "97570c Combination Conservation Vent & Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          label: "No — standard process",
                                          next: {
                                            q: "Do you need ATEX deflagration approval or is there potential flame propagation in piping?",
                                            opts: [
                                              {
                                                label: "Yes — ATEX / deflagration",
                                                next: {
                                                  q: "Does the tank vent to the atmosphere or into a piping system?",
                                                  opts: [
                                                    {
                                                      label: "Atmosphere",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94470o Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94470o Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "Piping System",
                                                      next: {
                                                        q: "Is the outlet piping the same size as the inlet piping?",
                                                        opts: [
                                                          {
                                                            label: "Yes — same size",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94470s Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94470s Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No — different sizes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94470c Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94470c Combination Conservation Vent and Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                label: "No — standard detonation",
                                                next: {
                                                  q: "Does the tank vent to the atmosphere or into a piping system?",
                                                  opts: [
                                                    {
                                                      label: "Atmosphere",
                                                      next: {
                                                        q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                        opts: [
                                                          { label: "API 6th Edition", specificResult: { model: "94570o Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                          { label: "API 7th Edition", specificResult: { model: "94570o Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                        ],
                                                      },
                                                    },
                                                    {
                                                      label: "Piping System",
                                                      next: {
                                                        q: "Is the outlet piping the same size as the inlet piping?",
                                                        opts: [
                                                          {
                                                            label: "Yes — same size",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94570s Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94570s Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                          {
                                                            label: "No — different sizes",
                                                            next: {
                                                              q: "Are you following API 6th or 7th Edition Sizing Guidelines?",
                                                              opts: [
                                                                { label: "API 6th Edition", specificResult: { model: "94570c Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                                { label: "API 7th Edition", specificResult: { model: "94570c Combination Conservation Vent and Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                                              ],
                                                            },
                                                          },
                                                        ],
                                                      },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              label: "No — flame arrester only (no relief venting)",
                              specificResult: {
                                model: "94406 Vertical Inline Deflagration Flame Arrester",
                                productPageUrl: "#",
                                datasheetUrl: "#",
                              },
                            },
                          ],
                        },
                      },
                      {
                        label: "Horizontal",
                        specificResult: {
                          model: "94307 Horizontal End of Line Flame Arrester",
                          productPageUrl: "#",
                          datasheetUrl: "#",
                        },
                      },
                      {
                        label: "Small Size Tank (drums, small tanks)",
                        specificResult: {
                          model: "94308 Miniature Flame Arrester",
                          productPageUrl: "#",
                          datasheetUrl: "#",
                        },
                      },
                    ],
                  },
                },
                {
                  label: "In-Line / Piping / Between Equipment (prevent flame fronts propagating)",
                  hint: "For pipe runs more than 10 pipe diameters from atmosphere",
                  next: {
                    q: "Are you looking at deflagration or detonation arrestors?",
                    hint: "Deflagration: lower speed, pipe runs under 50 diameters from atmosphere. Detonation: supersonic shock waves, runs over 50 diameters or high-risk process gases.",
                    opts: [
                      {
                        label: "Deflagration",
                        next: {
                          q: "What is the orientation / mounting?",
                          opts: [
                            { label: "Horizontal", specificResult: { model: "94407 Horizontal Inline Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                            { label: "Vertical", specificResult: { model: "94406 Vertical Inline Deflagration Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                          ],
                        },
                      },
                      {
                        label: "Detonation",
                        next: {
                          q: "Do you need NEC Group D approvals only or both Group C & D approvals?",
                          opts: [
                            {
                              label: "NEC Group D vapors only",
                              next: {
                                q: "Do you need FM approval only or Marine / Coast Guard approvals also?",
                                opts: [
                                  { label: "FM only", specificResult: { model: "94311 Detonation Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                  { label: "Marine / Coast Guard", specificResult: { model: "94312 Detonation Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                ],
                              },
                            },
                            {
                              label: "Both Group C & D vapors",
                              next: {
                                q: "Do you need FM approval only or Marine / Coast Guard approvals also?",
                                opts: [
                                  { label: "FM only", specificResult: { model: "94313 Detonation Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                  { label: "Marine / Coast Guard", specificResult: { model: "94314 Detonation Flame Arrester", productPageUrl: "#", datasheetUrl: "#" } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },

    // ── 3. TANK GAS BLANKETING ──────────────────────────────────────────────────
    {
      label: "Tank Gas Blanketing and Tank Atmosphere Control",
      hint: "Nitrogen blanketing, vapor recovery, inert gas protection",
      specificResult: { model: "Tank Blanketing System", productPageUrl: "#" },
    },

    // ── 4. OTHER ────────────────────────────────────────────────────────────────
    { label: "Uncontrolled liquid release (spill, earthquake, fire)", product: "internalSafetyValve" },
    { label: "Free water accumulation in fuel or oil tank", product: "waterDrainValve" },
    { label: "Pressure relief on process piping or large tanks", product: "pilotValve" },
    {
      label: "Wastewater / biogas — digester gas management",
      next: {
        q: "What is your biogas application?",
        opts: [
          { label: "Gas stream control and measurement", product: "digestorGas" },
          { label: "Waste gas flaring or combustion", product: "wasteGasBurner" },
          { label: "Digester cover and gas collection", product: "digestorCover" },
          { label: "Control panels and automation (PLCs)", product: "biogasPLC" },
        ],
      },
    },
  ],
};



// ─── CONFIG FORM SECTIONS ─────────────────────────────────────────────────────
const RTU_CONFIG = [
  { title: "Contact Information", fields: [
    { label: "Your Name", type: "text", key: "contactName", required: true },
    { label: "Company", type: "text", key: "company", required: true },
    { label: "Email Address", type: "email", key: "email", required: true },
    { label: "Phone Number", type: "tel", key: "phone" },
    { label: "Additional Notes", type: "textarea", key: "notes" },
  ]},
  { title: "Tank & Site Details", fields: [
    { label: "Are you targeting one tank or multiple tanks in scope?", type: "select", key: "tankScope", options: ["One tank","Multiple tanks"], required: true },
    { label: "How many tanks are in scope?", type: "number", key: "tankCount", hint: "Total number of tanks to be instrumented", showIf: { key: "tankScope", value: "Multiple tanks" } },
    { label: "Expected Expansion?", type: "select", key: "expansion", options: ["No expansion expected","1–10 additional tanks","11–32 additional tanks","32+ additional tanks"] },
    { label: "Tank Types", type: "multicheck", key: "tankTypes", options: ["Cone Roof","Floating Roof","Dome Roof","Spherical","Horizontal Cylindrical","Underground"], hint: "Select all that apply" },
    { label: "Tank Construction Material", type: "multicheck", key: "tankConstruction", options: ["Carbon Steel","Stainless Steel","Fiberglass / FRP","Concrete"], hint: "Select all that apply" },
    { label: "Tank Capacity / Dimensions", type: "text", key: "tankDimensions", hint: "e.g. 50,000 bbl, 30ft dia × 40ft ht", showIf: { key: "tankScope", value: "One tank" } },
    { label: "Stilling Well Type", type: "select", key: "stillingWellType", options: ["Standard slotted stilling well","On-site cut stilling well (may not be suitable for radar)","No stilling well","N/A — underground or pressurized tank"], showIf: { key: "tankScope", value: "One tank" } },
    { label: "Stilling Well Size & Dimensions", type: "text", key: "stillingWell", hint: "Diameter, length, slot size if applicable", showIf: { key: "tankScope", value: "One tank" } },
  ]},
  { title: "Measurement & Field Devices", fields: [
    { label: "What are you measuring / monitoring?", type: "multicheck", key: "measuring", options: ["Level","Temperature","Pressure","Flow","Density / BS&W","Valve Position","Pump Status","Other"] },
    { label: "If Other, please specify", type: "text", key: "measuringOther", showIf: { key: "measuring", includes: "Other" } },
    { label: "Existing Field Devices?", type: "multicheck", key: "existingDevices", options: ["Varec","L&J","Enraf","Emerson","Other","None"] },
    { label: "If Other, please specify", type: "text", key: "existingDevicesOther", showIf: { key: "existingDevices", includes: "Other" } },
    { label: "Field Device Types", type: "multicheck", key: "deviceTypes", options: ["Servo Gauge","Radar","Float & Tape","Magnetostrictive","Capacitance Probe","Thermocouple / RTD","Pressure Transmitter","Flow Meter","Other"] },
    { label: "If Other, please specify", type: "text", key: "deviceTypesOther", showIf: { key: "deviceTypes", includes: "Other" } },
    { label: "Redundancy Required?", type: "multicheck", key: "redundancy", options: ["Power Redundancy","Communication Redundancy","Sensor Redundancy","None"] },
  ]},
  { title: "Communications & Protocols", fields: [
    { label: "Field Protocols to Support", type: "multicheck", key: "fieldProtocols", options: ["Modbus RTU","Modbus TCP","HART","BACnet","Bi-Phase Mark (Enraf)","Varec Mark/Space","L&J Tankway","Profibus","Fieldbus","FSK / TRL-2","Rakscan","Other"] },
    { label: "If Other, please specify", type: "text", key: "fieldProtocolsOther", showIf: { key: "fieldProtocols", includes: "Other" } },
    { label: "Host Communication — Physical Layer", type: "multicheck", key: "hostCommPhysical", options: ["RS-232","RS-485","Ethernet","Fiber","Cellular","Radio","Satellite","Other"] },
    { label: "If Other, please specify", type: "text", key: "hostCommPhysicalOther", showIf: { key: "hostCommPhysical", includes: "Other" } },
    { label: "Host Communication — Protocol", type: "multicheck", key: "hostCommProtocol", options: ["Modbus RTU","Modbus TCP/IP","DNP3","IEC 61850","OPC-UA","ICCP","Other"] },
    { label: "If Other, please specify", type: "text", key: "hostCommProtocolOther", showIf: { key: "hostCommProtocol", includes: "Other" } },
    { label: "Network Type", type: "multicheck", key: "networkType", options: ["LAN / Ethernet","Cellular 4G/LTE","Cellular 5G","Radio Mesh","Satellite","Other"] },
    { label: "If Other, please specify", type: "text", key: "networkTypeOther", showIf: { key: "networkType", includes: "Other" } },
  ]},
  { title: "Enclosure & Power", fields: [
    { label: "Power Type", type: "select", key: "powerType", options: ["AC Power","DC Power","AC + DC (dual supply)"] },
    { label: "AC Voltage (if applicable)", type: "select", key: "acVoltage", options: ["120V AC","240V AC","480V AC","Other"] },
    { label: "DC Voltage (if applicable)", type: "select", key: "dcVoltage", options: ["12V DC","24V DC","48V DC","Other"] },
    { label: "Backup / Alternate Power Source", type: "multicheck", key: "backupPower", options: ["Solar","Battery Backup","No backup required"] },
    { label: "Site Classification", type: "select", key: "siteClass", options: ["Classified Hazardous Area","Non-Classified Area"] },
    { label: "Enclosure Type (RTU)", type: "select", key: "enclosure", options: ["NEMA Type 4X","NEMA Type 4","NEMA Type 12","Classified Area Rated","Purged / Pressurized"] },
  ]},
  { title: "Additional Functionality", fields: [
    { label: "Ancillary Components Needed", type: "multicheck", key: "ancillary", options: ["Surge Protection","Field Surge Protection","Relay / Discrete Outputs","Discrete Inputs","DC Power Supply for Field Devices"] },
    { label: "Alarms Required", type: "text", key: "alarms" },
    { label: "Discrete Control Requirements", type: "text", key: "discreteControl" },
    { label: "Analog Instrumentation", type: "text", key: "analogInst" },
    { label: "Tank Strap Calculations Required?", type: "select", key: "tankStrap", options: ["Yes","No"] },
    { label: "Systems Control & Automation", type: "multicheck", key: "automation", options: ["Pump Control","Valve Control","Blending","Loading / Offloading Automation","Alarm Management","SCADA Integration","Other"] },
  ]},
  { title: "Project Information", fields: [
    { label: "Project Name", type: "text", key: "projectName" },
    { label: "Industry Application / Site Type", type: "select", key: "industry", options: ["Energy Production & Processing","Energy Transportation, Terminals & Storage","Chemicals & Petrochemicals","Water & Wastewater","Power & Utilities","Aviation Fuel & Transportation Energy","Aerospace & Defense","Industrial Processing (Regulated & Hazardous)","Food & Beverage Processing & Storage"] },
    { label: "End-User Location / Site Name", type: "text", key: "siteName", required: true },
    { label: "Description of Current System", type: "textarea", key: "systemDescription" },
  ]},
];

// ─── MINI COMPONENTS ──────────────────────────────────────────────────────────
const ArrowR = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ExtLink = () => <svg width="11" height="11" viewBox="0 0 11 11" fill="none" style={{marginLeft:4}}><path d="M4 2H2v7h7V7M6 2h3v3M6 5l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Check = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const BackArr = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ─── BRAND BADGE ──────────────────────────────────────────────────────────────
function BrandBadge({ brandKey }) {
  const b = BRANDS[brandKey];
  if (!b) return null;
  return (
    <span style={{
      fontSize:9, fontWeight:500, letterSpacing:"0.12em", textTransform:"uppercase",
      color:"#717171", background:"#F0F1F5", border:"1px solid #D8D9DC",
      borderRadius:2, padding:"2px 6px", fontFamily:"'IBM Plex Mono', monospace",
    }}>{b.abbr}</span>
  );
}

// ─── RESULT CARD ──────────────────────────────────────────────────────────────
function ResultCard({ productKey, path, onConfigure, onRestart, onBack }) {
  const p = PRODUCTS[productKey];
  return (
    <div className="cgs-animate-in" style={{ maxWidth:580, margin:"0 auto" }}>
      <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:"1rem", alignItems:"center" }}>
        {path.map((item, i) => (
          <span key={i} style={{ display:"flex", alignItems:"center", gap:4 }}>
            {i > 0 && <span style={{ color:"#D8D9DC", fontFamily:"monospace", userSelect:"none" }}>·</span>}
            <span style={{ fontSize:9, color:"#717171", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.06em", textTransform:"uppercase" }}>{item}</span>
          </span>
        ))}
      </div>
      <div style={{ background:"#fff", border:"1px solid #D8D9DC" }}>
        <div style={{ borderBottom:"1px solid #D8D9DC", padding:"1rem 1.5rem", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:9, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase", color:"#717171", fontFamily:"'IBM Plex Mono',monospace" }}>RECOMMENDED SOLUTION</span>
          <BrandBadge brandKey={p.brand} />
        </div>
        <div style={{ padding:"1.5rem" }}>
          <h2 style={{ fontSize:"1.25rem", fontWeight:500, color:"#000", lineHeight:1.2, marginBottom:"0.5rem", fontFamily:"'Inter',sans-serif", letterSpacing:"-0.02em" }}>{p.name}</h2>
          <p style={{ color:"#717171", lineHeight:1.7, fontSize:"0.875rem", marginBottom:"1.25rem", fontFamily:"'Inter',sans-serif" }}>{p.description}</p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:"1.5rem" }}>
            {p.tags.map(t => (
              <span key={t} style={{ fontSize:9, color:"#717171", background:"#F0F1F5", border:"1px solid #D8D9DC", padding:"3px 7px", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.08em", textTransform:"uppercase" }}>{t}</span>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6, background:"#000", padding:"0.65rem 1.2rem", color:"#fff", fontWeight:500, fontSize:"0.85rem", textDecoration:"none", fontFamily:"'Inter',sans-serif", letterSpacing:"0.01em" }}>
              View Product Page <ExtLink />
            </a>
            {p.showConfig && (
              <button onClick={onConfigure} style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8, background:"#fff", border:"1px solid #000", padding:"0.65rem 1.2rem", color:"#000", fontWeight:500, fontSize:"0.85rem", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>
                Configure This Product <ArrowR />
              </button>
            )}
            <div style={{ display:"flex", gap:8, marginTop:4, paddingTop:"1rem", borderTop:"1px solid #F0F1F5" }}>
              <button onClick={onBack} style={{ flex:1, background:"transparent", border:"1px solid #D8D9DC", padding:"0.5rem", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>← BACK</button>
              <button onClick={onRestart} style={{ flex:1, background:"transparent", border:"1px solid #D8D9DC", padding:"0.5rem", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>START OVER</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SPECIFIC RESULT CARD ─────────────────────────────────────────────────────
function SpecificResultCard({ result, path, onRestart, onBack }) {
  return (
    <div className="cgs-animate-in" style={{ maxWidth:580, margin:"0 auto" }}>
      <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:"1rem", alignItems:"center" }}>
        {path.map((item, i) => (
          <span key={i} style={{ display:"flex", alignItems:"center", gap:4 }}>
            {i > 0 && <span style={{ color:"#D8D9DC", fontFamily:"monospace", userSelect:"none" }}>·</span>}
            <span style={{ fontSize:9, color:"#717171", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.06em", textTransform:"uppercase" }}>{item}</span>
          </span>
        ))}
      </div>
      <div style={{ background:"#fff", border:"1px solid #D8D9DC" }}>
        <div style={{ borderBottom:"1px solid #D8D9DC", padding:"1rem 1.5rem", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:9, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase", color:"#717171", fontFamily:"'IBM Plex Mono',monospace" }}>RECOMMENDED MODEL</span>
          <BrandBadge brandKey="sj" />
        </div>
        <div style={{ padding:"1.5rem" }}>
          <h2 style={{ fontSize:"1.25rem", fontWeight:500, color:"#000", lineHeight:1.2, marginBottom:"0.5rem", fontFamily:"'Inter',sans-serif", letterSpacing:"-0.02em" }}>{result.model}</h2>
          {result.note && <p style={{ color:"#717171", lineHeight:1.7, fontSize:"0.875rem", marginBottom:"1rem", fontFamily:"'Inter',sans-serif" }}>{result.note}</p>}
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {result.productPageUrl && (
              <a href={result.productPageUrl} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6, background:"#000", padding:"0.65rem 1.2rem", color:"#fff", fontWeight:500, fontSize:"0.85rem", textDecoration:"none", fontFamily:"'Inter',sans-serif" }}>
                View Product Page <ExtLink />
              </a>
            )}
            {result.datasheetUrl && (
              <a href={result.datasheetUrl} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6, background:"#fff", border:"1px solid #000", padding:"0.65rem 1.2rem", color:"#000", fontWeight:500, fontSize:"0.85rem", textDecoration:"none", fontFamily:"'Inter',sans-serif" }}>
                Download Datasheet <ExtLink />
              </a>
            )}
            <div style={{ display:"flex", gap:8, marginTop:4, paddingTop:"1rem", borderTop:"1px solid #F0F1F5" }}>
              <button onClick={onBack} style={{ flex:1, background:"transparent", border:"1px solid #D8D9DC", padding:"0.5rem", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>← BACK</button>
              <button onClick={onRestart} style={{ flex:1, background:"transparent", border:"1px solid #D8D9DC", padding:"0.5rem", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>START OVER</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function QuestionStep({ node, onAnswer, path, onBack }) {
  return (
    <div className="cgs-animate-in" style={{ maxWidth:580, margin:"0 auto", width:"100%" }}>
      {path.length > 0 && (
        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:"1rem", alignItems:"center" }}>
          {path.map((item, i) => (
            <span key={i} style={{ display:"flex", alignItems:"center", gap:4 }}>
              {i > 0 && <span style={{ color:"#D8D9DC", fontFamily:"monospace", userSelect:"none" }}>·</span>}
              <span style={{ fontSize:9, color:"#717171", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.06em", textTransform:"uppercase" }}>{item}</span>
            </span>
          ))}
        </div>
      )}
      <div style={{ background:"#fff", border:"1px solid #D8D9DC" }}>
        <div style={{ borderBottom:"1px solid #D8D9DC", padding:"1.25rem 1.5rem" }}>
          <p style={{ fontSize:9, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase", color:"#717171", fontFamily:"'IBM Plex Mono',monospace", marginBottom:"0.6rem" }}>SELECT AN OPTION</p>
          <h3 style={{ fontSize:"1.05rem", fontWeight:500, color:"#000", lineHeight:1.45, fontFamily:"'Inter',sans-serif", letterSpacing:"-0.01em" }}>
            {node.q}
          </h3>
          {node.hint && <p style={{ fontSize:"0.8rem", color:"#717171", marginTop:"0.5rem", lineHeight:1.55, fontFamily:"'Inter',sans-serif" }}>{node.hint}</p>}
        </div>
        <div style={{ padding:"1rem 1.25rem", display:"flex", flexDirection:"column", gap:4 }}>
          {node.opts.map((opt, i) => (
            <button
              key={i}
              className="cgs-option-btn"
              onClick={() => onAnswer(opt)}
            >
              <div className="cgs-radio-dot" />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:400, fontSize:"0.875rem", color:"#000", fontFamily:"'Inter',sans-serif", lineHeight:1.45 }}>{opt.label}</div>
                {opt.hint && <div style={{ color:"#717171", fontSize:"0.78rem", marginTop:4, lineHeight:1.45, fontFamily:"'Inter',sans-serif" }}>{opt.hint}</div>}
              </div>
            </button>
          ))}
        </div>
        {onBack && (
          <div style={{ borderTop:"1px solid #F0F1F5", padding:"0.6rem 1.5rem", display:"flex", alignItems:"center" }}>
            <button onClick={onBack} style={{ background:"transparent", border:"none", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase", padding:0 }}>
              ← BACK
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


// ─── CONFIGURATOR ─────────────────────────────────────────────────────────────
function Configurator({ product, onBack }) {
  const [values, setValues] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const p = PRODUCTS[product];

  const validate = () => {
    const e = {};
    RTU_CONFIG.forEach(s => s.fields.forEach(f => {
      if (f.required && !values[f.key]) e[f.key] = true;
    }));
    return e;
  };

  if (submitted) return (
    <div className="cgs-animate-in" style={{ maxWidth:500, margin:"0 auto", textAlign:"center", background:"#fff", border:"1px solid #D8D9DC", padding:"3rem 2rem" }}>
      <div style={{ width:48, height:48, background:"#000", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 1.5rem" }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><polyline points="4,10 8,14 16,6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <p style={{ fontSize:9, letterSpacing:"0.14em", textTransform:"uppercase", color:"#717171", fontFamily:"'IBM Plex Mono',monospace", marginBottom:"0.75rem" }}>CONFIGURATION COMPLETE</p>
      <h3 style={{ color:"#000", fontSize:"1.15rem", fontWeight:500, marginBottom:"0.5rem", fontFamily:"'Inter',sans-serif", letterSpacing:"-0.01em" }}>{p?.name}</h3>
      <p style={{ color:"#717171", lineHeight:1.6, marginBottom:"1.5rem", fontSize:"0.875rem", fontFamily:"'Inter',sans-serif" }}>
        This is a portfolio demonstration. In production, this configuration would be submitted to the sales team and attached to your deal in CRM.
      </p>
      <button onClick={onBack} style={{ background:"transparent", border:"1px solid #D8D9DC", padding:"0.6rem 1.4rem", color:"#717171", fontWeight:400, fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>
        ← BACK TO RECOMMENDATION
      </button>
    </div>
  );

  return (
    <div style={{ maxWidth:660, margin:"0 auto", width:"100%" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:"1.25rem" }}>
        <button onClick={onBack} style={{ background:"transparent", border:"1px solid #D8D9DC", padding:"5px 12px", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase", display:"flex", alignItems:"center", gap:5 }}>
          ← BACK
        </button>
        <div>
          <p style={{ fontSize:9, color:"#717171", letterSpacing:"0.12em", textTransform:"uppercase", fontFamily:"'IBM Plex Mono',monospace", marginBottom:2 }}>RTU CONFIGURATION FORM</p>
          <div style={{ fontSize:"1rem", fontWeight:500, color:"#000", fontFamily:"'Inter',sans-serif", letterSpacing:"-0.01em" }}>{p?.name}</div>
        </div>
        {p && <BrandBadge brandKey={p.brand} />}
      </div>

      {/* Progress bar */}
      <div style={{ display:"flex", gap:2, marginBottom:"1.5rem" }}>
        {RTU_CONFIG.map((s, i) => (
          <div key={i} style={{ flex:1, height:2, background: i === 0 ? "#000" : "#D8D9DC" }} />
        ))}
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:1 }}>
        {RTU_CONFIG.map((section, si) => (
          <div key={si} style={{ background:"#fff", border:"1px solid #D8D9DC" }}>
            <div style={{ background:"#F0F1F5", borderBottom:"1px solid #D8D9DC", padding:"0.65rem 1.25rem", display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ width:20, height:20, background:"#000", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:600, color:"#fff", fontFamily:"'IBM Plex Mono',monospace", flexShrink:0 }}>{si+1}</span>
              <span style={{ fontWeight:500, fontSize:"0.78rem", color:"#000", letterSpacing:"0.08em", textTransform:"uppercase", fontFamily:"'IBM Plex Mono',monospace" }}>{section.title}</span>
            </div>
            <div style={{ padding:"1.25rem", display:"flex", flexDirection:"column", gap:14 }}>
              {section.fields.map((field, fi) => {
                // showIf conditional: supports { key, value } (equals), { key, notValue } (not equals),
                // { key, includes } (multicheck parent contains a value)
                if (field.showIf) {
                  const { key, value, notValue, includes } = field.showIf;
                  const current = values[key];
                  if (value !== undefined && current !== value) return null;
                  if (notValue !== undefined && current === notValue) return null;
                  if (includes !== undefined && !(Array.isArray(current) ? current.includes(includes) : false)) return null;
                }
                return (
                <div key={fi}>
                  <label style={{ display:"block", fontSize:"0.78rem", fontWeight:500, color: errors[field.key] ? "#000" : "#000", marginBottom:"0.3rem", fontFamily:"'Inter',sans-serif" }}>
                    {field.label} {field.required && <span style={{ color:"#717171" }}>*</span>}
                  </label>
                  {field.hint && <div style={{ fontSize:"0.72rem", color:"#717171", marginBottom:"0.3rem", lineHeight:1.4, fontFamily:"'IBM Plex Mono',monospace" }}>{field.hint}</div>}
                  {(field.type === "text" || field.type === "email" || field.type === "tel" || field.type === "number") && (
                    <input type={field.type} value={values[field.key] || ""} onChange={e => { setValues(v => ({...v, [field.key]: e.target.value})); setErrors(er => ({...er, [field.key]: false})); }} style={{ width:"100%", background:"#fff", border:`1px solid ${errors[field.key] ? "#000" : "#D8D9DC"}`, padding:"0.5rem 0.75rem", color:"#000", fontSize:"0.875rem", outline:"none", boxSizing:"border-box", fontFamily:"'Inter',sans-serif" }} />
                  )}
                  {field.type === "textarea" && (
                    <textarea value={values[field.key] || ""} onChange={e => setValues(v => ({...v, [field.key]: e.target.value}))} rows={3} style={{ width:"100%", background:"#fff", border:"1px solid #D8D9DC", padding:"0.5rem 0.75rem", color:"#000", fontSize:"0.875rem", outline:"none", resize:"vertical", boxSizing:"border-box", fontFamily:"'Inter',sans-serif" }} />
                  )}
                  {field.type === "select" && (
                    <select value={values[field.key] || ""} onChange={e => { setValues(v => ({...v, [field.key]: e.target.value})); setErrors(er => ({...er, [field.key]: false})); }} style={{ width:"100%", background:"#fff", border:`1px solid ${errors[field.key] ? "#000" : "#D8D9DC"}`, padding:"0.5rem 0.75rem", color: values[field.key] ? "#000" : "#717171", fontSize:"0.875rem", outline:"none", boxSizing:"border-box", fontFamily:"'Inter',sans-serif" }}>
                      <option value="">Select…</option>
                      {field.options.map((o, oi) => <option key={oi} value={o}>{o}</option>)}
                    </select>
                  )}
                  {field.type === "multicheck" && (
                    <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginTop:3 }}>
                      {field.options.map((opt, oi) => {
                        const checked = (values[field.key] || []).includes(opt);
                        return (
                          <label key={oi} style={{ display:"flex", alignItems:"center", gap:5, background: checked ? "#000" : "#fff", border: checked ? "1px solid #000" : "1px solid #D8D9DC", padding:"4px 10px", cursor:"pointer", fontSize:"0.78rem", fontWeight: checked ? 500 : 400, color: checked ? "#fff" : "#000", transition:"all 0.1s", userSelect:"none", fontFamily:"'Inter',sans-serif" }}>
                            <input type="checkbox" checked={checked} onChange={e => { const curr = values[field.key] || []; setValues(v => ({...v, [field.key]: e.target.checked ? [...curr, opt] : curr.filter(x => x !== opt)})); }} style={{ display:"none" }} />
                            {checked && <span style={{ color:"#fff", fontSize:10 }}>✓</span>}
                            {opt}
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop:16 }}>
        <button onClick={() => { const e = validate(); if (Object.keys(e).length) { setErrors(e); return; } setSubmitted(true); }} style={{ background:"#000", border:"none", padding:"0.75rem 2rem", color:"#fff", fontWeight:500, fontSize:"0.875rem", cursor:"pointer", fontFamily:"'Inter',sans-serif", letterSpacing:"0.01em" }}>
          Submit Configuration →
        </button>
        <p style={{ fontSize:9, color:"#717171", marginTop:10, fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.06em", textTransform:"uppercase" }}>Demo only — no data is collected or transmitted.</p>
      </div>
    </div>
  );
}

// ─── SALES CARD ───────────────────────────────────────────────────────────────
function SalesCard({ onRestart }) {
  return (
    <div className="cgs-animate-in" style={{ maxWidth:520, margin:"0 auto", background:"#fff", border:"1px solid #D8D9DC", padding:"2.5rem", textAlign:"center" }}>
      <div style={{ width:48, height:48, background:"#000", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 1.5rem" }}>
        <LogoMark size={24} color="#fff" />
      </div>
      <p style={{ fontSize:9, letterSpacing:"0.14em", textTransform:"uppercase", color:"#717171", fontFamily:"'IBM Plex Mono',monospace", marginBottom:"0.6rem" }}>SALES SUPPORT</p>
      <h2 style={{ fontSize:"1.15rem", fontWeight:500, color:"#000", marginBottom:"0.5rem", fontFamily:"'Inter',sans-serif", letterSpacing:"-0.01em" }}>Let's find the right solution together</h2>
      <p style={{ color:"#717171", lineHeight:1.65, marginBottom:"1.75rem", fontSize:"0.875rem", fontFamily:"'Inter',sans-serif" }}>Our application engineers can help you evaluate the right products for your specific installation.</p>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        <a href="#" target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8, background:"#000", padding:"0.7rem 1.4rem", color:"#fff", fontWeight:500, fontSize:"0.875rem", textDecoration:"none", fontFamily:"'Inter',sans-serif" }}>
          Get a Quote / Contact Sales <ArrowR />
        </a>
        <button onClick={onRestart} style={{ background:"transparent", border:"1px solid #D8D9DC", padding:"0.55rem", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>← START OVER</button>
      </div>
    </div>
  );
}


// ─── SELECTOR FLOW ────────────────────────────────────────────────────────────
function SelectorFlow({ tree, onRestart }) {
  const [stack, setStack] = useState([{ node: tree, path: [] }]);
  const [result, setResult] = useState(null);
  const [isSales, setIsSales] = useState(false);
  const [configuring, setConfiguring] = useState(false);

  const current = stack[stack.length - 1];

  const [specificResult, setSpecificResult] = useState(null);

  const handleAnswer = (opt) => {
    const label = opt.label;
    const newPath = [...current.path, label];
    if (opt.isSales) { setIsSales(true); return; }
    if (opt.specificResult) { setSpecificResult({ data: opt.specificResult, path: newPath }); return; }
    if (opt.product) { setResult({ key: opt.product, path: newPath }); return; }
    if (opt.next) { setStack(s => [...s, { node: opt.next, path: newPath }]); return; }
  };

  const handleBack = () => {
    if (configuring) { setConfiguring(false); return; }
    if (specificResult) { setSpecificResult(null); return; }
    if (result) { setResult(null); return; }
    if (isSales) { setIsSales(false); return; }
    if (stack.length > 1) setStack(s => s.slice(0, -1));
  };

  if (configuring && result) return <Configurator product={result.key} onBack={() => setConfiguring(false)} />;
  if (isSales) return <SalesCard onRestart={() => { setIsSales(false); onRestart(); }} />;
  if (specificResult) return <SpecificResultCard result={specificResult.data} path={specificResult.path} onRestart={() => { setSpecificResult(null); setStack([{ node: tree, path: [] }]); onRestart(); }} onBack={handleBack} />;
  if (result) return <ResultCard productKey={result.key} path={result.path} onConfigure={() => setConfiguring(true)} onRestart={() => { setResult(null); setStack([{ node: tree, path: [] }]); onRestart(); }} onBack={handleBack} />;

  return <QuestionStep node={current.node} onAnswer={handleAnswer} path={current.path} onBack={stack.length > 1 ? handleBack : null} />;
}

// ─── PROGRESS DOTS ────────────────────────────────────────────────────────────
function ProgressDots({ total, active }) {
  return (
    <div style={{ display:"flex", gap:4, alignItems:"center" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ width: i === active ? 20 : 6, height:3, background: i === active ? "#000" : i < active ? "#717171" : "#D8D9DC", transition:"all 0.3s" }} />
      ))}
    </div>
  );
}

// ─── COGNESENSE LOGO MARK (SVG dot-grid) ──────────────────────────────────────
function LogoMark({ size=28, color="#000" }) {
  const r = size * 0.18;
  const g = size * 0.52;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="28" cy="28" r="22" fill={color}/>
      <circle cx="72" cy="28" r="22" fill={color}/>
      <circle cx="28" cy="72" r="22" fill={color}/>
      <circle cx="72" cy="72" r="16" fill={color}/>
    </svg>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState(null);
  const [homeSelected, setHomeSelected] = useState(null);

  const MODES = [
    {
      key: "measure",
      label: "Measure",
      tagline: "Level gauges, temperature gauges, limit switches, transmitters, displays",
      brands: ["lj", "varec", "sonitus"],
      color: "#000",
      tree: MEASURE_TREE,
    },
    {
      key: "monitor",
      label: "Monitor",
      tagline: "Air quality and environmental management, sound, dust, or boundary monitoring, inventory management",
      brands: ["lj", "varec", "sonitus"],
      color: "#000",
      tree: MONITOR_TREE,
    },
    {
      key: "protect",
      label: "Protect",
      tagline: "Vacuum/pressure vents, tank blanketing valves, flame/detonation arrestors, emergency hatches/covers",
      brands: ["sj", "biogas"],
      color: "#000",
      tree: PROTECT_TREE,
    },
  ];

  const activeMode = MODES.find(m => m.key === mode);

  return (
    <div style={{
      minHeight:"100vh",
      background:"#F0F1F5",
      fontFamily:"'Inter', 'Helvetica Neue', sans-serif",
      color:"#000",
      padding:"2rem 1rem 5rem",
    }}>
      {/* Google Fonts + Brand Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { -webkit-font-smoothing: antialiased; }
        .cgs-option-btn {
          background: #fff;
          border: 1px solid #D8D9DC;
          padding: 0.85rem 1rem;
          cursor: pointer;
          text-align: left;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          transition: border-color 0.12s, background 0.12s;
          width: 100%;
          position: relative;
        }
        .cgs-option-btn:hover {
          background: #F0F1F5;
          border-color: #000;
        }
        .cgs-option-btn:hover .cgs-radio-dot {
          background: #000;
          border-color: #000;
        }
        .cgs-radio-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1.5px solid #D8D9DC;
          flex-shrink: 0;
          margin-top: 3px;
          background: #fff;
          transition: background 0.12s, border-color 0.12s;
          position: relative;
        }
        .cgs-radio-dot::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%) scale(0);
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #fff;
          transition: transform 0.12s;
        }
        .cgs-option-btn:hover .cgs-radio-dot::after {
          transform: translate(-50%, -50%) scale(1);
        }
        .cgs-tab-btn {
          flex: 1;
          padding: 0.6rem 0.5rem;
          border: none;
          cursor: pointer;
          font-size: 0.82rem;
          transition: background 0.12s, color 0.12s;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.01em;
        }
        .cgs-mode-btn {
          background: #fff;
          border: 1px solid #D8D9DC;
          padding: 0.9rem 1rem;
          cursor: pointer;
          text-align: left;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          transition: border-color 0.12s, background 0.12s;
          width: 100%;
        }
        .cgs-mode-btn:hover {
          background: #F0F1F5;
          border-color: #000;
        }
        .cgs-mode-btn:hover .cgs-radio-dot {
          background: #000;
          border-color: #000;
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cgs-animate-in {
          animation: fadeSlideUp 0.22s ease both;
        }
      `}</style>

      <div style={{ maxWidth:600, margin:"0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: mode ? "1.25rem" : "2rem" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom: mode ? "0.5rem" : "1.5rem" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <LogoMark size={26} color="#000" />
              <span style={{ fontSize:"0.9rem", fontWeight:400, color:"#000", letterSpacing:"-0.01em", fontFamily:"'Inter',sans-serif" }}>Cognesense</span>
              <span style={{ fontSize:8, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase", fontFamily:"'IBM Plex Mono',monospace", color:"#fff", background:"#000", padding:"2px 7px" }}>Portfolio Demo</span>
            </div>
            {mode && (
              <button onClick={() => { setMode(null); setHomeSelected(null); }} style={{ background:"transparent", border:"none", color:"#717171", fontSize:9, cursor:"pointer", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase", padding:0 }}>
                ← ALL CATEGORIES
              </button>
            )}
          </div>
          {!mode && (
            <div style={{ borderTop:"1px solid #D8D9DC", paddingTop:"1.5rem" }}>
              <h1 style={{ fontSize:"clamp(1.5rem, 4vw, 2rem)", fontWeight:300, color:"#000", letterSpacing:"-0.03em", lineHeight:1.1, fontFamily:"'Inter',sans-serif" }}>
                Measure. Monitor. Protect.
              </h1>
              <p style={{ color:"#717171", fontSize:"0.8rem", lineHeight:1.6, marginTop:"0.6rem", fontFamily:"'Inter',sans-serif", maxWidth:440 }}>
                Answer a few questions to identify the right solution for your application.
              </p>
            </div>
          )}
          {mode && (
            <div style={{ display:"flex", gap:0, background:"#fff", border:"1px solid #D8D9DC", overflow:"hidden" }}>
              {MODES.map((m, mi) => (
                <button key={m.key} className="cgs-tab-btn" onClick={() => setMode(m.key)} style={{ borderRight: mi < MODES.length-1 ? "1px solid #D8D9DC" : "none", fontWeight: mode === m.key ? 500 : 400, background: mode === m.key ? "#000" : "#fff", color: mode === m.key ? "#fff" : "#717171" }}>
                  {m.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Home — selection */}
        {!mode ? (
          <div className="cgs-animate-in" style={{ background:"#fff", border:"1px solid #D8D9DC" }}>
            <div style={{ borderBottom:"1px solid #D8D9DC", padding:"1.25rem 1.5rem" }}>
              <p style={{ fontSize:9, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase", color:"#717171", fontFamily:"'IBM Plex Mono',monospace", marginBottom:"0.6rem" }}>SELECT AN OPTION</p>
              <h2 style={{ fontSize:"1.05rem", fontWeight:500, color:"#000", fontFamily:"'Inter',sans-serif", letterSpacing:"-0.01em" }}>
                What would you like to do?
              </h2>
            </div>
            <div style={{ padding:"1rem 1.25rem", display:"flex", flexDirection:"column", gap:4 }}>
              {MODES.map((m) => (
                <button key={m.key}
                  className="cgs-mode-btn"
                  onClick={() => setMode(m.key)}
                >
                  <div className="cgs-radio-dot" style={{ marginTop:3 }} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:500, fontSize:9, color:"#000", textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:"0.3rem", fontFamily:"'IBM Plex Mono',monospace" }}>{m.label}</div>
                    <div style={{ fontSize:"0.82rem", color:"#717171", lineHeight:1.5, fontFamily:"'Inter',sans-serif" }}>{m.tagline}</div>
                    <div style={{ display:"flex", gap:4, marginTop:8 }}>
                      {m.brands.map(b => <BrandBadge key={b} brandKey={b} />)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div style={{ borderTop:"1px solid #F0F1F5", padding:"0.65rem 1.5rem", display:"flex", justifyContent:"flex-end" }}>
              <a href="#" target="_blank" rel="noopener noreferrer" style={{ fontSize:9, color:"#717171", textDecoration:"none", fontFamily:"'IBM Plex Mono',monospace", letterSpacing:"0.1em", textTransform:"uppercase" }}>
                TALK TO AN ENGINEER →
              </a>
            </div>
          </div>
        ) : (
          <SelectorFlow
            key={mode}
            tree={activeMode.tree}
            onRestart={() => {}}
          />
        )}

        <div style={{ textAlign:"center", marginTop:"3rem", paddingTop:"1.5rem", borderTop:"1px solid #D8D9DC" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:"0.6rem" }}>
            <LogoMark size={12} color="#D8D9DC" />
          </div>
          <p style={{ fontSize:9, color:"#D8D9DC", letterSpacing:"0.12em", fontFamily:"'IBM Plex Mono',monospace", textTransform:"uppercase" }}>
            L&J Technologies · Shand & Jurs Co. · Varec · Sonitus Systems · S&J Biogas
          </p>
        </div>
      </div>
    </div>
  );
}
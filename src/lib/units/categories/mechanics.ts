import type { Category } from "../types";
import { u } from "../define";

export const force: Category = {
  id: "force",
  name: "Force",
  description: "Mechanical force. Kilogram-force is not a mass.",
  icon: "force",
  group: "engineering",
  tags: ["engineering", "scientific"],
  canonicalUnitId: "N",
  inputMode: "decimal",
  defaultInput: { unitId: "N", value: "1" },
  presets: [
    { unitId: "N", value: "1" },
    { unitId: "kN", value: "1" },
    { unitId: "lbf", value: "1" },
    { unitId: "kgf", value: "1" },
  ],
  related: ["pressure", "mass", "torque"],
  notes: [
    {
      title: "Standard gravity",
      body: "Kilogram-force, gram-force and pound-force use the conventional standard gravity of exactly 9.80665 m/s². A kilogram of mass is not a kilogram-force except under that gravity.",
    },
  ],
  units: [
    u({ id: "mN", name: "Millinewton", symbol: "mN", factor: "0.001", system: "metric", aliases: ["millinewton"], sourceId: "si-brochure" }),
    u({ id: "N", name: "Newton", symbol: "N", factor: "1", system: "metric", aliases: ["newton"], common: true, sourceId: "si-brochure" }),
    u({ id: "kN", name: "Kilonewton", symbol: "kN", factor: "1000", system: "metric", aliases: ["kilonewton"], common: true, sourceId: "si-brochure" }),
    u({ id: "dyn", name: "Dyne", symbol: "dyn", factor: "1e-5", system: "scientific", aliases: ["dyne"], sourceId: "nist-sp811" }),
    u({ id: "gf", name: "Gram-force", symbol: "gf", factor: "0.00980665", system: "metric", aliases: ["gram force", "pond"], exactness: "defined" }),
    u({ id: "kgf", name: "Kilogram-force", symbol: "kgf", factor: "9.80665", system: "metric", aliases: ["kilogram force", "kp"], common: true, exactness: "defined" }),
    u({ id: "lbf", name: "Pound-force", symbol: "lbf", factor: "4.4482216152605", system: "imperial", aliases: ["pound force", "lbf"], common: true, exactness: "defined", sourceId: "nist-sp811" }),
    u({ id: "pdl", name: "Poundal", symbol: "pdl", factor: "0.138254954376", system: "imperial", aliases: ["poundal"], note: "The force that accelerates one pound of mass at one foot per second squared." }),
  ],
};

export const angle: Category = {
  id: "angle",
  name: "Angle",
  description: "Plane angle. The degree is the canonical unit so the common measures stay exact.",
  icon: "angle",
  group: "engineering",
  tags: ["engineering", "scientific"],
  canonicalUnitId: "deg",
  inputMode: "text",
  defaultInput: { unitId: "deg", value: "180" },
  presets: [
    { unitId: "deg", value: "45" },
    { unitId: "deg", value: "90" },
    { unitId: "deg", value: "180" },
    { unitId: "rad", value: "1" },
  ],
  compounds: [{ id: "dms", label: "Degrees, minutes, seconds", parts: ["deg", "arcmin", "arcsec"] }],
  related: ["frequency"],
  notes: [
    {
      title: "Radians and mils",
      body: "The radian factor uses π, so it is marked approximate even though the conversion is carried at high precision. The mil here is the NATO mil of exactly 1/6400 turn. Other mils (6 000, 6 283) are different and are not listed.",
    },
  ],
  units: [
    u({ id: "deg", name: "Degree", symbol: "°", factor: "1", system: "metric", aliases: ["degree", "degrees", "deg"], common: true, sourceId: "si-brochure" }),
    u({ id: "rad", name: "Radian", symbol: "rad", factor: "180/pi", system: "scientific", aliases: ["radian"], common: true, exactness: "approximate", sourceId: "si-brochure" }),
    u({ id: "mrad", name: "Milliradian", symbol: "mrad", factor: "0.18/pi", system: "scientific", aliases: ["milliradian"], exactness: "approximate" }),
    u({ id: "gon", name: "Gradian", symbol: "gon", factor: "0.9", system: "metric", aliases: ["gradian", "grad", "grade"], common: true, note: "Exactly 0.9 degrees, or 1/400 turn." }),
    u({ id: "turn", name: "Turn", symbol: "turn", factor: "360", system: "scientific", aliases: ["turn", "revolution", "rev"], common: true }),
    u({ id: "arcmin", name: "Arcminute", symbol: "′", factor: "1/60", system: "scientific", aliases: ["arcminute", "arcmin", "minute of arc"], common: true }),
    u({ id: "arcsec", name: "Arcsecond", symbol: "″", factor: "1/3600", system: "scientific", aliases: ["arcsecond", "arcsec", "second of arc"], common: true }),
    u({ id: "mil", name: "Mil (NATO)", symbol: "mil", factor: "0.05625", system: "other", aliases: ["nato mil", "angular mil"], exactness: "defined", note: "Exactly 360/6400 degrees." }),
  ],
};

export const frequency: Category = {
  id: "frequency",
  name: "Frequency",
  description: "Cycles per second, and revolutions per minute as a rotational rate.",
  icon: "frequency",
  group: "engineering",
  tags: ["engineering", "scientific"],
  canonicalUnitId: "Hz",
  inputMode: "decimal",
  defaultInput: { unitId: "Hz", value: "1" },
  presets: [
    { unitId: "Hz", value: "50" },
    { unitId: "Hz", value: "60" },
    { unitId: "kHz", value: "1" },
    { unitId: "MHz", value: "1" },
  ],
  related: ["time", "angle"],
  notes: [
    {
      title: "Revolutions per minute",
      body: "RPM is a rotational frequency: 1 rpm = 1/60 Hz. It is not an angular speed in radians, though multiplying hertz by 2π gives radians per second.",
    },
  ],
  units: [
    u({ id: "mHz", name: "Millihertz", symbol: "mHz", factor: "0.001", system: "metric", aliases: ["millihertz"], sourceId: "si-brochure" }),
    u({ id: "Hz", name: "Hertz", symbol: "Hz", factor: "1", system: "metric", aliases: ["hertz"], common: true, sourceId: "si-brochure" }),
    u({ id: "kHz", name: "Kilohertz", symbol: "kHz", factor: "1000", system: "metric", aliases: ["kilohertz"], common: true, sourceId: "si-brochure" }),
    u({ id: "MHz", name: "Megahertz", symbol: "MHz", factor: "1e6", system: "metric", aliases: ["megahertz"], common: true, sourceId: "si-brochure" }),
    u({ id: "GHz", name: "Gigahertz", symbol: "GHz", factor: "1e9", system: "metric", aliases: ["gigahertz"], common: true, sourceId: "si-brochure" }),
    u({ id: "THz", name: "Terahertz", symbol: "THz", factor: "1e12", system: "metric", aliases: ["terahertz"], sourceId: "si-brochure" }),
    u({ id: "rpm", name: "Revolution per minute", symbol: "rpm", factor: "1/60", system: "other", aliases: ["rpm", "r/min"], common: true, note: "Rotational rate. 1 rpm = 1/60 Hz." }),
  ],
};

export const fuel: Category = {
  id: "fuel-economy",
  name: "Fuel economy",
  description: "Distance per volume, and its reciprocal, volume per distance.",
  icon: "fuel",
  group: "practical",
  tags: ["practical"],
  canonicalUnitId: "kml",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "Fuel economy cannot be negative" },
  defaultInput: { unitId: "l100", value: "6" },
  presets: [
    { unitId: "l100", value: "5" },
    { unitId: "l100", value: "8" },
    { unitId: "mpg-us", value: "30" },
    { unitId: "kml", value: "15" },
  ],
  related: ["volume", "speed", "length"],
  notes: [
    {
      title: "A reciprocal scale",
      body: "Litres per 100 kilometres run in the opposite direction from the other units: a larger number is worse economy. Zero in either form is undefined in the other, and the field says so instead of showing a fabricated result. US and imperial MPG use their own gallons.",
    },
  ],
  units: [
    u({ id: "kml", name: "Kilometre per litre", symbol: "km/L", factor: "1", system: "metric", aliases: ["km/l", "kilometer per liter"], common: true }),
    u({ id: "l100", name: "Litre per 100 kilometres", symbol: "L/100 km", factor: "100", reciprocal: true, system: "metric", aliases: ["l/100km", "l/100 km"], common: true }),
    u({ id: "mpg-us", name: "Mile per gallon (US)", symbol: "mpg US", factor: "1.609344/3.785411784", system: "us", aliases: ["mpg", "us mpg"], common: true }),
    u({ id: "mpg-imp", name: "Mile per gallon (imperial)", symbol: "mpg imp", factor: "1.609344/4.54609", system: "imperial", aliases: ["imperial mpg", "uk mpg"], common: true }),
  ],
};

export const torque: Category = {
  id: "torque",
  name: "Torque",
  description: "Moment of force. Not energy, even when the unit is a newton-metre.",
  icon: "torque",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "Nm",
  inputMode: "decimal",
  defaultInput: { unitId: "Nm", value: "1" },
  presets: [
    { unitId: "Nm", value: "1" },
    { unitId: "Nm", value: "100" },
    { unitId: "lbfft", value: "1" },
  ],
  related: ["force", "energy", "power"],
  notes: [
    {
      title: "Same dimension as energy",
      body: "Torque in newton-metres is not converted to joules here. The foot-pound of torque uses the same pound-force and foot as the foot-pound of energy, and the two converters stay separate on purpose.",
    },
  ],
  units: [
    u({ id: "Nmm", name: "Newton-millimetre", symbol: "N·mm", factor: "0.001", system: "metric", aliases: ["n mm"] }),
    u({ id: "Ncm", name: "Newton-centimetre", symbol: "N·cm", factor: "0.01", system: "metric", aliases: ["n cm"] }),
    u({ id: "Nm", name: "Newton-metre", symbol: "N·m", factor: "1", system: "metric", aliases: ["newton meter", "nm"], common: true, sourceId: "si-brochure" }),
    u({ id: "kNm", name: "Kilonewton-metre", symbol: "kN·m", factor: "1000", system: "metric", aliases: ["kn m"], common: true }),
    u({ id: "lbfin", name: "Pound-inch", symbol: "lbf·in", factor: "0.1129848290276167", system: "imperial", aliases: ["lb in", "pound inch"], common: true }),
    u({ id: "lbfft", name: "Pound-foot", symbol: "lbf·ft", factor: "1.3558179483314004", system: "imperial", aliases: ["lb ft", "pound foot", "ft lb"], common: true }),
    u({ id: "ozfin", name: "Ounce-inch", symbol: "ozf·in", factor: "0.00706155181422604375", system: "us", aliases: ["oz in"] }),
    u({ id: "kgfcm", name: "Kilogram-centimetre", symbol: "kgf·cm", factor: "0.0980665", system: "metric", aliases: ["kg cm"], exactness: "defined" }),
    u({ id: "kgfm", name: "Kilogram-metre", symbol: "kgf·m", factor: "9.80665", system: "metric", aliases: ["kg m"], common: true, exactness: "defined" }),
  ],
};

export const density: Category = {
  id: "density",
  name: "Density",
  description: "Mass per volume. Specific gravity is the same number as g/cm³ for water at the usual reference.",
  icon: "density",
  group: "engineering",
  tags: ["scientific", "engineering"],
  canonicalUnitId: "kgm3",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "Density cannot be negative" },
  defaultInput: { unitId: "gcm3", value: "1" },
  presets: [
    { unitId: "gcm3", value: "1" },
    { unitId: "kgm3", value: "1000" },
    { unitId: "lbft3", value: "1" },
  ],
  related: ["mass", "volume", "kinematic-viscosity"],
  notes: [
    {
      title: "Grams per millilitre",
      body: "g/cm³, g/mL and kg/L are the same density. Water near 4 °C is about 1 g/cm³, which is why specific gravity and g/cm³ are often used as if they were identical.",
    },
  ],
  units: [
    u({ id: "kgm3", name: "Kilogram per cubic metre", symbol: "kg/m³", factor: "1", system: "metric", aliases: ["kg/m3"], common: true, sourceId: "si-brochure" }),
    u({ id: "gcm3", name: "Gram per cubic centimetre", symbol: "g/cm³", factor: "1000", system: "metric", aliases: ["g/cm3", "g/ml", "g/mL", "sg"], common: true }),
    u({ id: "gL", name: "Gram per litre", symbol: "g/L", factor: "1", system: "metric", aliases: ["g/l"], common: true }),
    u({ id: "lbft3", name: "Pound per cubic foot", symbol: "lb/ft³", factor: "0.45359237/0.028316846592", system: "imperial", aliases: ["lb/ft3"], common: true }),
    u({ id: "lbin3", name: "Pound per cubic inch", symbol: "lb/in³", factor: "0.45359237/0.000016387064", system: "us", aliases: ["lb/in3"] }),
    u({ id: "lbgal-us", name: "Pound per gallon (US)", symbol: "lb/gal US", factor: "0.45359237/0.003785411784", system: "us", aliases: ["lb/gal"] }),
    u({ id: "lbgal-imp", name: "Pound per gallon (imperial)", symbol: "lb/gal imp", factor: "0.45359237/0.00454609", system: "imperial", aliases: ["lb/imperial gallon"] }),
  ],
};

export const acceleration: Category = {
  id: "acceleration",
  name: "Acceleration",
  description: "Change of velocity, including standard gravity.",
  icon: "acceleration",
  group: "engineering",
  tags: ["scientific", "engineering"],
  canonicalUnitId: "mps2",
  inputMode: "decimal",
  defaultInput: { unitId: "g0", value: "1" },
  presets: [
    { unitId: "mps2", value: "1" },
    { unitId: "g0", value: "1" },
    { unitId: "fts2", value: "1" },
  ],
  related: ["speed", "force"],
  notes: [
    {
      title: "Standard gravity",
      body: "g₀ is the conventional standard acceleration of exactly 9.80665 m/s². Local gravity differs from that, so a measured “1 g” on a particular planet is not this unit.",
    },
  ],
  units: [
    u({ id: "mps2", name: "Metre per second squared", symbol: "m/s²", factor: "1", system: "metric", aliases: ["m/s2"], common: true, sourceId: "si-brochure" }),
    u({ id: "Gal", name: "Gal", symbol: "Gal", factor: "0.01", system: "scientific", aliases: ["gal", "galileo"], note: "Exactly 1 cm/s². Named gal, not to be confused with the gallon.", sourceId: "nist-sp811" }),
    u({ id: "fts2", name: "Foot per second squared", symbol: "ft/s²", factor: "0.3048", system: "imperial", aliases: ["ft/s2"], common: true }),
    u({ id: "ins2", name: "Inch per second squared", symbol: "in/s²", factor: "0.0254", system: "us", aliases: ["in/s2"] }),
    u({ id: "g0", name: "Standard gravity", symbol: "g₀", factor: "9.80665", system: "scientific", aliases: ["g", "standard gravity", "gee"], common: true, exactness: "defined", sourceId: "si-brochure" }),
  ],
};

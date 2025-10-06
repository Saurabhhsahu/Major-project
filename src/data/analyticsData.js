const today = new Date();
const GDate = (days) => new Date(today.getTime() - days * 24 * 60 * 60 * 1000);

export const allIncidents = [
  // Last 7 days
  { type: "Flood", date: GDate(1), urgency: "High", responseTime: 25 },
  { type: "Fire", date: GDate(2), urgency: "Critical", responseTime: 18 },
  { type: "Medical", date: GDate(3), urgency: "Medium", responseTime: 22 },
  { type: "Flood", date: GDate(5), urgency: "High", responseTime: 30 },
  { type: "Collapse", date: GDate(6), urgency: "Critical", responseTime: 45 },

  // Last 30 days
  { type: "Fire", date: GDate(10), urgency: "High", responseTime: 20 },
  { type: "Medical", date: GDate(12), urgency: "Low", responseTime: 15 },
  { type: "Flood", date: GDate(15), urgency: "Medium", responseTime: 35 },
  { type: "Cyclone", date: GDate(20), urgency: "Critical", responseTime: 50 },
  { type: "Fire", date: GDate(25), urgency: "High", responseTime: 22 },
  { type: "Flood", date: GDate(28), urgency: "Medium", responseTime: 40 },

  // Older data
  { type: "Earthquake", date: GDate(45), urgency: "Critical", responseTime: 60 },
  { type: "Fire", date: GDate(60), urgency: "High", responseTime: 25 },
  { type: "Flood", date: GDate(75), urgency: "Medium", responseTime: 38 },
];

export const resourceData = [
    { resource: 'Rescue Teams', deployed: 85, available: 15 },
    { resource: 'Medical Units', deployed: 70, available: 30 },
    { resource: 'Firefighters', deployed: 80, available: 20 },
    { resource: 'Volunteers', deployed: 65, available: 35 },
    { resource: 'Heavy Machinery', deployed: 50, available: 50 },
];
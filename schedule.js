// Wind VBC 2026-27 Season Schedule
// Edit this file to update practices and tournaments across all pages.
// Venue codes: 'FH' = Prairie Field House, 'JAC' = Johnson Athletic Complex
// Practice times are derived by day: Sunday → 9–11 AM, all other days → 4:15–6:15 PM

const SCHEDULE = {

  // Pre-season optional practices (Nov 2026)
  preseason: [
    { d: '2026-11-14', time: '12–2 PM',  venue: 'JAC' },
    { d: '2026-11-22', time: '8–10 AM', venue: 'JAC' },
    { d: '2026-11-24', time: '8–10 AM', venue: 'JAC' },
  ],

  // Season practices. Add new dates here when confirmed.
  practices: [
    {d:'2026-12-08', v:'FH'}, {d:'2026-12-11', v:'FH'}, {d:'2026-12-13', v:'JAC'},
    {d:'2026-12-15', v:'FH'}, {d:'2026-12-18', v:'JAC'}, {d:'2026-12-20', v:'JAC'},
    {d:'2026-12-21', v:'JAC'}, {d:'2026-12-23', v:'JAC'}, {d:'2026-12-28', v:'JAC'},
    {d:'2026-12-30', v:'JAC'},
    {d:'2027-01-03', v:'JAC'}, {d:'2027-01-05', v:'FH'}, {d:'2027-01-07', v:'FH'},
    {d:'2027-01-10', v:'JAC'}, {d:'2027-01-12', v:'FH'}, {d:'2027-01-14', v:'FH'},
    {d:'2027-01-19', v:'FH'}, {d:'2027-01-21', v:'FH'}, {d:'2027-01-24', v:'JAC'},
    {d:'2027-01-26', v:'FH'}, {d:'2027-01-29', v:'FH'},
    {d:'2027-02-02', v:'FH'}, {d:'2027-02-05', v:'FH'}, {d:'2027-02-07', v:'JAC'},
    {d:'2027-02-09', v:'FH'}, {d:'2027-02-11', v:'FH'}, {d:'2027-02-14', v:'JAC'},
    {d:'2027-02-16', v:'FH'}, {d:'2027-02-18', v:'FH'}, {d:'2027-02-23', v:'FH'},
    {d:'2027-02-25', v:'FH'}, {d:'2027-02-28', v:'JAC'},
    {d:'2027-03-02', v:'FH'}, {d:'2027-03-04', v:'FH'}, {d:'2027-03-09', v:'FH'},
  ],

  // Tournaments. 'location' = full venue name, 'city' = short city label for calendar.
  tournaments: [
    { name: 'JVC Winter Classic',             start: '2027-01-16', end: '2027-01-17', major: false, city: 'Milwaukee',        location: 'Baird Center, Milwaukee' },
    { name: "WI Jr's January Jam",            start: '2027-01-31', end: '2027-01-31', major: false, city: 'Pleasant Prairie', location: 'Pleasant Prairie RecPlex' },
    { name: 'Molten Wisconsin VB Fest',       start: '2027-03-06', end: '2027-03-07', major: false, city: 'Waukesha',         location: 'Center Court Sports Complex, Waukesha' },
    { name: 'Badger Regional Championship',   start: '2027-03-13', end: '2027-03-14', major: true,  city: 'Milwaukee',        location: 'Baird Center, Milwaukee' },
    { name: "Mizuno Diggin' in the Dells II", start: '2027-04-10', end: '2027-04-11', major: false, city: 'Wisconsin Dells',  location: 'Wisconsin Dells' },
    { name: 'Cream City Challenge #1',        start: '2027-04-17', end: '2027-04-17', major: false, city: 'New Berlin',       location: 'New Berlin' },
    { name: 'Cornbelt Showdown',              start: '2027-05-01', end: '2027-05-02', major: false, city: 'Franklin',         location: 'Milwaukee County Sports Complex, Franklin' },
    { name: 'JVC Grand Slam',                 start: '2027-05-15', end: '2027-05-16', major: true,  city: 'West Allis',       location: 'WI State Fair Expo Center, West Allis' },
  ],

  // Other special dates
  extras: [
    { d: '2027-05-19', label: 'Post-season get-together' },
  ],
};

// filepath: c:\Users\LENOVO\Downloads\robot\warehouse-automation-react\src\data\robots.js
// mock robots array
const STATUSES = ['Idle', 'Busy', 'Charging'];
const LOCS = ['Aisle 1','Aisle 2','Dock','Packaging','Charging Bay','Receiving'];
function rand(min,max){return Math.floor(Math.random()*(max-min+1))+min}
const robots = Array.from({length:20}).map((_,i)=>({
  id:`RB-${(1000+i).toString().slice(-4)}`,
  status:STATUSES[rand(0,2)],
  battery:rand(12,100),
  location:LOCS[rand(0,LOCS.length-1)]
}));
export default robots;
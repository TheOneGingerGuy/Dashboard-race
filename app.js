const test = require("node:test");
const { simulate } = require("./dataService");

async function getAnnouncements() {
  return simulate(["Club fair Friday", "No school Monday"], 800);
}
async function LebronLost(){
    return simulate(["Lebron lost against the team he was facing", "Lebron is now an old bum"], 1200)
}
async function name(params) {
    test
}
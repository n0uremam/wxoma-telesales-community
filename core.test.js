const test=require("node:test"),assert=require("node:assert/strict"),c=require("./core.js");
const valid={name:"Demo",owner:"Sample",date:"2027-01-04",value:"10",status:"New"};
test("validates and normalizes demo records",()=>assert.equal(c.validate(valid,["New"]).value,10));
test("rejects invalid inputs",()=>{for(const patch of [{name:""},{value:-1},{date:"2027-02-30"},{status:"bad"}])assert.throws(()=>c.validate({...valid,...patch},["New"]));});
test("filters records by search and status",()=>{assert.equal(c.filter([valid],"demo","New").length,1);assert.equal(c.filter([valid],"demo","Won").length,0);});
test("CSV escapes quotes and neutralizes formulas",()=>{assert.equal(c.csvCell('a"b'),'"a""b"');assert.equal(c.csvCell("=1+1"),'"\'=1+1"');});

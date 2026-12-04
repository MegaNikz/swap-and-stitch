/* Built-in sample data. Used when a sheet link in config.js is empty or cannot load.
   It is a copy of the files in the sample-data/ folder (browsers cannot read local
   CSV files when you double-click index.html). If you change one, change both. */
window.SAMPLE_CSV = {
  ledger: `member_code,date,action,credits
SS-0123,2026-09-01,starter,3
SS-0123,2026-09-01,donate,4
SS-0123,2026-09-08,repair,4
SS-0123,2026-09-15,take_clothes,-3
SS-0123,2026-10-02,sort,2
SS-0123,2026-10-10,take_upcycle,-3
SS-0123,2026-10-20,report,1
SS-0456,2026-09-03,starter,3
SS-0456,2026-09-03,donate,2
SS-0456,2026-09-20,sew,6
SS-0456,2026-10-05,take_clothes,-2
SS-0789,2026-09-10,starter,3
SS-0789,2026-09-10,take_clothes,-3
SS-1024,2026-10-12,starter,3
SS-1024,2026-10-19,tidy,1`,
  requests: `date,item,size,status
2026-10-01,School shirt (white),10,open
2026-10-03,Baju kurung,M,open
2026-10-05,Baby romper,6-12 months,fulfilled
2026-10-08,School trousers (navy),12,open
2026-10-12,Men's jacket,L,fulfilled
2026-10-15,Tudung (black),Free size,open`,
  impact: `metric,value
items_swapped,342
kg_saved,128
items_repaired,57
upcycled_made,46
volunteer_hours,96
active_members,38`,
};

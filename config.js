// Firebase settings for UCC Shuttle
const FB={apiKey:"AIzaSyDPshXnPWgbJP82PAXTfmmQlY0-_5JCKns",authDomain:"ucc---shuttle.firebaseapp.com",databaseURL:"https://ucc---shuttle-default-rtdb.firebaseio.com",projectId:"ucc---shuttle",storageBucket:"ucc---shuttle.firebasestorage.app",messagingSenderId:"927832880197",appId:"1:927832880197:web:f6737b3afa0a2dae8fdf2c"};
// Main shuttle terminals (where students wait)
const STOPS=[
{n:"Old Site Terminal",lat:5.105699406917218,lng:-1.2858047926786702},
{n:"Valco Hall Terminal",lat:5.116096244559358,lng:-1.2847393599030077},
{n:"Science Shuttle Station",lat:5.116879053504729,lng:-1.2921331769032913},
{n:"SRC Hall Terminal",lat:5.133418564507658,lng:-1.2871248869220018}];
const SHUTTLES=["shuttle-a","shuttle-b","shuttle-c","shuttle-d"]; const CAPACITY=40; const AVG_KMH=18;
// SCHEDULE in minutes from midnight. Mon-Fri 6:30 am - 10:00 pm, every 10 min, no break. Weekends: no service (o:0,c:0).
const wk={o:390,c:1320,f:10,b:null},off={o:0,c:0,f:10,b:null};
const SCHED={1:wk,2:wk,3:wk,4:wk,5:wk,6:off,0:off};
const fmt=m=>{const h=Math.floor(m/60)%24;return((h+11)%12+1)+":"+String(m%60).padStart(2,"0")+(h<12?" am":" pm")};

(function(){
var DB=window.DB||{enabled:false,total:0,newId:function(){return String(Math.random()).slice(2)},send:function(){return Promise.resolve()},errText:function(){return 'Couldn\u2019t send that.'},candle:function(){},report:function(){},load:function(){return Promise.resolve([])},subscribe:function(){}};
var D=Math.PI/180;
var seas=[[[28,41.2],[31.5,41.1],[35,42],[38,41],[41.5,41.5],[41.5,42.5],[39.5,43.5],[37.5,44.7],[37.5,45.5],[35,45],[33.5,44.5],[32.5,45.3],[33.8,46],[31,46.5],[30.2,45.5],[29.6,44.8],[28.6,43.5],[28,42.3]],[[47,45],[49,46.5],[53,46.8],[53,45],[51,44.5],[53,42],[54,40.5],[53,38.5],[51,36.8],[49,37.5],[49,39.5],[50.2,40.5],[49.5,41],[47.5,43]]];seas.forEach(function(s){s.sea=1});
var polys=[
[[-168,65.5],[-166,68],[-156,71.3],[-141,69.6],[-128,70],[-115,68],[-108,68],[-98,68],[-94,71.5],[-88,68],[-82,69],[-86,66],[-90,64],[-94,60],[-92,57],[-85,55.5],[-82,53],[-79,51.5],[-78,55],[-77,60],[-78,62.5],[-72,62],[-65,60],[-61,56],[-56,52],[-60,50],[-66,50],[-65,48.5],[-61,45.5],[-66,43.8],[-70,43.5],[-70,41.8],[-74,40.5],[-75.5,38],[-75.5,35.3],[-81,31.5],[-80,27],[-80.5,25.2],[-82.5,27.5],[-83,29.7],[-86,30.3],[-89,30.2],[-89.4,29],[-93,29.7],[-97,27.8],[-97.4,25.5],[-97.8,22],[-96,19],[-94.5,18.2],[-91,18.8],[-90.5,21],[-87,21.5],[-87.5,18],[-88,16],[-84,15.8],[-83.3,14],[-83.5,11],[-82,9],[-79.5,9.5],[-77.5,8.5],[-78,7.5],[-80,7.3],[-81,8.2],[-83.5,8.5],[-85.7,10.2],[-87.5,13],[-91,13.8],[-94.5,16],[-97,15.8],[-101,17.3],[-105.5,20],[-105.3,22.5],[-108,25],[-110.5,27.8],[-112.8,31],[-114.8,31.8],[-114.3,30],[-112.5,27.5],[-110.5,24.5],[-109.6,23],[-112,24.8],[-114.5,28],[-116.5,30.8],[-117.1,32.5],[-118.5,34],[-120.5,34.5],[-122.5,37.5],[-124.2,40.3],[-124.1,43],[-124,46.3],[-124.7,48.4],[-125,50],[-128,51.5],[-130,54],[-133,57],[-136,58.8],[-140,59.8],[-145,60.3],[-151.5,59.2],[-154,58.5],[-158,56.5],[-163,54.8],[-160,56],[-157,58.5],[-162,58.8],[-165,61],[-164.5,63],[-161,64.5],[-166,65]],
[[-73,78],[-67,80],[-60,82],[-40,83.5],[-22,82],[-18,77],[-20,72],[-24,70],[-32,68],[-40,65],[-43,60],[-48,61],[-52,65],[-54,69],[-58,75]],
[[-80,63.5],[-77,65],[-72,67],[-68,70],[-72,72],[-80,73.5],[-88,73.8],[-85,70],[-81,67]],
[[-118,71],[-108,73],[-102,71.5],[-107,69],[-115,69]],
[[-90,77],[-78,76.5],[-62,81],[-75,83],[-90,81.5]],
[[-85,21.8],[-82,23.1],[-79,22.5],[-77,20.5],[-75,19.9],[-77.5,19.8],[-80,21.7]],
[[-77.5,8.5],[-75.5,10.8],[-72,12],[-70,11.5],[-66,10.6],[-62,10.7],[-60,8.5],[-57,6],[-52,5],[-50,1.5],[-50,-1],[-44,-2.5],[-40,-3],[-35,-5.5],[-35,-9],[-37.5,-13],[-39,-17],[-40,-20],[-42,-23],[-46,-24],[-48.5,-26],[-49,-29],[-52,-32.5],[-54,-34.5],[-58,-34.5],[-57,-36.5],[-62,-39],[-65,-41],[-64,-42.8],[-67,-46],[-66,-48],[-69,-51],[-68.5,-52.5],[-71,-54],[-74,-52],[-75.5,-48],[-74,-43],[-73.5,-38],[-71.5,-33],[-71.5,-28],[-70.3,-23],[-70.3,-18.5],[-75,-15],[-77,-12],[-79,-8],[-81.2,-5.8],[-80,-3],[-80.5,-1],[-80,1],[-78.5,2.5],[-77.5,6]],
[[-9.5,37],[-8.9,38.5],[-9.5,40],[-8.8,42],[-9.2,43.2],[-3,43.4],[-1.2,46],[-2.5,47.3],[-4.7,48.2],[-1.5,48.7],[0,49.6],[1.6,50.9],[3.5,51.4],[4.8,53],[8.5,53.7],[8.7,55.5],[8.6,57],[10.6,57.7],[10.2,55.5],[11,54],[14,54],[18.5,54.7],[21,55.2],[21.5,57.5],[24,57.2],[23.5,59.2],[28,59.5],[30,60],[26,60.4],[22.5,60],[21.5,61.5],[21.2,63],[25,65],[22,65.8],[17.5,62],[17.5,60.7],[18.5,59.5],[16.5,57],[15.5,56],[13,55.5],[12.5,56.5],[11.5,58.8],[10.5,59.5],[8,58.1],[5.5,58.8],[5.2,61],[7,62.8],[11,64.5],[14,67.5],[18,69.7],[23,70.7],[28,71],[31,70],[33,69.3],[41,67.5],[40,66.2],[35,66.3],[34.5,64.5],[40.5,64.8],[44,66],[44,68.5],[53,68.8],[60,69.9],[66,69.5],[68.5,73],[75,72.5],[80,73.5],[87,75],[100,76.5],[105,77.7],[113,74],[122,73.5],[130,71],[140,72.5],[150,71.5],[160,69.5],[170,70],[180,69],[180,65],[177,62.5],[170,60],[164,59.8],[162.5,57],[161.5,54.5],[156.5,51],[155.8,56],[158.5,61],[152,59.5],[143,59.3],[137,54.5],[141,53],[140.5,50],[138,46],[135,43.5],[131,42.8],[129.7,41],[128,39.5],[129.4,37],[129.2,35.2],[126.5,34.5],[126.5,37],[125,38.5],[124.5,40],[121.5,39],[121.5,40.8],[119,39],[117.7,38.5],[118.5,37.2],[120.8,37.5],[122.4,37],[120.5,36],[119.2,34.5],[121.8,31.8],[122,30],[120.5,27],[118,24.5],[115,22.8],[111,21.5],[110.4,20.3],[108,21.5],[106.5,20],[105.8,19],[108.8,15.5],[109.3,12],[107,10.4],[105,8.7],[104.8,10.5],[102.5,12],[100.9,13.3],[100,12.2],[99.2,10],[100.4,7.5],[102.3,6.2],[103.4,4.6],[103.5,1.4],[101.5,2.8],[100.5,4.5],[100.2,6.8],[98.3,8.2],[98.5,10.5],[98.6,13],[97.7,16.5],[94.3,16],[94.5,18.5],[92.3,20.5],[91.5,22.5],[89,21.8],[87,21.5],[86.5,20.2],[84.5,18.5],[82,16.5],[80.2,15.5],[80.2,13],[79.8,10.3],[78.2,8.9],[77.5,8.1],[76.3,9.5],[75,12.5],[74.2,15],[73,17.5],[72.8,20],[72.5,21.3],[70.5,20.8],[69,22.4],[68.2,23.6],[67,24.8],[66.5,25.3],[62,25.2],[58,25.5],[57,27],[54.5,26.5],[51.5,27.8],[50,30],[48.8,30],[48,29.5],[48.5,28],[50,26.5],[51.2,24.5],[53,24],[55,25],[56.3,26.2],[56.5,24.5],[58.5,23.5],[59.8,22.5],[58.5,20.5],[57.8,19],[55.2,17],[52,16],[48.5,14],[45,12.8],[43.3,12.8],[42.8,15],[40.5,19.5],[38.5,23.5],[36.5,26],[35,28.2],[34.9,29.5],[34.2,31.3],[35,33],[35.9,35.7],[36.2,36.8],[34,36.2],[32.5,36.1],[30.5,36.5],[28,36.7],[27.2,37.5],[26.3,39.3],[26.7,40.9],[24,40.8],[22.8,40.2],[23.5,38.2],[23,36.5],[21.5,36.8],[21,38.5],[19.5,40.2],[19.4,41.8],[16.5,43.5],[13.7,45.2],[12.3,45.3],[12.5,44],[14,42.2],[16,41.5],[18.5,40.2],[17,39.2],[16.5,38],[15.7,40],[12.5,41.5],[10.2,43.8],[8.5,44.3],[6,43.1],[3.2,43.2],[3,42],[0.8,41],[-0.3,39.5],[0,38.7],[-1.5,37.5],[-4.5,36.7],[-5.6,36],[-7.4,37.2]],
[[-5.9,35.8],[-2,35.1],[3,36.8],[10,37.3],[11,35],[10.2,33.5],[15,32.3],[19,30.3],[20,32.5],[23,32.6],[29,30.9],[32.3,31.2],[32.5,29.9],[33.5,27],[35.5,24],[37,21],[38.5,18],[41,14.8],[43,12.5],[44.5,10.5],[51,11.8],[51,10.4],[48,5],[44,1.5],[41,-2],[39.5,-5],[39,-9],[40.5,-11],[40.5,-15],[37,-18],[35,-20],[35.5,-24],[32.8,-26],[32.5,-29],[30,-31.5],[27,-33.5],[22,-34],[18.4,-34.2],[17.5,-30.5],[15,-26],[14.5,-22],[11.8,-17],[13.5,-12],[12.2,-6],[9,-1],[9.7,3.5],[8.5,4.5],[5,5.8],[1,6],[-2,4.8],[-7.5,4.4],[-11,6.8],[-13.5,9.5],[-16.8,12.5],[-17.4,14.7],[-16.5,19.5],[-16,23],[-13,27.7],[-10,29.5],[-9.8,31.5],[-7,33.7]],
[[49.3,-12],[50.5,-15.5],[49.3,-18],[47,-24.5],[44.5,-25],[43.3,-22],[44.4,-16.5],[47,-15]],
[[113.5,-22],[114,-26],[115,-34],[118,-35],[123,-34],[126,-32.3],[131,-31.5],[134,-32.8],[137.8,-33.2],[137.5,-35.2],[139.5,-36],[140,-38],[144,-38.4],[146,-39],[150,-37.5],[151,-33.8],[153.5,-28.5],[153,-25],[150,-22.5],[146.5,-19],[145.3,-15],[143.5,-14],[142.5,-10.7],[141.5,-13],[141.4,-17],[139,-17.5],[136,-15.5],[135.5,-12.2],[132.5,-11.5],[130.2,-12.4],[129,-15],[125.5,-14],[122.3,-17.5],[121,-19.5],[118,-20.4],[114.5,-21.7]],
[[144.7,-40.7],[148.3,-40.9],[148,-43],[146,-43.6],[145,-42]],
[[172.7,-34.4],[175,-36.8],[178.5,-37.6],[176,-39.5],[175,-41.5],[174.8,-39.5],[173.8,-39.2],[174.5,-37.2]],
[[172.7,-40.5],[174.3,-41.3],[173,-43.5],[171,-44.5],[170.5,-46],[168.3,-46.6],[166.5,-45.8],[168,-44],[171.5,-41.8]],
[[-5.7,50.1],[-3,50.6],[1.3,51.2],[1.7,52.7],[0.2,53.5],[-1.5,55],[-2,56.2],[-1.8,57.5],[-3.5,58.6],[-5,58.6],[-6.3,57.5],[-5.5,55.5],[-4.8,54.7],[-3.1,54.9],[-3,53.4],[-4.6,52.7],[-5.2,51.7],[-4,51]],
[[-10,51.7],[-6.3,52.2],[-6,54],[-5.5,54.8],[-7.5,55.3],[-8.7,54.3],[-10,53.5]],
[[-24,65.5],[-22,64],[-18,63.4],[-14,64.5],[-13.5,65.5],[-16,66.5],[-20,66.2],[-23.5,66.2]],
[[130.9,34],[132.5,35.4],[135.5,35.7],[137,37],[139.5,38.5],[140,40.7],[141.5,41.5],[142,39.5],[141,37],[140.8,35.7],[139.8,35],[138.5,34.6],[136.8,34.5],[135.2,33.5],[135.2,34.5],[133,34.3],[131,33.9]],
[[140,41.5],[141.5,42.8],[145.5,43.3],[143.5,44.5],[141.7,45.5],[141.3,43.2]],
[[130,31.3],[131.5,31.5],[131.8,33.6],[130,33.5],[129.7,32.5]],
[[79.8,9.5],[81.8,7.5],[81.2,6],[80,6],[79.8,7.8]],
[[95.3,5.6],[98,4],[100,2],[103.5,-1],[106,-3],[105.8,-5.8],[104.5,-5.8],[101.5,-3],[98.5,0.5],[96,3.5]],
[[105.2,-6.8],[108,-6.3],[111,-6.5],[114.5,-7.7],[114.4,-8.7],[110,-8.2],[106.5,-7.4]],
[[109,1.5],[111,1.8],[113,3.2],[115.5,5.3],[117,7],[119,5.2],[118,2.5],[117.5,0.5],[116.7,-3],[115.5,-3.9],[113.5,-3.2],[110.2,-2.8],[109.5,-1]],
[[131,-1],[134,-0.8],[138,-1.7],[141,-2.7],[145,-4.5],[147.5,-6.2],[147.5,-8.2],[150.5,-10.4],[147,-10],[144,-7.8],[141,-9],[138,-8.3],[137.8,-5.5],[135.5,-4.2],[133,-4],[132.5,-2.8],[131,-1.5]],
[[120.5,18.5],[122.3,18.5],[122,16],[121.7,14.2],[123.9,13.1],[121.5,13.5],[120.6,14.6],[119.9,16.3]],
[[122,7],[124,8.8],[126.5,9],[126.5,6.5],[125.5,5.8],[124,6.5],[122.5,7.4]],
[[-180,-72],[-120,-74],[-60,-65],[0,-70],[60,-67],[120,-66],[180,-72],[180,-90],[-180,-90]]
].concat(seas);
var polysOld=[
[[-168,66],[-162,70],[-140,70],[-125,70],[-95,72],[-82,68],[-62,60],[-56,52],[-66,45],[-70,42],[-76,35],[-81,30],[-80,25],[-83,29],[-90,29],[-97,26],[-97,20],[-91,18],[-87,21],[-84,15],[-83,10],[-78,8],[-80,8],[-86,12],[-92,15],[-105,20],[-110,24],[-113,31],[-117,32],[-123,38],[-124,46],[-130,54],[-140,60],[-152,59],[-165,55],[-158,58],[-166,62]],
[[-55,60],[-45,60],[-20,70],[-20,80],[-45,83],[-65,80],[-70,76],[-55,68]],
[[-78,8],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-6],[-39,-15],[-42,-23],[-48,-28],[-58,-36],[-65,-42],[-68,-52],[-72,-54],[-75,-48],[-73,-38],[-71,-28],[-70,-18],[-76,-14],[-81,-5],[-80,0]],
[[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,58],[5,62],[15,68],[28,71],[45,68],[60,70],[80,73],[105,77],[130,72],[160,70],[180,68],[180,65],[170,60],[160,58],[156,51],[142,52],[140,45],[130,42],[127,35],[122,40],[121,31],[117,23],[108,21],[106,10],[100,13],[104,2],[98,8],[98,16],[92,22],[87,21],[80,15],[77,8],[73,18],[67,25],[57,25],[56,27],[48,30],[50,26],[56,24],[59,22],[52,16],[43,13],[35,28],[34,31],[36,36],[27,37],[26,40],[23,36],[19,40],[13,45],[16,38],[9,44],[3,43],[-1,37]],
[[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[35,28],[43,12],[51,12],[48,5],[40,-3],[40,-15],[35,-24],[32,-29],[20,-35],[18,-32],[12,-17],[13,-6],[9,4],[-8,4],[-17,14]],
[[114,-22],[122,-18],[130,-12],[136,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[135,-34],[129,-32],[115,-34]],
[[-5,50],[1,51],[-2,57],[-6,58]],
[[130,32],[135,34],[141,38],[142,45],[140,41]],
[[172,-35],[178,-38],[174,-42],[168,-46],[170,-42]],
[[95,5],[106,-6],[118,-9],[105,-6],[98,2]],
[[119,-1],[125,1],[116,7],[110,1]],
[[117,6],[126,8],[122,18],[120,14]]
];
function inPoly(x,y,p){var c=false;for(var i=0,j=p.length-1;i<p.length;j=i++){var a=p[i],b=p[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
var cr=[[[-150,70],[-140,20],[-155,-30],[-140,-70]],[[-60,80],[-70,30],[-50,-20],[-65,-75]],[[20,80],[10,30],[30,-20],[15,-75]],[[100,80],[110,30],[90,-20],[105,-75]],[[-180,35],[-90,40],[0,30],[90,38],[180,35]],[[-180,-30],[-90,-35],[0,-28],[90,-34],[180,-30]]];
var SEALS=['#8c2530','#2f5d3a','#2b3f6e','#a8741f','#5a2d63'];
function rnd(s){s=Math.sin(s*127.1)*43758.5;return s-Math.floor(s)}
function seal(x,y,r,col){ctx.fillStyle='rgba(30,15,5,.35)';ctx.beginPath();ctx.arc(x+1.5,y+2,r,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();for(var i=0;i<16;i++){var a=i/16*6.283,rr=r*(1+(rnd(i*3.7)>.5?.1:-.05));ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,r*.62,0,7);ctx.stroke()}
function scrap(x,y,w,sd,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();var n=11;for(var i=0;i<n;i++){var a=i/n*6.283,r=1+(rnd(sd+i)-.5)*.55;var px=Math.cos(a)*w*r*1.15,py=Math.sin(a)*w*r*.8;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fillStyle='#f1e6cc';ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=5;ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.2;ctx.stroke();ctx.strokeStyle='rgba(80,55,40,.55)';ctx.lineWidth=.8;for(var k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-w*.65,-w*.35+k*w*.3);ctx.lineTo(w*(.1+rnd(sd+k)*.5),-w*.35+k*w*.3);ctx.stroke()}if(col)seal(w*.5,w*.3,w*.36,col);ctx.restore()}
var nz=document.createElement('canvas');nz.width=nz.height=200;(function(){var c=nz.getContext('2d');for(var i=0;i<2600;i++){c.fillStyle='rgba('+(Math.random()<.5?'90,60,30':'255,250,235')+','+(Math.random()*.12).toFixed(2)+')';c.fillRect(Math.random()*200,Math.random()*200,1+Math.random()*1.5,1+Math.random()*1.5)}c.strokeStyle='rgba(120,90,60,.08)';for(i=0;i<90;i++){var x=Math.random()*200,y=Math.random()*200;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.random()*14-7,y+Math.random()*14-7);c.stroke()}})();
function env(x,y,w,h,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.shadowColor='rgba(0,0,0,.65)';ctx.shadowBlur=14;ctx.shadowOffsetY=5;ctx.fillStyle='#e9dcbd';ctx.fillRect(-w/2,-h/2,w,h);ctx.shadowColor='transparent';ctx.shadowOffsetY=0;ctx.strokeStyle='rgba(90,60,40,.45)';ctx.lineWidth=1;ctx.strokeRect(-w/2,-h/2,w,h);ctx.beginPath();ctx.moveTo(-w/2,-h/2);ctx.lineTo(0,h*.08);ctx.lineTo(w/2,-h/2);ctx.moveTo(-w/2,h/2);ctx.lineTo(-w*.1,0);ctx.moveTo(w/2,h/2);ctx.lineTo(w*.1,0);ctx.stroke();if(col)seal(0,h*.08,w*.09,col);ctx.restore()}
function pen(x,y,len,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=8;ctx.shadowOffsetY=4;ctx.fillStyle='#17110d';ctx.fillRect(-len/2,-4.5,len,9);ctx.shadowColor='transparent';ctx.shadowOffsetY=0;ctx.fillStyle='#b8924a';ctx.fillRect(len*.18,-5,5,10);ctx.fillRect(len*.3,-5,2,10);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(-len/2,-3.5,len,2);ctx.fillStyle='#c9a85c';ctx.beginPath();ctx.moveTo(len/2,-4.5);ctx.lineTo(len/2+24,0);ctx.lineTo(len/2,4.5);ctx.closePath();ctx.fill();ctx.restore()}
function ink(x,y,r){ctx.save();ctx.shadowColor='rgba(0,0,0,.65)';ctx.shadowBlur=14;ctx.shadowOffsetY=5;var g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#3a4a78');g.addColorStop(.6,'#10152b');g.addColorStop(1,'#05070f');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.shadowColor='transparent';ctx.shadowOffsetY=0;ctx.fillStyle='#2a1c12';ctx.beginPath();ctx.arc(x,y,r*.48,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.arc(x-r*.45,y-r*.5,r*.14,0,7);ctx.fill();ctx.restore()}
var stars=[];for(var s0=0;s0<140;s0++)stars.push({x:rnd(s0*2+1),y:rnd(s0*3+2)*.85,r:.4+rnd(s0+4)*1.1,ph:rnd(s0+6)*9});
var city=[];for(var c0=0;c0<36;c0++)city.push({x:c0/36,w:.02+rnd(c0+11)*.025,h:.04+rnd(c0+12)*.13});
function bar(x,y,w,h){var g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#4d3828');g.addColorStop(1,'#2a1c13');ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}
function win(ts){var sh=Math.max(36,H*.09),wx=10,wy=6,ww=W-20,wh=H-sh-wy-4;
var g=ctx.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#04061a');g.addColorStop(.6,'#15153a');g.addColorStop(1,'#3b2a4a');ctx.fillStyle=g;ctx.fillRect(wx,wy,ww,wh);
ctx.save();ctx.beginPath();ctx.rect(wx,wy,ww,wh);ctx.clip();
ctx.fillStyle='#fff6e0';stars.forEach(function(s){ctx.globalAlpha=.2+.6*Math.pow(Math.sin(ts/1300+s.ph),2);ctx.beginPath();ctx.arc(wx+s.x*ww,wy+s.y*wh,s.r,0,7);ctx.fill()});ctx.globalAlpha=1;
var mx=wx+ww*.8,my=wy+wh*.2,mr=Math.min(ww,wh)*.04+10,mg=ctx.createRadialGradient(mx,my,mr*.8,mx,my,mr*5);mg.addColorStop(0,'rgba(230,235,255,.3)');mg.addColorStop(1,'rgba(230,235,255,0)');ctx.fillStyle=mg;ctx.beginPath();ctx.arc(mx,my,mr*5,0,7);ctx.fill();ctx.fillStyle='#f3efe0';ctx.beginPath();ctx.arc(mx,my,mr,0,7);ctx.fill();ctx.fillStyle='rgba(150,150,140,.35)';[[-.3,-.2,.22],[.25,.15,.3],[-.1,.45,.15]].forEach(function(c){ctx.beginPath();ctx.arc(mx+c[0]*mr,my+c[1]*mr,c[2]*mr,0,7);ctx.fill()});
for(var k=0;k<4;k++){var cx2=((k*.31+ts*.000004*(1+k*.3))%1.3-.15)*ww+wx,cy2=wy+wh*(.15+k*.15),cg=ctx.createRadialGradient(cx2,cy2,0,cx2,cy2,ww*.14);cg.addColorStop(0,'rgba(130,130,180,.2)');cg.addColorStop(1,'rgba(130,130,180,0)');ctx.save();ctx.translate(cx2,cy2);ctx.scale(2.2,.35);ctx.translate(-cx2,-cy2);ctx.fillStyle=cg;ctx.beginPath();ctx.arc(cx2,cy2,ww*.14,0,7);ctx.fill();ctx.restore()}
city.forEach(function(b){var bx=wx+b.x*ww,bw=b.w*ww,bh=b.h*wh,by=wy+wh-bh;ctx.fillStyle='#0a0a1c';ctx.fillRect(bx,by,bw+1,bh);for(var q=0;q<4;q++){if(rnd(b.x*97+q)>.5){ctx.fillStyle='rgba(255,207,138,'+(.5+.4*Math.sin(ts/900+q+b.x*50))+')';ctx.fillRect(bx+bw*(.2+(q%2)*.45),by+bh*(.2+Math.floor(q/2)*.35),Math.max(1.5,bw*.18),2)}}});
ctx.restore();
bar(wx-4,wy-4,ww+8,10);bar(wx-4,wy+wh-6,ww+8,10);bar(wx-4,wy-4,10,wh+8);bar(wx+ww-6,wy-4,10,wh+8);bar(wx+ww/2-4,wy,8,wh);bar(wx,wy+wh*.5-4,ww,8);
var sy=wy+wh+4,sg=ctx.createLinearGradient(0,sy,0,H);sg.addColorStop(0,'#5d4331');sg.addColorStop(.1,'#3c2a1d');sg.addColorStop(1,'#1e130d');ctx.fillStyle=sg;ctx.fillRect(0,sy,W,H-sy);ctx.fillStyle='rgba(255,220,170,.2)';ctx.fillRect(0,sy,W,2)}
function props(){var u=Math.min(W,H)/700;ctx.globalAlpha=.9;env(W*.87,H*.2,120*u,80*u,.35,SEALS[0]);env(W*.91,H*.74,110*u,74*u,-.5,SEALS[2]);env(W*.1,H*.1,104*u,70*u,-.22,SEALS[1]);pen(W*.72,H*.93,150*u,-.22);ink(W*.94,H*.5,16*u+6);ctx.globalAlpha=1}
var sh=document.createElement('canvas');sh.width=sh.height=160;var shx=sh.getContext('2d'),shd=shx.createImageData(160,160);
function shade(ts){var N=160,d=shd.data,sl=-(ts/240000)*6.283185,sp=.3,dl=sl-lam0,cp=Math.cos(sp),c0=Math.cos(phi0),s0=Math.sin(phi0),sx=cp*Math.sin(dl),sy=c0*Math.sin(sp)-s0*cp*Math.cos(dl),sz=s0*Math.sin(sp)+c0*cp*Math.cos(dl);
for(var j=0;j<N;j++){var v=(j+.5)/N*2-1;for(var i=0;i<N;i++){var u=(i+.5)/N*2-1,r2=u*u+v*v,k=(j*N+i)*4;if(r2>1){var rr=Math.sqrt(r2);u/=rr;v/=rr;r2=1}var L=u*sx-v*sy+Math.sqrt(1-r2)*sz,t=(.2-L)/.45;t=t<0?0:t>1?1:t;t=t*t*(3-2*t);var tw=Math.max(0,1-Math.abs(L-.04)/.16);d[k]=14+tw*95;d[k+1]=10+tw*38;d[k+2]=44-tw*14;d[k+3]=t*165}}
shx.putImageData(shd,0,0);return sh}
var mo=[];for(var q1=0;q1<45;q1++)mo.push({x:rnd(q1),y:rnd(q1+50),s:.4+rnd(q1+9)*1.3,v:.00002+rnd(q1+3)*.00005,ph:rnd(q1+7)*6});
var tornSeed=[{name:'',text:'I wrote this three times and tore it up every time.'},{name:'Rin',to:'my brother',text:'You were right, and I was too proud to say so.'},{name:'',text:'I almost sent it. Then I didn\u2019t.'},{name:'Tom\u00e1s',text:'Half of this letter is missing on purpose.'},{name:'',to:'her',text:'I never learned how to say sorry out loud.'},{name:'Wen',text:'It was never your fault. I just needed someone to blame.'},{name:'',text:'I tore it up because you would have read it.'},{name:'Ife',to:'myself',text:'You did the best you could. Please believe that.'},{name:'',text:'Some things are easier to say to the sky.'},{name:'Adela',to:'Grandma',text:'I still cook your recipe wrong, and it still tastes like you.'}];
var fl=tornSeed.map(function(m,q0){m.t=Date.now()-q0*864e5*3;m.torn=1;return{m:m,a:q0/10*6.283+rnd(q0)*.4,d:1.18+rnd(q0+9)*.4,sp:(rnd(q0+3)-.5)*.00012+.00006,sd:q0*5.1,s:12+rnd(q0+5)*7,r:rnd(q0+7)*6}});
var dots=[];
for(var lat=-60;lat<=82;lat+=3){var st=3/Math.max(Math.cos(lat*D),.2);for(var lon=-180;lon<180;lon+=st){for(var k=0;k<polys.length;k++){if(inPoly(lon,lat,polys[k])){dots.push([lon*D,lat*D,Math.sin(lat*D),Math.cos(lat*D)]);break}}}}

function smoothPoly(pg){if(pg.some(function(p){return p[1]<=-85}))return pg;var n=pg.length,out=[];for(var i=0;i<n;i++){var a=pg[(i+n-1)%n],b=pg[i],c=pg[(i+1)%n],d=pg[(i+2)%n];for(var k=0;k<5;k++){var t=k/5,t2=t*t,t3=t2*t;out.push([.5*(2*b[0]+(-a[0]+c[0])*t+(2*a[0]-5*b[0]+4*c[0]-d[0])*t2+(-a[0]+3*b[0]-3*c[0]+d[0])*t3),.5*(2*b[1]+(-a[1]+c[1])*t+(2*a[1]-5*b[1]+4*c[1]-d[1])*t2+(-a[1]+3*b[1]-3*c[1]+d[1])*t3)])}}out.sea=pg.sea;return out}
polys=polys.map(smoothPoly);
var msgs=[
{lat:14.6,lon:121,name:"M.",text:"Dad, I never told you I kept every voicemail."},
{lat:35.7,lon:139.7,name:"",text:"I was proud of you. I just never found the right moment."},
{lat:48.9,lon:2.3,name:"Camille",text:"I still take the long way past your street."},
{lat:40.7,lon:-74,name:"",text:"You were right about me. I hope you’re happy now."},
{lat:-1.3,lon:36.8,name:"Amani",text:"Thank you for staying that night. You never knew how much it mattered."},
{lat:-33.9,lon:151.2,name:"",text:"I forgave you years ago. I just never said it."},
{lat:-22.9,lon:-43.2,name:"L.",text:"I was never angry. I was afraid you’d leave first."},
{lat:64.1,lon:-21.9,name:"",text:"I wrote you forty letters. I kept every one."},
{lat:30,lon:31.2,name:"",text:"Your laugh is the first thing I forget and the last thing I stop hearing."},
{lat:19.1,lon:72.9,name:"Priya",text:"I’m sorry I didn’t call back."}
];
var now=Date.now();msgs.forEach(function(m,i){m.t=now-i*864e5*9;m.lit=[12,3,0,7,1,19,0,5,2,0][i];m.to=['','my son','','','whoever stayed','my sister','','','',''][i]});

var cv=document.getElementById('c'),ctx=cv.getContext('2d'),W,H,R,cx,cy,dpr;
var last=-1e9,zoom=1,zt=1,baseR,lam0=121*D,phi0=15*D,vel=.0012,drag=false,lastX,lastY,moved=0,target=null,draft=null,sel=null,t0=0;
function size(){dpr=window.devicePixelRatio||1;var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);baseR=Math.min(W,H)*.44;R=baseR*zoom;cx=W/2;cy=H/2}
window.addEventListener('resize',size);size();

function proj(l,p){var dl=l-lam0,cp=Math.cos(p),sp=Math.sin(p),c0=Math.cos(phi0),s0=Math.sin(phi0);return{x:cx+R*cp*Math.sin(dl),y:cy-R*(c0*sp-s0*cp*Math.cos(dl)),z:s0*sp+c0*cp*Math.cos(dl)}}
function inv(px,py){var x=(px-cx)/R,y=-(py-cy)/R,rho=Math.hypot(x,y);if(rho>1)return null;var c=Math.asin(rho),c0=Math.cos(phi0),s0=Math.sin(phi0);if(rho===0)return{lat:phi0,lon:lam0};var p=Math.asin(Math.cos(c)*s0+y*Math.sin(c)*c0/rho);var l=lam0+Math.atan2(x*Math.sin(c),rho*c0*Math.cos(c)-y*s0*Math.sin(c));return{lat:p,lon:l}}

function draw(ts){requestAnimationFrame(draw);zoom+=(zt-zoom)*.15;R=baseR*zoom;
 var dt=ts-t0;t0=ts;ctx.clearRect(0,0,W,H);
 props();fl.forEach(function(f){var a=f.a+ts*f.sp,x=cx+Math.cos(a)*R*f.d,y=cy+Math.sin(a)*R*f.d*.85+Math.sin(ts/1500+f.sd)*5;f._x=x;f._y=y;ctx.globalAlpha=.85*Math.min(1,(ts-(f.born||-1e9))/1200);scrap(x,y,f.s,f.sd,f.r+ts/6000*(f.sp>0?1:-1),null)});ctx.globalAlpha=1;
 ctx.fillStyle='#ffd9a0';mo.forEach(function(o){var y=((o.y-ts*o.v)%1+1)%1,x=o.x+Math.sin(ts/2500+o.ph)*.012;ctx.globalAlpha=.18+.12*Math.sin(ts/3000+o.ph*3);ctx.beginPath();ctx.arc(x*W,y*H,o.s,0,7);ctx.fill()});ctx.globalAlpha=1;
 if(target){var dl=target.lon-lam0;while(dl>Math.PI)dl-=2*Math.PI;while(dl<-Math.PI)dl+=2*Math.PI;lam0+=dl*.08;phi0+=(target.lat-phi0)*.08;if(Math.abs(dl)<.002&&Math.abs(target.lat-phi0)<.002)target=null}
 else if(!drag&&ts-last>5000&&!draft&&!sel){lam0+=vel*Math.min(dt,50)/16}
 var g=ctx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.25);g.addColorStop(0,'rgba(255,200,130,.27)');g.addColorStop(1,'rgba(255,200,130,0)');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R*1.25,0,7);ctx.fill();
 var o=ctx.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);o.addColorStop(0,'#f5ecd9');o.addColorStop(1,'#cdb994');
 ctx.fillStyle=o;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
 ctx.fillStyle='rgba(78,52,38,.85)';
 var c0=Math.cos(phi0),s0=Math.sin(phi0);
 for(var i=0;i<dots.length;i++){var d=dots[i],dl=d[0]-lam0,z=s0*d[2]+c0*d[3]*Math.cos(dl);if(z<=0)continue;
  var x=cx+R*d[3]*Math.sin(dl),y=cy-R*(c0*d[2]-s0*d[3]*Math.cos(dl));}
 ctx.globalAlpha=1;
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
 polys.forEach(function(pg){var pts=[];for(var i=0;i<pg.length;i++){var a=pg[i],b=pg[(i+1)%pg.length],st=Math.max(1,Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))/3));for(var u=0;u<st;u++){var f=u/st,q=proj((a[0]+(b[0]-a[0])*f)*D,(a[1]+(b[1]-a[1])*f)*D),x=q.x,y=q.y,v=q.z>=0;if(!v){var dx=x-cx,dy=y-cy,l=Math.hypot(dx,dy)||1;x=cx+dx/l*R;y=cy+dy/l*R}pts.push([x,y,v])}}
 ctx.beginPath();pts.forEach(function(p,j){j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});ctx.closePath();ctx.fillStyle=pg.sea?'#e4d4b3':'rgba(125,92,64,.6)';ctx.fill();
 ctx.beginPath();var pen=false;pts.concat([pts[0]]).forEach(function(p){if(p[2]){pen?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);pen=true}else pen=false});ctx.strokeStyle='rgba(55,34,24,.9)';ctx.lineWidth=1.3;ctx.lineJoin='round';ctx.stroke()});
 cr.forEach(function(pl){for(var s=0;s<2;s++){ctx.strokeStyle=s?'rgba(255,248,230,.5)':'rgba(70,45,30,.3)';ctx.lineWidth=1;ctx.beginPath();var pen=false;for(var i=0;i<pl.length-1;i++){for(var u=0;u<=8;u++){var a=pl[i],b=pl[i+1],f=u/8,q=proj((a[0]+(b[0]-a[0])*f)*D,(a[1]+(b[1]-a[1])*f)*D);if(q.z>0){if(pen)ctx.lineTo(q.x+s,q.y+s);else{ctx.moveTo(q.x+s,q.y+s);pen=true}}else pen=false}}ctx.stroke()}});
 ctx.save();ctx.translate(-(lam0*R*.7)%200,0);ctx.fillStyle=ctx.createPattern(nz,'repeat');ctx.fillRect(cx-R-200,cy-R,2*R+400,2*R);ctx.restore();
 
 var vg=ctx.createRadialGradient(cx-R*.3,cy-R*.35,R*.2,cx,cy,R);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.45,'rgba(40,20,10,.03)');vg.addColorStop(.7,'rgba(40,20,10,.14)');vg.addColorStop(.88,'rgba(40,20,10,.32)');vg.addColorStop(1,'rgba(40,20,10,.52)');ctx.fillStyle=vg;ctx.fillRect(cx-R,cy-R,2*R,2*R);
 var hg=ctx.createRadialGradient(cx-R*.38,cy-R*.42,0,cx-R*.38,cy-R*.42,R*.95);hg.addColorStop(0,'rgba(255,246,220,.26)');hg.addColorStop(.4,'rgba(255,246,220,.1)');hg.addColorStop(1,'rgba(255,246,220,0)');ctx.fillStyle=hg;ctx.fillRect(cx-R,cy-R,2*R,2*R);ctx.restore();
 var lon0=-30*D;
 [40,-40,78].forEach(function(inc){var I=inc*D;for(var s=0;s<3;s++){ctx.beginPath();var pen=false;for(var n=0;n<=140;n++){var t=n/140*2*Math.PI,la=Math.asin(Math.sin(I)*Math.sin(t)),lo=lon0+Math.atan2(Math.cos(I)*Math.sin(t),Math.cos(t)),q=proj(lo,la);if(q.z>0.03){var X=cx+(q.x-cx)*1.025+(s==0?1.5:0),Y=cy+(q.y-cy)*1.025+(s==0?2:0);if(pen)ctx.lineTo(X,Y);else{ctx.moveTo(X,Y);pen=true}}else pen=false}
 if(s==0){ctx.strokeStyle='rgba(30,15,5,.35)';ctx.lineWidth=2.6;ctx.setLineDash([])}else if(s==1){ctx.strokeStyle='#d2b27a';ctx.lineWidth=2;ctx.setLineDash([])}else{ctx.strokeStyle='rgba(110,75,35,.65)';ctx.lineWidth=2;ctx.setLineDash([2,3])}ctx.stroke()}});
 ctx.setLineDash([]);
 var sq=proj(lon0,0);if(sq.z>0.05){var sx=cx+(sq.x-cx)*1.025,sy=cy+(sq.y-cy)*1.025,sr=11*Math.max(.5,sq.z);
 ctx.strokeStyle='#d2b27a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(sx+8,sy+16,sx+4,sy+32);ctx.moveTo(sx,sy);ctx.quadraticCurveTo(sx-10,sy+14,sx-7,sy+27);ctx.stroke();
 ctx.fillStyle='rgba(30,15,5,.35)';ctx.beginPath();ctx.arc(sx+1.5,sy+2,sr,0,7);ctx.fill();
 ctx.fillStyle='#8c2530';ctx.beginPath();ctx.arc(sx,sy,sr,0,7);ctx.fill();ctx.strokeStyle='#b9404c';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx,sy,sr*.62,0,7);ctx.stroke()}
 [[60,30,'#2f5d3a'],[-100,-15,'#2b3f6e'],[140,-30,'#a8741f'],[-20,50,'#5a2d63']].forEach(function(s){var q=proj(s[0]*D,s[1]*D);if(q.z>.15)seal(q.x,q.y,9*q.z+2,s[2])});
 var tm=ts/1000;
 msgs.forEach(function(m){var p=proj(m.lon*D,m.lat*D);m._p=p;if(p.z<=0.02)return;
  var age=(Date.now()-m.t)/864e5,dim=Math.max(.3,1-age/120),col='#a3303c',isSel=m===sel;
  var ph=(tm/4+m.lon*.01)%1,rr=4+ph*14,ef=Math.min(1,Math.max(0,(p.z-.02)/.25)),pulse=isSel||(m.born&&ts-m.born<4000);
  if(pulse){ctx.strokeStyle=col;ctx.globalAlpha=(1-ph)*.45*ef*dim;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,rr,0,7);ctx.stroke()}
  if(!m.sd){m.sd=Math.random()*100;m.rot=Math.random()-.5;m.seal=SEALS[Math.floor(Math.random()*5)]}var lit=m.lit||0;if(lit){var gr=14+Math.min(lit,20)*1.6,ga=Math.min(.75,.15+lit*.05)*dim*ef,gg=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,gr);gg.addColorStop(0,'rgba(255,200,110,'+ga+')');gg.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(p.x,p.y,gr,0,7);ctx.fill()}
  var bs=m.born?Math.min(1,(ts-m.born)/450):1;ctx.globalAlpha=ef*dim;scrap(p.x,p.y,(isSel?13:9)*Math.max(.45,p.z)*bs,m.sd,m.rot,m.seal);ctx.globalAlpha=1});
 if(draft){var p=proj(draft.lon,draft.lat);if(p.z>0){ctx.strokeStyle='#2f4f7a';ctx.lineWidth=2;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(p.x,p.y,9+Math.sin(tm*5)*2,0,7);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#2f4f7a';ctx.beginPath();ctx.arc(p.x,p.y,3,0,7);ctx.fill()}}
 
 }
requestAnimationFrame(draw);

function pos(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
var pts={},pinch=false,pz=false,pd=1,z0=1;
function np(){return Object.keys(pts).length}
function clampZ(v){return Math.max(.7,Math.min(5,v))}
cv.addEventListener('wheel',function(e){e.preventDefault();zt=clampZ(zt*Math.exp(-e.deltaY*.0015));last=performance.now()},{passive:false});
cv.addEventListener('pointerdown',function(e){pts[e.pointerId]=pos(e);if(np()==2){var k=Object.keys(pts);pd=Math.hypot(pts[k[0]].x-pts[k[1]].x,pts[k[0]].y-pts[k[1]].y)||1;z0=zt;pinch=pz=true;drag=false}});
cv.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;pts[e.pointerId]=pos(e);if(pinch&&np()==2){var k=Object.keys(pts),d=Math.hypot(pts[k[0]].x-pts[k[1]].x,pts[k[0]].y-pts[k[1]].y);zt=clampZ(z0*d/pd);zoom=zt;last=performance.now()}});
function upz(e){delete pts[e.pointerId];if(np()<2)pinch=false;if(np()==0)setTimeout(function(){pz=false},0)}
cv.addEventListener('pointerup',upz);cv.addEventListener('pointercancel',upz);
document.getElementById('zi').onclick=function(){zt=clampZ(zt*1.4);last=performance.now()};
document.getElementById('zo').onclick=function(){zt=clampZ(zt/1.4);last=performance.now()};
cv.addEventListener('pointerdown',function(e){last=performance.now();drag=true;moved=0;var p=pos(e);lastX=p.x;lastY=p.y;cv.classList.add('drag');cv.setPointerCapture(e.pointerId);target=null});
cv.addEventListener('pointercancel',function(){drag=false;cv.classList.remove('drag')});cv.addEventListener('lostpointercapture',function(){drag=false;cv.classList.remove('drag')});
cv.addEventListener('pointermove',function(e){if(!drag||pinch)return;if(e.pointerType==='mouse'&&!e.buttons){drag=false;cv.classList.remove('drag');return}var p=pos(e),dx=p.x-lastX,dy=p.y-lastY;moved+=Math.abs(dx)+Math.abs(dy);lam0-=dx/R;phi0=Math.max(-1.3,Math.min(1.3,phi0+dy/R));lastX=p.x;lastY=p.y});
cv.addEventListener('pointerup',function(e){last=performance.now();drag=false;cv.classList.remove('drag');if(moved<6&&!pz)click(pos(e))});
function click(p){
 var best=null,bd=18;msgs.forEach(function(m){if(m._p&&m._p.z>0.05){var d=Math.hypot(m._p.x-p.x,m._p.y-p.y);if(d<bd){bd=d;best=m}}});
 if(!best&&mode==='live'){var fb=null,fd=1e9;fl.forEach(function(f){if(f._x==null)return;var d=Math.hypot(f._x-p.x,f._y-p.y);if(d<f.s*1.6+8&&d<fd&&Math.hypot(f._x-cx,f._y-cy)>R*1.02){fd=d;fb=f}});if(fb){show(fb.m);return}}if(best){show(best);return}
 var g=mode==='leave'?inv(p.x,p.y):null;if(g){draft=g;hideRead();var h=document.getElementById('hint');h.textContent='Spot chosen ('+(g.lat/D).toFixed(1)+'°, '+(g.lon/D%360).toFixed(1)+'°). Now say it.';h.className='ok';check()}}

var rd=document.getElementById('read');
function ago(t){var h=Math.round((Date.now()-t)/36e5);return h<1?'just now':h<24?h+'h ago':Math.round(h/24)+'d ago'}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function show(m){last=performance.now();sel=m;if(m.lat!=null)target={lat:m.lat*D,lon:m.lon*D};rustle();document.getElementById('veil').classList.add('on');rd.style.display='block';rd.classList.remove('unf');rd.innerHTML='<button class="x" aria-label="Close">×</button><i class="sl" style="background:'+(m.seal||'#8c2530')+'"></i><b>'+esc(m.name||'Anonymous')+'</b>'+(m.to?'<em class="to">To '+esc(m.to)+',</em>':'')+'<div>'+esc(m.text)+'</div><small>'+ago(m.t)+' · '+(m.lat==null?'torn and left drifting':m.lat.toFixed(1)+'°, '+m.lon.toFixed(1)+'°')+'</small><button class="cd'+(m._lit?' on':'')+'">'+candleHTML(m)+'</button><button class="rp">Report</button>'}
function hideRead(){sel=null;rd.style.display='none';var v=document.getElementById('veil');if(v)v.classList.remove('on');var ev=stage&&stage.querySelector('.env');if(ev)ev.remove()}
rd.addEventListener('click',function(e){if(e.target.className==='x')hideRead()});

var list=document.getElementById('list'),txt=document.getElementById('txt'),go=document.getElementById('go');
function render(){list.innerHTML='';msgs.slice().sort(function(a,b){return b.t-a.t}).forEach(function(m){var d=document.createElement('div');d.className='item';d.innerHTML='<b>'+esc(m.name||'Anonymous')+' · '+ago(m.t)+'</b>'+esc(m.text);d.onclick=function(){show(m)};list.appendChild(d)})}
function check(){var d=!txt.value.trim();go.disabled=d;document.getElementById('tear').disabled=d}
txt.addEventListener('input',function(){last=performance.now();check()});
go.addEventListener('click',function(){if(!draft){var h0=document.getElementById('hint');h0.textContent='Tap the globe to choose where this belongs, then press Put on globe, or just tear it.';h0.className='warn';h0.style.animation='none';void h0.offsetWidth;h0.style.animation='';return}
 var m={lat:draft.lat/D,lon:((draft.lon/D+540)%360)-180,name:document.getElementById('nm').value.trim(),text:txt.value.trim(),to:document.getElementById('to').value.trim(),t:Date.now()};m.hue=(m.lon+180)%360;
 m.sd=Math.random()*100;m.rot=Math.random()-.5;m.sealIdx=Math.floor(Math.random()*5);m.seal=SEALS[m.sealIdx];m.id=DB.newId();own[m.id]=1;var sp=proj(draft.lon,draft.lat),spx=sp.x,spy=sp.y;go.disabled=true;
 DB.send(m).then(function(){sendFly(m,spx,spy);draft=null;txt.value='';document.getElementById('to').value='';check();var h=document.getElementById('hint');h.textContent='First, click the globe to choose where this belongs.';h.className='';shut()},function(err){var h=document.getElementById('hint');h.textContent=DB.errText(err);h.className='warn';check()})});
var pn=document.querySelector('aside'),ob=document.getElementById('open');
function openP(){pn.classList.add('open');ob.style.display='none';if(!draft){var h=document.getElementById('hint');h.textContent='First, click the globe to choose where this belongs.';h.className=''}setTimeout(function(){txt.focus()},50)}
function shut(){setTab('live')}
ob.addEventListener('click',function(){setTab('leave')});document.getElementById('shut').addEventListener('click',shut);
var mode='live',feed=document.getElementById('feed');
function setTab(t){mode=t;document.getElementById('acts').style.display=t==='live'?'':'none';document.querySelectorAll('.tab').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)});pn.classList.toggle('open',t==='leave');feed.style.display=t==='live'?'flex':'none';hideRead();if(t==='live'){draft=null;check()}else if(!draft){var h=document.getElementById('hint');h.textContent='First, click the globe to choose where this belongs.';h.className=''}last=performance.now()}
document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.t)})});
function popup(m){setCount();if(!m.seal){m.sd=Math.random()*100;m.rot=Math.random()-.5;m.seal=SEALS[Math.floor(Math.random()*5)]}var d=document.createElement('div');d.className='pop';d.innerHTML='<i class="sl" style="background:'+m.seal+'"></i><b>'+esc(m.name||'Anonymous')+'</b>'+(m.to?'<em class="to">To '+esc(m.to)+',</em>':'')+esc(m.text)+'<small>just now · '+(m.lat==null?'torn and left drifting':m.lat.toFixed(1)+'°, '+m.lon.toFixed(1)+'°')+'</small>';d.onclick=function(){show(m)};feed.appendChild(d);while(feed.children.length>4)feed.removeChild(feed.firstChild);setTimeout(function(){d.classList.add('out');setTimeout(function(){d.remove()},600)},9000)}
var inc=[{lat:51.5,lon:-0.1,name:'',text:'I still have the coat you left. It still smells like rain.'},{lat:37.8,lon:-122.4,name:'Dana',text:'Thank you for believing in me when I didn’t.'},{lat:28.6,lon:77.2,name:'',text:'I should have said goodbye properly.'},{lat:52.5,lon:13.4,name:'Jonas',text:'You were my favorite person to be quiet with.'},{lat:-34.6,lon:-58.4,name:'',text:'I’m not mad anymore. I just miss you.'},{lat:55.8,lon:37.6,name:'Katya',text:'Mama, I’m okay. I was always okay.'},{lat:6.5,lon:3.4,name:'',text:'I told everyone you were proud of me. I hope that’s true.'},{lat:1.35,lon:103.8,name:'',text:'I loved you the whole time.'},{lat:41,lon:29,name:'Elif',text:'I never learned how to ask for help.'},{lat:45.5,lon:-73.6,name:'',text:'Happy birthday. Eleven years late.'},{lat:19.4,lon:-99.1,name:'Sol',text:'Perdóname.'},{lat:59.3,lon:18.1,name:'',text:'You were right to leave.'}],ii=0;
var stage=document.getElementById('stage');
function tearFx(m){rustle();var f=document.createElement('div');f.className='fly';var h=(m.to?'<em class="to">To '+esc(m.to)+',</em>':'')+esc(m.text);f.innerHTML='<div class="th l">'+h+'</div><div class="th r">'+h+'</div>';stage.appendChild(f);var L=f.children[0],Rt=f.children[1],E='cubic-bezier(.3,.7,.3,1)';
L.animate([{transform:'none'},{transform:'translate(-70px,26px) rotate(-16deg)'}],{duration:650,easing:E,fill:'forwards'});Rt.animate([{transform:'none'},{transform:'translate(70px,36px) rotate(14deg)'}],{duration:650,easing:E,fill:'forwards'});
setTimeout(function(){f.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(-'+Math.round(stage.clientHeight*.3)+'px) scale(.2)'}],{duration:800,easing:'ease-in',fill:'forwards'});rustle()},750);
setTimeout(function(){f.remove();fl.push({m:m,a:Math.random()*6.283,d:1.2+Math.random()*.35,sp:(Math.random()-.5)*.00012+.00006,sd:Math.random()*100,s:13+Math.random()*6,r:Math.random()*6,born:performance.now()});popup(m)},1550)}
document.getElementById('tear').addEventListener('click',function(){var t=txt.value.trim();if(!t)return;var m={text:t,name:document.getElementById('nm').value.trim(),to:document.getElementById('to').value.trim(),t:Date.now(),torn:1};m.sd=Math.random()*100;m.rot=Math.random()-.5;m.sealIdx=Math.floor(Math.random()*5);m.seal=SEALS[m.sealIdx];m.id=DB.newId();own[m.id]=1;DB.send(m).then(function(){draft=null;txt.value='';document.getElementById('to').value='';check();setTab('live');tearFx(m)},function(err){var h=document.getElementById('hint');h.textContent=DB.errText(err);h.className='warn'})});
document.getElementById('veil').onclick=function(){hideRead()};
function openEnv(m){document.getElementById('veil').classList.add('on');var o=stage.querySelector('.env');if(o)o.remove();if(!m.seal){m.sd=Math.random()*100;m.rot=Math.random()-.5;m.seal=SEALS[Math.floor(Math.random()*5)]}var e=document.createElement('div');e.className='fly env';e.innerHTML='<div class="lt"></div><div class="envb"></div><div class="flp"></div><i class="sl" style="background:'+m.seal+'"></i>';stage.appendChild(e);var lt=e.children[0],fp=e.children[2],sl=e.children[3];
e.animate([{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],{duration:250,easing:'ease-out'});
setTimeout(function(){sl.animate([{transform:'translateY(0) rotate(0deg) scale(1)',opacity:1},{transform:'translateY(26px) rotate(40deg) scale(.9)',opacity:0}],{duration:500,easing:'ease-in',fill:'forwards'});fp.animate([{transform:'rotateX(0deg)'},{transform:'rotateX(180deg)'}],{duration:450,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});setTimeout(function(){fp.style.zIndex=1},225)},300);
setTimeout(function(){lt.animate([{transform:'translateY(0)'},{transform:'translateY(-78px)'}],{duration:450,easing:'ease-out',fill:'forwards'})},750);
setTimeout(function(){if(sel!==m)return;rd.style.display='block';rd.classList.remove('unf');void rd.offsetWidth;rd.classList.add('unf')},950);
setTimeout(function(){var a=e.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'});a.onfinish=function(){e.remove()}},1150);
setTimeout(function(){e.remove()},1700)}
function candleHTML(m){return '<span class="fl'+(m._lit?' on':'')+'"></span>'+(m._lit?'Candle lit':'I felt this')+(m.lit?' · '+m.lit:'')}
rd.addEventListener('click',function(e){var rp=e.target.closest?e.target.closest('.rp'):null;if(rp&&sel){if(sel.id)DB.report(sel.id);rp.textContent='Reported. Thank you.';rp.disabled=true;return}var b=e.target.closest?e.target.closest('.cd'):null;if(b&&sel&&!sel._lit){sel._lit=1;sel.lit=(sel.lit||0)+1;if(sel.id)DB.candle(sel.id);b.className='cd on';b.innerHTML=candleHTML(sel)}});
function sendFly(m,sx,sy){var f=document.createElement('div');f.className='fly';f.innerHTML='<div class="sheet">'+(m.to?'<em class="to">To '+esc(m.to)+',</em>':'')+esc(m.text)+'</div><div class="envb"></div><div class="flp"></div><i class="sl" style="background:'+m.seal+'"></i>';stage.appendChild(f);var sh=f.children[0],eb=f.children[1],fp=f.children[2],sl=f.children[3];eb.style.opacity=fp.style.opacity=sl.style.opacity=0;var dx=sx-stage.clientWidth/2,dy=sy-stage.clientHeight/2,E='cubic-bezier(.4,0,.2,1)';rustle();
sh.animate([{transform:'scaleY(1) scaleX(1)'},{transform:'scaleY(.34) scaleX(.97)'}],{duration:800,easing:E,fill:'forwards'});
setTimeout(function(){sh.style.opacity=0;eb.style.opacity=1;fp.style.opacity=1;fp.animate([{transform:'rotateX(180deg)'},{transform:'rotateX(0deg)'}],{duration:450,easing:E,fill:'forwards'})},850);
setTimeout(function(){sl.style.opacity=1;sl.animate([{transform:'scale(2.4)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:280,easing:'cubic-bezier(.3,1.5,.5,1)'});rustle()},1400);
setTimeout(function(){f.animate([{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1},{transform:'translate('+dx*.85+'px,'+(dy*.85-60)+'px) scale(.3) rotate(14deg)',opacity:1,offset:.7},{transform:'translate('+dx+'px,'+dy+'px) scale(.08) rotate(24deg)',opacity:.8}],{duration:950,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'})},1800);
setTimeout(function(){f.remove();msgs.push(m);m.born=performance.now();popup(m);render()},2750)}
var snd=true,AC=null,rndBtn=document.getElementById('rnd');
/* BACKGROUND MUSIC: to use your own track, put its file path here, e.g. MUSIC_SRC='ambient.mp3'. Left empty, a soft generated drone plays instead. */
var MUSIC_SRC='',bgm=null,drone=null,begun=false;
function startMusic(){if(begun||!snd)return;begun=true;try{if(MUSIC_SRC){bgm=new Audio(MUSIC_SRC);bgm.loop=true;bgm.volume=0;var pr=bgm.play();if(pr&&pr.catch)pr.catch(function(){});var v=0,iv=setInterval(function(){v=Math.min(.3,v+.01);bgm.volume=v;if(v>=.3)clearInterval(iv)},120)}else startDrone()}catch(e){}}
function startDrone(){AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(drone)return;var t=AC.currentTime,mg=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;mg.gain.setValueAtTime(0,t);mg.gain.linearRampToValueAtTime(.14,t+4);lp.connect(mg);mg.connect(AC.destination);
[110,164.81,220,277.18,329.63].forEach(function(fr,i){[-3,3].forEach(function(dt){var o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='sine';o.frequency.value=fr;o.detune.value=dt;g.gain.value=.12/(1+i*.35);l.frequency.value=.05+i*.03;lg.gain.value=g.gain.value*.6;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(lp);o.start();l.start()})});
var bell=setInterval(function(){if(!drone||!snd)return;var n=[329.63,392,440,493.88,659.25][Math.floor(Math.random()*5)],tt=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=n;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.05,tt+.05);g.gain.exponentialRampToValueAtTime(.0005,tt+5);o.connect(g);g.connect(mg);o.start(tt);o.stop(tt+5.2)},4200);drone={mg:mg}}
function setMusic(on){try{if(on&&!begun){startMusic();return}if(drone){var t=AC.currentTime;drone.mg.gain.cancelScheduledValues(t);drone.mg.gain.setValueAtTime(drone.mg.gain.value,t);drone.mg.gain.linearRampToValueAtTime(on?.14:0,t+(on?2:.5))}if(bgm){if(on){var p=bgm.play();if(p&&p.catch)p.catch(function(){})}else bgm.pause()}}catch(e){}}
function rustle(){if(!snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var t=AC.currentTime,len=Math.floor(AC.sampleRate*.5),b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<len;i++)d[i]=Math.random()*2-1;var s=AC.createBufferSource();s.buffer=b;var f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=.7;var g=AC.createGain();g.gain.setValueAtTime(0,t);[[0,.18],[.07,.1],[.14,.16],[.23,.08],[.31,.1]].forEach(function(p){g.gain.linearRampToValueAtTime(p[1],t+p[0]+.012);g.gain.linearRampToValueAtTime(.01,t+p[0]+.06)});g.gain.linearRampToValueAtTime(0,t+.45);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+.5);var o=AC.createOscillator(),og=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(170,t+.02);o.frequency.exponentialRampToValueAtTime(60,t+.1);og.gain.setValueAtTime(.18,t+.02);og.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(og);og.connect(AC.destination);o.start(t+.02);o.stop(t+.14)}catch(e){}}
rndBtn.onclick=function(){var pool=msgs.filter(function(m){return m!==sel});show(pool[Math.floor(Math.random()*pool.length)])};
document.getElementById('sn').onclick=function(){snd=!snd;setMusic(snd);this.style.opacity=snd?'':'.4';this.style.textDecoration=snd?'':'line-through'};
var cnt=document.getElementById('count'),ab=document.getElementById('about');
function setCount(){var n=DB.enabled?DB.total:1260+msgs.length;cnt.textContent=n.toLocaleString('en-US')+' letters sent';cnt.classList.remove('bump');void cnt.offsetWidth;cnt.classList.add('bump')}
setCount();
function openAbout(){var c=ab.querySelector('.card');c.style.animation='none';void c.offsetWidth;c.style.animation='';ab.classList.remove('hide')}
document.getElementById('begin').onclick=function(){ab.classList.add('hide');startMusic()};document.getElementById('abt').onclick=openAbout;document.addEventListener('keydown',function(e){if(e.key==='Escape'){ab.classList.add('hide');hideRead()}});
setInterval(function(){if(mode!=='live'||document.hidden||!ab.classList.contains('hide')||ii>=inc.length||DB.enabled)return;var s=inc[ii++],c={lat:s.lat,lon:s.lon,name:s.name,text:s.text,t:Date.now()};msgs.push(c);popup(c)},5500);
var own={};
function rowToMsg(r){var m={id:r.id,name:r.author||'',text:r.body,to:r.to_line||'',lat:r.lat,lon:r.lon,seal:SEALS[r.seal]||SEALS[0],lit:r.candles||0,t:new Date(r.created_at).getTime(),sd:Math.random()*100,rot:Math.random()-.5};if(r.kind==='torn'){m.torn=1;m.lat=null;m.lon=null}return m}
function orbitOf(m,born){return{m:m,a:Math.random()*6.283,d:1.2+Math.random()*.35,sp:(Math.random()-.5)*.00012+.00006,sd:Math.random()*100,s:13+Math.random()*6,r:Math.random()*6,born:born}}
function addRow(r,fresh){var m=rowToMsg(r);if(m.torn)fl.push(orbitOf(m,fresh?performance.now():undefined));else{if(fresh)m.born=performance.now();msgs.push(m)}return m}
function dropMsg(m){var i=msgs.indexOf(m);if(i>-1)msgs.splice(i,1);for(var j=fl.length-1;j>=0;j--)if(fl[j].m===m)fl.splice(j,1);if(sel===m)hideRead()}
function allMsgs(){return msgs.concat(fl.map(function(f){return f.m}))}
if(DB.enabled){msgs.length=0;fl.length=0;setCount();
 DB.load().then(function(rows){rows.slice().reverse().forEach(function(r){addRow(r,false)});setCount()}).catch(function(){});
 DB.subscribe(function(p){var r=p.new||{};
  if(p.eventType==='INSERT'){if(own[r.id])return;DB.total++;popup(addRow(r,true))}
  else if(p.eventType==='UPDATE'){var m=allMsgs().filter(function(x){return x.id===r.id})[0];if(!m)return;if(r.status==='hidden')dropMsg(m);else m.lit=r.candles||0}
  else if(p.eventType==='DELETE'){var id=(p.old||{}).id;allMsgs().filter(function(x){return x.id===id}).forEach(dropMsg)}})}
render();
})();
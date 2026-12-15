/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
document.body.innerHTML="<main id=\"room\"></main><div id=\"ui\"></div><div id=\"overlay\"></div><div role=\"status\" id=\"toast\"></div>\n<div id=\"load\" role=\"status\"><i></i><b>菌落画室</b><span>正在点亮画室…</span><small>画面长时间没有变化时，请退出后重新打开。</small></div>\n";
(()=>{var hp=Object.defineProperty;var up=(n,t)=>{for(var e in t)hp(n,e,{get:t[e],enumerable:!0})};var oi=!1,su=0;function yn(n){return oi?{clientX:n.clientY,clientY:innerWidth-n.clientX,pointerId:n.pointerId,pointerType:n.pointerType,button:n.button}:n}function Ti(n){let t=n.getBoundingClientRect();return oi?{left:t.top,top:innerWidth-t.right,width:t.height,height:t.width}:t}var Jl=()=>oi?"\u7AD6\u5C4F":"\u6A2A\u5C4F";function ru(n){oi=n,document.getElementById("normalCss").media=oi?"not all":"all",document.getElementById("turnedCss").media=oi?"all":"not all",document.querySelectorAll("[data-act=turn] span").forEach(t=>{t.textContent=Jl()})}function au(){ru(!oi&&innerWidth<innerHeight),cancelAnimationFrame(su);let n=document.getElementById("room"),t=performance.now()+1500;function e(){if(n.clientWidth>n.clientHeight!==(oi||innerWidth>innerHeight)&&performance.now()<t){su=requestAnimationFrame(e);return}window.dispatchEvent(new Event("resize"))}e()}typeof window<"u"&&window.addEventListener("resize",()=>{oi&&innerWidth>=innerHeight&&ru(!1)});function lu(n=!1){return(1+Math.floor(Math.random()*2e8))*10+(n?0:Math.floor(Math.random()*10))}var ou=new WeakMap;function Ea(n,t){if(!t)return{points:n};let e=ou.get(n);if(e?.seed===t)return e;let i=t,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=t%10,a=s()*Math.PI*2,o=s()*6,l=s()*6,c=[],h=null,u=1/0;for(let f=0;f<n.length;f++){let[x,g,m,p]=n[f],v=.5+.25*Math.sin(7*x+3*g+o)+.25*Math.cos(8*g-2*x+l),_=r>=4&&r<=6,b=(.66+v*.61)*(.82+.35*s()),A=_?Math.min(1,.36+v*1.12):1,w=(1-v)*.29+s()*.13;f&&n.length>20&&r&&s()<(1-v)**3*(_?.87:.21)||(c.push([x,g,m*b*A,p,w]),b*A<u&&x*x+g*g<.78&&(h=[x,g],u=b*A))}let d={points:c,seed:t,focus:h||c[0],kind:r<4?"quiet":r<7?"thin":r<9?"guest":"split"};if(d.kind==="guest"){let f=-1;for(let x=0;x<14;x++){let g=a+x*2.4,m=.35+s()*.42,p=m*Math.cos(g),v=m*Math.sin(g),_=2;for(let[b,A,w]of n)_=Math.min(_,(b-p)**2+(A-v)**2-w*w);_>f&&(f=_,d.focus=[p,v])}}else d.kind==="split"&&(d.angle=a,d.focus=[.64*Math.cos(a),.64*Math.sin(a)]);return ou.set(n,d),d}function cu(n,t,e,i){let{kind:s,focus:r,angle:a}=t;if(e<=.4||!["guest","split"].includes(s))return;let o=(e-.4)/.6;if(n.save(),n.globalAlpha=Math.min(1,o*3),n.lineCap="round",s==="guest"){n.translate(...r),n.scale(o,o);let l=n.createRadialGradient(0,0,0,0,0,.108);["#566a65","#8ca595","#dcdec0","#ffffefcc","#ffffef00"].forEach((c,h)=>l.addColorStop(h/4,c)),n.fillStyle=l,n.beginPath(),n.arc(0,0,.108,0,Math.PI*2),n.fill();for(let c=0;c<220;c++){let h=c*2.4,u=.084+.009*Math.cos(8*h)+.013*Math.sin(c*7);n.rotate(h),n.beginPath(),n.moveTo(.008,0),n.quadraticCurveTo(.047,.006,u,0),n.lineWidth=.002,n.strokeStyle=c%3?"#fffde395":"#34594946",n.stroke(),n.rotate(-h)}}else{n.rotate(a);let l=[[[1.02,.04],[.87,.017],[.81,.045],[.64,0],[.58,-.047],[.48,-.054],[.34,-.18]],[[.81,.045],[.754,.113],[.68,.124],[.61,.194]],[[.58,-.047],[.567,-.123],[.48,-.21]]];n.beginPath(),n.rect(1-o*.72,-1,1,2),n.clip();for(let c of l)for(let[h,u,d]of[[.007,"#fffce7d9",.009],[0,i?"#030e1f":"#622f21c9",.009]])n.beginPath(),c.forEach(([f,x],g)=>g?n.lineTo(f,x+h):n.moveTo(f,x+h)),n.strokeStyle=u,n.lineWidth=d,n.stroke()}n.restore()}var Ae=[{name:"\u677E\u9752",hex:"#068868"},{name:"\u8584\u8377",hex:"#40d7ae"},{name:"\u6731\u69FF",hex:"#fa5144"},{name:"\u6843\u82B1",hex:"#ff99ba"},{name:"\u8702\u871C",hex:"#ffb719"},{name:"\u6708\u767D",hex:"#fff5d9"},{name:"\u6D77\u84DD",hex:"#3689ed"},{name:"\u7D2B\u85E4",hex:"#9a63d8"}],ue=2*Math.PI,Ql=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,fp=(n,t,e)=>n+(t-n)*e,Ei=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=r=>Math.round(fp(r&255,t,e));return"rgb("+s(i>>16)+","+s(i>>8)+","+s(i)+")"};function uu(n,t=n){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}function Ca(n,t){return t.forEach((e,i)=>Array.isArray(e)?n.addColorStop(...e):n.addColorStop(i/(t.length-1),e)),n}function We(n,t,e,i,s,r=i,a=0){n.beginPath(),n.ellipse(t,e,i,r,a,0,ue),n.fillStyle=s,n.fill()}function Ie(n,t,e,i,s=0,r=ue){n.beginPath(),n.arc(0,0,t,s,r),n.lineWidth=e,n.strokeStyle=i,n.stroke()}var jl=6,Ci=96,Kl;function dp(){let n=uu(Ci*jl,Ci*Ae.length),t=Ql(907);return Ae.forEach(({hex:e},i)=>{for(let s=0;s<jl;s++){let l=function(h){n.beginPath();for(let u=0;u<72;u++){let d=u*ue/72,f=h*(1+a*(Math.cos(3*d+r)+.58*Math.sin(7*d+r*2)+.32*Math.cos(15*d+r*3)+.18*Math.cos(26*d))),x=f*Math.cos(d),g=f*Math.sin(d);u===0?n.moveTo(x,g):n.lineTo(x,g)}n.closePath()},r=t()*ue,a=.021+.039*t(),o=t()*.16;n.save(),n.translate(Ci*(s+.5),Ci*(i+.5)),n.rotate(r*.13-.41);let c=(h,u,d,...f)=>Ca(n.createRadialGradient(h,u,0,h,u,d),f);if(We(n,0,4,43,c(0,4,43,"#35141377","#40211f50",[.8,"#2f171633"],"#34131400")),s===2||s===4)for(let h=0;h<6;h++){let u=t()*ue,d=37+t()*6;We(n,d*Math.cos(u),d*Math.sin(u),.9+t()*1.8,Ei(e,255,t()*.18))}l(33),n.fillStyle=Ca(n.createLinearGradient(0,-27,2,32),[Ei(e,255,.56),Ei(e,255,.24),Ei(e,20,.32)]),n.fill(),l(30.9),n.fillStyle=c(-5,-8,40,Ei(e,255,o+.17),Ei(e,255,o),[.71,e],Ei(e,15,.21)),n.fill(),n.save(),n.clip();for(let h=0;h<112;h++){let u=t()*61-30,d=t()*61-30;We(n,u,d,.4+t()*2.1,t()<.6?"#ffffed20":"#45191212")}for(let h=0;h<3;h++)l((13+h*5)*(1+t()*.12)),n.strokeStyle="#fff8e827",n.lineWidth=.8,n.stroke();n.restore(),We(n,-11,-17,11,"#fffff259",4,-.59),We(n,-13,-18,6,"#ffffffa7",2.2,-.59),We(n,0,-21,2.3,"#fffdea99",1.7),Ie(n,27,1.4,"#ffffec62",.68,1.6),n.restore()}}),n.canvas}var hu=[["#fff1c2","#ffe8ad","#f9d58d","#edb961","#ac692b","#fffce7"],["#204967","#133752","#0f2a47","#102538","#031523","#8dc1dd"],["#e7fff1","#c4f5df","#8be2d4","#64c9c5","#287c85","#fcffef"]];function pp(n,t,e){let i=uu(n),s=Ql(94182),r=hu[t]||hu[0];i.setTransform(n/1e3,0,0,n/1e3,n/2,n/2),i.lineCap="round";let a=(c,h,u,...d)=>Ca(i.createRadialGradient(c,h,0,c,h,u),d),o=(...c)=>Ca(i.createLinearGradient(-319,-357,319,357),c);e&&(We(i,2,8,490,a(2,8,490,"#091f2444",[.94,"#091f2444"],"#091f2400")),We(i,0,0,480,o("#ffffffed","#a2bac3b8","#e1fffdd0","#5b7881dd","#f7ffffdf")),Ie(i,479,1.8,"#24415085"),Ie(i,475,5,o("#ffffff","#fcfffea1","#90a5a8ba","#496a78bd","#fbffff")),Ie(i,470,5,o("#fff","#557e8a71","#ffffff87","#ffffffc3","#507388")),Ie(i,466,4,"#254c5878"),Ie(i,463,3,"#ffffffe7"),Ie(i,458,9,o("#3d5e69ac","#e7f6ff81","#fff","#416170bc","#3f616d64")),Ie(i,451,4,o("#fffffff5","#ffffff66","#ffffffdc")));let l=e?452:500;We(i,0,0,l,a(-80,-158,645,r[0],r[1],r[2],r[3])),We(i,0,0,l,a(0,0,l,r[1]+"00",[.86,r[2]+"0c"],[.96,r[3]+"52"],[.986,r[4]+"7a"],r[4]+"af")),i.save(),i.beginPath(),i.arc(0,0,l-2,0,ue),i.clip();for(let c=0;c<65;c++){let h=s()*980-490,u=s()*980-490,d=30+s()*172;We(i,h,u,d,a(h,u,d,(s()<.5?r[4]:r[5])+"10",r[1]+"00"))}We(i,-90,-326,430,t===1?"#dbfaff09":"#ffffff17",141,-.37);for(let c=0;c<1550;c++){let h=s()*960-480,u=s()*960-480;We(i,h,u,.35+s()*.76,s()<.4?r[4]+"27":r[5]+"51")}for(let c=0;c<122;c++){let h=ue*s(),u=(l-10)*Math.pow(s(),.23),d=u*Math.cos(h),f=u*Math.sin(h),x=1.1+Math.pow(s(),4)*4.2;We(i,d,f,x,a(d,f,x,r[0]+"2b",[.62,r[3]+"30"],r[4]+"80")),We(i,d-.35*x,f-.48*x,x*.38,"#fffffff1",.2*x,-.57),We(i,d+.28*x,f+.55*x,x*.45,"#ffffff7a",.17*x,-.35)}if(i.restore(),e){Ie(i,452,4,o("#4a3a304b","#0000003c","#fff7","#ffffffae")),Ie(i,446,2.5,"#ffffff89"),Ie(i,441,3,o("#3015042c","#ffffff07","#ffffff79")),Ie(i,435,3,r[5]+"41",.4,1.81),Ie(i,432,5,"#ffffff59",3.58,4.82),Ie(i,435,2,"#ffffff85",5.26,5.86);for(let[c,h]of[[3.15,3.46],[3.66,4.44],[4.52,4.69],[5.03,5.67],[.47,1.38],[1.46,1.57],[2.08,2.35]])Ie(i,470,10,"#ffffff69",c,h),Ie(i,473,3.6,"#ffffffed",c,h),Ie(i,456,4.1,"#ffffffdb",c-.12,h-.18);for(let c=0;c<6;c++){let h=1.9+c*ue/6;Ie(i,461,5,"#3551614d",h,h+.045),Ie(i,459,2,"#ffffffea",h,h+.041)}}return i.canvas}var Ai=new Map;function mp(n,t,e){let i=Math.min(1800,n),s=[i,t,e].join("-");if(!Ai.has(s)){let r=i*i;for(let a of Ai.values())r+=a.width**2;for(;r>56e5&&Ai.size;){let a=Ai.keys().next().value;r-=Ai.get(a).width**2,Ai.delete(a)}Ai.set(s,pp(i,t,e))}return Ai.get(s)}function Ra(n,t,e,i=!0,s=!1){let r=n.canvas.width;n.save(),n.translate(r/2,r/2),n.scale(r*.44,r*.44),n.beginPath(),n.arc(0,0,1,0,ue),n.clip();let a=Ae.map(()=>new Path2D),o=new Set,l=new Path2D;for(let[c,h,u,d]of t){let f=u*.53;if(l.moveTo(c+f,h),l.arc(c,h,f,0,ue),!i)continue;let x=Math.round(c*19)+64*Math.round(h*19);if(o.has(x))continue;o.add(x);let g=Math.max(.017,u*1.14);a[d].moveTo(c+g,h),a[d].arc(c,h,g,0,ue)}s?(n.fillStyle=e?"#c1e7ff50":"#1d627039",n.fill(l)):(n.translate(0,.006),n.fillStyle=e?"#dafaff52":"#fffef7c7",n.fill(l),n.translate(0,-.006),n.fillStyle=e?"#061d379c":"#81542446",n.fill(l),n.translate(0,-.002),n.setLineDash([.011,.009]),n.lineCap="round",a.forEach((c,h)=>{n.lineWidth=.007,n.strokeStyle=e?"#06162e9e":"#ffffffa1",n.stroke(c),n.lineWidth=.0046,n.strokeStyle=Ei(Ae[h].hex,e?255:24,e?.34:.32),n.stroke(c)})),n.restore()}function bn(n,t,e=1,i=0,s=!0,r=0,a=!1,o=null){let l=n.canvas.width,c=l*.5,h=l*.44,u=Math.max(0,Math.min(1,e));if(n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,l,l),n.drawImage(mp(l,i,s),0,0,l,l),!u){o?.(),Ra(n,t,i===1,a),n.restore();return}let d=Ea(t,r);u<.29&&(n.globalAlpha=1-u/.29,Ra(n,t,i===1,!1)),Kl||(Kl=dp()),n.beginPath(),n.arc(c,c,h,0,ue),n.clip(),n.globalAlpha=Math.min(1,u*3);for(let f=0;f<d.points.length;f++){let x=d.points[f],g=x[0],m=x[1],p=Math.abs(g*18181+m*7919+x[2]*6933|0),v=x[4]??p%137*.0018;if(u<=v)continue;let _=Math.min(1,(u-v)/(1-v)),b=h*x[2]*1.5*(.158+.842*_*_*(3-2*_));n.drawImage(Kl,p%jl*Ci,x[3]*Ci,Ci,Ci,c+g*h-b,c+m*h-b,2*b,2*b)}n.translate(c,c),n.scale(h,h),cu(n,d,u,i===1),n.restore()}function Es(n,t,e,i){let s=[],r=Ql(e),a=(f,x,g,m)=>{f*f+x*x<.989&&s.push([Math.round(f*1e4)/1e4,Math.round(x*1e4)/1e4,Math.round(g*1e5)/1e5,m])};function o(f,x,g,m,p,v,_,b,A=.018){let w=Math.max(1,Math.ceil((Math.hypot(g-f,m-x)+Math.hypot(g-p,m-v))/(A*1.5)));for(let T=0;T<=w;T++){let R=T/w,y=1-R,M=typeof _=="function"?_(R):_,L=y*y*f+2*y*R*g+R*R*p,F=y*y*x+2*y*R*m+R*R*v,V=Math.atan2(y*(m-x)+R*(v-m),y*(g-f)+R*(p-g)),H=Math.sin(V),G=-Math.cos(V),z=Math.round(M/(A*.75));for(let tt=0;tt<=z;tt++){let P=z?tt*2/z-1:0,D=P*M,$=typeof b=="function"?b(R,P,L,F):b,rt=.67+r()*.65;a(L+D*H+(r()-.5)*A*.83,F+D*G+(r()-.5)*A*.83,A*rt,$)}}}let l=(f,x,g,m,p,v,_,b)=>o(f,x,g,m,p,v,0,b,_);function c(f,x,g,m,p,v=.018){o(f,x-m,f,x,f,x+m,_=>g*Math.sqrt(4*_*(1-_)),p,v)}function h(f,x,g,m){for(let p=0;p<4;p++){let v=p*ue/4;for(let _=1;_<4;_++){let b=_*.29*g;a(f+Math.cos(v)*b,x+Math.sin(v)*b*(p%2?1.16:.92),g*(.35-.08*_),m)}}a(f,x,g*.38,m)}function u(f,x,g,m,p=4,v=5){for(let _=0;_<v;_++){let b=ue*_/v-.3;a(f+Math.cos(b)*g*.6,x+Math.sin(b)*g*.6,g*.435,m)}a(f,x,g*.41,p)}function d(f,x,g,m,p,v,_,b=0,A=1,w=.014){o(f,x,g,m,p,v,T=>Math.sin(Math.PI*T)**.86*_,(T,R)=>R+r()*.42<.26?b:A,w),l(f,x,g,m,p,v,.007,b)}return i({dot:a,stroke:l,ribbon:o,patch:c,star:h,flower:u,leaf:d,rnd:r}),{name:n,theme:t,dots:s}}function xp({dot:n,stroke:t,ribbon:e,patch:i,star:s,flower:r,leaf:a,rnd:o}){t(-.1,.9,.128,.48,-.092,-.176,.019,1),t(-.025,.68,-.47,.61,-.73,.06,.015,0),t(-.023,.58,.44,.42,.61,-.17,.014,1),a(-.035,.686,-.285,.358,-.648,.399,.112,0,1,.018),a(-.092,.8,-.31,.648,-.522,.695,.051,1,0),a(-.02,.72,.253,.403,.542,.577,.113,1,0,.017),a(.15,.42,.24,.18,.456,.128,.073),a(.324,.296,.605,.076,.846,.225,.105,1,0),a(-.446,.439,-.488,.29,-.446,.108,.069,1,0),a(-.547,.327,-.687,.35,-.836,.231,.05),a(.421,.179,.741,.106,.831,-.09,.061),t(.03,.675,.45,.765,.666,.394,.012,1),t(-.023,.5,-.622,.16,-.71,-.263,.011,1);for(let[h,u,d]of[[.68,.37,.071],[.616,-.2,.093],[-.714,.035,.084],[-.739,-.268,.053],[.46,-.538,.075],[-.377,.54,.046],[.24,.747,.05]])r(h,u,d,5);for(let[h,u,d]of[[-.555,-.59,.065],[.284,-.735,.063],[.768,-.343,.043],[-.814,-.099,.043],[.418,.74,.05],[-.292,.83,.047],[-.721,.551,.04]])s(h,u,d,4);for(let h=0;h<43;h++){let u=o()*ue,d=.72+o()*.22;n(d*Math.cos(u),d*Math.sin(u),.006+o()**2*.012,h%3?5:4)}for(let h=0;h<9;h++){let u=ue*(h+.29)/9,d=.448+o()*.095,f=Math.cos(u),x=Math.sin(u);e(-.092,-.176,-.092+f*d*.58-x*.052,-.176+x*d*.58+f*.052,-.092+f*d,-.176+x*d,g=>.116*Math.sin(Math.PI*g**1.43)**.55,(g,m)=>g>.81+o()*.21||m>.71+o()*.34||o()<.025?3:2,.0163);for(let g of[-.25,.25]){let m=.42+o()*.27;t(-.092,-.176,-.092+f*d*.36-x*.043,-.176+x*d*.36+f*.043,-.092+f*d*m-x*g*.089,-.176+x*d*m+f*g*.089,.01,3)}}i(-.092,-.176,.165,.156,(h,u)=>Math.abs(h-.5)>.39&&o()<.36?2:4,.021);for(let h=0;h<17;h++)n(-.092+.122*Math.cos(ue*h/17),-.176+.113*Math.sin(ue*h/17),.013+o()*.008,5);for(let h=0;h<7;h++)n(-.092+.048*Math.cos(ue*h/7),-.176+.048*Math.sin(ue*h/7),.016,2);n(-.092,-.176,.033,4)}function gp({dot:n,stroke:t,ribbon:e,patch:i,flower:s,star:r,rnd:a}){for(let o=0;o<75;o++){let l=a()*ue,c=.61+a()*.34;n(Math.cos(l)*c,Math.sin(l)*c,.006+a()**3*.018,5)}for(let[o,l,c]of[[-.55,-.54,.071],[.52,-.49,.065],[.755,.066,.063],[-.83,.09,.046],[-.34,.75,.05],[.41,.715,.041]])r(o,l,c,5);i(.01,.624,.074,.188,0,.019),t(-.535,.688,-.05,.969,.54,.686,.024,5);for(let o=0;o<4;o++){let l=.61-.252*o,c=.696-.136*o;for(let h of[-1,1])e(0,l-.542,h*c*.354,l-.163,h*c,l-.033,u=>.151*Math.cos(u*Math.PI/2),(u,d)=>d*h>.52&&a()<.8||a()<.13?1:0,.017);if(e(0,l-.449,0,l-.26,0,l+.012,h=>c*(.12+.74*h**1.5),(h,u)=>h>.74+a()*.27||a()<.1?1:0,.021),o<3){t(-.83*c,l-.054,.09*c,l+.098,.79*c,l-.196,.012,4);for(let h=0;h<5;h++){let u=h/4,d=c*(-.83+u*1.62),f=l-.047+.31*u-.446*u*u;n(d,f,.036+a()*.014,[2,5,3,4,2,6,5][(o*3+h)%7])}}}t(-.162,-.422,-.09,-.313,.198,-.396,.011,4),n(-.137,-.399,.029,5),n(.137,-.374,.031,3);for(let[o,l,c,h]of[[.05,-.415,.047,2],[-.21,-.226,.052,5],[.046,-.014,.044,2],[-.195,.226,.05,4],[.074,.464,.04,3],[.345,.338,.045,5],[-.415,.477,.036,2]])s(o,l,c,h,h===4?2:4);for(let o=0;o<5;o++){let l=ue*o/5-Math.PI/2;e(0,-.709,.091*Math.cos(l),-.709+.091*Math.sin(l),.175*Math.cos(l),-.709+.175*Math.sin(l),c=>.069*(1-c),4,.015)}n(-.019,-.735,.029,5)}function _p({dot:n,stroke:t,ribbon:e,patch:i,star:s,flower:r,rnd:a}){for(let l=0;l<34;l++){let c=a()*ue,h=.74+a()*.19;n(Math.cos(c)*h,Math.sin(c)*h,.006+a()**3*.014,5)}for(let[l,c,h]of[[.66,-.535,.059],[-.68,.559,.06],[.015,-.065,.069],[.032,.76,.042],[-.18,-.83,.06],[-.32,-.661,.033],[.1,.095,.03]]){for(let u=0;u<16;u++)n(l+Math.cos(u*ue/16)*h,c+Math.sin(u*ue/16)*h,.009,6);n(l-h*.4,c-h*.42,h*.31,5)}function o(l,c,h,u,d,f){let x=(g,m,p,v,_,b,A,w,T)=>{e(l*g+c,l*m+h,l*p+c,l*v+h,l*_+c,l*b+h,R=>Math.sin(R*Math.PI)**.63*A,(R,y)=>Math.abs(y)>.73||R>.86||R>.28&&Math.abs(y)<.19?w:T,.014)};x(.183,-.282,.18,-.182,.083,-.139,.065,u,d),x(.215,-.337,.403,-.428,.365,-.714,.084,u,d),x(.499,-.016,.649,.044,.777,-.157,.069,u,d),x(-.116,-.48,-.436,-.583,-.699,-.378,.068,u,d),x(-.123,-.48,-.375,-.565,-.431,-.798,.089,u,f),e(.394*l+c,.294*l+h,.658*l+c,-.487*l+h,-.201*l+c,-.49*l+h,g=>Math.pow(Math.sin(Math.PI*g**.69),.58)*(.269-.197*g),(g,m)=>{let p=Math.sin(g*21+1.57*m)+Math.cos(3.9*m-g*7.7)*.58+a()*.32;return Math.abs(m)>.92||g<.135?u:p>.46?d:p<-.85?f:u},.017);for(let g of[1,-1]){let m=.424+g*.104,p=.171+g*.046;n(l*m+c,l*p+h,.046,5),n(l*m+c,l*p+h,.035,0),n(l*(m-.009)+c,l*(p-.013)+h,.012,5)}t(.373*l+c,.219*l+h,.364*l+c,.326*l+h,.266*l+c,.303*l+h,.01,u),t(.411*l+c,.234*l+h,.414*l+c,.354*l+h,.371*l+c,.374*l+h,.009,u),t(.397*l+c,-.156*l+h,.296*l+c,-.303*l+h,.113*l+c,-.342*l+h,.008,5)}o(1,0,0,2,5,4),o(-1,0,0,6,5,7);for(let[l,c,h]of[[-.772,-.044,.052],[.8,.249,.044],[-.067,.826,.028],[-.016,-.752,.046]])s(l,c,h,4);for(let[l,c,h]of[[.008,-.603,.066],[-.017,.613,.061]])r(l,c,h,5)}function vp({dot:n,stroke:t,ribbon:e,patch:i,star:s,flower:r,leaf:a,rnd:o}){for(let l of[-1,1]){let c=(h,u,d,f,x,g,m,p,v)=>{e(l*h,u,l*d,f,l*x,g,_=>m*Math.sin(Math.PI*_**1.18)**.57,(_,b)=>Math.abs(b)>.74||_>.86||_<.12?7:_>.5+o()*.11?p:v,.017)};c(.049,.084,.777,-.07,.408,.59,.265,3,6),c(.036,.024,.713,-.084,.768,-.562,.294,6,1);for(let h=0;h<7;h++){let u=h*.145,d=.085+.51*u+.22*u*u,f=-.048-.53*u+.042*Math.sin(Math.PI*u);t(.044*l,.044,d*l,f+.213,d*l,f,.011,7),n(d*l,f,.009,5)}for(let[h,u,d]of[[.73,-.478,.031],[.78,-.388,.027],[.788,-.294,.022],[.775,-.203,.02],[.748,-.121,.018],[.697,-.045,.018],[.67,.2,.021],[.64,.292,.025],[.588,.379,.025],[.52,.452,.022],[.444,.503,.018],[.364,.504,.014],[.336,.437,.013]])n(l*h,u,d*1.48,7),n(l*h,u,d,5);for(let[h,u,d,f]of[[.518,-.259,.109,4],[.407,.273,.117,2]])i(l*h,u,d*1.35,d*1.25,7,.016),i(l*h,u,d,d,5,.014),i(l*h,u,d*.77,d*.77,f,.013),n(l*h,u,d*.54,7),n(l*h-.019,u-.019,.021,5);t(.04*l,-.157,.034*l,-.354,.21*l,-.498,.01,7),n(.211*l,-.497,.026,4);for(let h=0;h<4;h++)n(l*(.178+.062*h),.044-.022*h,.022,5);for(let h=0;h<5;h++)n(l*(.131+.035*h),.114+.051*h,.017,1);t(l*.03,.764,l*.473,.856,l*.733,.398,.009,0),a(.198*l,.76,.341*l,.617,l*.481,.638,.039),a(.51*l,.641,l*.47,.564,.561*l,.531,.025),a(.52*l,.625,l*.635,.638,l*.706,.499,.031),r(.147*l,.761,.069,3),r(.451*l,.672,.046,7),s(.363*l,-.67,.061,4),s(.171*l,-.793,.038,7),s(.874*l,.069,.05,4)}e(0,-.14,0,.08,0,.46,l=>.052*Math.sin(Math.PI*l**.62)**.96,7,.017);for(let l=0;l<7;l++)n(0,-.09+l*.064,.032-l*.0027,l%2?4:5);n(0,-.13,.059,7),r(0,-.75,.082,3)}function yp({dot:n,stroke:t,ribbon:e,patch:i,star:s,flower:r,leaf:a,rnd:o}){for(let l=0;l<38;l++){let c=o()*ue,h=.73+o()*.21;n(Math.cos(c)*h,Math.sin(c)*h,.007+o()**3*.015,5)}for(let[l,c,h]of[[-.724,-.306,.06],[.37,-.739,.052],[.772,-.145,.067],[-.285,-.712,.055],[-.777,.139,.033],[.711,.3,.035]])s(l,c,h,4);for(let l of[-1,1])e(l*.449,-.564,l*.422,-.317,l*.322,-.08,c=>.028+c*.243,4,.017),e(l*.444,-.462,l*.392,-.283,l*.368,-.143,c=>.008+c*.139,3,.014);i(0,.596,.387,.266,4,.019),i(0,.604,.295,.204,5,.02),i(0,.069,.591,.439,(l,c,h,u)=>u>.074+o()*.05||Math.abs(c)<Math.max(.062,(u+.208)*.84)?5:4,.018);for(let l of[-1,1]){e(l*.139,-.337,l*.125,-.23,l*.144,-.165,c=>.041*Math.sin(Math.PI*c**.61),2,.014);for(let c=0;c<2;c++)e(l*(.572-c*.014),-.03+c*.117,l*.48,-.008+c*.104,l*.413,.02+c*.117,h=>.031*Math.sin(Math.PI*h**.76),2,.011);i(l*.226,.024,.088,.11,0,.013),n(l*.226-.023,-.023,.031,5),n(l*.226+.025,.057,.014,5),i(l*.368,.161,.076,.039,3,.015),t(0,.183,l*.058,.289,l*.138,.181,.014,0);for(let c=0;c<3;c++){let h=.181+.052*c,u=.059*(c-1);t(l*.297,h,l*.473,h+u*.36,l*(.692-.019*c),h+u*1.45,.009,0)}for(let c=0;c<3;c++){let h=.478-.119*c,u=.411+.107*c;a(.223*l,.749,(h+.119)*l,u+.094,(h+.19)*l,u-.032,.052,0,1)}r(l*.47,.469,.12,l===1?3:6),r(l*.301,.622,.098,5),r(l*.156,.728,.072,l===1?6:3)}t(0,.124,0,.16,0,.196,.014,0),e(0,.102,0,.129,0,.175,l=>.06*(1-l),2,.011),n(-.019,.115,.012,3),r(.194,-.441,.111,3),r(.031,-.443,.066,5),a(.136,-.5,.085,-.616,.19,-.664,.04),a(.227,-.538,.261,-.607,.345,-.581,.036)}function bp({dot:n,stroke:t,ribbon:e,patch:i,star:s,flower:r,leaf:a,rnd:o}){for(let c=0;c<72;c++){let h=o()*ue,u=.52+o()*.415;Math.sin(h)<.134&&n(Math.cos(h)*u,Math.sin(h)*u,.006+o()**3*.016,5)}for(let[c,h,u]of[[-.561,-.441,.056],[-.207,-.716,.049],[.578,-.482,.04],[.682,-.119,.061]])s(c,h,u,4);i(.201,-.278,.298,.298,c=>c<.39+o()*.07?4:c<.63+o()*.074?2:3,.019);for(let[c,h,u]of[[-.385,-.263,.195],[.421,-.294,.144],[-.472,-.155,.101]])t(c-u,h,c,h+.006,c+u,h,.012,5),i(c,h-.019,u*.51,.028,5,.011);function l(c,h,u,d,f){e(c,h,c,.04,c,.241,x=>x*u,(x,g)=>x<.29+.069*Math.sin(g*13)+o()*.08?5:g>-.018+Math.sin(x*13)*.16?f:d,.018)}l(-.574,.019,.317,1,0),l(.416,-.019,.45,1,0),l(-.125,-.344,.659,6,7);for(let c=0;c<18;c++){let h=.246+c*.038,u=Math.sqrt(.886-h*h),d=c<5?1:c<9?6:7;for(let f=-u;f<u;f+=.032){let x=f+o()*.026;n(x,h+Math.sin(x*9+c*.62)*.013+o()*.01,.013+o()*.012,Math.abs(x-.137)<.21*o()&&c%3===0?4:o()<.13?5:d)}}for(let c of[1,-1])for(let h=0;h<6;h++){let u=.756-h*.095,d=Math.sqrt(.8-u*u);e(c*u,d,c*(u+.079),d-.214,c*(u+.024),d-.351+o()*.161,f=>.052*Math.sin(f*Math.PI),h%2===1?0:1,.017),r(c*u,d-.03,.07,h%2===1?3:5)}}var Fe=[Es("\u82B1\u95F4\u661F\u5C51",1,6124,xp),Es("\u677E\u679D\u521D\u96EA",0,9304,gp),Es("\u9526\u9CA4\u620F\u6C34",2,2026,_p),Es("\u8776\u821E\u6625\u98CE",0,4873,vp),Es("\u6A58\u5B50\u82B1\u56ED",2,4915,yp),Es("\u5C71\u6D77\u65E5\u51FA",1,2408,bp)];var Mp={turn:"M8 2h8l-2-2m2 2-2 2M3 9h18v11H3zM6 13v3",back:"M20 12H4m7-7-7 7 7 7",close:"M6 6l12 12M6 18 18 6",next:"M9 5l7 7-7 7",left:"M15 5l-7 7 7 7",reset:"M3 10a9 9 0 1 1 1.6 7M3 4v6h6M12 8v5l3 1",expand:"M8 3H4Q3 3 3 4V8M16 3h4q1 0 1 1v4M3 16v4q0 1 1 1h4M16 21h4q1 0 1-1v-4",shrink:"M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5",sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",book:"M3 4q4-2 9 1 5-3 9-1v15q-4-2-9 1-5-3-9-1zM12 5v15M6 8h3m-3 4h3m6-4h3m-3 4h3",hood:"M3 20V6q0-2 2-2h14q2 0 2 2v14zM3 9h18M6 17h5m5-10.5h2m-2 7v3m2 0h-4",box:"M5 21V5q0-2 2-2h10q2 0 2 2v16zM5 8h14M9 12v4M15 5.5h1",scope:"M3 21h18M6 17h8m-8-1q-4-6 3-8m0-3 6-2 3 8-6 2zM15 12l1 2M8 17v4",undo:"M9 5 3 11l6 6M4 11h9q8 0 8 8",redo:"M15 5l6 6-6 6m5-6h-9q-8 0-8 8",trash:"M3 6h18M9 6V3h6v3M5 6l1 14q0 1 2 1h8q2 0 2-1l1-14M10 10v7m4-7v7",check:"M4 12l5 5L20 6",brush:"M8 15 6 12 16 3q2-2 4 0t0 4l-9 10zM6 14q-3 0-3 7 6 0 7-4",dot:"M4 15a1 1 0 1 1 2 0 1 1 0 1 1-2 0M8 9a1.4 1.4 0 1 1 2.8 0 1.4 1.4 0 1 1-2.8 0M14 7a1 1 0 1 1 2 0 1 1 0 1 1-2 0M17 13a1.4 1.4 0 1 1 2.8 0 1.4 1.4 0 1 1-2.8 0M13 18h.2",spray:"M4 8h.1m2 8h.1m1 4h.1m5-10h.1m-4 2h.1M12 4h.1m5 3h.1m-4 9h.1m5 3h.1M20 13h.1M8 6h.1",eraser:"M4 16q-1-1 0-2L14 4q1-1 2 0l5 5q1 1 0 2L12 20H8zM8 10l8 7M12 20h9",text:"M4 7V4h16v3m-8-2v15M8 20h8",heart:"M12 20C0 13 1 6 6 4q4-1 6 3 2-4 6-3c5 2 6 9-6 16Z",stamp:"M5 15h14l2 3H3zM6 21h12M8 15q3-3 1-7a3.5 3.5 0 1 1 6 0q-2 4 1 7",picture:"M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 17l5-5 4 4 4-5 5 6M7 8a1 1 0 1 0 2 0 1 1 0 1 0-2 0",save:"M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8",down:"M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",play:"M7 4v16l13-8z",pause:"M8 5v14m8-14v14",lens:"M10 3a7 7 0 1 0 .01 0M15 15l6 6M7 10h6m-3-3v6",minus:"M5 12h14",plus:"M5 12h14m-7-7v14",move:"M12 2v20M2 12h20M9 5l3-3 3 3m4 4 3 3-3 3M9 19l3 3 3-3M5 9l-3 3 3 3",home:"M3 11l9-8 9 8v9h-6v-7H9v7H3z",rotate:"M6 8C0 9 0 15 9 16m6 0c9-1 9-7 3-8M6 13l3 3-3 3M12 4v8",star:"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",pen:"M16 3l5 5-12 12-6 1 1-6zM13 6l5 5M5 15l4 4",info:"M12 3a9 9 0 1 0 .01 0M12 11v5m0-9h.01"},Xe=n=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==="spray"?3.2:2.1}" stroke-linecap="round" stroke-linejoin="round"><path d="${Mp[n]}"/></svg>`,Sp={logo:`<g transform="rotate(-13 36 36)">
 <circle cx="35" cy="37" r="29" fill="#33adae" stroke="#fffef0" stroke-width="7"/>
 <circle cx="35" cy="37" r="24" fill="#9fe7d2" stroke="#27666f" stroke-width="2.8"/>
 <path d="M17 28q6-11 18-11" fill="none" stroke="white" stroke-width="4"/>
 <g fill="#ffb638" stroke="#d6802a" stroke-width="1.4"><circle cx="24" cy="33" r="5"/><circle cx="41" cy="49" r="5.3"/></g>
 <circle cx="26" cy="47" r="3.3" fill="#168585"/><circle cx="43" cy="30" r="7" fill="#ff7659"/>
 <path d="M49 32 62 6q3-4 7 0L56 34Z" fill="#ff9c38" stroke="#fff" stroke-width="3"/>
 <path d="M46 31q-7 2-9 9 5 4 15-4l3-5Z" fill="#206f72" stroke="#fff" stroke-width="2.6"/>
 </g><path d="M12 4q1 9 9 9-8 0-9 9-1-9-9-9 8 0 9-9" fill="#ffae32" stroke="#fff" stroke-width="2"/>`,learn:`<g transform="rotate(-10 36 36)"><path d="M4 26q14-5 32 3 16-7 31-2v33q-15-2-31 4-18-7-32-5Z" fill="#f79735" stroke="#fff9e9" stroke-width="3"/>
 <path d="M7 21q14-3 29 6 13-9 28-6v33q-15-2-28 7-16-9-29-7Z" fill="#fff9de" stroke="#b77634" stroke-width="2"/>
 <path d="M36 28v31" stroke="#dbb87a" stroke-width="2"/>
 <path d="m13 31 14 3m-14 4 14 3m-14 4 9 2m22-13 14-3m-14 10 14-3m-14 10 10-3" stroke="#e6c993" stroke-width="3"/>
 <path d="M35 30Q31 16 24 11m11 13 8-9" fill="none" stroke="#299364" stroke-width="3"/>
 <path d="M33 19Q15 25 13 5q20-3 20 14Z" stroke="#fffbd9" stroke-width="2" fill="#9ddb67"/><path d="M36 20Q35 4 53 5q0 14-17 15Z" fill="#67bc57" stroke="#fffbd9" stroke-width="2"/></g>`,free:`<g transform="rotate(-14 36 36)"><path fill="#f0a244" stroke="#fff8dd" stroke-width="3" d="M35 65C-5 62 0 11 34 9c21-1 41 22 22 31-13 4-8 12-10 17-1 6-6 8-11 8Z"/><path fill="#fff2c2" d="M33 60C-2 56 2 12 34 10c21-1 40 20 21 27-14 5-10 11-11 16-1 6-6 7-11 7Z"/>
 <circle cx="20" cy="28" r="6" fill="#ff714f"/><circle cx="34" cy="20" r="5" fill="#ffc037"/><circle cx="20" cy="43" r="6" fill="#48bea1"/><circle cx="34" cy="51" r="5" fill="#5b92dd"/>
 <path d="M40 37 60 8q6-5 7 3L47 42Z" fill="#2896ac" stroke="#fffef3" stroke-width="2.7"/><path d="m40 36 7 5-6 6-6-4Z" fill="#77553d"/><path d="M35 40q-8 3-8 9 11 2 15-5Z" fill="#fb7353"/></g>`,album:'<g transform="rotate(-11 35 37)"><rect x="5" y="14" width="46" height="49" rx="6" fill="#ffba54" stroke="#ce763a" stroke-width="2.4"/></g><g transform="rotate(9 38 36)"><rect x="16" y="9" width="47" height="52" rx="5" fill="#fffaf0" stroke="#33817e" stroke-width="3"/><rect x="21" y="14" width="37" height="34" rx="2" fill="#9be1f0"/><circle cx="47" cy="23" r="5" fill="#ffb347"/><path d="M21 41q7-15 17-8l6 7q6-7 14-6v14H21Z" fill="#4bae87"/><path d="M21 45q7-8 14-5l10 8H21Z" fill="#83ce80"/><path d="M30 54h17" stroke="#afcebf" stroke-width="3"/></g>'},vr=n=>`<svg aria-hidden="true" viewBox="0 0 72 72" class="art" stroke-linejoin="round" stroke-linecap="round">${Sp[n]}</svg>`;var It=(n,t,e,i="",s="")=>`<button data-act="${n}" class="${i}" ${s}>${e?Xe(e):""}${t}</button>`,Ve=(n,t,e,i="")=>It(n,"",e,"circle "+i,`title="${t}" aria-label="${t}"`),tc=()=>It("turn","<span>"+Jl()+"</span>","turn","pill"),ec=n=>`<div class="corner">${tc()}${It("guide","\u79D1\u666E\u4E0E\u58F0\u660E","book","pill")}${Ve("audio",n?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3",n?"sound":"mute")}${document.fullscreenEnabled?Ve("screen","\u5207\u6362\u5168\u5C4F",document.fullscreenElement?"shrink":"expand"):""}</div>`;function fu(n,t){return`<div class="mist">${Array.from({length:24},(e,i)=>`<i style="top:${12+i*19%98}%;left:${i*17%100}%;width:${2+i%4}px;height:${2+i%4}px;animation-delay:-${i%12+i*.17}s"></i>`).join("")}</div>
 <div class="brand">${vr("logo")}<div><h1>\u83CC<span>\u843D</span><b>\u753B<span>\u5BA4</span></b></h1><small>AGAR ATELIER <span class="gameVersion">v1.3.1</span></small></div></div>
 ${ec(n)}
 ${[["cold","\u221280\xB0 \u51B0\u7BB1"],["hood","\u5B89\u5168\u67DC"],["scope","\u663E\u5FAE\u955C"],["box","\u57F9\u517B\u7BB1"],["steam","\u706D\u83CC\u9505"]].map(([e,i])=>It(e,i,["steam","cold"].includes(e)?null:e,"pin",`data-pin="${e}"`)).join("")}
 <div class="menu">
 ${[["learn","\u65B0\u624B\u4F53\u9A8C",""],["free",t?"\u7EE7\u7EED\u521B\u4F5C":"\u81EA\u7531\u7ED8\u753B","orange"],["album","\u4F5C\u54C1\u96C6","cream"]].map(([e,i,s])=>It(e,vr(e)+i+(e==="album"?"":Xe("next")),null,"big "+s)).join("")}
 </div>
 ${It("reset","\u62D6\u52A8\u65CB\u8F6C","rotate","rotateTip",'title="\u70B9\u51FB\u590D\u4F4D\u89C6\u89D2"')}`}var Ia=[["LB \u743C\u8102","\u5E38\u89C1\u5916\u89C2\u4E3A\u6D45\u7425\u73C0\u8272\u3002\u743C\u8102\u4F7F\u753B\u5E03\u6210\u80F6\uFF0C\u57F9\u517B\u57FA\u672C\u8EAB\u5C31\u53EF\u80FD\u6709\u6DE1\u6DE1\u7684\u5E95\u8272\u3002"],["Spirit Blue Agar","\u8FD9\u79CD\u743C\u8102\u542B\u6709 Spirit Blue \u67D3\u6599\u3002\u8FD8\u6CA1\u753B\u4E0A\u4EFB\u4F55\u4E1C\u897F\uFF0C\u51DD\u80F6\u5C31\u5DF2\u7ECF\u662F\u84DD\u8272\u4E86\u3002"],["CLED \u743C\u8102","\u84DD\u7EFF\u8272\u6765\u81EA\u6307\u793A\u5242\u6EB4\u9E9D\u9999\u8349\u915A\u84DD\u3002\u9178\u78B1\u5EA6\u6539\u53D8\u65F6\uFF0C\u5B83\u7684\u989C\u8272\u4E5F\u4F1A\u53D8\u3002"]],du=[["Chlorella vulgaris","\u8272\u7D20","\u666E\u901A\u5C0F\u7403\u85FB\u542B\u6709\u53F6\u7EFF\u7D20\u3002\u677E\u9752\u53D6\u81EA\u5B83\u7684\u7EFF\u8272\u3002"],["Arthrospira platensis","\u8272\u7D20","\u8FD9\u79CD\u84DD\u7EC6\u83CC\u542B\u6709\u53F6\u7EFF\u7D20\u548C\u85FB\u84DD\u86CB\u767D\u3002\u8584\u8377\u8272\u662F\u8C03\u4EAE\u7684\u84DD\u7EFF\u8272\u3002"],["Rhodotorula glutinis","\u83CC\u843D","\u7EA2\u9175\u6BCD\u7684\u83CC\u843D\u53EF\u5448\u73CA\u745A\u7EA2\u3002\u6731\u69FF\u53D6\u81EA\u8FD9\u79CD\u6696\u8272\u3002"],["Rhodotorula glutinis","\u83CC\u843D","\u7EA2\u9175\u6BCD\u4E5F\u53EF\u5448\u7C89\u8272\u3002\u548C\u6731\u69FF\u5BF9\u7167\u770B\uFF0C\u540C\u4E00\u7269\u79CD\u4E5F\u6709\u8272\u5DEE\u3002"],["Micrococcus luteus","\u83CC\u843D","\u85E4\u9EC4\u5FAE\u7403\u83CC\u7684\u83CC\u843D\u53EF\u5448\u67E0\u6AAC\u9EC4\u3002\u8702\u871C\u8272\u6BD4\u5B83\u66F4\u6696\u3002"],["Saccharomyces cerevisiae","\u83CC\u843D","\u917F\u9152\u9175\u6BCD\u53EF\u5F62\u6210\u767D\u8272\u83CC\u843D\u3002\u5355\u51ED\u767D\u8272\u65E0\u6CD5\u786E\u5B9A\u7269\u79CD\u3002"],["Arthrospira platensis","\u8272\u7D20","\u85FB\u84DD\u86CB\u767D\u5448\u84DD\u8272\u3002\u6D77\u84DD\u53D6\u81EA\u8FD9\u79CD\u8272\u7D20\uFF0C\u6574\u56E2\u7EC6\u80DE\u672A\u5FC5\u662F\u84DD\u8272\u3002"],["Janthinobacterium lividum","\u8272\u7D20","\u8FD9\u79CD\u7EC6\u83CC\u80FD\u4EA7\u751F\u7D2B\u8272\u6746\u83CC\u7D20\u3002\u7D2B\u85E4\u662F\u628A\u7D2B\u8272\u8C03\u6D45\u540E\u7684\u753B\u7B14\u8272\u3002"]],yr=["#efac44","#315879","#53cbae"],Pa=["\u743C\u8102","\u8425\u517B\u6210\u5206","\u6307\u793A\u5242","\u6D45\u7425\u73C0","\u84DD\u8272","\u84DD\u7EFF\u8272"],br=["#39aea1","#9971c6","#64a6db","#ec9b38","#2862ad","#22ba93"];var La=["\u871C\u7CD6","\u6DF1\u6D77","\u8584\u8377"],xu=[[0,1,3],[0,2,4],[0,2,5]],pu="agar.v1.supplies",wp=()=>({counts:[0,0,0],inks:0,batch:null});function Tp(n){let t=n?.batch;return Array.isArray(n?.counts)&&n.counts.length===3&&n.counts.every(e=>Number.isSafeInteger(e)&&e>=0)&&Number.isInteger(n.inks)&&n.inks>=0&&n.inks<=255&&(t===null||t&&[0,1,2].includes(t.theme)&&["mix","ready","steam","pour","cool"].includes(t.step)&&Number.isSafeInteger(t.until)&&(["steam","cool"].includes(t.step)?t.until>0:t.until===0)&&(t.filled==null||Number.isInteger(t.filled)&&t.filled>=0&&t.filled<32&&t.filled.toString(2).replace(/0/g,"").length===t.n)&&Number.isInteger(t.n)&&t.n>=0&&{mix:t.n<3,ready:t.n===3,steam:t.n===3,pour:t.n<5,cool:t.n===5}[t.step])}async function gu(n,t){let e=wp(),i=!1,s=Promise.resolve();try{let o=await n.get(pu);if(o!=null){let l=JSON.parse(o);if(!Tp(l))throw Error();e=l}}catch{i=!0,t("\u5E93\u5B58\u8BFB\u53D6\u5931\u8D25\uFF0C\u539F\u8BB0\u5F55\u5DF2\u4FDD\u7559\u3002\u672C\u6B21\u5E93\u5B58\u4EC5\u5728\u9875\u9762\u5185\u6709\u6548\u3002")}let r=()=>{if(i)return;let o=JSON.stringify(e);s=s.then(async()=>{if(await n.set(pu,o)===!1)throw Error()}).catch(()=>t("\u5E93\u5B58\u672A\u80FD\u5199\u5165\uFF0C\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u4F7F\u7528"))},a={data:e,has:o=>!!(e.inks&1<<o),take(o){e.inks|=1<<o,r()},spend(o){return e.counts[o]?(e.counts[o]--,r(),!0):!1},settle(){let o=e.batch;if(!o||!o.until||Date.now()<o.until)return!1;if(o.step==="steam")o.step="pour",o.until=0,o.n=0;else if(o.step==="cool")e.counts[o.theme]+=5,e.batch=null;else return!1;return r(),!0},change(o,l){let c=e.batch;if(o==="learn"&&!c)e.batch={theme:l,n:0,step:"mix",until:0};else if(o==="ingredient"&&c?.step==="mix"){if(xu[c.theme][c.n]!==l)return!1;++c.n===3&&(c.step="ready")}else if(o==="start"&&c?.step==="ready")c.step="steam",c.until=Date.now()+2400;else if(o==="pour"&&c?.step==="pour"){let h=c.filled??(1<<c.n)-1;if(Number.isInteger(l)||(l=[0,1,2,3,4].find(u=>!(h&1<<u))),!(l>=0&&l<5)||h&1<<l)return!1;c.filled=h|1<<l,++c.n===5&&(c.step="cool",c.until=Date.now()+3e3)}else return!1;return r(),!0}};return a.settle(),a}var mu=n=>`<i style="background:${br[n]}"></i>${Pa[n]}`;function _u({stock:n,place:t,theme:e,needed:i,model:s,exit:r}){let a=n.data,o=document.querySelector("#ui"),l,c=i.find(A=>!n.has(A))??Ae.findIndex((A,w)=>!n.has(w));c<0&&(c=0);let h=!1,u=!1,d=!1,f=null,x=(A,w)=>It("lab-"+A,w,null,"cta orange"),g=(A,w)=>It("lab-"+A,w,null,"soft");function m(A){t=A,p()}function p(A,w){clearTimeout(l);let T=a.batch;T&&(e=T.theme);let R=xu[e],y=`<div class="stocks">${La.map((P,D)=>It("lab-theme-"+D,`<i style="background:${yr[D]}"></i>${P} \xD7 ${a.counts[D]}`,null,D===e?"active":"",T?"disabled":"")).join("")}</div>`,M=`<div class="formula">${R.map((P,D)=>`<span class="${T&&D<T.n?"added":""}">${mu(P)}</span>`).join("<b>\u203A</b>")}</div>`,L="",F="",[V,H,G]=du[c],[z,tt]=Ia[e];if(t==="cold"){F="\u221280\xB0C \u83CC\u682A\u51B0\u7BB1";let P=i.filter(D=>!n.has(D));L=`<p>${P.length?"\u8FD9\u5E45\u753B\u8FD8\u7F3A "+P.map(D=>Ae[D].name).join("\u3001"):"\u70B9\u9009\u51B0\u7BB1\u91CC\u7684\u8272\u7BA1\uFF0C\u518D\u70B9\u4E00\u6B21\u53D6\u51FA\u3002"}</p>
   <div class="vials">${Ae.map(({hex:D,name:$},rt)=>It("lab-tube-"+rt,`<i style="background:${D}"></i>${n.has(rt)?"\u2713 ":""}${$}`,null,rt===c?"active":"",`aria-pressed="${rt===c}"`)).join("")}</div>
   <p class="fact"><b><em>${V}</em> \xB7 ${H}\u53D6\u8272</b><br>${G}</p>
   <small>\u6807\u6CE8\u5230\u7269\u79CD\uFF0C\u8272\u7BA1\u4EE3\u8868\u753B\u7B14\u8272\u3002</small>
   ${n.has(c)?"":x("take","\u53D6\u51FA\u300C"+Ae[c].name+"\u300D")}
   ${g("back","\u8FD4\u56DE \xB7 \u5DF2\u53D6 "+Ae.filter((D,$)=>n.has($)).length+" / 8")}`}else t==="steam"?(F="\u706D\u83CC\u9505",L=T?T.step==="ready"||T.step==="steam"?`<p>${La[e]} \xB7 \u4E00\u74F6\u53EF\u505A 5 \u5757\u5E73\u677F</p>${T.step==="ready"?x("start","\u542F\u52A8\u706D\u83CC\u9505"):v()}`:`<p>${T.step==="mix"?"\u8FD8\u6CA1\u5B8C\u6210\u7279\u5F81\u914D\u5BF9\u3002":"\u672C\u6279\u5DF2\u5B8C\u6210\u706D\u83CC\u3002"}</p>${x("hood","\u56DE\u5B89\u5168\u67DC")}`:`<p>\u9505\u91CC\u8FD8\u662F\u7A7A\u7684\u3002\u5148\u5230\u5B89\u5168\u67DC\u8C03\u4E00\u74F6\u753B\u5BA4\u4E13\u7528\u7684\u5E95\u8272\u3002</p>${x("hood","\u53BB\u5B89\u5168\u67DC")}`):(F="\u5B89\u5168\u67DC \xB7 "+(T?La[e]+"\u5E73\u677F":"\u8BA4\u8BC6\u5E73\u677F"),T?T.step==="mix"?L=`${M}<p aria-live="polite">${u?"\u518D\u770B\u770B\u4E0A\u65B9\u6807\u51FA\u7684\u4E0B\u4E00\u4E2A\u7279\u5F81\u3002":"\u6309\u63D0\u793A\u987A\u5E8F\u70B9\u9009\u6A21\u578B\u4E0A\u7684\u6807\u7B7E \xB7 "+T.n+" / 3"}</p>
    <div class="ingredients">${[2,4,0,3,1,5].map(P=>It("lab-ingredient-"+P,mu(P))).join("")}</div>`:T.step==="ready"||T.step==="steam"?L=`<p>${T.step==="ready"?"\u4E09\u9879\u7279\u5F81\u90FD\u5BF9\u4E86\uFF01\u74F6\u53E3\u5DF2\u5305\u4E0A\u9521\u7EB8\uFF0C\u70B9\u9525\u5F62\u74F6\u9001\u5230\u706D\u83CC\u9505\u3002":"\u706D\u83CC\u9505\u6B63\u5728\u5DE5\u4F5C\u3002"}</p>${x("steam","\u53BB\u706D\u83CC\u9505")}`:L=`<p>${T.step==="cool"?"\u6B63\u5728\u51B7\u5374 \xB7 \u70B9\u51FB\u5E73\u677F\u67E5\u770B":"\u70B9\u51FB\u7A7A\u76BF\u5012\u677F"} \xB7 ${T.n} / 5</p>${T.step==="cool"?v():x("pour","\u5012\u7B2C "+(T.n+1)+" \u5757")}`:L=y+`<div class="formulaCard"><div><b>${z}</b>${M}<small>\u914D\u65B9\u8981\u70B9 \xB7 \u8FA8\u8BA4\u6210\u5206\u4F5C\u7528\u548C\u5E95\u8272</small></div></div>
    <p class="fact">${tt}</p>
    ${h?'<b class="arrived">\u51B7\u5374\u5B8C\u6210 \xB7 '+La[e]+"\u5E73\u677F +5</b>":""}
    ${h?x("back","\u4F7F\u7528\u8FD9\u6279\u5E73\u677F"):x("learn","\u8BB0\u4F4F\u4E86\uFF0C\u5F00\u59CB\u914D\u677F")}${h?g("again","\u518D\u914D\u4E00\u6279"):g("back","\u8FD4\u56DE\u753B\u677F")}`);o.innerHTML=`<div class="nav">${Ve("lab-exit","\u8FD4\u56DE","back")}${It("notes","\u89C2\u5BDF\u624B\u518C","book","pill")}</div>
   <section class="step workbench"><h2>${F}</h2>${L}</section>`,s?.({place:t,theme:e,step:h?"done":T?.step,n:T?.n||0,selected:c,inks:a.inks,event:A,arg:w,until:T?.until,filled:T?.filled??(1<<T?.n)-1,inspect:f}),o.querySelector(".countdown")&&_()}function v(){return'<div class="countdown"><progress></progress><b></b></div>'}function _(){let A=o.querySelector(".countdown");if(!A)return;if(n.settle()){h=!a.batch,h?m("hood"):p();return}let w=a.batch,T=Math.max(0,w.until-Date.now());A.firstChild.value=1-T/(w.step==="steam"?2400:3e3),A.lastChild.textContent=(T/1e3).toFixed(1)+" s",l=setTimeout(_,90)}function b(A){let[,w,T]=A.split("-"),R=Number(T);if(w==="inspect"&&(f=f===R?null:R),w==="pour"&&a.batch&&!Number.isInteger(R)){let y=a.batch.filled??(1<<a.batch.n)-1;R=[0,1,2,3,4].find(M=>!(y&1<<M))}if(!d){if(w==="exit"||w==="back")return clearTimeout(l),r(w==="back"&&t!=="cold"&&!a.batch?e:null,t==="cold"?c:null,w==="back");if(w==="hood"||w==="steam")return m(w);if(w==="theme"&&!a.batch&&(e=R,h=!1),w==="again"&&(h=!1,f=null),w==="tube"&&(c=R),w==="take"&&!n.has(c)){let y=c;n.take(c);let M=i.find(L=>!n.has(L));if(M!=null)c=M;else if(i.length){d=!0,p("take",y),clearTimeout(l),l=setTimeout(()=>r(null,y,!0),s&&!matchMedia("(prefers-reduced-motion:reduce)").matches?580:0);return}return p("take",y)}(w==="learn"||w==="start"||w==="ingredient"||w==="pour")&&(u=!n.change(w,w==="learn"?e:R)),p(u&&w==="ingredient"?"wrong":w,R)}}return m(t),b}var Ap=["\u914D\u5E73\u677F","\u770B\u989C\u8272","\u8BA4\u5F62\u6001","\u7FFB\u4E2A\u9762"],Da=[["#ffcf42","\u67E0\u6AAC\u9EC4","\u85E4\u9EC4\u5FAE\u7403\u83CC","Micrococcus luteus","\u8FD9\u662F\u4E00\u79CD\u7EC6\u83CC\uFF0C\u83CC\u843D\u53EF\u4EE5\u5448\u660E\u4EAE\u7684\u67E0\u6AAC\u9EC4\u3002\u6362\u4E2A\u5E95\u8272\uFF0C\u770B\u770B\u540C\u4E00\u62B9\u9EC4\u8272\u6709\u591A\u663E\u773C\u3002"],["#fc9687","\u73CA\u745A\u7C89","\u7EA2\u9175\u6BCD","Rhodotorula glutinis","\u5B83\u662F\u9175\u6BCD\uFF0C\u5C5E\u4E8E\u771F\u83CC\u3002\u4E0D\u540C\u83CC\u843D\u53EF\u80FD\u5448\u4E73\u8272\u3001\u7C89\u8272\u3001\u73CA\u745A\u7EA2\u6216\u6A59\u8272\u3002"],["#fff3dc","\u4E73\u767D","\u917F\u9152\u9175\u6BCD","Saccharomyces cerevisiae","\u9762\u5305\u91CC\u7684\u8001\u670B\u53CB\u4E5F\u80FD\u5F62\u6210\u8089\u773C\u53EF\u89C1\u7684\u83CC\u843D\u3002\u4E73\u767D\u662F\u53EF\u80FD\u7684\u5916\u89C2\u4E4B\u4E00\uFF0C\u5F88\u591A\u5FAE\u751F\u7269\u90FD\u6709\u76F8\u4F3C\u7684\u989C\u8272\u3002"]],Ua=[["\u5168\u7F18","\u4E00\u5708\u5E73\u6ED1\uFF0C\u8F6E\u5ED3\u6CA1\u6709\u660E\u663E\u51F9\u53E3\u3002"],["\u6CE2\u72B6","\u8FB9\u7F18\u8D77\u4F0F\u50CF\u7F13\u7F13\u63A8\u6765\u7684\u5C0F\u6D6A\u3002"],["\u53F6\u72B6","\u51E0\u4E2A\u5706\u74E3\u4E4B\u95F4\u6709\u6DF1\u51F9\u53E3\uFF0C\u50CF\u4E00\u6735\u82B1\u3002"]],nc=["\u871C\u7CD6","\u6DF1\u6D77","\u8584\u8377"],Cs=(n,t,e=!1)=>`<button data-note="${n}" aria-pressed="${e}">${t}</button>`,Na=(n,t,e)=>`<div class="noteChoices">${n.map((i,s)=>Cs(t+s,i,s===e)).join("")}</div>`,vu=n=>`<svg viewBox="0 0 320 146" class="noteArt" aria-hidden="true">${n}</svg>`;function Ep(n,t){let e="";for(let i=0;i<200;i++){let s=i*Math.PI/100,r=t+s,a=n===0?52:n===1?51+4*Math.cos(9*r):33+25*Math.abs(Math.cos(3*r))**.8;e+=(i?"L":"M")+(160+a*Math.cos(s))+","+(73+a*Math.sin(s))}return vu(`<defs><radialGradient id="dye" cx=".38" cy=".32" r=".72"><stop stop-color="#fff6ce"/><stop offset=".55" stop-color="#ffbe54"/><stop offset="1" stop-color="#db792a"/></radialGradient></defs>
 <circle cx="160" cy="73" r="69" fill="#245761" stroke="#bedbd3" stroke-width="4"/>
 <path d="${e}Z" stroke="#ffdc92" stroke-width="2" fill="url(#dye)"/>
 <ellipse cx="145" cy="49" rx="13" ry="5" transform="rotate(-32 145 49)" fill="#fff8db" opacity=".66"/>`)}function Cp(n){let t=n?117:30,e=n?42:105;return vu(`<g stroke-width="3" stroke-linejoin="round">
  <path d="${n?"M35 89V117H285V89":"M35 58V30H285V58"}" stroke="#8bc0bc" fill="#cef3f388"/>
  <path d="${n?"M45 94V34H275V94":"M45 54V112H275V54"}" stroke="#539899" fill="#b7e5e755"/>
  <rect x="49" y="${e-8}" width="222" height="16" fill="#ffc564" rx="4"/>
  ${[76,109,208,243].map((i,s)=>`<circle cx="${i}" cy="${t+(n?-1:1)*(s%2?6:4)}" r="${s%2?6:4}" fill="#50b9dd"/>`).join("")}
  ${n?"":'<path d="M154 40V81m-6-6 6 7 6-7" stroke="#2686b2" fill="none" stroke-dasharray="5 3"/><circle class="rain" cx="109" cy="59" r="6" fill="#50b9dd"/>'}
 </g><g font-size="13" font-weight="bold" fill="#215563" text-anchor="middle"><text x="160" y="${n?136:21}">\u76BF\u76D6 \xB7 \u51B7\u51DD\u6C34</text><text x="160" y="${e+5}">\u743C\u8102\u5C42</text></g>`)}function yu(n,t,e,i){let s=e?.art.theme??0,r=0,a=!1,o=0,l=0,c=Math.floor(Math.random()*3),h=Math.random()*Math.PI,u=[c,(c+1)%3,(c+2)%3],d=-1,f=0,x=!1,g=["\u54EA\u79CD\u6210\u5206\u8BA9\u753B\u5E03\u51DD\u6210\u4E00\u5C42\uFF1F","\u54EA\u4E00\u7C7B\u80FD\u63D0\u4F9B\u751F\u957F\u6240\u9700\u7684\u7269\u8D28\uFF1F","\u54EA\u4E00\u7C7B\u80FD\u7528\u989C\u8272\u53CD\u6620\u9178\u78B1\u53D8\u5316\uFF1F"],m=[0,1,2].map((_,b)=>(b+c)%3);n("\u753B\u5BA4\u89C2\u5BDF\u624B\u518C",'<div class="notebook"></div>',"fieldGuide");let p=document.querySelector(".notebook");function v(){let _=u[l],b=d===_,A;if(t===0){let T=["\u743C\u8102\u80FD\u5F62\u6210\u51DD\u80F6\uFF0C\u6258\u4F4F\u7B14\u8FF9\u3002\u628A\u5B83\u60F3\u6210\u900F\u660E\u7684\u753B\u5E03\u3002","\u57F9\u517B\u57FA\u91CC\u7684\u8425\u517B\u6210\u5206\u7ED9\u7EC6\u80DE\u63D0\u4F9B\u751F\u957F\u6240\u9700\u7684\u7269\u8D28\u3002\u5B83\u4EEC\u672C\u8EAB\u4E5F\u53EF\u80FD\u5E26\u6709\u6DE1\u6DE1\u7684\u989C\u8272\u3002","\u6709\u7684\u57F9\u517B\u57FA\u542B\u67D3\u6599\uFF0C\u6709\u7684\u542B\u9178\u78B1\u6307\u793A\u5242\u3002\u5468\u56F4\u7684\u9178\u78B1\u5EA6\u53D8\u4E86\uFF0C\u6307\u793A\u5242\u4E5F\u4F1A\u53D8\u8272\uFF0C\u989C\u8272\u53EF\u80FD\u6765\u81EA\u76BF\u5E95\u3002"];A=`<h3>${f===3?"\u4E09\u79CD\u4F5C\u7528\u90FD\u8BA4\u5BF9\u4E86\uFF01":g[m[f]]}</h3>
    <div class="plateStudy"><canvas width="360" height="360"></canvas>
    <div>${["\u743C\u8102","\u8425\u517B\u6210\u5206","\u6307\u793A\u5242"].map((R,y)=>Cs("part"+y,(m.slice(0,f).includes(y)?"\u2713 ":"")+R,x&&y===o)).join("")}</div></div>
    <p aria-live="polite">${x?(m[f-1]===o?"\u7B54\u5BF9\u4E86\uFF01":f===3?"":"\u518D\u8BD5\u8BD5\u3002")+T[o]:"\u70B9\u53F3\u8FB9\u7684\u6210\u5206\uFF0C\u731C\u731C\u5B83\u5728\u57F9\u517B\u57FA\u91CC\u7684\u4F5C\u7528\u3002\u56FE\u6848\u662F\u4F5C\u7528\u793A\u610F\u3002"}</p>
    <h3>\u7ED9\u753B\u5E03\u914D\u4E2A\u5E95\u8272</h3>${Na(nc,"gel",s)}
    <p class="caption">${Ia[s].join(" \xB7 ")}</p>
    ${e?Cs("apply","\u7528\u300C"+nc[s]+"\u300D\u753B\u753B"):""}`}else if(t===1){let[,,T,R,y]=Da[r];A=`<h3>\u4E00\u6837\u7684\u989C\u8272\uFF0C\u4F1A\u662F\u540C\u4E00\u79CD\u83CC\u5417\uFF1F</h3>
   <div class="plateStudy"><canvas width="360" height="360"></canvas>
   <div>${Da.map(([M,L],F)=>Cs("ink"+F,`<i style="background:${M}"></i>${L}`,F===r)).join("")}</div></div>
   <h3>${T} <em>${R}</em></h3><p>${y}</p>
   ${Na(nc,"gel",s)}<p class="caption">\u8FD9\u91CC\u5C55\u793A\u53EF\u80FD\u7684\u989C\u8272\u3002\u753B\u5BA4\u7684\u516B\u652F\u7B14\u53EF\u81EA\u7531\u914D\u8272\uFF0C\u4E0D\u80FD\u51ED\u989C\u8272\u8BA4\u5B9A\u83CC\u79CD\u3002</p>`}else t===2?A=`<h3>\u6CBF\u7740\u5916\u5708\u770B\uFF0C\u8FB9\u7F18\u50CF\u4EC0\u4E48\uFF1F\u3000${l+1} / 3</h3>${Ep(_,h)}
    ${Na(Ua.map(T=>T[0]),"edge",d)}
    <p aria-live="polite">${d<0?"\u5148\u770B\u6574\u4F53\u5F62\u72B6\uFF0C\u518D\u770B\u8FB9\u7F18\u3002\u8868\u9762\u5149\u6CFD\u548C\u4FA7\u9762\u9686\u8D77\u4E5F\u662F\u4E0D\u540C\u7684\u89C2\u5BDF\u89D2\u5EA6\u3002":b?"\u7B54\u5BF9\u4E86\uFF01"+Ua[_][1]:"\u518D\u770B\u770B\u3002"+Ua[d][0]+"\u7684\u7279\u70B9\u662F"+Ua[d][1]}</p>
    ${b?Cs("next",l===2?"\u4E09\u9898\u5B8C\u6210 \xB7 \u770B\u770B\u51B7\u51DD\u6C34":"\u4E0B\u4E00\u9898"):""}`:A=`<h3>\u76D6\u4E0A\u7684\u6C34\u6EF4\u4F1A\u843D\u5230\u54EA\u513F\uFF1F</h3>${Cp(a)}
    ${Cs("flip",a?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u8F6C\u57F9\u517B\u76BF")}
    <p aria-live="polite">${a?"\u5012\u7F6E\u540E\uFF0C\u76BF\u76D6\u5728\u4E0B\u65B9\u3002\u76D6\u4E0A\u7684\u51B7\u51DD\u6C34\u4E0D\u5BB9\u6613\u6EF4\u5230\u743C\u8102\u9762\u4E0A\uFF0C\u56FE\u6848\u4E5F\u5C31\u4E0D\u5BB9\u6613\u88AB\u6C34\u51B2\u82B1\u3002":"\u6C34\u6C7D\u9047\u5230\u8F83\u51B7\u7684\u76BF\u76D6\u4F1A\u51DD\u6210\u6C34\u6EF4\u3002\u76BF\u76D6\u5728\u4E0A\u65B9\u65F6\uFF0C\u6389\u4E0B\u6765\u7684\u6C34\u6EF4\u53EF\u80FD\u8BA9\u539F\u672C\u5206\u5F00\u7684\u6591\u70B9\u8FDE\u5728\u4E00\u8D77\u3002"}</p>
    <p class="caption">\u5012\u7F6E\u6539\u53D8\u4E86\u6C34\u6EF4\u7684\u843D\u70B9\uFF0C\u51B7\u51DD\u6C34\u4F9D\u7136\u53EF\u80FD\u51FA\u73B0\u3002</p>`;p.innerHTML=Na(Ap,"tab",t)+A;let w=p.querySelector("canvas");if(w){let T=w.getContext("2d");if(bn(T,[],1,s),t===0&&x){if(T.save(),T.beginPath(),T.arc(180,180,154,0,Math.PI*2),T.clip(),o===2){let R=T.createLinearGradient(40,120,290,220);R.addColorStop(0,"#ffe060ec"),R.addColorStop(1,"#ef5279ea"),T.fillStyle=R,T.fillRect(0,0,360,360),T.fillStyle="#463137",T.font="bold 23px sans-serif",T.fillText("\u6307\u793A\u5242\u53D8\u8272\u793A\u610F",99,186)}else if(o===1)for(let R=1;R<66;R++){let y=2.4*R,M=17*Math.sqrt(R);T.fillStyle=["#e47537","#368973","#fff8de"][R%3],T.beginPath(),T.arc(180+M*Math.cos(y),180+M*Math.sin(y),4+R%4,0,Math.PI*2),T.fill()}else{T.lineWidth=3,T.strokeStyle=s===1?"#c8ffeaac":"#52645866";for(let R=0;R<360;R+=29)T.beginPath(),T.moveTo(0,R),T.bezierCurveTo(150,R+40,210,R-32,360,R),T.stroke(),T.beginPath(),T.moveTo(R,0),T.bezierCurveTo(R-30,150,R+25,210,R,360),T.stroke()}T.restore()}if(t===1)for(let[R,y,M]of[[115,114,26],[208,90,15],[159,192,38],[251,173,21],[236,250,28],[103,246,14]]){let L=T.createRadialGradient(R-M*.35,y-M*.45,1,R,y,M);L.addColorStop(0,"#fffef2"),L.addColorStop(.48,Da[r][0]),L.addColorStop(1,Da[r][0]+"cd"),T.fillStyle=L,T.beginPath(),T.arc(R,y,M,0,Math.PI*2),T.fill(),T.strokeStyle="#5d371e55",T.lineWidth=2,T.stroke()}}}p.onclick=_=>{let b=_.target.closest("button[data-note]");if(!b)return;let A=b.dataset.note,w=Number(A.slice(-1));if(A.startsWith("tab")&&(t=w),A.startsWith("part")&&(o=w,x=!0,w===m[f]&&f++),A.startsWith("gel")&&(s=w,x=!1),A.startsWith("ink")&&(r=w),A.startsWith("edge")&&(d=w),A==="next"&&(l===2?t=3:(l++,d=-1)),A==="flip"&&(a=!a),A==="apply"){i(),e.act("gel-"+s);return}v(),(p.querySelector('[data-note="'+A+'"]')||p.querySelector('[data-note="tab'+t+'"]')).focus({preventScroll:!0}),(A.startsWith("tab")||A==="next")&&(p.parentElement.scrollTop=0)},v()}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qu=0,Hc=1,$u=2;var na=1,Yu=2,Kn=3,pi=0,He=1,ze=2,jn=0,as=1,Wc=2,Xc=3,qc=4,Zu=5,Fi=100,Ju=101,Ku=102,ju=103,Qu=104,tf=200,ef=201,nf=202,sf=203,so=204,ro=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,Uo=0,No=1,Fo=2,os=3,Oo=4,Bo=5,zo=6,ko=7,ia=0,pf=1,mf=2,_i=0,xf=1,gf=2,_f=3,vf=4,yf=5,bf=6,Mf=7;var $c=300,ms=301,xs=302,Vo=303,Go=304,sa=306,Gs=1e3,Yn=1001,ao=1002,fn=1003,Sf=1004;var ra=1005;var wn=1006,Ho=1007;var Gi=1008;var Gn=1009,Yc=1010,Zc=1011,nr=1012,Wo=1013,Hi=1014,Qn=1015,gs=1016,Xo=1017,qo=1018,ir=1020,Jc=35902,Kc=35899,jc=1021,Qc=1022,Pn=1023,Hs=1026,sr=1027,th=1028,$o=1029,Yo=1030,Zo=1031;var Jo=1033,aa=33776,oa=33777,la=33778,ca=33779,Ko=35840,jo=35841,Qo=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,xl=37820,gl=37821,_l=36492,vl=36494,yl=36495,bl=36283,Ml=36284,Sl=36285,wl=36286;var Ir=2300,oo=2301,io=2302,Ic=2400,Pc=2401,Lc=2402;var wf=3200,Tf=3201;var rr=0,Af=1,vi="",Pe="srgb",ls="srgb-linear",Pr="linear",oe="srgb";var ss=7680;var Dc=519,Ef=512,Cf=513,Rf=514,eh=515,If=516,Pf=517,Lf=518,Df=519,Uc=35044;var nh="300 es",zn=2e3,Lr=2001;function ih(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uf(){let n=Dr("canvas");return n.style.display="block",n}var bu={},Ws=null;function sh(...n){let t="THREE."+n.shift();Ws?Ws("log",t,...n):console.log(t,...n)}function $t(...n){let t="THREE."+n.shift();Ws?Ws("warn",t,...n):console.warn(t,...n)}function Kt(...n){let t="THREE."+n.shift();Ws?Ws("error",t,...n):console.error(t,...n)}function Xs(...n){let t=n.join(" ");t in bu||(bu[t]=!0,$t(...n))}function Nf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,lo=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Rp(n,t){return(n%t+t)%t}function sc(n,t,e){return(1-e)*n+e*t}function Mr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o>=1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new k,Mu=new dn,Zt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],g=s[0],m=s[3],p=s[6],v=s[1],_=s[4],b=s[7],A=s[2],w=s[5],T=s[8];return r[0]=a*g+o*v+l*A,r[3]=a*m+o*_+l*w,r[6]=a*p+o*b+l*T,r[1]=c*g+h*v+u*A,r[4]=c*m+h*_+u*w,r[7]=c*p+h*b+u*T,r[2]=d*g+f*v+x*A,r[5]=d*m+f*_+x*w,r[8]=d*p+f*b+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ac.makeScale(t,e)),this}rotate(t){return this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Zt,Su=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:t,whitePoint:i,transfer:Pr,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}var se=Ip();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rs===void 0&&(Rs=Dr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pp=0,qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Lp=0,lc=new k,nn=class n extends mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=wn,a=Gi,o=Pn,l=Gn,c=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ar(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=$c;nn.DEFAULT_ANISOTROPY=1;var Me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,A=(p+1)/2,w=(h+d)/4,T=(u+g)/4,R=(x+m)/4;return _>b&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=T/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends mi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new nn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ur=class extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Oa.subVectors(this.max,Sr),Is.subVectors(t.a,Sr),Ps.subVectors(t.b,Sr),Ls.subVectors(t.c,Sr),Ri.subVectors(Ps,Is),Ii.subVectors(Ls,Ps),ts.subVectors(Is,Ls);let e=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-ts.z,ts.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,ts.z,0,-ts.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-ts.y,ts.x,0];return!cc(e,Is,Ps,Ls,Oa)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Is,Ps,Ls,Oa))?!1:(Ba.crossVectors(Ri,Ii),e=[Ba.x,Ba.y,Ba.z],cc(e,Is,Ps,Ls,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,Fa=new Zn,Is=new k,Ps=new k,Ls=new k,Ri=new k,Ii=new k,ts=new k,Sr=new k,Oa=new k,Ba=new k,es=new k;function cc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){es.fromArray(n,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dp=new Zn,wr=new k,hc=new k,$s=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(hc)),this.expandByPoint(wr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new k,uc=new k,za=new k,Pi=new k,fc=new k,ka=new k,dc=new k,Nr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uc.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(za),o=Pi.dot(this.direction),l=-Pi.dot(za),c=Pi.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uc).addScaledVector(za,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){fc.subVectors(e,t),ka.subVectors(i,t),dc.crossVectors(fc,ka);let a=this.direction.dot(dc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,t);let l=o*this.direction.dot(ka.crossVectors(Pi,ka));if(l<0)return null;let c=o*this.direction.dot(fc.cross(Pi));if(c<0||l+c>a)return null;let h=-o*Pi.dot(dc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,x,g,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;e[0]=d+g*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Np)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Li.crossVectors(i,Mn),Li.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Li.crossVectors(i,Mn)),Li.normalize(),Va.crossVectors(Mn,Li),s[0]=Li.x,s[4]=Va.x,s[8]=Mn.x,s[1]=Li.y,s[5]=Va.y,s[9]=Mn.y,s[2]=Li.z,s[6]=Va.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],g=i[6],m=i[10],p=i[14],v=i[3],_=i[7],b=i[11],A=i[15],w=s[0],T=s[4],R=s[8],y=s[12],M=s[1],L=s[5],F=s[9],V=s[13],H=s[2],G=s[6],z=s[10],tt=s[14],P=s[3],D=s[7],$=s[11],rt=s[15];return r[0]=a*w+o*M+l*H+c*P,r[4]=a*T+o*L+l*G+c*D,r[8]=a*R+o*F+l*z+c*$,r[12]=a*y+o*V+l*tt+c*rt,r[1]=h*w+u*M+d*H+f*P,r[5]=h*T+u*L+d*G+f*D,r[9]=h*R+u*F+d*z+f*$,r[13]=h*y+u*V+d*tt+f*rt,r[2]=x*w+g*M+m*H+p*P,r[6]=x*T+g*L+m*G+p*D,r[10]=x*R+g*F+m*z+p*$,r[14]=x*y+g*V+m*tt+p*rt,r[3]=v*w+_*M+b*H+A*P,r[7]=v*T+_*L+b*G+A*D,r[11]=v*R+_*F+b*z+A*$,r[15]=v*y+_*V+b*tt+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+g*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],g=t[13],m=t[14],p=t[15],v=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,_=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,b=h*g*c-x*u*c+x*o*f-a*g*f-h*o*p+a*u*p,A=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,w=e*v+i*_+s*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=v*T,t[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*T,t[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*p+i*l*p)*T,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*T,t[4]=_*T,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*p-e*l*p)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*T,t[8]=b*T,t[9]=(x*u*r-h*g*r-x*i*f+e*g*f+h*i*p-e*u*p)*T,t[10]=(a*g*r-x*o*r+x*i*c-e*g*c-a*i*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*T,t[12]=A*T,t[13]=(h*g*s-x*u*s+x*i*d-e*g*d-h*i*m+e*u*m)*T,t[14]=(x*o*s-a*g*s-x*i*l+e*g*l+a*i*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,g=a*h,m=a*u,p=o*u,v=l*c,_=l*h,b=l*u,A=i.x,w=i.y,T=i.z;return s[0]=(1-(g+p))*A,s[1]=(f+b)*A,s[2]=(x-_)*A,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(x+_)*T,s[9]=(m-v)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),a=Ds.set(s[4],s[5],s[6]).length(),o=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,h=1/a,u=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),x,g;if(l)x=r/(a-r),g=a*r/(a-r);else if(o===zn)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Lr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),x,g;if(l)x=1/(a-r),g=a/(a-r);else if(o===zn)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Lr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ds=new k,On=new ge,Up=new k(0,0,0),Np=new k(1,1,1),Li=new k,Va=new k,Mn=new k,Tu=new ge,Au=new dn,Ye=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,Eu=new k,Us=new dn,hi=new ge,Ga=new k,Tr=new k,Op=new k,Bp=new dn,Cu=new k(1,0,0),Ru=new k(0,1,0),Iu=new k(0,0,1),Pu={type:"added"},zp={type:"removed"},Ns={type:"childadded",child:null},pc={type:"childremoved",child:null},Ze=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Ye,i=new dn,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ga.copy(t):Ga.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Tr,Ga,this.up):hi.lookAt(Ga,Tr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(hi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new k(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new k,ui=new k,mc=new k,fi=new k,Fs=new k,Os=new k,Lu=new k,xc=new k,gc=new k,_c=new k,vc=new Me,yc=new Me,bc=new Me,Ni=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ui.subVectors(i,e),mc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ui),l=Bn.dot(mc),c=ui.dot(ui),h=ui.dot(mc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return vc.setScalar(0),yc.setScalar(0),bc.setScalar(0),vc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,i),bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ui.subVectors(t,e),Bn.cross(ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Bn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,i),Os.subVectors(r,i),xc.subVectors(t,i);let l=Fs.dot(xc),c=Os.dot(xc);if(l<=0&&c<=0)return e.copy(i);gc.subVectors(t,s);let h=Fs.dot(gc),u=Os.dot(gc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Fs,a);_c.subVectors(t,r);let f=Fs.dot(_c),x=Os.dot(_c);if(x>=0&&f<=x)return e.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Os,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Lu.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Lu,o);let p=1/(m+g+d);return a=g*p,o=d*p,e.copy(i).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Mc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Rp(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Mc(a,r,t+1/3),this.g=Mc(a,r,t),this.b=Mc(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return se.workingToColorSpace($e.copy(this),t),Math.round(jt($e.r*255,0,255))*65536+Math.round(jt($e.g*255,0,255))*256+Math.round(jt($e.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace($e.copy(this),e);let i=$e.r,s=$e.g,r=$e.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Pe){se.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,s=$e.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Ha);let i=sc(Di.h,Ha.h,e),s=sc(Di.s,Ha.s,e),r=sc(Di.l,Ha.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Ht;Ht.NAMES=Ff;var kp=0,kn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=as,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==so&&(i.blendSrc=this.blendSrc),this.blendDst!==ro&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Le=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new k,Wa=new pt,Vp=0,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}};var Fr=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Or=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gp=0,Cn=new ge,Sc=new Ze,Bs=new k,Sn=new Zn,Ar=new Zn,Oe=new k,Ce=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(Sn.min,Ar.min),Sn.expandByPoint(Oe),Oe.addVectors(Sn.max,Ar.max),Sn.expandByPoint(Oe)):(Sn.expandByPoint(Ar.min),Sn.expandByPoint(Ar.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),Oe.add(Bs)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new k,l[R]=new k;let c=new k,h=new k,u=new k,d=new pt,f=new pt,x=new pt,g=new k,m=new k;function p(R,y,M){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),x.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(L),o[R].add(g),o[y].add(g),o[M].add(g),l[R].add(m),l[y].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){let M=v[R],L=M.start,F=M.count;for(let V=L,H=L+F;V<H;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new k,b=new k,A=new k,w=new k;function T(R){A.fromBufferAttribute(s,R),w.copy(A);let y=o[R];_.copy(y),_.sub(A.multiplyScalar(A.dot(y))).normalize(),b.crossVectors(w,y);let L=b.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,y=v.length;R<y;++R){let M=v[R],L=M.start,F=M.count;for(let V=L,H=L+F;V<H;V+=3)T(t.getX(V+0)),T(t.getX(V+1)),T(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new ge,ns=new Nr,Xa=new $s,Uu=new k,qa=new k,$a=new k,Ya=new k,wc=new k,Za=new k,Nu=new k,Ja=new k,De=class extends Ze{constructor(t=new Ce,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(wc.fromBufferAttribute(u,t),a?Za.addScaledVector(wc,h):Za.addScaledVector(wc.sub(e),h))}e.add(Za)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Xa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Xa,Uu)===null||ns.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,A=_;b<A;b+=3){let w=o.getX(b),T=o.getX(b+1),R=o.getX(b+2);s=Ka(this,p,t,i,c,h,u,w,T,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let v=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=Ka(this,a,t,i,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,A=_;b<A;b+=3){let w=b,T=b+1,R=b+2;s=Ka(this,p,t,i,c,h,u,w,T,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let v=m,_=m+1,b=m+2;s=Ka(this,a,t,i,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hp(n,t,e,i,s,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:n}}function Ka(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,qa),n.getVertexPosition(l,$a),n.getVertexPosition(c,Ya);let h=Hp(n,t,e,i,qa,$a,Ya,Nu);if(h){let u=new k;Ni.getBarycoord(Nu,qa,$a,Ya,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,o,l,c,u,new pt)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,o,l,c,u,new pt)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Ni.getNormal(qa,$a,Ya,d.normal),h.face=d,h.barycoord=u}return h}var Jn=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function x(g,m,p,v,_,b,A,w,T,R,y){let M=b/T,L=A/R,F=b/2,V=A/2,H=w/2,G=T+1,z=R+1,tt=0,P=0,D=new k;for(let $=0;$<z;$++){let rt=$*L-V;for(let ct=0;ct<G;ct++){let xt=ct*M-F;D[g]=xt*v,D[m]=rt*_,D[p]=H,c.push(D.x,D.y,D.z),D[g]=0,D[m]=0,D[p]=w>0?1:-1,h.push(D.x,D.y,D.z),u.push(ct/T),u.push(1-$/R),tt+=1}}for(let $=0;$<R;$++)for(let rt=0;rt<T;rt++){let ct=d+rt+G*$,xt=d+rt+G*($+1),wt=d+(rt+1)+G*($+1),Bt=d+(rt+1)+G*$;l.push(ct,xt,Bt),l.push(xt,wt,Bt),P+=6}o.addGroup(f,P,y),f+=P,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function Wp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Of={clone:_s,merge:Je},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Br=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new k,Fu=new pt,Ou=new pt,un=class extends Br{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,ks=1,fo=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new un(zs,ks,t,e);r.layers=this.layers,this.add(r);let a=new un(zs,ks,t,e);a.layers=this.layers,this.add(a);let o=new un(zs,ks,t,e);o.layers=this.layers,this.add(o);let l=new un(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new un(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},zr=class extends nn{constructor(t=[],e=ms,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},po=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:jn});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=wn),new fo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},en=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Js=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var mo=class extends nn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=fn,h=fn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tc=new k,Yp=new k,Zp=new Zt,$n=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tc.subVectors(i,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Tc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new $s,Jp=new pt(.5,.5),ja=new k,Ks=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],v=r[12],_=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-x,A-v).normalize(),s[1].setComponents(c+a,f+h,p+x,A+v).normalize(),s[2].setComponents(c+o,f+u,p+g,A+_).normalize(),s[3].setComponents(c-o,f-u,p-g,A-_).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,A-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-b).normalize(),e===zn)s[5].setComponents(c+l,f+d,p+m,A+b).normalize();else if(e===Lr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Jp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xi=class extends nn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends nn{constructor(t,e,i=Hi,s,r,a,o=fn,l=fn,c,h=Hs,u=1){if(h!==Hs&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Vr=class n extends Ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=i/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function v(){let b=new k,A=new k,w=0,T=(e-t)/i;for(let R=0;R<=r;R++){let y=[],M=R/r,L=M*(e-t)+t;for(let F=0;F<=s;F++){let V=F/s,H=V*l+o,G=Math.sin(H),z=Math.cos(H);A.x=L*G,A.y=-M*i+m,A.z=L*z,u.push(A.x,A.y,A.z),b.set(G,T,z).normalize(),d.push(b.x,b.y,b.z),f.push(V,1-M),y.push(x++)}g.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let M=g[y][R],L=g[y+1][R],F=g[y+1][R+1],V=g[y][R+1];(t>0||y!==0)&&(h.push(M,L,V),w+=3),(e>0||y!==r-1)&&(h.push(L,F,V),w+=3)}c.addGroup(p,w,0),p+=w}function _(b){let A=x,w=new pt,T=new k,R=0,y=b===!0?t:e,M=b===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),x++;let L=x;for(let F=0;F<=s;F++){let H=F/s*l+o,G=Math.cos(H),z=Math.sin(H);T.x=y*z,T.y=m*M,T.z=y*G,u.push(T.x,T.y,T.z),d.push(0,M,0),w.x=G*.5+.5,w.y=z*.5*M+.5,f.push(w.x,w.y),x++}for(let F=0;F<s;F++){let V=A+F,H=L+F;b===!0?h.push(H,H+1,V):h.push(H+1,H,V),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new ge;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends Tn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xo=class extends js{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Qa=new k,Ac=new ah,Ec=new ah,Cc=new ah,go=class extends Tn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),c=Qa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Ac.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,m),Ec.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,m),Cc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Cc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ac.calc(l),Ec.calc(l),Cc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Kp(n,t){let e=1-n;return e*e*t}function jp(n,t){return 2*(1-n)*n*t}function Qp(n,t){return n*n*t}function Cr(n,t,e,i){return Kp(n,t)+jp(n,e)+Qp(n,i)}function t0(n,t){let e=1-n;return e*e*e*t}function e0(n,t){let e=1-n;return 3*e*e*n*t}function n0(n,t){return 3*(1-n)*n*n*t}function i0(n,t){return n*n*n*t}function Rr(n,t,e,i,s){return t0(n,t)+e0(n,e)+n0(n,i)+i0(n,s)}var Gr=class extends Tn{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends Tn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hr=class extends Tn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Tn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Tn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Tn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y),Cr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Bu(o,l.x,c.x,h.x,u.x),Bu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:xo,CatmullRomCurve3:go,CubicBezierCurve:Gr,CubicBezierCurve3:_o,EllipseCurve:js,LineCurve:Hr,LineCurve3:vo,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:yo,SplineCurve:Xr}),bo=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Nc[s.type]().fromJSON(s))}return this}},hs=class extends bo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Hr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Wr(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Gr(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Xr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new js(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},us=class extends hs{constructor(t){super(t),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new hs().fromJSON(s))}return this}};function s0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Bf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=c0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],x=n[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qr(r,a,e,o,l,c,0),a}function Bf(n,t,e,i,s){let r;if(s===y0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=zu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=zu(a/i|0,n[a],n[a+1],r);return r&&Qs(r,r.next)&&(Yr(r),r=r.next),r}function fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||be(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&p0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?a0(n,i,s,r):r0(n)){t.push(l.i,n.i,c.i),Yr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=o0(fs(n),t),qr(n,t,e,i,s,r,2)):a===2&&l0(n,t,e,i,s,r):qr(fs(n),t,e,i,s,r,1);break}}}function r0(n){let t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Er(s,o,r,l,a,c,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function a0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),p=Fc(f,x,t,e,i),v=Fc(g,m,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=p&&b&&b.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&Er(o,h,l,u,c,d,_.x,_.y)&&be(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&Er(o,h,l,u,c,d,b.x,b.y)&&be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&Er(o,h,l,u,c,d,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&Er(o,h,l,u,c,d,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function o0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Qs(i,s)&&kf(i,e,e.next,s)&&$r(i,s)&&$r(s,i)&&(t.push(i.i,e.i,s.i),Yr(e),Yr(e.next),e=n=s),e=e.next}while(e!==n);return fs(e)}function l0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g0(a,o)){let l=Vf(a,o);a=fs(a,a.next),l=fs(l,l.next),qr(a,t,e,i,s,r,0),qr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function c0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Bf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(x0(c))}s.sort(h0);for(let r=0;r<s.length;r++)e=u0(s[r],e);return e}function h0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function u0(n,t){let e=f0(n,t);if(!e)return t;let i=Vf(e,n);return fs(i,i.next),fs(e,e.next)}function f0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Qs(n,e))return e;do{if(Qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&zf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);$r(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&d0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function d0(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function p0(n,t,e,i){let s=n;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m0(s)}function m0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Fc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function x0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Er(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&zf(n,t,e,i,s,r,a,o)}function g0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_0(n,t)&&($r(n,t)&&$r(t,n)&&v0(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||Qs(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qs(n,t){return n.x===t.x&&n.y===t.y}function kf(n,t,e,i){let s=eo(be(n,t,e)),r=eo(be(n,t,i)),a=eo(be(e,i,n)),o=eo(be(e,i,t));return!!(s!==r&&a!==o||s===0&&to(n,e,t)||r===0&&to(n,i,t)||a===0&&to(e,n,i)||o===0&&to(e,t,i))}function to(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function eo(n){return n>0?1:n<0?-1:0}function _0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $r(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function v0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vf(n,t){let e=Oc(n.i,n.x,n.y),i=Oc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zu(n,t,e,i){let s=Oc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Bc=class{static triangulate(t,e,i=2){return s0(t,e,i)}},rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ku(t),Vu(i,t);let a=t.length;e.forEach(ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vu(i,e[l]);let o=Bc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ku(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var tr=class n extends Ce{constructor(t=new us([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:b0,_,b=!1,A,w,T,R;p&&(_=p.getSpacedPoints(h),b=!0,d=!1,A=p.computeFrenetFrames(h,!1),w=new k,T=new k,R=new k),d||(m=0,f=0,x=0,g=0);let y=o.extractPoints(c),M=y.shape,L=y.holes;if(!rs.isClockWise(M)){M=M.reverse();for(let lt=0,I=L.length;lt<I;lt++){let Y=L[lt];rs.isClockWise(Y)&&(L[lt]=Y.reverse())}}function V(lt){let Y=10000000000000001e-36,st=lt[0];for(let N=1;N<=lt.length;N++){let U=N%lt.length,Z=lt[U],W=Z.x-st.x,j=Z.y-st.y,E=W*W+j*j,S=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(st.x),Math.abs(st.y)),B=Y*S*S;if(E<=B){lt.splice(U,1),N--;continue}st=Z}}V(M),L.forEach(V);let H=L.length,G=M;for(let lt=0;lt<H;lt++){let I=L[lt];M=M.concat(I)}function z(lt,I,Y){return I||Kt("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(I,Y)}let tt=M.length;function P(lt,I,Y){let st,N,U,Z=lt.x-I.x,W=lt.y-I.y,j=Y.x-lt.x,E=Y.y-lt.y,S=Z*Z+W*W,B=Z*E-W*j;if(Math.abs(B)>Number.EPSILON){let K=Math.sqrt(S),at=Math.sqrt(j*j+E*E),nt=I.x-W/K,Ut=I.y+Z/K,bt=Y.x-E/at,zt=Y.y+j/at,Lt=((bt-nt)*E-(zt-Ut)*j)/(Z*E-W*j);st=nt+Z*Lt-lt.x,N=Ut+W*Lt-lt.y;let ut=st*st+N*N;if(ut<=2)return new pt(st,N);U=Math.sqrt(ut/2)}else{let K=!1;Z>Number.EPSILON?j>Number.EPSILON&&(K=!0):Z<-Number.EPSILON?j<-Number.EPSILON&&(K=!0):Math.sign(W)===Math.sign(E)&&(K=!0),K?(st=-W,N=Z,U=Math.sqrt(S)):(st=Z,N=W,U=Math.sqrt(S/2))}return new pt(st/U,N/U)}let D=[];for(let lt=0,I=G.length,Y=I-1,st=lt+1;lt<I;lt++,Y++,st++)Y===I&&(Y=0),st===I&&(st=0),D[lt]=P(G[lt],G[Y],G[st]);let $=[],rt,ct=D.concat();for(let lt=0,I=H;lt<I;lt++){let Y=L[lt];rt=[];for(let st=0,N=Y.length,U=N-1,Z=st+1;st<N;st++,U++,Z++)U===N&&(U=0),Z===N&&(Z=0),rt[st]=P(Y[st],Y[U],Y[Z]);$.push(rt),ct=ct.concat(rt)}let xt;if(m===0)xt=rs.triangulateShape(G,L);else{let lt=[],I=[];for(let Y=0;Y<m;Y++){let st=Y/m,N=f*Math.cos(st*Math.PI/2),U=x*Math.sin(st*Math.PI/2)+g;for(let Z=0,W=G.length;Z<W;Z++){let j=z(G[Z],D[Z],U);Tt(j.x,j.y,-N),st===0&&lt.push(j)}for(let Z=0,W=H;Z<W;Z++){let j=L[Z];rt=$[Z];let E=[];for(let S=0,B=j.length;S<B;S++){let K=z(j[S],rt[S],U);Tt(K.x,K.y,-N),st===0&&E.push(K)}st===0&&I.push(E)}}xt=rs.triangulateShape(lt,I)}let wt=xt.length,Bt=x+g;for(let lt=0;lt<tt;lt++){let I=d?z(M[lt],ct[lt],Bt):M[lt];b?(T.copy(A.normals[0]).multiplyScalar(I.x),w.copy(A.binormals[0]).multiplyScalar(I.y),R.copy(_[0]).add(T).add(w),Tt(R.x,R.y,R.z)):Tt(I.x,I.y,0)}for(let lt=1;lt<=h;lt++)for(let I=0;I<tt;I++){let Y=d?z(M[I],ct[I],Bt):M[I];b?(T.copy(A.normals[lt]).multiplyScalar(Y.x),w.copy(A.binormals[lt]).multiplyScalar(Y.y),R.copy(_[lt]).add(T).add(w),Tt(R.x,R.y,R.z)):Tt(Y.x,Y.y,u/h*lt)}for(let lt=m-1;lt>=0;lt--){let I=lt/m,Y=f*Math.cos(I*Math.PI/2),st=x*Math.sin(I*Math.PI/2)+g;for(let N=0,U=G.length;N<U;N++){let Z=z(G[N],D[N],st);Tt(Z.x,Z.y,u+Y)}for(let N=0,U=L.length;N<U;N++){let Z=L[N];rt=$[N];for(let W=0,j=Z.length;W<j;W++){let E=z(Z[W],rt[W],st);b?Tt(E.x,E.y+_[h-1].y,_[h-1].x+Y):Tt(E.x,E.y,u+Y)}}}Q(),J();function Q(){let lt=s.length/3;if(d){let I=0,Y=tt*I;for(let st=0;st<wt;st++){let N=xt[st];mt(N[2]+Y,N[1]+Y,N[0]+Y)}I=h+m*2,Y=tt*I;for(let st=0;st<wt;st++){let N=xt[st];mt(N[0]+Y,N[1]+Y,N[2]+Y)}}else{for(let I=0;I<wt;I++){let Y=xt[I];mt(Y[2],Y[1],Y[0])}for(let I=0;I<wt;I++){let Y=xt[I];mt(Y[0]+tt*h,Y[1]+tt*h,Y[2]+tt*h)}}i.addGroup(lt,s.length/3-lt,0)}function J(){let lt=s.length/3,I=0;ht(G,I),I+=G.length;for(let Y=0,st=L.length;Y<st;Y++){let N=L[Y];ht(N,I),I+=N.length}i.addGroup(lt,s.length/3-lt,1)}function ht(lt,I){let Y=lt.length;for(;--Y>=0;){let st=Y,N=Y-1;N<0&&(N=lt.length-1);for(let U=0,Z=h+m*2;U<Z;U++){let W=tt*U,j=tt*(U+1),E=I+st+W,S=I+N+W,B=I+N+j,K=I+st+j;Et(E,S,B,K)}}}function Tt(lt,I,Y){l.push(lt),l.push(I),l.push(Y)}function mt(lt,I,Y){Vt(lt),Vt(I),Vt(Y);let st=s.length/3,N=v.generateTopUV(i,s,st-3,st-2,st-1);Ct(N[0]),Ct(N[1]),Ct(N[2])}function Et(lt,I,Y,st){Vt(lt),Vt(I),Vt(st),Vt(I),Vt(Y),Vt(st);let N=s.length/3,U=v.generateSideWallUV(i,s,N-6,N-3,N-2,N-1);Ct(U[0]),Ct(U[1]),Ct(U[3]),Ct(U[1]),Ct(U[2]),Ct(U[3])}function Vt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Ct(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return M0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nc[s.type]().fromJSON(s)),new n(i,t.options)}},b0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-u),new pt(d,1-x),new pt(g,1-p)]:[new pt(o,1-l),new pt(h,1-u),new pt(f,1-x),new pt(m,1-p)]}};function M0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Oi=class n extends Ce{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new pt,f=new k,x=new k,g=new k,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(x)}for(let v=0;v<=e;v++){let _=i+v*h*s,b=Math.sin(_),A=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*A,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let T=l[3*w+0]*b,R=l[3*w+1],y=l[3*w+0]*A;c.push(T,R,y)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let b=_+v*t.length,A=b,w=b+t.length,T=b+t.length+1,R=b+1;r.push(A,w,R),r.push(T,R,w)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Vn=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let b=_*u-r;x.push(b,-v,0),g.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,b=v+c*(p+1),A=v+1+c*(p+1),w=v+1+c*p;f.push(_,b,w),f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Zr=class n extends Ce{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new k,x=new pt;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let m=g*(i+1);for(let p=0;p<i;p++){let v=p+m,_=v,b=v+i+1,A=v+i+2,w=v+1;o.push(_,b,w),o.push(b,A,w)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bi=class n extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,b=0;p===0&&a===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+b,1-_),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let _=h[p][v+1],b=h[p][v],A=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&f.push(_,b,w),(p!==i-1||l<Math.PI)&&f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jr=class n extends Ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let g=x/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,v=(s+1)*f+x;a.push(g,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Be=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gi=class extends kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kr=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mo=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jr=class extends kn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ht(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function no(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-i;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,l=2*i-e;break;case Lc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,_=(-1-f)*m+(1.5+f)*g+.5*x,b=f*m-f*g;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[c+A]+_*a[l+A]+b*a[u+A];return r}},To=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ao=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(e,this.TimeBufferType),this.values=no(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&S0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=oo;var zi=class extends An{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ir;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="color";var Co=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Co.prototype.ValueTypeName="number";var Ro=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends An{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends An{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ir;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new Po,Lo=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rc=new ge,Gu=new k,Hu=new k,zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vi=class extends Br{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends zc{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Do=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var oh="\\[\\]\\.:\\/",w0=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",T0="[^"+oh.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",lh),E0=/(WCOD+)?/.source.replace("WCOD",T0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),I0=new RegExp("^"+A0+E0+C0+R0+"$"),P0=["material","materials","bones","map"],Vc=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=I0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Vc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var Wu=new ge,ps=class{constructor(t,e,i=0,s=1/0){this.ray=new Nr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,i=[]){return Gc(t,this,i,e),i.sort(Xu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gc(t[s],this,i,e);return i.sort(Xu),i}};function Xu(n,t){return n.distance-t.distance}function Gc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Gc(r[a],t,e,!0)}}function ch(n,t,e,i){let s=L0(i);switch(e){case jc:return n*t;case th:return n*t/s.components*s.byteLength;case $o:return n*t/s.components*s.byteLength;case Yo:return n*t*2/s.components*s.byteLength;case Zo:return n*t*2/s.components*s.byteLength;case Qc:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case Jo:return n*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jo:case tl:return Math.max(n,16)*Math.max(t,8)/4;case Ko:case Qo:return Math.max(n,8)*Math.max(t,8)/2;case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _l:case vl:case yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sl:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(n){switch(n){case Gn:case Yc:return{byteLength:1,components:1};case nr:case Zc:case gs:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Hi:case Wo:case Qn:return{byteLength:4,components:1};case Jc:case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function k0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,em=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,km=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$x=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,og=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ug=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_g=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:V0,alphahash_pars_fragment:G0,alphamap_fragment:H0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:$0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:xm,colorspace_fragment:gm,colorspace_pars_fragment:_m,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:bm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Em,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Vm,lights_fragment_end:Gm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:xx,project_vertex:gx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Ix,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Nx,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:kx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Hx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:$x,distanceRGBA_vert:Yx,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:jx,linedashed_frag:Qx,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:xg,shadow_frag:gg,sprite_vert:_g,sprite_frag:vg},Mt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ti={basic:{uniforms:Je([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Je([Mt.common,Mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Je([Mt.lights,Mt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ti.physical={uniforms:Je([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Tl={r:0,b:0,g:0},vs=new Ye,yg=new ge;function bg(n,t,e,i,s,r,a){let o=new Ht(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function g(_){let b=!1,A=x(_);A===null?p(o,l):A&&A.isColor&&(p(A,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,b){let A=x(b);A&&(A.isCubeTexture||A.mapping===sa)?(h===void 0&&(h=new De(new Jn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:_s(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(b.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(vs)),h.material.toneMapped=se.getTransfer(A.colorSpace)!==oe,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new De(new Vn(2,2),new pn({name:"BackgroundMaterial",uniforms:_s(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=se.getTransfer(A.colorSpace)!==oe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(Tl,rh(n)),i.buffers.color.setClear(Tl.r,Tl.g,Tl.b,b,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:m,dispose:v}}function Mg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,L,F,V,H){let G=!1,z=u(V,F,L);r!==z&&(r=z,c(r.object)),G=f(M,V,F,H),G&&x(M,V,F,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(M,L,F,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,L,F){let V=F.wireframe===!0,H=i[M.id];H===void 0&&(H={},i[M.id]=H);let G=H[L.id];G===void 0&&(G={},H[L.id]=G);let z=G[V];return z===void 0&&(z=d(l()),G[V]=z),z}function d(M){let L=[],F=[],V=[];for(let H=0;H<e;H++)L[H]=0,F[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:V,object:M,attributes:{},index:null}}function f(M,L,F,V){let H=r.attributes,G=L.attributes,z=0,tt=F.getAttributes();for(let P in tt)if(tt[P].location>=0){let $=H[P],rt=G[P];if(rt===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),$===void 0||$.attribute!==rt||rt&&$.data!==rt.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function x(M,L,F,V){let H={},G=L.attributes,z=0,tt=F.getAttributes();for(let P in tt)if(tt[P].location>=0){let $=G[P];$===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let rt={};rt.attribute=$,$&&$.data&&(rt.data=$.data),H[P]=rt,z++}r.attributes=H,r.attributesNum=z,r.index=V}function g(){let M=r.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let F=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;F[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),H[M]!==L&&(n.vertexAttribDivisor(M,L),H[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let F=0,V=L.length;F<V;F++)L[F]!==M[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function _(M,L,F,V,H,G,z){z===!0?n.vertexAttribIPointer(M,L,F,H,G):n.vertexAttribPointer(M,L,F,V,H,G)}function b(M,L,F,V){g();let H=V.attributes,G=F.getAttributes(),z=L.defaultAttributeValues;for(let tt in G){let P=G[tt];if(P.location>=0){let D=H[tt];if(D===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),D!==void 0){let $=D.normalized,rt=D.itemSize,ct=t.get(D);if(ct===void 0)continue;let xt=ct.buffer,wt=ct.type,Bt=ct.bytesPerElement,Q=wt===n.INT||wt===n.UNSIGNED_INT||D.gpuType===Wo;if(D.isInterleavedBufferAttribute){let J=D.data,ht=J.stride,Tt=D.offset;if(J.isInstancedInterleavedBuffer){for(let mt=0;mt<P.locationSize;mt++)p(P.location+mt,J.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let mt=0;mt<P.locationSize;mt++)m(P.location+mt);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let mt=0;mt<P.locationSize;mt++)_(P.location+mt,rt/P.locationSize,wt,$,ht*Bt,(Tt+rt/P.locationSize*mt)*Bt,Q)}else{if(D.isInstancedBufferAttribute){for(let J=0;J<P.locationSize;J++)p(P.location+J,D.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let J=0;J<P.locationSize;J++)m(P.location+J);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let J=0;J<P.locationSize;J++)_(P.location+J,rt/P.locationSize,wt,$,rt*Bt,rt/P.locationSize*J*Bt,Q)}}else if(z!==void 0){let $=z[tt];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(P.location,$);break;case 3:n.vertexAttrib3fv(P.location,$);break;case 4:n.vertexAttrib4fv(P.location,$);break;default:n.vertexAttrib1fv(P.location,$)}}}}v()}function A(){R();for(let M in i){let L=i[M];for(let F in L){let V=L[F];for(let H in V)h(V[H].object),delete V[H];delete L[F]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let F in L){let V=L[F];for(let H in V)h(V[H].object),delete V[H];delete L[F]}delete i[M.id]}function T(M){for(let L in i){let F=i[L];if(F[M.id]===void 0)continue;let V=F[M.id];for(let H in V)h(V[H].object),delete V[H];delete F[M.id]}}function R(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Sg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function wg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Gn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qn&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function Tg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new $n,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,b=p.clippingState||null;l.value=b,b=h(x,d,_,f);for(let A=0;A!==_;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==g;++_,b+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ag(n){let t=new WeakMap;function e(a,o){return o===Vo?a.mapping=ms:o===Go&&(a.mapping=xs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Vo||o===Go)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new po(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wi=4,Hf=[.125,.215,.35,.446,.526,.582],bs=20,Eg=256,ha=new Vi,Wf=new Ht,hh=null,uh=0,fh=0,dh=!1,Cg=new k,El=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Cg}=r;hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,uh,fh),this._renderer.xr.enabled=dh,t.scissorTest=!1,or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:gs,format:Pn,colorSpace:ls,depthBuffer:!1},s=Xf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Pg(r,t,e),this._ggxMaterial=Ig(r,t,e)}return s}_compileMaterial(t){let e=new De(new Ce,t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,i,s,r){let l=new un(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wf),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new De(new Jn,new Le({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,p=!0):(m.color.copy(Wf),p=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):b===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;or(s,b*A,_>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ms||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;or(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ha)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=.05+c*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[i],m=3*g*(i>x-Wi?i-x+Wi:0),p=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=x-e,or(r,m,p,3*g,2*g),s.setRenderTarget(r),s.render(o,ha),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,or(t,m,p,3*g,2*g),s.setRenderTarget(t),s.render(o,ha)}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Kt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):bs;m>bs&&$t(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],v=0;for(let T=0;T<bs;++T){let R=T/g,y=Math.exp(-R*R/2);p.push(y),T===0?v+=y:T<m&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-i;let b=this._sizeLods[s],A=3*b*(s>_-Wi?s-_+Wi:0),w=4*(this._cubeSize-b);or(e,A,w,3*b,2*b),l.setRenderTarget(e),l.render(u,ha)}};function Rg(n){let t=[],e=[],i=[],s=n,r=n-Wi+1+Hf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Wi?l=Hf[a-n+Wi-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*f),_=new Float32Array(m*x*f),b=new Float32Array(p*x*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,R=w>2?0:-1,y=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(y,g*x*w),_.set(d,m*x*w);let M=[w,w,w,w,w,w];b.set(M,p*x*w)}let A=new Ce;A.setAttribute("position",new Ge(v,g)),A.setAttribute("uv",new Ge(_,m)),A.setAttribute("faceIndex",new Ge(b,p)),i.push(new De(A,null)),s>Wi&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function Xf(n,t,e){let i=new Rn(n,t,e);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function or(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ig(n,t,e){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Eg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Pg(n,t,e){let i=new Float32Array(bs),s=new k(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function qf(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function $f(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Rl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Vo||l===Go,h=l===ms||l===xs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new El(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new El(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Dg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ug(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let _=0,b=v.length;_<b;_+=3){let A=v[_+0],w=v[_+1],T=v[_+2];d.push(A,w,w,T,T,A)}}else if(x!==void 0){let v=x.array;g=x.version;for(let _=0,b=v.length/3-1;_<b;_+=3){let A=_+0,w=_+1,T=_+2;d.push(A,w,w,T,T,A)}}else return;let m=new(ih(d)?Or:Fr)(d,1);m.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ng(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*a,x),e.update(f,i,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,i,1)}function u(d,f,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,x);let p=0;for(let v=0;v<x;v++)p+=f[v]*g[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Og(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let y=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let b=o.attributes.position.count*_,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*A*4*u),T=new Ur(w,b,A,u);T.type=Qn,T.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let L=m[M],F=p[M],V=v[M],H=b*A*4*M;for(let G=0;G<L.count;G++){let z=G*R;f===!0&&(s.fromBufferAttribute(L,G),w[H+z+0]=s.x,w[H+z+1]=s.y,w[H+z+2]=s.z,w[H+z+3]=0),x===!0&&(s.fromBufferAttribute(F,G),w[H+z+4]=s.x,w[H+z+5]=s.y,w[H+z+6]=s.z,w[H+z+7]=0),g===!0&&(s.fromBufferAttribute(V,G),w[H+z+8]=s.x,w[H+z+9]=s.y,w[H+z+10]=s.z,w[H+z+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new pt(b,A)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Bg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var fd=new nn,Yf=new cs(1,1),dd=new Ur,pd=new uo,md=new zr,Zf=[],Jf=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zf[s];if(r===void 0&&(r=new Float32Array(s),Zf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Il(n,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Ne(e,i)}}function Wg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;jf.set(i),n.uniformMatrix3fv(this.addr,!1,jf),Ne(e,i)}}function Xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),Ne(e,i)}}function qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function t1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yf.compareFunction=eh,r=Yf):r=fd,e.setTexture2D(t||r,s)}function e1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pd,s)}function n1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||md,s)}function i1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dd,s)}function s1(n){switch(n){case 5126:return zg;case 35664:return kg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return $g;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(n,t){n.uniform1fv(this.addr,t)}function a1(n,t){let e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function o1(n,t){let e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function l1(n,t){let e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function c1(n,t){let e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h1(n,t){let e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u1(n,t){let e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f1(n,t){n.uniform1iv(this.addr,t)}function d1(n,t){n.uniform2iv(this.addr,t)}function p1(n,t){n.uniform3iv(this.addr,t)}function m1(n,t){n.uniform4iv(this.addr,t)}function x1(n,t){n.uniform1uiv(this.addr,t)}function g1(n,t){n.uniform2uiv(this.addr,t)}function _1(n,t){n.uniform3uiv(this.addr,t)}function v1(n,t){n.uniform4uiv(this.addr,t)}function y1(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fd,r[a])}function b1(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function M1(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||md,r[a])}function S1(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function w1(n){switch(n){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return x1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}var mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}},xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function td(n,t){n.seq.push(t),n.map[t.id]=t}function T1(n,t,e){let i=n.name,s=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){td(e,c===void 0?new mh(o,n,t):new xh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new gh(o),td(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);T1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var A1=37297,E1=0;function C1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nd=new Zt;function R1(n){se._getMatrix(nd,se.workingColorSpace,n);let t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Pr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function id(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C1(n.getShaderSource(t),o)}else return r}function I1(n,t){let e=R1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function P1(n,t){let e;switch(t){case xf:e="Linear";break;case gf:e="Reinhard";break;case _f:e="Cineon";break;case vf:e="ACESFilmic";break;case bf:e="AgX";break;case Mf:e="Neutral";break;case yf:e="Custom";break;default:$t("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new k;function L1(){se.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function U1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ua(n){return n!==""}function sd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(n){return n.replace(F1,B1)}var O1=new Map;function B1(n,t){let e=Jt[t];if(e===void 0){let i=O1.get(t);if(i!==void 0)e=Jt[i],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _h(e)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(z1,k1)}function k1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function V1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===na?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function G1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case xs:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function W1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ia:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function X1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function q1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=V1(e),c=G1(e),h=H1(e),u=W1(e),d=X1(e),f=D1(e),x=U1(r),g=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Jt.tonemapping_pars_fragment:"",e.toneMapping!==_i?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),L1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=_h(a),a=sd(a,e),a=rd(a,e),o=_h(o),o=sd(o,e),o=rd(o,e),a=ad(a),o=ad(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+a,b=v+p+o,A=ed(s,s.VERTEX_SHADER,_),w=ed(s,s.FRAGMENT_SHADER,b);s.attachShader(g,A),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(w)||"",G=F.trim(),z=V.trim(),tt=H.trim(),P=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,w);else{let $=id(s,A,"vertex"),rt=id(s,w,"fragment");Kt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+$+`
`+rt)}else G!==""?$t("WebGLProgram: Program Info Log:",G):(z===""||tt==="")&&(D=!1);D&&(L.diagnostics={runnable:P,programLog:G,vertexShader:{log:z,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(A),s.deleteShader(w),R=new lr(s,g),y=N1(s,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,A1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}var $1=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yh(t),e.set(t,i)),i}},yh=class{constructor(t){this.id=$1++,this.code=t,this.usedTimes=0}};function Y1(n,t,e,i,s,r,a){let o=new Ys,l=new vh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,F,V){let H=F.fog,G=V.geometry,z=y.isMeshStandardMaterial?F.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),P=tt&&tt.mapping===sa?tt.image.height:null,D=x[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=$!==void 0?$.length:0,ct=0;G.morphAttributes.position!==void 0&&(ct=1),G.morphAttributes.normal!==void 0&&(ct=2),G.morphAttributes.color!==void 0&&(ct=3);let xt,wt,Bt,Q;if(D){let le=ti[D];xt=le.vertexShader,wt=le.fragmentShader}else xt=y.vertexShader,wt=y.fragmentShader,l.update(y),Bt=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);let J=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Tt=V.isInstancedMesh===!0,mt=V.isBatchedMesh===!0,Et=!!y.map,Vt=!!y.matcap,Ct=!!tt,lt=!!y.aoMap,I=!!y.lightMap,Y=!!y.bumpMap,st=!!y.normalMap,N=!!y.displacementMap,U=!!y.emissiveMap,Z=!!y.metalnessMap,W=!!y.roughnessMap,j=y.anisotropy>0,E=y.clearcoat>0,S=y.dispersion>0,B=y.iridescence>0,K=y.sheen>0,at=y.transmission>0,nt=j&&!!y.anisotropyMap,Ut=E&&!!y.clearcoatMap,bt=E&&!!y.clearcoatNormalMap,zt=E&&!!y.clearcoatRoughnessMap,Lt=B&&!!y.iridescenceMap,ut=B&&!!y.iridescenceThicknessMap,ft=K&&!!y.sheenColorMap,Dt=K&&!!y.sheenRoughnessMap,Pt=!!y.specularMap,_t=!!y.specularColorMap,qt=!!y.specularIntensityMap,O=at&&!!y.transmissionMap,St=at&&!!y.thicknessMap,vt=!!y.gradientMap,yt=!!y.alphaMap,dt=y.alphaTest>0,ot=!!y.alphaHash,Nt=!!y.extensions,Yt=_i;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let me={shaderID:D,shaderType:y.type,shaderName:y.name,vertexShader:xt,fragmentShader:wt,defines:y.defines,customVertexShaderID:Bt,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:mt,batchingColor:mt&&V._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&V.instanceColor!==null,instancingMorph:Tt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ls,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:Vt,envMap:Ct,envMapMode:Ct&&tt.mapping,envMapCubeUVHeight:P,aoMap:lt,lightMap:I,bumpMap:Y,normalMap:st,displacementMap:d&&N,emissiveMap:U,normalMapObjectSpace:st&&y.normalMapType===Af,normalMapTangentSpace:st&&y.normalMapType===rr,metalnessMap:Z,roughnessMap:W,anisotropy:j,anisotropyMap:nt,clearcoat:E,clearcoatMap:Ut,clearcoatNormalMap:bt,clearcoatRoughnessMap:zt,dispersion:S,iridescence:B,iridescenceMap:Lt,iridescenceThicknessMap:ut,sheen:K,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:Pt,specularColorMap:_t,specularIntensityMap:qt,transmission:at,transmissionMap:O,thicknessMap:St,gradientMap:vt,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:dt,alphaHash:ot,combine:y.combine,mapUv:Et&&g(y.map.channel),aoMapUv:lt&&g(y.aoMap.channel),lightMapUv:I&&g(y.lightMap.channel),bumpMapUv:Y&&g(y.bumpMap.channel),normalMapUv:st&&g(y.normalMap.channel),displacementMapUv:N&&g(y.displacementMap.channel),emissiveMapUv:U&&g(y.emissiveMap.channel),metalnessMapUv:Z&&g(y.metalnessMap.channel),roughnessMapUv:W&&g(y.roughnessMap.channel),anisotropyMapUv:nt&&g(y.anisotropyMap.channel),clearcoatMapUv:Ut&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:bt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(y.sheenRoughnessMap.channel),specularMapUv:Pt&&g(y.specularMap.channel),specularColorMapUv:_t&&g(y.specularColorMap.channel),specularIntensityMapUv:qt&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:St&&g(y.thicknessMap.channel),alphaMapUv:yt&&g(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(st||j),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&(Et||yt),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:V.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:U&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===He,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Nt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&y.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(v(M,y),_(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let M=x[y.type],L;if(M){let F=ti[M];L=Of.clone(F.uniforms)}else L=y.uniforms;return L}function A(y,M){let L;for(let F=0,V=h.length;F<V;F++){let H=h[F];if(H.cacheKey===M){L=H,++L.usedTimes;break}}return L===void 0&&(L=new q1(n,M,y,r),h.push(L)),L}function w(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:R}}function Z1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function J1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ld(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,x,g,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||J1),i.length>1&&i.sort(d||ld),s.length>1&&s.sort(d||ld)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function K1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new cd,n.set(i,[a])):s>=r.length?(a=new cd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function j1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ht};break;case"SpotLight":e={position:new k,direction:new k,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Q1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var t_=0;function e_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function n_(n){let t=new j1,e=Q1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new ge,a=new ge;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,v=0,_=0,b=0,A=0,w=0,T=0;c.sort(e_);for(let y=0,M=c.length;y<M;y++){let L=c[y],F=L.color,V=L.intensity,H=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*V,u+=F.g*V,d+=F.b*V;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],V);T++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,P=e.get(L);P.shadowIntensity=tt.intensity,P.shadowBias=tt.bias,P.shadowNormalBias=tt.normalBias,P.shadowRadius=tt.radius,P.shadowMapSize=tt.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=L.shadow.matrix,v++}i.directional[f]=z,f++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(V),z.distance=H,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[g]=z;let tt=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,tt.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[g]=tt.matrix,L.castShadow){let P=e.get(L);P.shadowIntensity=tt.intensity,P.shadowBias=tt.bias,P.shadowNormalBias=tt.normalBias,P.shadowRadius=tt.radius,P.shadowMapSize=tt.mapSize,i.spotShadow[g]=P,i.spotShadowMap[g]=G,b++}g++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(F).multiplyScalar(V),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=z,m++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let tt=L.shadow,P=e.get(L);P.shadowIntensity=tt.intensity,P.shadowBias=tt.bias,P.shadowNormalBias=tt.normalBias,P.shadowRadius=tt.radius,P.shadowMapSize=tt.mapSize,P.shadowCameraNear=tt.camera.near,P.shadowCameraFar=tt.camera.far,i.pointShadow[x]=P,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=L.shadow.matrix,_++}i.point[x]=z,x++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(V),z.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[p]=z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==b||R.numSpotMaps!==A||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,R.directionalLength=f,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=b,R.numSpotMaps=A,R.numLightProbes=T,i.version=t_++)}function l(c,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function hd(n){let t=new n_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function i_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hd(n),t.set(s,[o])):r>=a.length?(o=new hd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function a_(n,t,e){let i=new Ks,s=new pt,r=new pt,a=new Me,o=new Mo({depthPacking:Tf}),l=new So,c={},h=e.maxTextureSize,u={[pi]:He,[He]:pi,[ze]:ze},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ce;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new De(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let p=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=p!==Kn&&this.type===Kn,H=p===Kn&&this.type!==Kn;for(let G=0,z=w.length;G<z;G++){let tt=w[G],P=tt.shadow;if(P===void 0){$t("WebGLShadowMap:",tt,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let D=P.getFrameExtents();if(s.multiply(D),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,P.mapSize.y=r.y)),P.map===null||V===!0||H===!0){let rt=this.type!==Kn?{minFilter:fn,magFilter:fn}:{};P.map!==null&&P.map.dispose(),P.map=new Rn(s.x,s.y,rt),P.map.texture.name=tt.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let $=P.getViewportCount();for(let rt=0;rt<$;rt++){let ct=P.getViewport(rt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),F.viewport(a),P.updateMatrices(tt,rt),i=P.getFrustum(),b(T,R,P.camera,tt,this.type)}P.isPointLightShadow!==!0&&this.type===Kn&&v(P,R),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,L)};function v(w,T){let R=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,R,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,R,f,g,null)}function _(w,T,R,y){let M=null,L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=M.uuid,V=T.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let G=H[V];G===void 0&&(G=M.clone(),H[V]=G,T.addEventListener("dispose",A)),M=G}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Kn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=R}return M}function b(w,T,R,y,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Kn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let V=t.update(w),H=w.material;if(Array.isArray(H)){let G=V.groups;for(let z=0,tt=G.length;z<tt;z++){let P=G[z],D=H[P.materialIndex];if(D&&D.visible){let $=_(w,D,y,M);w.onBeforeShadow(n,w,T,R,V,$,P),n.renderBufferDirect(R,null,V,$,w,P),w.onAfterShadow(n,w,T,R,V,$,P)}}}else if(H.visible){let G=_(w,H,y,M);w.onBeforeShadow(n,w,T,R,V,G,null),n.renderBufferDirect(R,null,V,G,w,null),w.onAfterShadow(n,w,T,R,V,G,null)}}let F=w.children;for(let V=0,H=F.length;V<H;V++)b(F[V],T,R,y,M)}function A(w){w.target.removeEventListener("dispose",A);for(let R in c){let y=c[R],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var o_={[Uo]:No,[Fo]:zo,[Oo]:ko,[os]:Bo,[No]:Uo,[zo]:Fo,[ko]:Oo,[Bo]:os};function l_(n,t){function e(){let O=!1,St=new Me,vt=null,yt=new Me(0,0,0,0);return{setMask:function(dt){vt!==dt&&!O&&(n.colorMask(dt,dt,dt,dt),vt=dt)},setLocked:function(dt){O=dt},setClear:function(dt,ot,Nt,Yt,me){me===!0&&(dt*=Yt,ot*=Yt,Nt*=Yt),St.set(dt,ot,Nt,Yt),yt.equals(St)===!1&&(n.clearColor(dt,ot,Nt,Yt),yt.copy(St))},reset:function(){O=!1,vt=null,yt.set(-1,0,0,0)}}}function i(){let O=!1,St=!1,vt=null,yt=null,dt=null;return{setReversed:function(ot){if(St!==ot){let Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),St=ot;let Yt=dt;dt=null,this.setClear(Yt)}},getReversed:function(){return St},setTest:function(ot){ot?J(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(ot){vt!==ot&&!O&&(n.depthMask(ot),vt=ot)},setFunc:function(ot){if(St&&(ot=o_[ot]),yt!==ot){switch(ot){case Uo:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Fo:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case Bo:n.depthFunc(n.GEQUAL);break;case zo:n.depthFunc(n.GREATER);break;case ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=ot}},setLocked:function(ot){O=ot},setClear:function(ot){dt!==ot&&(St&&(ot=1-ot),n.clearDepth(ot),dt=ot)},reset:function(){O=!1,vt=null,yt=null,dt=null,St=!1}}}function s(){let O=!1,St=null,vt=null,yt=null,dt=null,ot=null,Nt=null,Yt=null,me=null;return{setTest:function(le){O||(le?J(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(le){St!==le&&!O&&(n.stencilMask(le),St=le)},setFunc:function(le,qn,Nn){(vt!==le||yt!==qn||dt!==Nn)&&(n.stencilFunc(le,qn,Nn),vt=le,yt=qn,dt=Nn)},setOp:function(le,qn,Nn){(ot!==le||Nt!==qn||Yt!==Nn)&&(n.stencilOp(le,qn,Nn),ot=le,Nt=qn,Yt=Nn)},setLocked:function(le){O=le},setClear:function(le){me!==le&&(n.clearStencil(le),me=le)},reset:function(){O=!1,St=null,vt=null,yt=null,dt=null,ot=null,Nt=null,Yt=null,me=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,v=null,_=null,b=null,A=null,w=null,T=new Ht(0,0,0),R=0,y=!1,M=null,L=null,F=null,V=null,H=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,tt=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(P)[1]),z=tt>=1):P.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),z=tt>=2);let D=null,$={},rt=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),xt=new Me().fromArray(rt),wt=new Me().fromArray(ct);function Bt(O,St,vt,yt){let dt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(O,ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<vt;Nt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(St+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ot}let Q={};Q[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(os),Y(!1),st(Hc),J(n.CULL_FACE),lt(jn);function J(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ht(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Tt(O,St){return u[O]!==St?(n.bindFramebuffer(O,St),u[O]=St,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=St),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=St),!0):!1}function mt(O,St){let vt=f,yt=!1;if(O){vt=d.get(St),vt===void 0&&(vt=[],d.set(St,vt));let dt=O.textures;if(vt.length!==dt.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Nt=dt.length;ot<Nt;ot++)vt[ot]=n.COLOR_ATTACHMENT0+ot;vt.length=dt.length,yt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(vt)}function Et(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Vt={[Fi]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};Vt[ju]=n.MIN,Vt[Qu]=n.MAX;let Ct={[tf]:n.ZERO,[ef]:n.ONE,[nf]:n.SRC_COLOR,[so]:n.SRC_ALPHA,[cf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[rf]:n.DST_ALPHA,[sf]:n.ONE_MINUS_SRC_COLOR,[ro]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[hf]:n.CONSTANT_COLOR,[uf]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[df]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(O,St,vt,yt,dt,ot,Nt,Yt,me,le){if(O===jn){g===!0&&(ht(n.BLEND),g=!1);return}if(g===!1&&(J(n.BLEND),g=!0),O!==Zu){if(O!==m||le!==y){if((p!==Fi||b!==Fi)&&(n.blendEquation(n.FUNC_ADD),p=Fi,b=Fi),le)switch(O){case as:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",O);break}else switch(O){case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",O);break}v=null,_=null,A=null,w=null,T.set(0,0,0),R=0,m=O,y=le}return}dt=dt||St,ot=ot||vt,Nt=Nt||yt,(St!==p||dt!==b)&&(n.blendEquationSeparate(Vt[St],Vt[dt]),p=St,b=dt),(vt!==v||yt!==_||ot!==A||Nt!==w)&&(n.blendFuncSeparate(Ct[vt],Ct[yt],Ct[ot],Ct[Nt]),v=vt,_=yt,A=ot,w=Nt),(Yt.equals(T)===!1||me!==R)&&(n.blendColor(Yt.r,Yt.g,Yt.b,me),T.copy(Yt),R=me),m=O,y=!1}function I(O,St){O.side===ze?ht(n.CULL_FACE):J(n.CULL_FACE);let vt=O.side===He;St&&(vt=!vt),Y(vt),O.blending===as&&O.transparent===!1?lt(jn):lt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;o.setTest(yt),yt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),U(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function st(O){O!==qu?(J(n.CULL_FACE),O!==L&&(O===Hc?n.cullFace(n.BACK):O===$u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),L=O}function N(O){O!==F&&(z&&n.lineWidth(O),F=O)}function U(O,St,vt){O?(J(n.POLYGON_OFFSET_FILL),(V!==St||H!==vt)&&(n.polygonOffset(St,vt),V=St,H=vt)):ht(n.POLYGON_OFFSET_FILL)}function Z(O){O?J(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function W(O){O===void 0&&(O=n.TEXTURE0+G-1),D!==O&&(n.activeTexture(O),D=O)}function j(O,St,vt){vt===void 0&&(D===null?vt=n.TEXTURE0+G-1:vt=D);let yt=$[vt];yt===void 0&&(yt={type:void 0,texture:void 0},$[vt]=yt),(yt.type!==O||yt.texture!==St)&&(D!==vt&&(n.activeTexture(vt),D=vt),n.bindTexture(O,St||Q[O]),yt.type=O,yt.texture=St)}function E(){let O=$[D];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function K(){try{n.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function at(){try{n.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function bt(){try{n.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function zt(){try{n.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function Lt(){try{n.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function ut(){try{n.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ft(O){xt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),xt.copy(O))}function Dt(O){wt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),wt.copy(O))}function Pt(O,St){let vt=c.get(St);vt===void 0&&(vt=new WeakMap,c.set(St,vt));let yt=vt.get(O);yt===void 0&&(yt=n.getUniformBlockIndex(St,O.name),vt.set(O,yt))}function _t(O,St){let yt=c.get(St).get(O);l.get(St)!==yt&&(n.uniformBlockBinding(St,yt,O.__bindingPointIndex),l.set(St,yt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},D=null,$={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,v=null,_=null,b=null,A=null,w=null,T=new Ht(0,0,0),R=0,y=!1,M=null,L=null,F=null,V=null,H=null,xt.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ht,bindFramebuffer:Tt,drawBuffers:mt,useProgram:Et,setBlending:lt,setMaterial:I,setFlipSided:Y,setCullFace:st,setLineWidth:N,setPolygonOffset:U,setScissorTest:Z,activeTexture:W,bindTexture:j,unbindTexture:E,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Lt,texImage3D:ut,updateUBOMapping:Pt,uniformBlockBinding:_t,texStorage2D:bt,texStorage3D:zt,texSubImage2D:K,texSubImage3D:at,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ut,scissor:ft,viewport:Dt,reset:qt}}function c_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,S){return f?new OffscreenCanvas(E,S):Dr("canvas")}function g(E,S,B){let K=1,at=j(E);if((at.width>B||at.height>B)&&(K=B/Math.max(at.width,at.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let nt=Math.floor(K*at.width),Ut=Math.floor(K*at.height);u===void 0&&(u=x(nt,Ut));let bt=S?x(nt,Ut):u;return bt.width=nt,bt.height=Ut,bt.getContext("2d").drawImage(E,0,0,nt,Ut),$t("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Ut+")."),bt}else return"data"in E&&$t("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(E,S,B,K,at=!1){if(E!==null){if(n[E]!==void 0)return n[E];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let nt=S;if(S===n.RED&&(B===n.FLOAT&&(nt=n.R32F),B===n.HALF_FLOAT&&(nt=n.R16F),B===n.UNSIGNED_BYTE&&(nt=n.R8)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(nt=n.R8UI),B===n.UNSIGNED_SHORT&&(nt=n.R16UI),B===n.UNSIGNED_INT&&(nt=n.R32UI),B===n.BYTE&&(nt=n.R8I),B===n.SHORT&&(nt=n.R16I),B===n.INT&&(nt=n.R32I)),S===n.RG&&(B===n.FLOAT&&(nt=n.RG32F),B===n.HALF_FLOAT&&(nt=n.RG16F),B===n.UNSIGNED_BYTE&&(nt=n.RG8)),S===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(nt=n.RG8UI),B===n.UNSIGNED_SHORT&&(nt=n.RG16UI),B===n.UNSIGNED_INT&&(nt=n.RG32UI),B===n.BYTE&&(nt=n.RG8I),B===n.SHORT&&(nt=n.RG16I),B===n.INT&&(nt=n.RG32I)),S===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),B===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),B===n.UNSIGNED_INT&&(nt=n.RGB32UI),B===n.BYTE&&(nt=n.RGB8I),B===n.SHORT&&(nt=n.RGB16I),B===n.INT&&(nt=n.RGB32I)),S===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),B===n.UNSIGNED_INT&&(nt=n.RGBA32UI),B===n.BYTE&&(nt=n.RGBA8I),B===n.SHORT&&(nt=n.RGBA16I),B===n.INT&&(nt=n.RGBA32I)),S===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),S===n.RGBA){let Ut=at?Pr:se.getTransfer(K);B===n.FLOAT&&(nt=n.RGBA32F),B===n.HALF_FLOAT&&(nt=n.RGBA16F),B===n.UNSIGNED_BYTE&&(nt=Ut===oe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(E,S){let B;return E?S===null||S===Hi||S===ir?B=n.DEPTH24_STENCIL8:S===Qn?B=n.DEPTH32F_STENCIL8:S===nr&&(B=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===ir?B=n.DEPTH_COMPONENT24:S===Qn?B=n.DEPTH_COMPONENT32F:S===nr&&(B=n.DEPTH_COMPONENT16),B}function A(E,S){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==fn&&E.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function w(E){let S=E.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&h.delete(S)}function T(E){let S=E.target;S.removeEventListener("dispose",T),M(S)}function R(E){let S=i.get(E);if(S.__webglInit===void 0)return;let B=E.source,K=d.get(B);if(K){let at=K[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(E),Object.keys(K).length===0&&d.delete(B)}i.remove(E)}function y(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let B=E.source,K=d.get(B);delete K[S.__cacheKey],a.memory.textures--}function M(E){let S=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let at=0;at<S.__webglFramebuffer[K].length;at++)n.deleteFramebuffer(S.__webglFramebuffer[K][at]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,at=B.length;K<at;K++){let nt=i.get(B[K]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(E)}let L=0;function F(){L=0}function V(){let E=L;return E>=s.maxTextures&&$t("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function H(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function G(E,S){let B=i.get(E);if(E.isVideoTexture&&Z(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(B,E,S);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function z(E,S){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Q(B,E,S);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function tt(E,S){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Q(B,E,S);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function P(E,S){let B=i.get(E);if(E.version>0&&B.__version!==E.version){J(B,E,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let D={[Gs]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[ao]:n.MIRRORED_REPEAT},$={[fn]:n.NEAREST,[Sf]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Ho]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},rt={[Ef]:n.NEVER,[Df]:n.ALWAYS,[Cf]:n.LESS,[eh]:n.LEQUAL,[Rf]:n.EQUAL,[Lf]:n.GEQUAL,[If]:n.GREATER,[Pf]:n.NOTEQUAL};function ct(E,S){if(S.type===Qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===Ho||S.magFilter===ra||S.magFilter===Gi||S.minFilter===wn||S.minFilter===Ho||S.minFilter===ra||S.minFilter===Gi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,D[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,D[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,D[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,$[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==ra&&S.minFilter!==Gi||S.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function xt(E,S){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",w));let K=S.source,at=d.get(K);at===void 0&&(at={},d.set(K,at));let nt=H(S);if(nt!==E.__cacheKey){at[nt]===void 0&&(at[nt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),at[nt].usedTimes++;let Ut=at[E.__cacheKey];Ut!==void 0&&(at[E.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(S)),E.__cacheKey=nt,E.__webglTexture=at[nt].texture}return B}function wt(E,S,B){return Math.floor(Math.floor(E/B)/S)}function Bt(E,S,B,K){let nt=E.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,B,K,S.data);else{nt.sort((ut,ft)=>ut.start-ft.start);let Ut=0;for(let ut=1;ut<nt.length;ut++){let ft=nt[Ut],Dt=nt[ut],Pt=ft.start+ft.count,_t=wt(Dt.start,S.width,4),qt=wt(ft.start,S.width,4);Dt.start<=Pt+1&&_t===qt&&wt(Dt.start+Dt.count-1,S.width,4)===_t?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++Ut,nt[Ut]=Dt)}nt.length=Ut+1;let bt=n.getParameter(n.UNPACK_ROW_LENGTH),zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ut=0,ft=nt.length;ut<ft;ut++){let Dt=nt[ut],Pt=Math.floor(Dt.start/4),_t=Math.ceil(Dt.count/4),qt=Pt%S.width,O=Math.floor(Pt/S.width),St=_t,vt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,qt,O,St,vt,B,K,S.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,bt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Q(E,S,B){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let at=xt(E,S),nt=S.source;e.bindTexture(K,E.__webglTexture,n.TEXTURE0+B);let Ut=i.get(nt);if(nt.version!==Ut.__version||at===!0){e.activeTexture(n.TEXTURE0+B);let bt=se.getPrimaries(se.workingColorSpace),zt=S.colorSpace===vi?null:se.getPrimaries(S.colorSpace),Lt=S.colorSpace===vi||bt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ut=g(S.image,!1,s.maxTextureSize);ut=W(S,ut);let ft=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),Pt=_(S.internalFormat,ft,Dt,S.colorSpace,S.isVideoTexture);ct(K,S);let _t,qt=S.mipmaps,O=S.isVideoTexture!==!0,St=Ut.__version===void 0||at===!0,vt=nt.dataReady,yt=A(S,ut);if(S.isDepthTexture)Pt=b(S.format===sr,S.type),St&&(O?e.texStorage2D(n.TEXTURE_2D,1,Pt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Pt,ut.width,ut.height,0,ft,Dt,null));else if(S.isDataTexture)if(qt.length>0){O&&St&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,qt[0].width,qt[0].height);for(let dt=0,ot=qt.length;dt<ot;dt++)_t=qt[dt],O?vt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,_t.width,_t.height,ft,Dt,_t.data):e.texImage2D(n.TEXTURE_2D,dt,Pt,_t.width,_t.height,0,ft,Dt,_t.data);S.generateMipmaps=!1}else O?(St&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,ut.width,ut.height),vt&&Bt(S,ut,ft,Dt)):e.texImage2D(n.TEXTURE_2D,0,Pt,ut.width,ut.height,0,ft,Dt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,qt[0].width,qt[0].height,ut.depth);for(let dt=0,ot=qt.length;dt<ot;dt++)if(_t=qt[dt],S.format!==Pn)if(ft!==null)if(O){if(vt)if(S.layerUpdates.size>0){let Nt=ch(_t.width,_t.height,S.format,S.type);for(let Yt of S.layerUpdates){let me=_t.data.subarray(Yt*Nt/_t.data.BYTES_PER_ELEMENT,(Yt+1)*Nt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Yt,_t.width,_t.height,1,ft,me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,_t.width,_t.height,ut.depth,ft,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Pt,_t.width,_t.height,ut.depth,0,_t.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,_t.width,_t.height,ut.depth,ft,Dt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Pt,_t.width,_t.height,ut.depth,0,ft,Dt,_t.data)}else{O&&St&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,qt[0].width,qt[0].height);for(let dt=0,ot=qt.length;dt<ot;dt++)_t=qt[dt],S.format!==Pn?ft!==null?O?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,_t.width,_t.height,ft,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Pt,_t.width,_t.height,0,_t.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?vt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,_t.width,_t.height,ft,Dt,_t.data):e.texImage2D(n.TEXTURE_2D,dt,Pt,_t.width,_t.height,0,ft,Dt,_t.data)}else if(S.isDataArrayTexture)if(O){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,ut.width,ut.height,ut.depth),vt)if(S.layerUpdates.size>0){let dt=ch(ut.width,ut.height,S.format,S.type);for(let ot of S.layerUpdates){let Nt=ut.data.subarray(ot*dt/ut.data.BYTES_PER_ELEMENT,(ot+1)*dt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ut.width,ut.height,1,ft,Dt,Nt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,ft,Dt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,ut.width,ut.height,ut.depth,0,ft,Dt,ut.data);else if(S.isData3DTexture)O?(St&&e.texStorage3D(n.TEXTURE_3D,yt,Pt,ut.width,ut.height,ut.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,ft,Dt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,ut.width,ut.height,ut.depth,0,ft,Dt,ut.data);else if(S.isFramebufferTexture){if(St)if(O)e.texStorage2D(n.TEXTURE_2D,yt,Pt,ut.width,ut.height);else{let dt=ut.width,ot=ut.height;for(let Nt=0;Nt<yt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,Pt,dt,ot,0,ft,Dt,null),dt>>=1,ot>>=1}}else if(qt.length>0){if(O&&St){let dt=j(qt[0]);e.texStorage2D(n.TEXTURE_2D,yt,Pt,dt.width,dt.height)}for(let dt=0,ot=qt.length;dt<ot;dt++)_t=qt[dt],O?vt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,ft,Dt,_t):e.texImage2D(n.TEXTURE_2D,dt,Pt,ft,Dt,_t);S.generateMipmaps=!1}else if(O){if(St){let dt=j(ut);e.texStorage2D(n.TEXTURE_2D,yt,Pt,dt.width,dt.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Dt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Pt,ft,Dt,ut);m(S)&&p(K),Ut.__version=nt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function J(E,S,B){if(S.image.length!==6)return;let K=xt(E,S),at=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let nt=i.get(at);if(at.version!==nt.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let Ut=se.getPrimaries(se.workingColorSpace),bt=S.colorSpace===vi?null:se.getPrimaries(S.colorSpace),zt=S.colorSpace===vi||Ut===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let ot=0;ot<6;ot++)!Lt&&!ut?ft[ot]=g(S.image[ot],!0,s.maxCubemapSize):ft[ot]=ut?S.image[ot].image:S.image[ot],ft[ot]=W(S,ft[ot]);let Dt=ft[0],Pt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),qt=_(S.internalFormat,Pt,_t,S.colorSpace),O=S.isVideoTexture!==!0,St=nt.__version===void 0||K===!0,vt=at.dataReady,yt=A(S,Dt);ct(n.TEXTURE_CUBE_MAP,S);let dt;if(Lt){O&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,qt,Dt.width,Dt.height);for(let ot=0;ot<6;ot++){dt=ft[ot].mipmaps;for(let Nt=0;Nt<dt.length;Nt++){let Yt=dt[Nt];S.format!==Pn?Pt!==null?O?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,0,0,Yt.width,Yt.height,Pt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,qt,Yt.width,Yt.height,0,Yt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,0,0,Yt.width,Yt.height,Pt,_t,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,qt,Yt.width,Yt.height,0,Pt,_t,Yt.data)}}}else{if(dt=S.mipmaps,O&&St){dt.length>0&&yt++;let ot=j(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ut){O?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ft[ot].width,ft[ot].height,Pt,_t,ft[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,ft[ot].width,ft[ot].height,0,Pt,_t,ft[ot].data);for(let Nt=0;Nt<dt.length;Nt++){let me=dt[Nt].image[ot].image;O?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,0,0,me.width,me.height,Pt,_t,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,qt,me.width,me.height,0,Pt,_t,me.data)}}else{O?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Pt,_t,ft[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,Pt,_t,ft[ot]);for(let Nt=0;Nt<dt.length;Nt++){let Yt=dt[Nt];O?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,0,0,Pt,_t,Yt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,qt,Pt,_t,Yt.image[ot])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),nt.__version=at.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ht(E,S,B,K,at,nt){let Ut=r.convert(B.format,B.colorSpace),bt=r.convert(B.type),zt=_(B.internalFormat,Ut,bt,B.colorSpace),Lt=i.get(S),ut=i.get(B);if(ut.__renderTarget=S,!Lt.__hasExternalTextures){let ft=Math.max(1,S.width>>nt),Dt=Math.max(1,S.height>>nt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,zt,ft,Dt,S.depth,0,Ut,bt,null):e.texImage2D(at,nt,zt,ft,Dt,0,Ut,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),U(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,at,ut.__webglTexture,0,N(S)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,at,ut.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(E,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){let K=S.depthTexture,at=K&&K.isDepthTexture?K.type:null,nt=b(S.stencilBuffer,at),Ut=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=N(S);U(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,nt,S.width,S.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,E)}else{let K=S.textures;for(let at=0;at<K.length;at++){let nt=K[at],Ut=r.convert(nt.format,nt.colorSpace),bt=r.convert(nt.type),zt=_(nt.internalFormat,Ut,bt,nt.colorSpace),Lt=N(S);B&&U(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,zt,S.width,S.height):U(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,zt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,zt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let at=K.__webglTexture,nt=N(S);if(S.depthTexture.format===Hs)U(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(S.depthTexture.format===sr)U(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Et(E){let S=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",at)};K.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=K}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let K=E.texture.mipmaps;K&&K.length>0?mt(S.__webglFramebuffer[0],E):mt(S.__webglFramebuffer,E)}else if(B){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),Tt(S.__webglDepthbuffer[K],E,!1);else{let at=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,nt)}}else{let K=E.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Tt(S.__webglDepthbuffer,E,!1);else{let at=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(E,S,B){let K=i.get(E);S!==void 0&&ht(K.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Et(E)}function Ct(E){let S=E.texture,B=i.get(E),K=i.get(S);E.addEventListener("dispose",T);let at=E.textures,nt=E.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,a.memory.textures++),nt){B.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[bt]=[];for(let zt=0;zt<S.mipmaps.length;zt++)B.__webglFramebuffer[bt][zt]=n.createFramebuffer()}else B.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let bt=0;bt<S.mipmaps.length;bt++)B.__webglFramebuffer[bt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let bt=0,zt=at.length;bt<zt;bt++){let Lt=i.get(at[bt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&U(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let bt=0;bt<at.length;bt++){let zt=at[bt];B.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[bt]);let Lt=r.convert(zt.format,zt.colorSpace),ut=r.convert(zt.type),ft=_(zt.internalFormat,Lt,ut,zt.colorSpace,E.isXRRenderTarget===!0),Dt=N(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,ft,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,B.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ct(n.TEXTURE_CUBE_MAP,S);for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0)for(let zt=0;zt<S.mipmaps.length;zt++)ht(B.__webglFramebuffer[bt][zt],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt);else ht(B.__webglFramebuffer[bt],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let bt=0,zt=at.length;bt<zt;bt++){let Lt=at[bt],ut=i.get(Lt),ft=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,ut.__webglTexture),ct(ft,Lt),ht(B.__webglFramebuffer,E,Lt,n.COLOR_ATTACHMENT0+bt,ft,0),m(Lt)&&p(ft)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(bt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,K.__webglTexture),ct(bt,S),S.mipmaps&&S.mipmaps.length>0)for(let zt=0;zt<S.mipmaps.length;zt++)ht(B.__webglFramebuffer[zt],E,S,n.COLOR_ATTACHMENT0,bt,zt);else ht(B.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,bt,0);m(S)&&p(bt),e.unbindTexture()}E.depthBuffer&&Et(E)}function lt(E){let S=E.textures;for(let B=0,K=S.length;B<K;B++){let at=S[B];if(m(at)){let nt=v(E),Ut=i.get(at).__webglTexture;e.bindTexture(nt,Ut),p(nt),e.unbindTexture()}}}let I=[],Y=[];function st(E){if(E.samples>0){if(U(E)===!1){let S=E.textures,B=E.width,K=E.height,at=n.COLOR_BUFFER_BIT,nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(E),bt=S.length>1;if(bt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let zt=E.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let ut=i.get(S[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,at,n.NEAREST),l===!0&&(I.length=0,Y.length=0,I.push(n.COLOR_ATTACHMENT0+Lt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(I.push(nt),Y.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,I))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let ut=i.get(S[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function N(E){return Math.min(s.maxSamples,E.samples)}function U(E){let S=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Z(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function W(E,S){let B=E.colorSpace,K=E.format,at=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==ls&&B!==vi&&(se.getTransfer(B)===oe?(K!==Pn||at!==Gn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",B)),S}function j(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=tt,this.setTextureCube=P,this.rebindTextures=Vt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=U}function h_(n,t){function e(i,s=vi){let r,a=se.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return n.BYTE;if(i===Zc)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===gs)return n.HALF_FLOAT;if(i===jc)return n.ALPHA;if(i===Qc)return n.RGB;if(i===Pn)return n.RGBA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===$o)return n.RED_INTEGER;if(i===Yo)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===Jo)return n.RGBA_INTEGER;if(i===aa||i===oa||i===la||i===ca)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ko||i===jo||i===Qo||i===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===el||i===nl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===xl||i===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===vl||i===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Ml||i===Sl||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pn({vertexShader:u_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends mi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new bh,p={},v=e.getContextAttributes(),_=null,b=null,A=[],w=[],T=new pt,R=null,y=new un;y.viewport=new Me;let M=new un;M.viewport=new Me;let L=[y,M],F=new Do,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let J=A[Q];return J===void 0&&(J=new Zs,A[Q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Q){let J=A[Q];return J===void 0&&(J=new Zs,A[Q]=J),J.getGripSpace()},this.getHand=function(Q){let J=A[Q];return J===void 0&&(J=new Zs,A[Q]=J),J.getHandSpace()};function G(Q){let J=w.indexOf(Q.inputSource);if(J===-1)return;let ht=A[J];ht!==void 0&&(ht.update(Q.inputSource,Q.frame,c||a),ht.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<A.length;Q++){let J=w[Q];J!==null&&(w[Q]=null,A[Q].disconnect(J))}V=null,H=null,m.reset();for(let Q in p)delete p[Q];t.setRenderTarget(_),f=null,d=null,u=null,s=null,b=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Tt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?sr:Hs,Tt=v.stencil?ir:Hi);let Et={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Rn(d.textureWidth,d.textureHeight,{format:Pn,type:Gn,depthTexture:new cs(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Rn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(Q){for(let J=0;J<Q.removed.length;J++){let ht=Q.removed[J],Tt=w.indexOf(ht);Tt>=0&&(w[Tt]=null,A[Tt].disconnect(ht))}for(let J=0;J<Q.added.length;J++){let ht=Q.added[J],Tt=w.indexOf(ht);if(Tt===-1){for(let Et=0;Et<A.length;Et++)if(Et>=w.length){w.push(ht),Tt=Et;break}else if(w[Et]===null){w[Et]=ht,Tt=Et;break}if(Tt===-1)break}let mt=A[Tt];mt&&mt.connect(ht)}}let P=new k,D=new k;function $(Q,J,ht){P.setFromMatrixPosition(J.matrixWorld),D.setFromMatrixPosition(ht.matrixWorld);let Tt=P.distanceTo(D),mt=J.projectionMatrix.elements,Et=ht.projectionMatrix.elements,Vt=mt[14]/(mt[10]-1),Ct=mt[14]/(mt[10]+1),lt=(mt[9]+1)/mt[5],I=(mt[9]-1)/mt[5],Y=(mt[8]-1)/mt[0],st=(Et[8]+1)/Et[0],N=Vt*Y,U=Vt*st,Z=Tt/(-Y+st),W=Z*-Y;if(J.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(W),Q.translateZ(Z),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),mt[10]===-1)Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let j=Vt+Z,E=Ct+Z,S=N-W,B=U+(Tt-W),K=lt*Ct/E*j,at=I*Ct/E*j;Q.projectionMatrix.makePerspective(S,B,K,at,j,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function rt(Q,J){J===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(J.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let J=Q.near,ht=Q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),F.near=M.near=y.near=J,F.far=M.far=y.far=ht,(V!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,H=F.far),F.layers.mask=Q.layers.mask|6,y.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Tt=Q.parent,mt=F.cameras;rt(F,Tt);for(let Et=0;Et<mt.length;Et++)rt(mt[Et],Tt);mt.length===2?$(F,y,M):F.projectionMatrix.copy(y.projectionMatrix),ct(Q,F,Tt)};function ct(Q,J,ht){ht===null?Q.matrix.copy(J.matrixWorld):(Q.matrix.copy(ht.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(J.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=lo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Q){return p[Q]};let xt=null;function wt(Q,J){if(h=J.getViewerPose(c||a),x=J,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Tt=!1;ht.length!==F.cameras.length&&(F.cameras.length=0,Tt=!0);for(let Ct=0;Ct<ht.length;Ct++){let lt=ht[Ct],I=null;if(f!==null)I=f.getViewport(lt);else{let st=u.getViewSubImage(d,lt);I=st.viewport,Ct===0&&(t.setRenderTargetTextures(b,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(b))}let Y=L[Ct];Y===void 0&&(Y=new un,Y.layers.enable(Ct),Y.viewport=new Me,L[Ct]=Y),Y.matrix.fromArray(lt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(lt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(I.x,I.y,I.width,I.height),Ct===0&&(F.matrix.copy(Y.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Tt===!0&&F.cameras.push(Y)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Ct=u.getDepthInformation(ht[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(mt&&mt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let Ct=0;Ct<ht.length;Ct++){let lt=ht[Ct].camera;if(lt){let I=p[lt];I||(I=new kr,p[lt]=I);let Y=u.getCameraImage(lt);I.sourceTexture=Y}}}}for(let ht=0;ht<A.length;ht++){let Tt=w[ht],mt=A[ht];Tt!==null&&mt!==void 0&&mt.update(Tt,J,c||a)}xt&&xt(Q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),x=null}let Bt=new ud;Bt.setAnimationLoop(wt),this.setAnimationLoop=function(Q){xt=Q},this.dispose=function(){}}},ys=new Ye,d_=new ge;function p_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,rh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,b=v.envMapRotation;_&&(m.envMap.value=_,ys.copy(b),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(ys)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function m_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let b=_.program;i.uniformBlockBinding(v,b)}function c(v,_){let b=s[v.id];b===void 0&&(x(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(v,A);let w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let _=u();v.__bindingPointIndex=_;let b=n.createBuffer(),A=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Kt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],b=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,T=b.length;w<T;w++){let R=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,M=R.length;y<M;y++){let L=R[y];if(f(L,w,y,A)===!0){let F=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],H=0;for(let G=0;G<V.length;G++){let z=V[G],tt=g(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,F+H,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,H),H+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,_,b,A){let w=v.value,T=_+"_"+b;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let R=A[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function x(v){let _=v.uniforms,b=0,A=16;for(let T=0,R=_.length;T<R;T++){let y=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,L=y.length;M<L;M++){let F=y[M],V=Array.isArray(F.value)?F.value:[F.value];for(let H=0,G=V.length;H<G;H++){let z=V[H],tt=g(z),P=b%A,D=P%tt.boundary,$=P+D;b+=D,$!==0&&A-$<tt.storage&&(b+=A-$),F.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=tt.storage}}}let w=b%A;return w>0&&(b+=A-w),v.__size=b,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$t("WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var x_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),yi=null;function g_(){return yi===null&&(yi=new mo(x_,32,32,Yo,gs),yi.minFilter=wn,yi.magFilter=wn,yi.wrapS=Yn,yi.wrapT=Yn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Cl=class{constructor(t={}){let{canvas:e=Uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=new Set([Jo,Zo,$o]),g=new Set([Gn,Hi,nr,ir,Xo,qo]),m=new Uint32Array(4),p=new Int32Array(4),v=null,_=null,b=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1;this._outputColorSpace=Pe;let R=0,y=0,M=null,L=-1,F=null,V=new Me,H=new Me,G=null,z=new Ht(0),tt=0,P=e.width,D=e.height,$=1,rt=null,ct=null,xt=new Me(0,0,P,D),wt=new Me(0,0,P,D),Bt=!1,Q=new Ks,J=!1,ht=!1,Tt=new ge,mt=new k,Et=new Me,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function lt(){return M===null?$:1}let I=i;function Y(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"181"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",ot,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),I===null){let X="webgl2";if(I=Y(X,C),I===null)throw Y(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let st,N,U,Z,W,j,E,S,B,K,at,nt,Ut,bt,zt,Lt,ut,ft,Dt,Pt,_t,qt,O,St;function vt(){st=new Dg(I),st.init(),qt=new h_(I,st),N=new wg(I,st,t,qt),U=new l_(I,st),N.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),Z=new Fg(I),W=new Z1,j=new c_(I,st,U,W,N,qt,Z),E=new Ag(w),S=new Lg(w),B=new k0(I),O=new Mg(I,B),K=new Ug(I,B,Z,O),at=new Bg(I,K,B,Z),Dt=new Og(I,N,j),Lt=new Tg(W),nt=new Y1(w,E,S,st,N,O,Lt),Ut=new p_(w,W),bt=new K1,zt=new i_(st),ft=new bg(w,E,S,U,at,f,l),ut=new a_(w,at,N),St=new m_(I,Z,N,U),Pt=new Sg(I,st,Z),_t=new Ng(I,st,Z),Z.programs=nt.programs,w.capabilities=N,w.extensions=st,w.properties=W,w.renderLists=bt,w.shadowMap=ut,w.state=U,w.info=Z}vt();let yt=new Mh(w,I);this.xr=yt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(P,D,!1))},this.getSize=function(C){return C.set(P,D)},this.setSize=function(C,X,et=!0){if(yt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}P=C,D=X,e.width=Math.floor(C*$),e.height=Math.floor(X*$),et===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(P*$,D*$).floor()},this.setDrawingBufferSize=function(C,X,et){P=C,D=X,$=et,e.width=Math.floor(C*et),e.height=Math.floor(X*et),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,X,et,it){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,X,et,it),U.viewport(V.copy(xt).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,X,et,it){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,X,et,it),U.scissor(H.copy(wt).multiplyScalar($).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(C){U.setScissorTest(Bt=C)},this.setOpaqueSort=function(C){rt=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,et=!0){let it=0;if(C){let q=!1;if(M!==null){let gt=M.texture.format;q=x.has(gt)}if(q){let gt=M.texture.type,At=g.has(gt),Ft=ft.getClearColor(),Rt=ft.getClearAlpha(),Wt=Ft.r,Xt=Ft.g,kt=Ft.b;At?(m[0]=Wt,m[1]=Xt,m[2]=kt,m[3]=Rt,I.clearBufferuiv(I.COLOR,0,m)):(p[0]=Wt,p[1]=Xt,p[2]=kt,p[3]=Rt,I.clearBufferiv(I.COLOR,0,p))}else it|=I.COLOR_BUFFER_BIT}X&&(it|=I.DEPTH_BUFFER_BIT),et&&(it|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ft.dispose(),bt.dispose(),zt.dispose(),W.dispose(),E.dispose(),S.dispose(),at.dispose(),O.dispose(),St.dispose(),nt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Kh),yt.removeEventListener("sessionend",jh),ji.stop()};function dt(C){C.preventDefault(),sh("WebGLRenderer: Context Lost."),T=!0}function ot(){sh("WebGLRenderer: Context Restored."),T=!1;let C=Z.autoReset,X=ut.enabled,et=ut.autoUpdate,it=ut.needsUpdate,q=ut.type;vt(),Z.autoReset=C,ut.enabled=X,ut.autoUpdate=et,ut.needsUpdate=it,ut.type=q}function Nt(C){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yt(C){let X=C.target;X.removeEventListener("dispose",Yt),me(X)}function me(C){le(C),W.remove(C)}function le(C){let X=W.get(C).programs;X!==void 0&&(X.forEach(function(et){nt.releaseProgram(et)}),C.isShaderMaterial&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,et,it,q,gt){X===null&&(X=Vt);let At=q.isMesh&&q.matrixWorld.determinant()<0,Ft=sp(C,X,et,it,q);U.setMaterial(it,At);let Rt=et.index,Wt=1;if(it.wireframe===!0){if(Rt=K.getWireframeAttribute(et),Rt===void 0)return;Wt=2}let Xt=et.drawRange,kt=et.attributes.position,ne=Xt.start*Wt,ce=(Xt.start+Xt.count)*Wt;gt!==null&&(ne=Math.max(ne,gt.start*Wt),ce=Math.min(ce,(gt.start+gt.count)*Wt)),Rt!==null?(ne=Math.max(ne,0),ce=Math.min(ce,Rt.count)):kt!=null&&(ne=Math.max(ne,0),ce=Math.min(ce,kt.count));let we=ce-ne;if(we<0||we===1/0)return;O.setup(q,it,Ft,et,Rt);let Te,he=Pt;if(Rt!==null&&(Te=B.get(Rt),he=_t,he.setIndex(Te)),q.isMesh)it.wireframe===!0?(U.setLineWidth(it.wireframeLinewidth*lt()),he.setMode(I.LINES)):he.setMode(I.TRIANGLES);else if(q.isLine){let Gt=it.linewidth;Gt===void 0&&(Gt=1),U.setLineWidth(Gt*lt()),q.isLineSegments?he.setMode(I.LINES):q.isLineLoop?he.setMode(I.LINE_LOOP):he.setMode(I.LINE_STRIP)}else q.isPoints?he.setMode(I.POINTS):q.isSprite&&he.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Xs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))he.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Gt=q._multiDrawStarts,ve=q._multiDrawCounts,re=q._multiDrawCount,_n=Rt?B.get(Rt).bytesPerElement:1,As=W.get(it).currentProgram.getUniforms();for(let vn=0;vn<re;vn++)As.setValue(I,"_gl_DrawID",vn),he.render(Gt[vn]/_n,ve[vn])}else if(q.isInstancedMesh)he.renderInstances(ne,we,q.count);else if(et.isInstancedBufferGeometry){let Gt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,ve=Math.min(et.instanceCount,Gt);he.renderInstances(ne,we,ve)}else he.render(ne,we)};function qn(C,X,et){C.transparent===!0&&C.side===ze&&C.forceSinglePass===!1?(C.side=He,C.needsUpdate=!0,Aa(C,X,et),C.side=pi,C.needsUpdate=!0,Aa(C,X,et),C.side=ze):Aa(C,X,et)}this.compile=function(C,X,et=null){et===null&&(et=C),_=zt.get(et),_.init(X),A.push(_),et.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),C!==et&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights();let it=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let gt=q.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let Ft=gt[At];qn(Ft,et,q),it.add(Ft)}else qn(gt,et,q),it.add(gt)}),_=A.pop(),it},this.compileAsync=function(C,X,et=null){let it=this.compile(C,X,et);return new Promise(q=>{function gt(){if(it.forEach(function(At){W.get(At).currentProgram.isReady()&&it.delete(At)}),it.size===0){q(C);return}setTimeout(gt,10)}st.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Nn=null;function ip(C){Nn&&Nn(C)}function Kh(){ji.stop()}function jh(){ji.start()}let ji=new ud;ji.setAnimationLoop(ip),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(C){Nn=C,yt.setAnimationLoop(C),C===null?ji.stop():ji.start()},yt.addEventListener("sessionstart",Kh),yt.addEventListener("sessionend",jh),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(X),X=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,X,M),_=zt.get(C,A.length),_.init(X),A.push(_),Tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(Tt,zn,X.reversedDepth),ht=this.localClippingEnabled,J=Lt.init(this.clippingPlanes,ht),v=bt.get(C,b.length),v.init(),b.push(v),yt.enabled===!0&&yt.isPresenting===!0){let gt=w.xr.getDepthSensingMesh();gt!==null&&Yl(gt,X,-1/0,w.sortObjects)}Yl(C,X,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(rt,ct),Ct=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Ct&&ft.addToRenderList(v,C),this.info.render.frame++,J===!0&&Lt.beginShadows();let et=_.state.shadowsArray;ut.render(et,C,X),J===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=v.opaque,q=v.transmissive;if(_.setupLights(),X.isArrayCamera){let gt=X.cameras;if(q.length>0)for(let At=0,Ft=gt.length;At<Ft;At++){let Rt=gt[At];tu(it,q,C,Rt)}Ct&&ft.render(C);for(let At=0,Ft=gt.length;At<Ft;At++){let Rt=gt[At];Qh(v,C,Rt,Rt.viewport)}}else q.length>0&&tu(it,q,C,X),Ct&&ft.render(C),Qh(v,C,X);M!==null&&y===0&&(j.updateMultisampleRenderTarget(M),j.updateRenderTargetMipmap(M)),C.isScene===!0&&C.onAfterRender(w,C,X),O.resetDefaultState(),L=-1,F=null,A.pop(),A.length>0?(_=A[A.length-1],J===!0&&Lt.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,b.pop(),b.length>0?v=b[b.length-1]:v=null};function Yl(C,X,et,it){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){it&&Et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Tt);let At=at.update(C),Ft=C.material;Ft.visible&&v.push(C,At,Ft,et,Et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let At=at.update(C),Ft=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Et.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Et.copy(At.boundingSphere.center)),Et.applyMatrix4(C.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ft)){let Rt=At.groups;for(let Wt=0,Xt=Rt.length;Wt<Xt;Wt++){let kt=Rt[Wt],ne=Ft[kt.materialIndex];ne&&ne.visible&&v.push(C,At,ne,et,Et.z,kt)}}else Ft.visible&&v.push(C,At,Ft,et,Et.z,null)}}let gt=C.children;for(let At=0,Ft=gt.length;At<Ft;At++)Yl(gt[At],X,et,it)}function Qh(C,X,et,it){let{opaque:q,transmissive:gt,transparent:At}=C;_.setupLightsView(et),J===!0&&Lt.setGlobalState(w.clippingPlanes,et),it&&U.viewport(V.copy(it)),q.length>0&&Ta(q,X,et),gt.length>0&&Ta(gt,X,et),At.length>0&&Ta(At,X,et),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function tu(C,X,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[it.id]===void 0&&(_.state.transmissionRenderTarget[it.id]=new Rn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?gs:Gn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let gt=_.state.transmissionRenderTarget[it.id],At=it.viewport||V;gt.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);let Ft=w.getRenderTarget(),Rt=w.getActiveCubeFace(),Wt=w.getActiveMipmapLevel();w.setRenderTarget(gt),w.getClearColor(z),tt=w.getClearAlpha(),tt<1&&w.setClearColor(16777215,.5),w.clear(),Ct&&ft.render(et);let Xt=w.toneMapping;w.toneMapping=_i;let kt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),_.setupLightsView(it),J===!0&&Lt.setGlobalState(w.clippingPlanes,it),Ta(C,et,it),j.updateMultisampleRenderTarget(gt),j.updateRenderTargetMipmap(gt),st.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ce=0,we=X.length;ce<we;ce++){let Te=X[ce],{object:he,geometry:Gt,material:ve,group:re}=Te;if(ve.side===ze&&he.layers.test(it.layers)){let _n=ve.side;ve.side=He,ve.needsUpdate=!0,eu(he,et,it,Gt,ve,re),ve.side=_n,ve.needsUpdate=!0,ne=!0}}ne===!0&&(j.updateMultisampleRenderTarget(gt),j.updateRenderTargetMipmap(gt))}w.setRenderTarget(Ft,Rt,Wt),w.setClearColor(z,tt),kt!==void 0&&(it.viewport=kt),w.toneMapping=Xt}function Ta(C,X,et){let it=X.isScene===!0?X.overrideMaterial:null;for(let q=0,gt=C.length;q<gt;q++){let At=C[q],{object:Ft,geometry:Rt,group:Wt}=At,Xt=At.material;Xt.allowOverride===!0&&it!==null&&(Xt=it),Ft.layers.test(et.layers)&&eu(Ft,X,et,Rt,Xt,Wt)}}function eu(C,X,et,it,q,gt){C.onBeforeRender(w,X,et,it,q,gt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(w,X,et,it,C,gt),q.transparent===!0&&q.side===ze&&q.forceSinglePass===!1?(q.side=He,q.needsUpdate=!0,w.renderBufferDirect(et,X,it,q,C,gt),q.side=pi,q.needsUpdate=!0,w.renderBufferDirect(et,X,it,q,C,gt),q.side=ze):w.renderBufferDirect(et,X,it,q,C,gt),C.onAfterRender(w,X,et,it,q,gt)}function Aa(C,X,et){X.isScene!==!0&&(X=Vt);let it=W.get(C),q=_.state.lights,gt=_.state.shadowsArray,At=q.state.version,Ft=nt.getParameters(C,q.state,gt,X,et),Rt=nt.getProgramCacheKey(Ft),Wt=it.programs;it.environment=C.isMeshStandardMaterial?X.environment:null,it.fog=X.fog,it.envMap=(C.isMeshStandardMaterial?S:E).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Yt),Wt=new Map,it.programs=Wt);let Xt=Wt.get(Rt);if(Xt!==void 0){if(it.currentProgram===Xt&&it.lightsStateVersion===At)return iu(C,Ft),Xt}else Ft.uniforms=nt.getUniforms(C),C.onBeforeCompile(Ft,w),Xt=nt.acquireProgram(Ft,Rt),Wt.set(Rt,Xt),it.uniforms=Ft.uniforms;let kt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=Lt.uniform),iu(C,Ft),it.needsLights=ap(C),it.lightsStateVersion=At,it.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.directionalShadowMap.value=q.state.directionalShadowMap,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotShadowMap.value=q.state.spotShadowMap,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMap.value=q.state.pointShadowMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=Xt,it.uniformsList=null,Xt}function nu(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=lr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function iu(C,X){let et=W.get(C);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function sp(C,X,et,it,q){X.isScene!==!0&&(X=Vt),j.resetTextureUnits();let gt=X.fog,At=it.isMeshStandardMaterial?X.environment:null,Ft=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ls,Rt=(it.isMeshStandardMaterial?S:E).get(it.envMap||At),Wt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Xt=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),kt=!!et.morphAttributes.position,ne=!!et.morphAttributes.normal,ce=!!et.morphAttributes.color,we=_i;it.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(we=w.toneMapping);let Te=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,he=Te!==void 0?Te.length:0,Gt=W.get(it),ve=_.state.lights;if(J===!0&&(ht===!0||C!==F)){let tn=C===F&&it.id===L;Lt.setState(it,C,tn)}let re=!1;it.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ve.state.version||Gt.outputColorSpace!==Ft||q.isBatchedMesh&&Gt.batching===!1||!q.isBatchedMesh&&Gt.batching===!0||q.isBatchedMesh&&Gt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Gt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Gt.instancing===!1||!q.isInstancedMesh&&Gt.instancing===!0||q.isSkinnedMesh&&Gt.skinning===!1||!q.isSkinnedMesh&&Gt.skinning===!0||q.isInstancedMesh&&Gt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Gt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Gt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Gt.instancingMorph===!1&&q.morphTexture!==null||Gt.envMap!==Rt||it.fog===!0&&Gt.fog!==gt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Lt.numPlanes||Gt.numIntersection!==Lt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Xt||Gt.morphTargets!==kt||Gt.morphNormals!==ne||Gt.morphColors!==ce||Gt.toneMapping!==we||Gt.morphTargetsCount!==he)&&(re=!0):(re=!0,Gt.__version=it.version);let _n=Gt.currentProgram;re===!0&&(_n=Aa(it,X,q));let As=!1,vn=!1,_r=!1,ye=_n.getUniforms(),ln=Gt.uniforms;if(U.useProgram(_n.program)&&(As=!0,vn=!0,_r=!0),it.id!==L&&(L=it.id,vn=!0),As||F!==C){U.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",C.projectionMatrix),ye.setValue(I,"viewMatrix",C.matrixWorldInverse);let cn=ye.map.cameraPosition;cn!==void 0&&cn.setValue(I,mt.setFromMatrixPosition(C.matrixWorld)),N.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ye.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,vn=!0,_r=!0)}if(q.isSkinnedMesh){ye.setOptional(I,q,"bindMatrix"),ye.setOptional(I,q,"bindMatrixInverse");let tn=q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),ye.setValue(I,"boneTexture",tn.boneTexture,j))}q.isBatchedMesh&&(ye.setOptional(I,q,"batchingTexture"),ye.setValue(I,"batchingTexture",q._matricesTexture,j),ye.setOptional(I,q,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",q._indirectTexture,j),ye.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",q._colorsTexture,j));let En=et.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Dt.update(q,et,_n),(vn||Gt.receiveShadow!==q.receiveShadow)&&(Gt.receiveShadow=q.receiveShadow,ye.setValue(I,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(ln.envMap.value=Rt,ln.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&X.environment!==null&&(ln.envMapIntensity.value=X.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=g_()),vn&&(ye.setValue(I,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&rp(ln,_r),gt&&it.fog===!0&&Ut.refreshFogUniforms(ln,gt),Ut.refreshMaterialUniforms(ln,it,$,D,_.state.transmissionRenderTarget[C.id]),lr.upload(I,nu(Gt),ln,j)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(lr.upload(I,nu(Gt),ln,j),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ye.setValue(I,"center",q.center),ye.setValue(I,"modelViewMatrix",q.modelViewMatrix),ye.setValue(I,"normalMatrix",q.normalMatrix),ye.setValue(I,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let tn=it.uniformsGroups;for(let cn=0,Zl=tn.length;cn<Zl;cn++){let Qi=tn[cn];St.update(Qi,_n),St.bind(Qi,_n)}}return _n}function rp(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function ap(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(C,X,et){let it=W.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),W.get(C.texture).__webglTexture=X,W.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:et,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let et=W.get(C);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0};let op=I.createFramebuffer();this.setRenderTarget=function(C,X=0,et=0){M=C,R=X,y=et;let it=!0,q=null,gt=!1,At=!1;if(C){let Rt=W.get(C);if(Rt.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(I.FRAMEBUFFER,null),it=!1;else if(Rt.__webglFramebuffer===void 0)j.setupRenderTarget(C);else if(Rt.__hasExternalTextures)j.rebindTextures(C,W.get(C.texture).__webglTexture,W.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let kt=C.depthTexture;if(Rt.__boundDepthTexture!==kt){if(kt!==null&&W.has(kt)&&(C.width!==kt.image.width||C.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);let Xt=W.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?q=Xt[X][et]:q=Xt[X],gt=!0):C.samples>0&&j.useMultisampledRTT(C)===!1?q=W.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[et]:q=Xt,V.copy(C.viewport),H.copy(C.scissor),G=C.scissorTest}else V.copy(xt).multiplyScalar($).floor(),H.copy(wt).multiplyScalar($).floor(),G=Bt;if(et!==0&&(q=op),U.bindFramebuffer(I.FRAMEBUFFER,q)&&it&&U.drawBuffers(C,q),U.viewport(V),U.scissor(H),U.setScissorTest(G),gt){let Rt=W.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Rt.__webglTexture,et)}else if(At){let Rt=X;for(let Wt=0;Wt<C.textures.length;Wt++){let Xt=W.get(C.textures[Wt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,et,Rt)}}else if(C!==null&&et!==0){let Rt=W.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,et)}L=-1},this.readRenderTargetPixels=function(C,X,et,it,q,gt,At,Ft=0){if(!(C&&C.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=W.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt){U.bindFramebuffer(I.FRAMEBUFFER,Rt);try{let Wt=C.textures[Ft],Xt=Wt.format,kt=Wt.type;if(!N.textureFormatReadable(Xt)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(kt)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-it&&et>=0&&et<=C.height-q&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(X,et,it,q,qt.convert(Xt),qt.convert(kt),gt))}finally{let Wt=M!==null?W.get(M).__webglFramebuffer:null;U.bindFramebuffer(I.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,X,et,it,q,gt,At,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=W.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt)if(X>=0&&X<=C.width-it&&et>=0&&et<=C.height-q){U.bindFramebuffer(I.FRAMEBUFFER,Rt);let Wt=C.textures[Ft],Xt=Wt.format,kt=Wt.type;if(!N.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.bufferData(I.PIXEL_PACK_BUFFER,gt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(X,et,it,q,qt.convert(Xt),qt.convert(kt),0);let ce=M!==null?W.get(M).__webglFramebuffer:null;U.bindFramebuffer(I.FRAMEBUFFER,ce);let we=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nf(I,we,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gt),I.deleteBuffer(ne),I.deleteSync(we),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,et=0){let it=Math.pow(2,-et),q=Math.floor(C.image.width*it),gt=Math.floor(C.image.height*it),At=X!==null?X.x:0,Ft=X!==null?X.y:0;j.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,et,0,0,At,Ft,q,gt),U.unbindTexture()};let lp=I.createFramebuffer(),cp=I.createFramebuffer();this.copyTextureToTexture=function(C,X,et=null,it=null,q=0,gt=null){gt===null&&(q!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=q,q=0):gt=0);let At,Ft,Rt,Wt,Xt,kt,ne,ce,we,Te=C.isCompressedTexture?C.mipmaps[gt]:C.image;if(et!==null)At=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Rt=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,Xt=et.min.y,kt=et.isBox3?et.min.z:0;else{let En=Math.pow(2,-q);At=Math.floor(Te.width*En),Ft=Math.floor(Te.height*En),C.isDataArrayTexture?Rt=Te.depth:C.isData3DTexture?Rt=Math.floor(Te.depth*En):Rt=1,Wt=0,Xt=0,kt=0}it!==null?(ne=it.x,ce=it.y,we=it.z):(ne=0,ce=0,we=0);let he=qt.convert(X.format),Gt=qt.convert(X.type),ve;X.isData3DTexture?(j.setTexture3D(X,0),ve=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(j.setTexture2DArray(X,0),ve=I.TEXTURE_2D_ARRAY):(j.setTexture2D(X,0),ve=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let re=I.getParameter(I.UNPACK_ROW_LENGTH),_n=I.getParameter(I.UNPACK_IMAGE_HEIGHT),As=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),_r=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Te.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Te.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Wt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kt);let ye=C.isDataArrayTexture||C.isData3DTexture,ln=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let En=W.get(C),tn=W.get(X),cn=W.get(En.__renderTarget),Zl=W.get(tn.__renderTarget);U.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),U.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zl.__webglFramebuffer);for(let Qi=0;Qi<Rt;Qi++)ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(C).__webglTexture,q,kt+Qi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(X).__webglTexture,gt,we+Qi)),I.blitFramebuffer(Wt,Xt,At,Ft,ne,ce,At,Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);U.bindFramebuffer(I.READ_FRAMEBUFFER,null),U.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||W.has(C)){let En=W.get(C),tn=W.get(X);U.bindFramebuffer(I.READ_FRAMEBUFFER,lp),U.bindFramebuffer(I.DRAW_FRAMEBUFFER,cp);for(let cn=0;cn<Rt;cn++)ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,q,kt+cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,q),ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,gt,we+cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,gt),q!==0?I.blitFramebuffer(Wt,Xt,At,Ft,ne,ce,At,Ft,I.COLOR_BUFFER_BIT,I.NEAREST):ln?I.copyTexSubImage3D(ve,gt,ne,ce,we+cn,Wt,Xt,At,Ft):I.copyTexSubImage2D(ve,gt,ne,ce,Wt,Xt,At,Ft);U.bindFramebuffer(I.READ_FRAMEBUFFER,null),U.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(ve,gt,ne,ce,we,At,Ft,Rt,he,Gt,Te.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(ve,gt,ne,ce,we,At,Ft,Rt,he,Te.data):I.texSubImage3D(ve,gt,ne,ce,we,At,Ft,Rt,he,Gt,Te):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,gt,ne,ce,At,Ft,he,Gt,Te.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,gt,ne,ce,Te.width,Te.height,he,Te.data):I.texSubImage2D(I.TEXTURE_2D,gt,ne,ce,At,Ft,he,Gt,Te);I.pixelStorei(I.UNPACK_ROW_LENGTH,re),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_n),I.pixelStorei(I.UNPACK_SKIP_PIXELS,As),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_r),gt===0&&X.generateMipmaps&&I.generateMipmap(ve),U.unbindTexture()},this.initRenderTarget=function(C){W.get(C).__webglFramebuffer===void 0&&j.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?j.setTextureCube(C,0):C.isData3DTexture?j.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?j.setTexture2DArray(C,0):j.setTexture2D(C,0),U.unbindTexture()},this.resetState=function(){R=0,y=0,M=null,U.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var pa={};up(pa,{ball:()=>Dl,batch:()=>an,box:()=>Ke,cyl:()=>rn,group:()=>sn,mat:()=>Hn,mesh:()=>ei,ring:()=>Dn,shadow:()=>ur,sheet:()=>Ul,tex:()=>da});var fa=new k;function Ln(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fa.copy(t),fa[i]=0,fa.normalize();let c=.5*a/(a+o),h=1-fa.angleTo(n)/l;return Math.sign(fa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Pl=class n extends Jn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,g=new k,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/x)){case 0:g.set(1,0,0),f[v+0]=Ln(g,c,"z","y",r,i),f[v+1]=1-Ln(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[v+0]=1-Ln(g,c,"z","y",r,i),f[v+1]=1-Ln(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[v+0]=1-Ln(g,c,"x","z",r,t),f[v+1]=Ln(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[v+0]=1-Ln(g,c,"x","z",r,t),f[v+1]=1-Ln(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[v+0]=1-Ln(g,c,"x","y",r,t),f[v+1]=1-Ln(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[v+0]=Ln(g,c,"x","y",r,t),f[v+1]=1-Ln(g,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ll(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ce,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=xd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let x=xd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function xd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let g=h.getComponent(d,x);o.setComponent(d+u,x,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Sh=new Map;function Hn(n){return n?.isMaterial?n:(Sh.has(n)||Sh.set(n,new Be({color:n,roughness:.55})),Sh.get(n))}function sn(n,t=0,e=0,i=0){let s=new en;return s.position.set(t,e,i),n?.add(s),s}function ei(n,t,e,i,s,r){let a=new De(s,Hn(r));return a.position.set(t,e,i),a.castShadow=!a.material.transparent&&!a.material.isMeshBasicMaterial,a.receiveShadow=!0,n?.add(a),a}function Ke(n,t,e,i,s,r,a,o,l=.04){let c=l>0?new Pl(s,r,a,l>.055?3:1,l):new Jn(s,r,a);return ei(n,t,e,i,c,o)}function rn(n,t,e,i,s,r,a,o,l=32){return ei(n,t,e,i,new In(s,r,a,l),o)}function Dl(n,t,e,i,s,r,a,o){let l=ei(n,t,e,i,new Bi(1,20,12),o);return l.scale.set(s,r,a),l}function Dn(n,t,e,i,s,r,a){let o=ei(n,t,e,i,new Jr(s,r,10,72),a);return o.rotation.x=-Math.PI/2,o}function da(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new xi(i);return s.colorSpace=Pe,s.anisotropy=4,s}function Ul(n,t,e,i,s,r,a,o=!1,l=!0,c=!1){let h=l?Be:Le,u=ei(n,t,e,i,new Vn(s,r),new h({map:a,transparent:c,depthWrite:!c}));return u.castShadow=!1,o&&(u.rotation.x=-Math.PI/2),u}var __=da(128,128,n=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#241c1aff"),t.addColorStop(.54,"#38242ba0"),t.addColorStop(1,"#472d3000"),n.fillStyle=t,n.fillRect(0,0,128,128)});function ur(n,t,e,i,s,r,a=.45){let o=Ul(n,t,e+.002,i,s,r,__,!0,!1,!0);return o.material.opacity=a,o.renderOrder=-1,o}function an(n,t=[]){n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert(),i=new Map;function s(r){if(!(t.includes(r)||!r.visible)){if(r.isMesh&&!r.material.transparent&&!Array.isArray(r.material)&&!r.isInstancedMesh){let a=r.material.uuid+r.castShadow+r.receiveShadow;i.has(a)||i.set(a,[]),i.get(a).push(r)}for(let a of r.children)s(a)}}s(n);for(let r of i.values()){if(r.length<2)continue;let a=r.map(c=>(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(new ge().multiplyMatrices(e,c.matrixWorld)));if(!a.every(c=>Object.keys(c.attributes).sort().join()===Object.keys(a[0].attributes).sort().join()))continue;let o=Ll(a);if(!o)continue;let l=ei(n,0,0,0,o,r[0].material);l.castShadow=r[0].castShadow,l.receiveShadow=r[0].receiveShadow;for(let c of r)c.removeFromParent()}}var ni="#238f89",wh="#21495b",Xi="#fffae9",Nl="#9dbdc6",dr="#e2f5f3",Ah="#ffad45",ma=n=>Math.min(1,Math.max(0,n)),de=n=>(n=ma(n),n*n*(3-2*n)),fr=(n,t)=>(n.userData.action=t,n);function Th(n,t,e,i,s,r,a,o=wh,l=Xi){let c=da(384,128,(h,u,d)=>{h.fillStyle=l,h.fillRect(0,0,u,d),h.fillStyle=o,h.font="bold 83px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(a,u/2,d*.54,u-20)});return Ul(n,t,e,i,s,r,c,!1,!1)}function Eh(n){return new gi({color:"#cbf8ff",opacity:n,transparent:!0,depthWrite:!1,shininess:90})}function bi(n,t,e,i=Math.PI*2,s=0){let r=t.map(([a,o])=>new pt(a,o));return ei(n,0,0,0,new Oi(r,i<1?6:64,s,i),e)}var Fl=new Le({color:"#ffffff",transparent:!0,opacity:.59,depthWrite:!1}),v_=da(256,256,(n,t,e)=>{let i=n.createLinearGradient(24,0,181,e);for(let[s,r]of[[0,"#ecffff"],[.2,"#79929f"],[.31,"#faffff"],[.49,"#a4b6c6"],[.55,"#435764"],[.61,"#fff6da"],[.76,"#acbbc5"],[.9,"#f1fbff"],[1,"#586f80"]])i.addColorStop(s,r);n.fillStyle=i,n.fillRect(0,0,t,e)}),y_=new jr({matcap:v_,side:ze});function b_(n){let t=sn(n,0,1.728,0),e=[[.36,-.454],[.329,-.382],[.289,-.271],[.267,-.182],[.285,-.09],[.296,-.01],[.252,.043],[.128,.062],[0,.067]],i=new Oi(e.map(a=>new pt(...a)),48),s=i.attributes.position;for(let a=0;a<s.count;a++){let o=a%e.length,l=Math.floor(a/e.length)*Math.PI/24,c=Math.cos(15*l+o*.18)+.61*Math.sin(19*l-o*.24)+.47*Math.cos(8*l),h=e[o][0]*(1+c*(o===0?.093:.058)),u=e[o][1]+(o===0?.048:.012)*Math.sin(7*l+.48*o)+(o===8?0:c*.008+Math.sin(l*21+o*6.79)*.013);s.setXYZ(a,Math.sin(l)*h,u,Math.cos(l)*h)}let r=i.toNonIndexed();return r.computeVertexNormals(),ei(t,0,0,0,r,y_),t}function gd(n){let t=sn(n),e=b_(t),i=Eh(.23),s=[[0,.047],[.64,.047],[.706,.061],[.746,.102],[.75,.167],[.735,.215],[.253,1.119],[.218,1.22],[.218,1.65],[.249,1.67],[.252,1.72],[.196,1.72],[.196,1.59]];bi(t,s,i),Dn(t,0,1.706,0,.226,.027,dr),Dn(t,0,.09,0,.714,.023,Nl);for(let[c,h]of[[-.81,.123],[-.62,.039],[1.01,.073]])bi(t,s.slice(4,9),Fl,h,c).scale.setScalar(1.012);for(let c=0;c<6;c++){let h=.32+.107*c;bi(t,[[.81-.53*h,h],[.801-.53*h,h+.019]],Xi,c%2?.24:.49,.22)}let r=new Be({side:ze,roughness:.25}),a=new k(0,1,.95);r.onBeforeCompile=c=>{c.uniforms.level={value:a},c.vertexShader=`varying vec2 localXY;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localXY=position.xy;`),c.fragmentShader=`uniform vec3 level; varying vec2 localXY;
`+c.fragmentShader.replace("#include <clipping_planes_fragment>","if(dot(localXY,level.xy)>level.z)discard;").replace("#include <opaque_fragment>",`if(!gl_FrontFacing)outgoingLight=diffuse*.95+vec3(.145);
#include <opaque_fragment>`)};let o=bi(t,[[0,.095],[.634,.095],[.691,.127],[.699,.178],[.216,1.106],[.175,1.2],[.175,1.686]],r);o.castShadow=!1;let l=Dn(t,0,.91,0,.3,.019,Xi);return{g:t,cover(c){e.visible=c>0,e.position.y=1.728+.37*(1-c),e.scale.set(1+.31*(1-c),.24+.76*c,1+.31*(1-c)),e.rotation.y=(1-c)*.7},fill(c,h,u=0){r.color.set(c),o.visible=h>.01;let d=.095+.86*h,f=.71-.415*h,x=Math.sin(u),g=Math.cos(u),m=de((Math.abs(u)-.15)/1.89),p=d*(1-m)+(-.48+h*.5)*m;a.set(x,g,p),l.visible=o.visible&&Math.abs(u)<.038,l.position.y=d,l.scale.set(f/.3,.58,f/.3)}}}function _d(n,t,e,i){rn(n,0,e,0,t,t,.166,i,48),rn(n,0,e+.086,0,t*.91,t,.027,i,48),Dn(n,0,e-.068,0,t,.014,i);for(let s=0;s<32;s++){let r=sn(n);r.rotation.y=s*Math.PI/16,Ke(r,0,e+.008,t,.018,.108,.011,i,0)}}function M_({hood:n,sash:t,props:e,plate:i}){let s=sn(n,0,.186,.052);s.scale.set(.447,.451,.376);let r=sn(s,1.12,.09,-.19);for(let f=0;f<2;f++)Ke(r,0,.07+f*1.25,-f*.36,3.53,.14,1.04,ni),Ke(r,0,.09+f*1.25,.514-f*.36,3.47,.055,.038,"#9ddcd0");for(let f of[-1.745,1.745])Ke(r,f,.696,-.32,.091,1.37,1.04,ni);let a=[2,4,0,3,1,5].map((f,x)=>{let g=fr(sn(r,(x%3-1)*1.16,0,0),"ingredient-"+f),m=br[f],p=f%2===0?"#d9eeed":"#c57c47";bi(g,[[0,0],[.362,0],[.421,.028],[.448,.091],[.448,.726],[.421,.779],[.312,.855],[.27,.89],[.27,.99]],p),rn(g,0,.445,0,.458,.458,.482,Xi,48);for(let v of[.246,.652])rn(g,0,v,0,.462,.462,.043,m,48);return _d(g,.343,1.019,m),Th(g,0,.451,.463,.774,.29,Pa[f]),bi(g,[[.451,.72],[.418,.789],[.3,.87]],Fl,.15,-.86),ur(g,0,0,0,1.19,1.18),an(g),{j:g,index:f,x:g.position.x,row:x<3?1:0}}),o=sn(s,0,.1,.704),l=Array.from({length:5},(f,x)=>{let g=sn(o,(x-2)*1.16,0,0);ur(g,0,0,0,1.5,1.48),rn(g,0,.16,0,.55,.55,.26,Eh(.36));for(let v of[.04,.254,.29])Dn(g,0,v,0,.545,.013,dr);for(let v of[-1.07,.82])bi(g,[[.554,.056],[.554,.275]],Fl,.092,v);Dn(g,0,.056,0,.498,.014,Nl),rn(g,0,.065,0,.51,.51,.05,Nl);let m=rn(g,0,.13,0,.516,.516,.12,new Be),p=Ke(g,0,.15,.55,.29,.069,.036,ni);return{d:g,gel:m,sensor:p}}),c=gd(s),h=rn(s,0,0,0,.035,.048,1,ni),u=ur(s,-1.64,.09,.29,2.56,2.42),d=Dl(s,0,0,0,.101,.142,.101,Xi);return an(s,[r,o,c.g,h,d]),{g:s,pose(f,x,g){e.visible=i.g.visible=!1,t.position.y=.356*de(f.arrival);let{step:m,n:p,theme:v,event:_,arg:b,filled:A,inspect:w}=f,T=["cool","done","pour"].includes(m),R=yr[v],y=_==="ingredient",M=_==="pour"?de(x/.36)*(1-de((x-.66)/.34)):0,L=m==="cool"&&Number.isInteger(w);r.visible=!T,o.visible=T,u.visible=!T,c.g.visible=!["cool","done"].includes(m)||M>.01;let F=T?1-(p-(_==="pour"?1-de((x-.26)*2):0))*.2:m==="mix"||y?(p-(y?1-de((x-.46)*3):0))/3:1,V=Number.isInteger(b)?(b-2)*1.16:0,H=M*(V<0?1:-1)*2.04;c.fill(R,F,H),c.cover(m==="ready"?y?de((x-.58)/.42):1:m==="steam"?1:0),fr(c.g,m?m==="ready"||m==="steam"?"steam":null:"learn"),c.g.rotation.z=0,c.g.scale.setScalar(T?.79:1.27),c.g.position.set(-1.64,.11,.29),d.visible=!1;for(let{j:tt,index:P,row:D,x:$}of a){let rt=y&&b===P,ct=rt?de(x/.35)*(1-de((x-.57)/.43)):0;if(tt.rotation.z=ct*.48,tt.position.y=.15+D*1.25+ct*(.52-D*.22),tt.position.z=-D*.36+ct*1.44,tt.position.x=(P===b&&_==="wrong"?.07*Math.sin(6*Math.PI*x):0)+$,fr(tt,m==="mix"?"ingredient-"+P:m?null:"learn"),rt){d.visible=x>.26&&x<.69,d.material=Hn(br[P]);let xt=de((x-.26)/.43);d.position.set((1-xt)*(tt.position.x+.65)-1.64*xt,(tt.position.y+1)*(1-xt)+2.18*xt+Math.sin(xt*Math.PI)*.74,1.21-.9*xt)}}if(h.visible=!1,!T)return;let G=V*M,z=1.49-.55*M+.34*Math.sin(M*Math.PI);c.g.rotation.z=H,c.g.position.set(G+Math.sin(H)*1.335,z-Math.cos(H)*1.335,-.66+1.364*M),M>.955&&(h.visible=!0,h.material=Hn(R),h.position.set(G,(z+.16)/2,.704),h.scale.y=z-.16),l.forEach(({d:tt,gel:P,sensor:D},$)=>{let rt=m==="done"||A&1<<$,ct=_==="pour"&&b===$?de((x-.28)*2.3):1;P.visible=!!rt,P.material.color.set(R),P.scale.set(Math.sqrt(ct),ct,Math.sqrt(ct)),D.visible=m==="cool",D.material=Hn(g<($+1)/6?Ah:ni),D.visible&&P.material.color.lerp(Hn(Xi).color,.22*(1-g)),tt.position.y=L&&$===w?.85*de(x):m==="done"?.265*$*de(x):0,tt.position.x=($-2)*1.16*(m==="done"?1-de(x):1),tt.rotation.x=L&&$===w?.48*de(x):0,fr(tt,m==="done"?"back":m==="cool"?"inspect-"+$:rt?null:"pour-"+$)})}}}function S_({ice:n,hinge:t}){let e=sn(n,0,.784,.282);e.scale.setScalar(.386),Ke(e,0,2.71,-1.74,3.62,5.43,.14,"#487888");for(let s=0;s<3;s++){let r=.23+s*1.87;Ke(e,0,r,-.52,3.52,.14,1.92,"#cde7e6"),Ke(e,0,r,.42,3.56,.132,.146,ni);for(let a of[-1.62,1.62])Ke(e,a,r+.01,.48,.12,.081,.057,dr);if(s<2)for(let a=0;a<4;a++)Dn(e,(a-1.5)*.844,r+.072,0,.324,.031,wh)}for(let s=0;s<3;s++){let r=(s-1)*1.11;Ke(e,r,4.48,-.531,1.05,.777,1.62,["#9fcfd3","#9cdcc7","#e2c18a"][s],.065),Ke(e,r,4.846,-.531,1.065,.126,1.646,Xi),Ke(e,r,4.49,.295,.536,.106,.087,ni)}Th(e,0,5.19,.073,1.27,.385,"\u221280\xB0C","#8cffe7",wh);let i=Ae.map(({hex:s,name:r},a)=>{let o=(a%4-1.5)*.844,l=sn(e,o,0,0),c=sn(l);bi(c,[[0,.031],[.146,.037],[.235,.122],[.253,.255],[.253,1.076],[.232,1.136],[.239,1.201]],Eh(.46)),rn(c,0,.441,0,.223,.215,.502,s),Dl(c,0,.191,0,.214,.144,.214,s),bi(c,[[.256,.225],[.256,1.09]],Fl,.18,-.89),rn(c,0,.79,0,.263,.263,.491,Xi),rn(c,0,.987,0,.267,.267,.046,s),Th(c,0,.777,.27,.51,.239,r);for(let u=0;u<3;u++)Ke(c,.135,.301+u*.091,.222,.085,.017,.019,dr,0);rn(c,0,1.132,0,.265,.265,.075,Nl),_d(c,.314,1.267,s),Dn(c,0,1.365,0,.193,.013,dr);let h=Dn(l,0,.061,0,.353,.04,Ah);return an(c),{v:l,halo:h,x:o}});return an(e,i.map(s=>s.v)),{g:e,pose(s,r){t.rotation.y=2.055*de((s.arrival-.23)/.77),i.forEach(({v:a,halo:o,x:l},c)=>{let h=s.selected===c,u=s.inks&1<<c,d=s.event==="take"&&s.arg===c,f=d?de(r/.78):0,x=h&&!u?de(s.event==="tube"?r*1.68:s.arrival):0;a.visible=!u||d&&r<1,o.visible=h&&!u,a.position.set(l*(1-f*.68),(c<4?2.154:.302)+x*.172+f*.74-Math.pow(r,4)*f*1.65,.083+x*.86+f*3.87),a.rotation.z=-x*.078-f*.25,a.scale.setScalar(1+.08*x+.29*f),fr(a,h?"take":"tube-"+c)})}}}function w_({pot:n,pivot:t,wheel:e,lights:i}){let s=sn(n),r=gd(s);r.g.scale.setScalar(.512);let a=sn(s,1.266,0,-.347);rn(a,0,.018,0,.464,.464,.033,ni,64),Dn(a,0,.038,0,.435,.015,dr),ur(a,0,.04,0,1.14,1.14);let o=Ke(s,0,1.21,-.148,1.48,2.42,1.883,new Le({visible:!1}),0);return o.castShadow=!1,{g:s,pose(l,c,h){let u=l.step==="steam",d=l.step==="ready",f=l.step==="pour",x=u?1-de((h-.52)*5.43):de(f?c*1.68:l.arrival);t.rotation.x=-x*1.462,e.rotation.y=u?de((h-.71)*4)*Math.PI:0,r.g.visible=d||f||u,a.visible=r.g.visible;let g=u?ma(h/.52):f?1-de((c-.28)/.72):0,m=de(g/.35),p=de((g-.29)/.38),v=de((g-.64)/.36);r.g.position.set(1.266*(1-p),.017+1.709*m-1.329*v,-.347*(1-p)),r.g.rotation.z=.061*Math.sin(p*Math.PI),r.cover(1),r.fill(yr[l.theme],1),i.forEach((_,b)=>{_.material=Hn(f||u&&h*5>b?Ah:ni)}),fr(s,d?"start":u?null:"hood")}}}function vd(n){let{props:t,sash:e,plate:i,hinge:s,pivot:r,wheel:a,lights:o,side:l,cart:c,lamp:h}=n,u={hood:M_(n),steam:w_(n),cold:S_(n)},d=new ps,f,x,g,m,p;function v(){s.rotation.y=r.rotation.x=a.rotation.y=e.position.y=0,t.visible=i.g.visible=h.visible=l.visible=c.visible=!0;for(let _ of o)_.material=Hn(ni);for(let _ of Object.values(u))_.g.visible=!1}return{update(_){f=u[_.place],g=performance.now(),_.place!==x?.place&&(v(),p=g,l.visible=_.place!=="cold",c.visible=_.place!=="steam",h.visible=_.place!=="hood"),f.g.visible=!0,m=matchMedia("(prefers-reduced-motion:reduce)").matches,x=_},clear(){v(),x=null},frame(_,b){let A=b>=_,w=A?_:_*(b<=530?.54:.63),T=Math.min(76,b*.13),R=A?b*.515:b,[y,M,L,F,V,H,G]={hood:["pour","cool","done"].includes(x.step)?[-2.45,2.032,-1.071,.061,.345,4.15,2.59]:[-2.45,2.396,-1.18,.108,.208,4.53,3.06],steam:[4.75,2.475,-1.01,-.335,.675,3.55,3.45],cold:[-5.19,1.66,-.716,-.145,.151,2.658,3.72]}[x.place],z=Math.max(H/w,G/(R-T)),tt=(_-w)*z*.5,P=(T+R-b)*z*.5;return[y+Math.cos(F)*tt-Math.sin(F)*Math.sin(V)*P,M+Math.cos(V)*P,L-Math.sin(F)*tt-Math.cos(F)*Math.sin(V)*P,F,V,_*z,0]},pose(){let _=performance.now(),b=x.event==="pour"?970:x.event==="take"?562:x.step==="ready"||x.place==="steam"?1080:720,A=m?1:ma((_-g)/b);x.arrival=m?1:ma((_-p)/895);let w=x.step==="steam"?2400:3e3,T=x.until?ma(1-(x.until-Date.now())/w):0;return f.pose(x,A,m&&x.until?1:T),!m&&(A<1||x.arrival<1||T>0&&T<1)},pick(_,b,A){d.setFromCamera({x:b*2-1,y:1-A*2},_);for(let w of d.intersectObject(f.g,!0)){let T,R=!0;for(let y=w.object;y;y=y.parent)y.visible||(R=!1),T=T||y.userData.action;if(R&&T)return"lab-"+T}}}}var xa=Math.PI*2,si=(n=0,t=0,e=0)=>new k(n,t,e),ii=(n,t,e)=>si(Math.sin(n)*t,e,Math.cos(n)*t);function yd(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function T_(){let n=document.createElement("canvas");n.width=1792,n.height=n.width/2;let t=n.getContext("2d"),e=yd(728);t.scale(n.width/1e3,n.height/500),t.lineCap="round";function i(m,p,...v){let _=t.createLinearGradient(0,m,0,p);return v.forEach((b,A)=>_.addColorStop(A/(v.length-1),b)),_}function s(m,p,v,_,b,A=0){t.fillStyle=b,t.beginPath(),t.ellipse(m,p,v,_,A,0,xa),t.fill()}function r(m,...p){t.fillStyle=m,t.beginPath();for(let v=0;v<p.length;v+=2)t.lineTo(p[v],p[v+1]);t.closePath(),t.fill()}function a(m,p,v,_,b,A,w,T){t.strokeStyle=m,t.lineWidth=p,t.beginPath(),t.moveTo(v,_),t.quadraticCurveTo(b,A,w,T),t.stroke()}t.fillStyle=i(0,286,"#66bfef","#9bdbf7","#ccedfa","#fff4da"),t.fillRect(0,0,1e3,500);for(let m=0;m<22;m++){let p=e()*1100-50,v=e()*180;a("#fffefa42",.6+e()*4,p,v,p+50,v-8,p+95,v-16)}function o(m,p,v){t.save(),t.translate(m,p),t.scale(v,v),s(0,-4,176,14,"#ecf9fd");let _=i(-116,-1,"#fffefa","#fffefa","#f4fbff","#d9f0fc"),b=[[-132,-12,23],[-108,-23,30],[-84,-34,30],[-57,-45,40],[-25,-65,55],[13,-55,41],[50,-38,38],[89,-24,30],[114,-15,27],[144,-6,18]];for(let[A,w,T]of b){s(A,w,T,T,"#fffff7");for(let R=0;R<7;R++){let y=e()*Math.PI,M=T*(.09+e()*.15);s(A+Math.cos(y)*T*.97,w-Math.sin(y)*T*.96,M,M*.82,"#fffefa")}}for(let[A,w,T]of b)s(A+5,w+7,T*.94,T*.9,_);for(let A=0;A<14;A++){let w=e()*205-108,T=e()*20-37;s(w,T,14+e()*17,3+e()*14,A%3?"#fbfdff":"#ebf7ff")}for(let A=0;A<19;A++)s(e()*392-196,e()*19-4,8+e()*38,e()*2.5+.6,"#f3fdffdd",-.02);t.restore()}o(482,146,.34),o(705,176,.88),o(955,152,1.38),o(237,177,1.1),o(-25,186,.76);for(let[m,p,v]of[[429,84,1],[451,69,.66],[473,88,.51]])a("#5686a9",1.4*v,m-10*v,p-3*v,m-4*v,p-4*v,m,p),a("#5686a9",1.4*v,m,p,m+3*v,p-6*v,m+8*v,p-7*v);function l(m,p,v,_,b,A,w){let T=y=>m+p*(Math.sin(y*v+_)+.42*Math.sin(y*.05+_)+.15*Math.sin(y*.14)),R=[-4,500];for(let y=-4;y<1006;y+=3)R.push(y,T(y)+e()*2);r(i(m-p,m+p*2,b,A),...R,1005,500);for(let y=0;y<42;y++){let M=e()*1020;r(w,M,T(M)+3,M-18-e()*44,T(M)+30,M-13,T(M)+16,M-4,T(M)+14)}}l(199,18,.021,1.8,"#a1cee4","#d9edf3","#f5faff33"),l(224,21,.016,5.4,"#7bb9c9","#c2e6dd","#d6ffef35"),l(259,25,.015,2.4,"#61a99d","#b2d8ad","#d4f69b44"),t.fillStyle=i(270,385,"#b6e7ed","#7cbec8","#82babc"),t.fillRect(0,270,1e3,230);for(let m=0;m<120;m++)s(e()*1e3,270+e()*80,e()*26,.3+e(),"#fffde289");function c(m,p,v,_){s(m,p,v,v*.81,_[0]);for(let b=0;b<3;b++)for(let A=0;A<12;A++){let w=v*(.16+e()*.24),T=e()*xa,R=(.35+e()*.58)*v;s(m+Math.cos(T)*R-v*b*.08,p+Math.sin(T)*R*.73-v*b*.15,w,w*.85,_[b])}for(let b=0;b<20;b++)s(m+v*(e()*2-1.12),p+v*(e()*1.2-.9),v*.1,v*.048,_[3],e()*2-1)}let h=["#599e87","#7ab98a","#9acc81","#d7ed99"],u=["#277d68","#4a9e5f","#84c953","#d0e967"];function d(m,p,v,_){let b=["#cf8569","#e79466","#67899e","#6fa9ac","#bb8067"][Math.floor(e()*5)],A=v*.34;t.fillStyle=e()>.5?"#fff7e6":"#ffebc3",t.fillRect(m,p,v,_),r("#d1bca5",m+v,p,m+v+A,p,m+v+A,p+_,m+v,p+_),r("#ffecc8",m,p,m+v*.46,p-v*.34,m+v,p),r(b,m-3,p+1,m+v*.46,p-v*.34,m+v+A*.05,p,m+v+A+4,p,m+v*.46+A,p-v*.34-2,m+v*.46,p-v*.34-2,m-4,p),r(b,m+v*.46,p-v*.34,m+v*.46+A,p-v*.34,m+v+A+4,p+2,m+v-1,p+2),a("#fff9d5",1.5,m-4,p,m+v*.23,p-.18*v,m+v*.46,p-v*.34-2);for(let w=0;w<3;w++){let T=m+v*(.14+w*.27);t.fillStyle="#87b5be",t.fillRect(T,p+_*.16,v*.13,_*.24),t.fillRect(T,p+_*.61,v*.13,_*.24),t.fillStyle="#d5f4ed",t.fillRect(T,p+_*.16,v*.13,2)}}for(let m=0;m<34;m++){let p=m*32-20,v=273+Math.sin(p*.025)*11+24*e();d(p,v,17+e()*25,53),m%3!==0&&c(p+8,v+25,16+e()*10,h)}for(let m=0;m<18;m++)c(m*64-20,351+e()*15,40+e()*29,h);for(let m=0;m<12;m++)d(m*99-21,344+e()*53,79+e()*25,121);for(let m=0;m<17;m++)c(m*63-11,448+e()*42,36+e()*54,u);for(let m=0;m<14;m++){let p=m%2===0;c(p?e()*150:1e3-e()*126,200+e()*170,32+e()*44,u)}function f(m,p,v,_,b){let A=m+_*Math.cos(v),w=p+_*Math.sin(v);if(a(b>1?"#547c62":"#93ac59",b*b*.75,m,p,(m+A)/2-8,(p+w)/2+11,A,w),b>1)for(let T=-1;T<=1;T++)f(A,w,v+T*.6+e()*.45-.25,_*(.55+e()*.21),b-1);if(b<3)for(let T=0;T<9;T++){let R=.15+T*.1,y=v+(T%2?-1:1)*(.42+e()*.69),M=m+(A-m)*R-15*R*(1-R),L=p+(w-p)*R+21*R*(1-R),F=8+e()*11,V=["#71b84f","#9bd656","#c0e55c","#83c754","#60aa60"][Math.floor(e()*5)];s(M+Math.cos(y)*F*.82,L+Math.sin(y)*F*.82,F,F*.45,V,y),a("#ffe9838f",1,M,L,M+Math.cos(y)*F*.56,L+Math.sin(y)*F*.56,M+Math.cos(y)*F*1.3,L+Math.sin(y)*F*1.3)}}f(-22,-40,.86,116,4),f(1065,48,2.91,111,4),f(1067,-37,2.39,118,4);let x=t.createRadialGradient(183,55,2,183,55,404);x.addColorStop(0,"#fffad949"),x.addColorStop(1,"#fffdd900"),t.fillStyle=x,t.fillRect(0,0,1e3,500);let g=new xi(n);return g.colorSpace=Pe,g.anisotropy=4,g}function A_(n,t){let e=[],i=yd(574+n),s=si(0,1,0);function r(v,_){if(_!=null){let b=new Ht(_),A=v.attributes.position.count,w=new Float32Array(A*3);for(let T=0;T<A;T++)b.toArray(w,3*T);v.setAttribute("color",new Ge(w,3))}v.deleteAttribute("uv"),e.push(v.index?v.toNonIndexed():v)}function a(v,..._){let b=[];for(let A=0;A<_.length;A+=2)b.push(new pt(_[A],_[A+1]));r(new Oi(b,32),v)}function o(v,_,b,A,w,T){let R=new Bi(1,8,5).scale(_,b,A);T&&R.applyQuaternion(T),r(R.translate(v.x,v.y,v.z),w)}function l(v,_,b,A=6068561){let w=v.clone().lerp(_,.5),T=_.clone().sub(v),R=new In(b*.8,b,T.length(),6,1,!0);R.applyQuaternion(new dn().setFromUnitVectors(s,T.normalize())),r(R.translate(w.x,w.y,w.z),A)}let c=[16773080,15700052,6077362][n],h=[4565918,16767621,16773074][n],u=[.235,.312,.226][n],d=[.383,.393,.34][n],f=u*[.75,.63,.72][n];a(h,0,0,f,0,f+.008,.008,f+.008,.04,f,.046),a(c,f,.038,f+.02,.048,u-.027,d*.56,u-.018,d-.068),a(h,u-.018,d-.069,u-.017,d-.042),a(c,u-.017,d-.043,u-.004,d-.039,u+.002,d-.028,u,d-.009,u-.011,d,u-.028,d,u-.039,d-.012,u-.041,d-.06),a(7555386,u-.039,d-.045,u-.11,d-.033,0,d-.027);for(let v=0;v<15;v++){let _=v*xa/15,b=n===0?u-.03:u-.028,A=ii(_,b,d*.59),w=new dn().setFromAxisAngle(s,_);o(A,.013,v%2?.011:.018,.007,h,w)}for(let v=0;v<16;v++){let _=.06+i()*(u-.115),b=.009+i()*.014;o(ii(v*2.4,_,d-.037),b,b*.68,b*.93,v%2?10513227:13935213)}let x=d-.034;function g(v,_,b,A,w,T,R,y,M=!1){let L=[],F=[],V=[],H=ii(_+Math.PI/2,1,0),G=ii(_,1,0),z=i()*.055-.027,tt=i()*.6-.3,P=M?[-1,-.64,-.09,0,.09,.64,1]:[-1,0,1],D=P.length,$=M?10:6;for(let ct=0;ct<=$;ct++){let xt=ct/$,wt=Math.sin(Math.PI*xt),Bt=T*(.018+Math.pow(wt,.71)*(1.09-.24*xt)),Q=v.clone().addScaledVector(G,b*xt).addScaledVector(H,z*wt);Q.y+=A*xt+w*wt;let J=new Ht(R).lerp(new Ht(y),Math.pow(xt,.73));for(let ht=0;ht<D;ht++){let Tt=P[ht],mt=Math.abs(Tt),Et=Q.clone().addScaledVector(H,Bt*Tt);Et.y+=Bt*(.24*mt*mt+tt*Tt),Et.addScaledVector(G,mt*Bt*.32),L.push(Et.x,Et.y,Et.z);let Vt=J.clone();if(M&&Tt===0?Vt.lerp(new Ht(16576149),.72):Vt.multiplyScalar((1-.28*mt)*(M&&ct%2===0?1.1:1)),F.push(Vt.r,Vt.g,Vt.b),ct&&ht){let Ct=ct*D+ht;V.push(Ct-D-1,Ct-D,Ct,Ct-D-1,Ct,Ct-1)}}}let rt=new Ce;rt.setAttribute("position",new ie(L,3)),rt.setAttribute("color",new ie(F,3)),rt.setIndex(V),rt.computeVertexNormals(),r(rt)}if(n===0)for(let v=0;v<11;v++){let _=v*2.4+.26,b=v<5?0:v<9?1:2,A=ii(_,[.104,.077,.035][b],x+[.19,.28,.34][b]+i()*.04),w=ii(_,.035,x-.015),T=ii(_,.04,(A.y+w.y)/2);l(w,T,.012),l(T,A,.01),g(A,_,[.3,.25,.14][b],[.01,.15,.271][b],.099,[.125,.114,.092][b],v%2?1665360:3181397,b===0?7189318:b===1?8963141:11196751,!0)}else if(n===1){for(let _=0;_<4;_++){let b=[11,9,7,5][_];for(let A=0;A<b;A++){let w=A*xa/b+_*.65,T=ii(w,[.423,.329,.225,.108][_],x+[.12,.23,.31,.364][_]+i()*.029),R=si(0,x+_*.032,0),y=T.clone().sub(R),M=new Bi(1,9,7),L=M.attributes.position,F=[];for(let H=0;H<L.count;H++){let G=L.getY(H),z=(G+1)*.5,tt=.109-.008*_;L.setXYZ(H,L.getX(H)*tt*(.94+.23*G),G*y.length()*.5,L.getZ(H)*tt*.58-.033*(1-G*G));let P=new Ht(2653035).lerp(new Ht(_<2?7652257:11523445),z);P.lerp(new Ht(16751984),Math.pow(z,10)),F.push(P.r,P.g,P.b)}let V=R.clone().lerp(T,.5);M.setAttribute("color",new ie(F,3)),M.computeVertexNormals(),M.rotateX(Math.atan2(Math.hypot(y.x,y.z),y.y)).rotateY(w).translate(V.x,V.y,V.z),r(M)}}let v=si(.095,.78,-.073);l(si(.03,.49,0),v,.012,8299607);for(let _=0;_<5;_++){let b=ii(_*2.4,.064,.956-_*.025).add(si(.12,0,-.061));l(v,b,.007,9090387),o(b,.036,.047,.035,_%2?16751954:15887696)}}else{for(let _=0;_<17;_++){let b=_*2.4,A=_%3;g(ii(b,.036,x),b,.299-A*.068,.11+A*.119,.09,.074,_%2?2853975:5085754,_%2?7060042:11332183)}let v=[[-.246,.746,.013,-.39,.52],[.236,.671,.1,.4,.46],[.157,.85,-.138,.8,.65],[-.021,.679,.227,-.16,.71],[-.095,.895,-.069,.03,.46]];for(let[_,[b,A,w,T,R]]of v.entries()){let y=si(b*.1,x,w*.1),M=si(b*.64,A*.72,w*.66),L=si(b,A,w);l(y,M,.012),l(M,L,.01),g(M,T+1.2,.147,.052,.039,.052,3642174,9486392);let F=new dn().setFromEuler(new Ye(-R,T,0,"YXZ")),V=(G,z,tt)=>si(G,z,tt).applyQuaternion(F).add(L),H=_===1||_===4;for(let G=0;G<9;G++){let z=G*xa/9,tt=i()*.18+.94,P=F.clone().multiply(new dn().setFromEuler(new Ye(.16,0,-z,"ZXY")));o(V(Math.sin(z)*.078,Math.cos(z)*.078,0),.029,.056*tt,.017,H?16762153:16776421,P)}o(V(0,0,.018),.048,.048,.031,H?13591841:16757282,F),o(V(-.012,.011,.041),.025,.021,.011,H?15173153:16764726,F)}}let m=new De(Ll(e),t);m.castShadow=m.receiveShadow=!0;let p=new en;return p.add(m),p}function bd(n){let t=new Be({vertexColors:!0,side:ze,roughness:.58}),e=[];return{view:T_(),plant(i=0){return e[i]||(e[i]=A_(i,t)),e[i].clone()}}}function Md(n){let{box:t,cyl:e,ball:i,group:s}=n,r=new en,a=new en,o=new en;r.name="clean-bench",a.name="incubator",o.name="microscope";let l="#fffdf4",c="#f5f4e9",h="#d1dfd9",u="#61b8ae",d="#398e90",f="#2d4b59",x="#193443",g="#a6ded2",m="#ffad46",p="#ffcc61",v="#ef7862",_="#75b9eb",b="#b1c6ce",A="#d9e6e5",w="#76939c",T=(N,U)=>new gi({color:N,opacity:U,transparent:!0,side:ze,depthWrite:!1,specular:"#e8fbff",shininess:75}),R=T("#b5ecee",.16),y=T("#99dadf",.138),M=new Le({color:"#f4ffff",transparent:!0,opacity:.25,side:ze,depthWrite:!1}),L=new Le({color:"#fcffff"}),F=new Le({color:"#8bffbd"});function V(N,U,Z,W,j,E){let S=new De(U,Z);return S.position.set(W,j,E),S.castShadow=!Z.transparent&&U.type!=="PlaneGeometry",S.receiveShadow=U.type!=="PlaneGeometry",N.add(S),S}function H(N,U,Z,W=!1,j=!1){let E=document.createElement("canvas");E.width=N,E.height=U;let S=E.getContext("2d");Z(S,N,U);let B=new xi(E);B.colorSpace=Pe,B.anisotropy=4;let K=j?Le:Kr;return new K({map:B,transparent:W,depthWrite:!W})}function G(N,U,Z,W,j,E,S,B="front"){let K=V(N,new Vn(j,E),S,U,Z,W);return B==="top"&&(K.rotation.x=-Math.PI/2),B==="right"&&(K.rotation.y=Math.PI/2),B==="left"&&(K.rotation.y=-Math.PI/2),K}function z(N,U,Z,W,j,E){N.beginPath(),N.ellipse(U,Z,W,j,0,0,Math.PI*2),N.fillStyle=E,N.fill()}function tt(N,U,Z,W,j,E,S){N.beginPath(),N.strokeStyle=S,N.lineCap="round",N.lineWidth=E,N.moveTo(U,Z),N.lineTo(W,j),N.stroke()}let P=H(480,140,N=>{z(N,66,70,59,59,d),z(N,66,70,49,49,l),z(N,50,60,20,20,u),z(N,84,82,15,15,m),z(N,48,94,9,9,d),z(N,89,49,7,7,d),N.fillStyle=f,N.font="900 108px Arial, sans-serif",N.fillText("AGAR",147,111)},!0),D=H(960,288,N=>{for(let U=0;U<10;U++)for(let Z=0;Z<6;Z++){let W=Z*160+14,j=U*28+15;tt(N,W,j+6,W+132,j+6,15,"#f1faf8"),tt(N,W,j,W+132,j,15,"#53737c")}},!0),$=H(1024,320,(N,U,Z)=>{let W=N.createLinearGradient(0,0,0,Z);W.addColorStop(0,"#a4bdc0"),W.addColorStop(.55,"#dfedeb"),W.addColorStop(1,"#bad1d4"),N.fillStyle=W,N.fillRect(0,0,U,Z);for(let j=10;j<Z;j+=20)for(let E=10;E<U;E+=20)z(N,E,j+3,5,5,"#f5fffc"),z(N,E,j,5,5,"#75969b")}),rt=H(960,60,N=>{for(let U=0;U<48;U++){let Z=10+U*20;tt(N,Z+2,14,Z+2,50,10,l),tt(N,Z,10,Z,46,10,f)}},!0);function ct(N){return H(480,180,(U,Z,W)=>{let j=U.createLinearGradient(0,0,Z,W);j.addColorStop(0,"#183546"),j.addColorStop(1,"#205363"),U.fillStyle=j,U.fillRect(0,0,Z,W);let E="#abffdd";for(let[S,B,K,at]of[[44,36,104,36],[44,144,104,144],[36,48,36,84],[36,96,36,132],[112,48,112,84],[112,96,112,132],[158,38,158,142],[234,38,234,142],[168,43,224,137]])tt(U,S,B,K,at,18,E);if(tt(U,274,30,274,150,3,"#558591"),N==="air"){U.translate(380,90);for(let S=0;S<4;S++)U.rotate(Math.PI/2),U.beginPath(),U.moveTo(0,0),U.bezierCurveTo(18,-64,46,-75,60,-44),U.bezierCurveTo(64,-6,31,-25,0,0),U.fillStyle=E,U.fill();z(U,0,0,20,20,f),z(U,0,0,12,12,E)}else{for(let S=0;S<3;S++){let B=326+S*48;U.beginPath(),U.moveTo(B,124),U.bezierCurveTo(B+27,97,B-22,73,B+6,40),U.strokeStyle="#ffce76",U.lineWidth=15,U.stroke()}tt(U,314,150,440,150,9,E)}},!1,!0)}function xt(N,U,Z,W,j,E,S){t(N,U,Z,W,j,E,.044,f,.022),G(N,U,Z,W+.023,j*.88,E*.82,ct(S))}function wt(N,U,Z,W,j,E,S){let B=e(N,U,Z,W,j,j,E,S,32);return B.rotation.x=Math.PI/2,B}function Bt(N,U,Z,W,j,E){wt(N,U,Z,W,j,.025,w),wt(N,U,Z,W+.016,j*.81,.028,E)}function Q(N,U,Z){for(let W of[-U,U])for(let j of[-Z,Z])e(N,W,.042,j,.092,.082,.084,f),e(N,W,.065,j,.1,.1,.039,h)}function J(N,U,Z,W,j,E){if(N===a){let S=s(N,U,Z+E.length*j*.36,W);S.rotation.x=Math.PI,N=S,U=Z=W=0}E.forEach((S,B)=>{let K=Z+B*j*.36;e(N,U,K+j*.045,W,j*.97,j*.94,j*.09,A),e(N,U,K+j*.155,W,j*.955,j*.95,j*.17,S),V(N,new In(j,j,j*.28,32,1,!0),R,U,K+j*.166,W),e(N,U,K+j*.254,W,j*1.02,j*1.02,j*.048,l),e(N,U,K+j*.3,W,j,j,j*.046,R)})}Q(r,1.32,.51),t(r,0,.138,0,3.15,.154,1.46,c,.048),t(r,0,.202,0,3.01,.036,1.365,A,.013),t(r,0,.116,.727,2.99,.042,.012,u,.005),G(r,0,.221,.577,2.565,.118,rt,"top"),t(r,0,1.116,-.65,3.132,1.89,.154,c,.05),t(r,0,.927,-.566,2.936,1.378,.07,h,.025),t(r,0,.935,-.515,2.703,.923,.055,w,.025),t(r,0,.94,-.484,2.66,.885,.032,A,.014),G(r,0,.94,-.467,2.57,.8,$),t(r,0,.331,-.506,2.827,.182,.073,b,.021),G(r,0,.332,-.468,2.736,.118,rt);for(let N of[-1,1]){let U=1.502*N;t(r,U,1.014,-.394,.14,1.694,.549,c,.035),t(r,U,.954,.257,.045,1.414,.813,R,.015),t(r,U,.273,.255,.13,.122,.901,c,.026),t(r,U,.977,.659,.107,1.541,.107,h,.025),t(r,U,.989,.702,.073,1.461,.033,c,.012),t(r,U,.534,.719,.035,.251,.012,u,.006),t(r,U,1.337,.72,.032,.084,.012,d,.005),t(r,N*1.417,.919,-.441,.037,1.364,.077,b,.016);for(let Z of[.416,1.49])wt(r,U,Z,.717,.019,.009,w)}t(r,0,1.858,0,3.15,.468,1.455,l,.079),t(r,0,2.083,-.1,2.791,.074,.868,h,.033),G(r,0,2.121,-.112,2.578,.669,D,"top"),t(r,0,1.683,.713,3.083,.099,.054,u,.024),t(r,0,1.624,.325,2.85,.056,.292,d,.023),t(r,0,1.591,.325,2.71,.033,.22,L,.014),G(r,-1.033,1.911,.729,.731,.211,P),xt(r,.391,1.912,.733,.617,.249,"air"),Bt(r,.902,1.91,.734,.081,u),Bt(r,1.166,1.91,.734,.09,m),wt(r,1.378,1.91,.732,.023,.013,F);let ht=s(r),Tt=s(r);t(ht,0,1.439,.571,2.921,.392,.024,R,.01),t(ht,0,1.235,.572,2.929,.067,.088,A,.02),t(ht,0,1.237,.631,.689,.093,.084,d,.035),t(ht,0,1.247,.671,.538,.026,.017,g,.007);for(let N of[-1.19,.72]){let U=t(ht,N,1.439,.588,.099,.379,.004,M,.001);U.rotation.z=-.46}function mt(N,U,Z,W,j,E){let S=s(Tt,N,.22,U);e(S,0,W*.326,0,Z,Z,.63*W,j),e(S,0,W*.05,0,Z,Z*.88,.1*W,j),e(S,0,W*.711,0,.53*Z,Z,.15*W,j),e(S,0,W*.815,0,.49*Z,.49*Z,.09*W,A),e(S,0,W*.362,0,Z*1.016,Z*1.016,.292*W,l),e(S,0,W*.471,0,Z*1.02,Z*1.02,.04*W,E),t(S,0,W*.357,Z*1.016,Z*.94,W*.028,.01,w,.004),t(S,0,W*.297,Z*1.016,Z*.69,W*.022,.01,h,.004),e(S,0,W*.924,0,.615*Z,.635*Z,.149*W,E),e(S,0,W*.87,0,.671*Z,.671*Z,.04*W,E),e(S,0,W*.995,0,.57*Z,.615*Z,.024*W,E)}mt(-1.188,-.162,.174,.83,"#da9855",_),mt(-.819,-.204,.147,.658,"#f2d792",v),mt(-1.247,.222,.117,.441,"#d3e8e7",u),J(Tt,-.878,.22,.268,.205,["#f2bb70","#fed98f","#ffe5a8"]);let Et=s(Tt,1.015,.22,.109);for(let N of[-.336,.336])t(Et,N,.157,0,.062,.308,.476,d,.018);t(Et,0,.033,0,.752,.061,.51,u,.026),t(Et,0,.229,0,.748,.066,.506,g,.022);for(let N=0;N<8;N++){let U=(N%4-1.5)*.154,Z=N<4?-.124:.111,W=N<4?.612:.445,j=[v,m,u,_,_,u,p,v][N];e(Et,U,.264,Z,.069,.069,.015,d,16),e(Et,U,W*.54,Z,.056,.051,W*.83,R,16);let E=W*(N%2===0?.68:.58);e(Et,U,.063+E/2,Z,.045,.042,E,j,16),e(Et,U,W*.872,Z,.056,.056,.013,b,16),e(Et,U,W*.91,Z,.059,.059,.048,l,16),e(Et,U,W,Z,.068,.07,.089,j,16),e(Et,U,W-.029,Z,.074,.074,.019,j,16)}Q(a,.77,.55),t(a,0,1.11,-.677,1.924,1.936,.196,c,.044),t(a,0,.174,-.052,1.938,.237,1.446,c,.049),t(a,0,2.13,-.052,1.94,.46,1.446,l,.066);for(let N of[-1,1])t(a,N*.88,1.092,-.051,.17,1.73,1.434,c,.029),t(a,N*.788,1.095,-.036,.039,1.666,1.179,b,.015),t(a,N*.751,1.083,-.371,.031,1.488,.059,w,.014),t(a,N*.751,1.083,.381,.031,1.488,.059,w,.014),t(a,N*.963,.596,-.239,.012,.548,.808,h,.003),G(a,N*.97,.596,-.237,.729,.464,D,N>0?"right":"left");t(a,0,1.09,-.567,1.586,1.667,.082,w,.03),t(a,0,1.13,-.526,1.422,1.486,.068,b,.031),t(a,0,.304,-.024,1.57,.061,1.19,A,.02),t(a,0,1.876,.028,1.535,.072,1.094,A,.025),t(a,0,1.835,.252,1.279,.023,.103,L,.01);for(let N of[1.174,1.653,.666])G(a,0,N,-.49,1.23,.231,D);for(let N of[.417,.94,1.453]){for(let U of[-1,1])t(a,U*.698,N-.054,.027,.136,.082,1.047,w,.018);for(let U=-8;U<=8;U++)t(a,U*.083,N-.016,.038,.041,.032,.966,A,.012);t(a,0,N-.041,.516,1.476,.082,.076,b,.021),t(a,0,N-.027,.555,1.402,.017,.008,l,.004),t(a,0,N-.031,-.437,1.469,.059,.058,b,.017)}J(a,-.371,.417,.207,.259,["#f8cc85","#f4b977"]),J(a,.353,.417,.191,.264,["#9bd7c1"]),J(a,-.28,1.453,.113,.27,["#8fcfdc","#a2dcd2"]),J(a,.318,1.453,.161,.232,["#ed9d83","#ffc892"]),G(a,-.537,2.14,.673,.558,.163,P),xt(a,.177,2.14,.679,.578,.244,"box"),Bt(a,.608,2.14,.682,.091,m),wt(a,.808,2.137,.679,.028,.011,F),G(a,0,.166,.673,1.606,.094,rt),t(a,0,1.94,.661,1.842,.053,.041,u,.02);let Vt=s(a,.905,1.094,.688);Vt.name="incubator-door";function Ct(N,U,Z,W,j,E,S,B,K,at){let nt=(zt,Lt,ut,ft)=>{let Dt=Lt*.5,Pt=ut*.5,_t=new zt;return _t.moveTo(-Dt+ft,-Pt),_t.lineTo(Dt-ft,-Pt),_t.quadraticCurveTo(Dt,-Pt,Dt,-Pt+ft),_t.lineTo(Dt,Pt-ft),_t.quadraticCurveTo(Dt,Pt,Dt-ft,Pt),_t.lineTo(-Dt+ft,Pt),_t.quadraticCurveTo(-Dt,Pt,-Dt,Pt-ft),_t.lineTo(-Dt,-Pt+ft),_t.quadraticCurveTo(-Dt,-Pt,-Dt+ft,-Pt),_t},Ut=nt(us,j,E,S);Ut.holes.push(nt(hs,j-B*2,E-B*2,S*.8));let bt=new tr(Ut,{depth:K,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:6});return V(N,bt,new Be({color:at,roughness:.46}),U,Z,W)}Ct(a,0,1.094,.634,1.854,1.628,.077,.112,.032,f),Ct(Vt,-.905,0,-.01,1.847,1.599,.085,.143,.061,u),Ct(Vt,-.905,0,.043,1.589,1.348,.076,.061,.013,d),Ct(Vt,-.905,0,.036,1.483,1.245,.061,.031,.009,A),t(Vt,-.905,0,.016,1.495,1.261,.021,y,.008);let lt=H(512,416,(N,U,Z)=>{N.fillStyle="rgba(255,255,255,.145)";for(let[j,E]of[[110,95],[222,18],[440,55]])N.beginPath(),N.moveTo(j,0),N.lineTo(j+E,0),N.lineTo(j+E-248,Z),N.lineTo(j-248,Z),N.closePath(),N.fill();let W=N.createLinearGradient(0,0,0,Z);W.addColorStop(0,"rgba(200,245,252,.2)"),W.addColorStop(.45,"rgba(148,215,225,.01)"),W.addColorStop(1,"rgba(15,72,91,.24)"),N.fillStyle=W,N.fillRect(0,0,U,Z)},!0,!0);G(Vt,-.905,0,.035,1.428,1.179,lt);for(let N of[-.535,.535])e(a,.91,1.094+N,.683,.054,.054,.2,b),e(a,.91,1.094+N+.042,.683,.057,.057,.109,A);for(let N of[-.259,.259])t(Vt,-1.751,N,.083,.111,.113,.096,f,.025);t(Vt,-1.751,0,.149,.126,.649,.124,l,.048),t(Vt,-1.751,.002,.209,.059,.43,.011,h,.005),t(Vt,-.905,-.725,.055,.436,.041,.017,g,.008),t(o,0,.076,0,.664,.109,.796,l,.048),t(o,0,.023,0,.61,.044,.734,f,.021),t(o,0,.124,-.115,.51,.089,.498,c,.04);let I=new us;I.moveTo(.402,.09),I.bezierCurveTo(.473,.31,.454,.658,.263,.739),I.bezierCurveTo(.207,.768,.135,.778,-.055,.781),I.lineTo(-.088,.657),I.bezierCurveTo(.134,.649,.241,.608,.254,.419),I.bezierCurveTo(.264,.268,.158,.206,.124,.107),I.closePath();let Y=new tr(I,{depth:.144,bevelSize:.031,bevelThickness:.031,bevelSegments:4,curveSegments:14});V(o,Y,new Be({color:u,roughness:.44}),-.072,0,0).rotation.y=Math.PI/2,e(o,0,.148,.111,.131,.146,.054,d),e(o,0,.183,.111,.096,.111,.029,A),e(o,0,.201,.111,.082,.082,.016,L),e(o,0,.29,.111,.077,.062,.091,b),e(o,0,.317,.111,.101,.101,.026,f),t(o,0,.365,.051,.622,.061,.469,x,.019),t(o,0,.402,.107,.306,.014,.107,"#92dfdf",.005),e(o,0,.414,.108,.031,.03,.012,v);for(let N of[-1,1]){t(o,N*.182,.406,.047,.032,.018,.193,b,.008),t(o,N*.146,.413,.136,.086,.022,.026,A,.009);let U=s(o,N*.126,.304,-.268);U.rotation.z=-N*Math.PI/2,e(U,0,.016,0,.147,.147,.054,h),e(U,0,.062,0,.123,.123,.087,f),e(U,0,.114,0,.088,.088,.035,b),e(U,0,.146,0,.072,.072,.061,d),e(U,0,.18,0,.035,.035,.016,g)}t(o,0,.735,.085,.361,.168,.319,l,.062),e(o,0,.655,.093,.131,.169,.061,b),e(o,0,.619,.093,.165,.16,.041,f);for(let N of[-1,0,1]){let U=s(o,N*.098,.612,.094);U.rotation.z=N*.483,e(U,0,-.046,0,.048,.048,.091,A),e(U,0,-.094,0,.045,.043,.024,[v,_,m][N+1]),e(U,0,-.117,0,.042,.03,.026,b),e(U,0,-.139,0,.026,.025,.02,x)}let st=s(o,0,.785,.067);st.rotation.x=.654,t(st,0,.042,0,.384,.14,.204,c,.057);for(let N of[-1,1]){let U=N*.106;e(st,U,.151,0,.073,.089,.147,b),e(st,U,.205,0,.073,.074,.066,f),e(st,U,.237,0,.077,.077,.02,u),e(st,U,.282,0,.076,.068,.073,x),e(st,U,.319,0,.09,.09,.038,f),e(st,U,.339,0,.063,.063,.008,x),i(st,U,.345,0,.047,.011,.047,"#417383"),i(st,U-.016,.354,.007,.015,.004,.008,A)}return G(o,0,.737,.246,.202,.059,P),t(o,.23,.122,.25,.078,.033,.109,m,.015),{hood:r,sash:ht,props:Tt,incubator:a,microscope:o,door:Vt}}var{group:ae,mesh:Ol,box:Ot,cyl:te,ring:mn,ball:ga,tex:Ms,sheet:qi,shadow:ri}=pa,Re="#fff8e7",Bl="#76beb6",fe="#275563",Wn="#aec6ca",$i="#ffa344",E_="#e4ad70",xn="#339e94",_e=Math.PI;function C_(){let n=Ms(1024,512,(t,e,i)=>{t.fillStyle="#efbd83",t.fillRect(0,0,e,i);for(let s=0;s<820;s++){let r=s*131%521,a=s*419%1251-260;t.strokeStyle=s%2?"#ad601714":"#fffad524",t.lineWidth=s%6*.38,t.beginPath(),t.moveTo(a,r),t.quadraticCurveTo(a+150,r+s%19-9,a+380,r+s%7),t.stroke()}});return new Be({map:n,roughness:.62})}function Ch(n,t,e,i,s){return Ms(n*72,t*72,(a,o,l)=>{a.fillStyle=i,a.fillRect(0,0,o,l),a.scale(72/96,72/96);for(let c=0;c<n;c++)for(let h=0;h<t;h++){a.fillStyle=e[(c*29+h*37+c*h)%e.length],a.beginPath();let u=96*c+s,d=96*h+s,f=96-2*s;a.roundRect?a.roundRect(u,d,f,f,3):a.rect(u,d,f,f),a.fill()}})}function Rh(n,t,e,i,s,r){let a=s*1.15,o=ae(n,t,e,i);Ot(o,0,.57,0,a,1.13,1.56,"#4f817e"),Ot(o,0,1.19,0,a+.13,.16,1.83,Re,.047),Ot(o,0,1.08,.79,a,.065,.06,"#d4e3ce");for(let l=0;l<s;l++){let c=(l+.5)*1.15-a/2;for(let[h,u]of[[.46,.65],[.897,.198]])Ot(o,c,h,.8,1.125,u,.11,r,.026),Ot(o,c,h+u/2-.09,.865,.41,.05,.09,"#346863",.022),Ot(o,c,h+u/2-.08,.91,.46,.055,.08,"#c3d9d4",.018)}return o}function R_(n,t,e,i,s,r,a){let o=ae(n,t,e,i);Ot(o,0,0,0,s,r,.064,E_,.014),Ot(o,0,0,.035,s-.08,r-.08,.01,Re,0);let l=Ms(384,480,(c,h,u)=>{c.fillStyle="#fff6e5",c.fillRect(0,0,h,u),c.fillStyle="#264951",c.font="bold 30px Avenir, sans-serif",c.fillText("AGAR    ART",34,60),c.fillStyle="#eda049",c.fillRect(34,82,316,4);let d=document.createElement("canvas");d.width=d.height=360,bn(d.getContext("2d"),a.dots,1,a.theme),c.drawImage(d,11,89);for(let f=0;f<6;f++)c.fillStyle=Ae[f].hex,c.beginPath(),c.arc(52+f*55,454,10,0,_e*2),c.fill()});return qi(o,0,0,.045,s-.115,r-.115,l),o}function I_(n,t,e,i){let s=ae(n,t,e,i);te(s,0,0,0,.41,.41,.11,xn,64).rotation.x=_e/2,te(s,0,0,.06,.375,.375,.026,Re,64).rotation.x=_e/2;for(let r=0;r<12;r++){let a=r*_e/6;Ot(s,.313*Math.sin(a),.313*Math.cos(a),.082,.025,r%3?.042:.076,.01,fe).rotation.z=-a}for(let[r,a,o]of[[-.97,.18,fe],[.93,.25,fe],[2.84,.285,"#ff6448"]])Ot(s,a/2*Math.sin(r),a/2*Math.cos(r),.095,o===fe?.028:.013,a,.014,o).rotation.z=-r;ga(s,0,0,.104,.043,.043,.022,$i)}function Ph(n,t,e,i,s,r,a=0){let o=ae(n,t,e,i);o.scale.setScalar(s);let l=a%2?"#b46c34":"#d2ece3";ri(o,0,0,0,.47,.47),te(o,0,.17,0,.135,.135,.3,l),te(o,0,.02,0,.132,.121,.04,l),te(o,0,.338,0,.081,.136,.06,l),te(o,0,.382,0,.074,.074,.06,l),te(o,0,.444,0,.092,.092,.09,r);for(let c=0;c<14;c++)te(o,.089*Math.sin(c*.449),.443,.089*Math.cos(c*.449),.006,.006,.072,r,6);te(o,0,.175,0,.137,.137,.175,Re),te(o,0,.24,0,.139,.139,.03,r);for(let c=0;c<3;c++)Ot(o,-.01,.188-c*.024,.138,.12-c%2*.03,.009,.003,fe,0);return o}function Sd(n,t,e,i){let s=ae(n,t,0,e);ri(s,0,0,0,1.45,1.3,.45);for(let r=0;r<5;r++){let a=r*_e*.4,o=ae(s);o.rotation.y=a,Ot(o,0,.16,.23,.069,.075,.44,Wn).rotation.x=.16,ga(o,0,.076,.429,.052,.076,.077,fe)}te(s,0,.42,0,.054,.053,.56,Wn),te(s,0,.24,0,.098,.098,.19,fe),te(s,0,.69,0,.31,.26,.06,fe),te(s,0,.78,0,.41,.41,.13,i,64),mn(s,0,.828,0,.371,.045,i),te(s,0,.841,0,.375,.375,.06,i,64),mn(s,0,.75,0,.393,.02,Re)}function wd(n,t,e,i){let s=ae(n,t,e,i);ri(s,0,0,0,1.8,.9),Ot(s,0,.039,0,1.15,.075,.56,Re),Ot(s,0,.094,0,1.08,.042,.5,"#d5ece5");for(let r=0;r<6;r++){let a=r%3,o=r>=3?1:0;Ph(s,(a-1)*.328,.115,o*.24-.12,o?.76:1,Ae[[0,3,4,6,2,7][r]].hex,1)}}function P_(n,t,e,i){let s=ae(n,t,e,i);ri(s,0,0,0,.9,.85),te(s,0,.044,0,.236,.265,.089,xn),te(s,0,.094,0,.219,.246,.046,Bl),te(s,0,.178,0,.066,.066,.16,xn);let r=ae(s,0,.22,0);for(let[o,l]of[[.38,.68],[-1.1,.87]]){let c=ae(r);c.rotation.z=o;for(let h of[-.04,.04])Ot(c,0,l/2,h,.046,l,.032,Re);r=ae(r,-Math.sin(o)*l,Math.cos(o)*l,0),te(r,0,0,0,.073,.073,.16,xn).rotation.x=_e/2,ga(r,0,0,.08,.044,.044,.026,$i)}let a=ae(r,.06,-.089,.01);return a.rotation.z=.56,a.rotation.x=-.32,te(a,0,-.093,0,.106,.288,.258,$i),mn(a,0,-.22,0,.275,.02,"#ffba53"),te(a,0,-.222,0,.26,.26,.009,new Le({color:"#fff1ad"})),ga(a,0,-.202,0,.113,.092,.113,new Le({color:"#ffffec"})),s}function L_(n,t,e,i){let s=ae(n,t,e,i);s.rotation.y=-.31,ri(s,0,0,0,1.65,2),Ot(s,0,.045,0,.933,.07,1.22,"#c37941",.024),Ot(s,0,.084,0,.86,.019,1.143,Re,.01);let r=Ms(400,540,(o,l,c)=>{o.fillStyle="#fffcec",o.fillRect(0,0,l,c),o.fillStyle="#2d5963",o.font="800 36px Avenir,sans-serif",o.fillText("Sketchbook",30,80);for(let h=0;h<8;h++)o.fillStyle=Ae[h].hex,o.beginPath(),o.arc(44+h*44,132,16,0,2*_e),o.fill();o.lineWidth=3,o.strokeStyle="#acd6ca";for(let h=0;h<11;h++)o.beginPath(),o.moveTo(32,190+h*30),o.lineTo(h<6?154:342,190+h*30),o.stroke();for(let h=0;h<7;h++)o.fillStyle="#fe936b",o.beginPath(),o.ellipse(252+50*Math.sin(h*.9),270+50*Math.cos(h*.9),18,34,-h*.9,0,_e*2),o.fill();o.fillStyle="#ffcb51",o.beginPath(),o.arc(252,270,29,0,_e*2),o.fill()});qi(s,0,.096,0,.85,1.13,r,!0),Ot(s,0,.115,-.551,.39,.051,.126,Wn);let a=ae(s,.36,.14,.19);a.rotation.y=-.33,te(a,0,0,0,.031,.031,.91,xn).rotation.x=_e/2,te(a,0,0,.49,.03,0,.072,fe).rotation.x=-_e/2,te(a,0,0,-.31,.039,.039,.26,Bl).rotation.x=_e/2}function Ih(n,t,e,i,s,r){let a=ae(n,t,e,i);a.scale.setScalar(s),ri(a,0,0,0,2.5,2.48,.6),te(a,0,.044,0,1,1,.055,"#b8d4d2",80);let o=["#ffc769","#215472","#88decc"][r.theme],l=te(a,0,.105,0,.974,.974,.08,o,80),c=Ms(s>.6?768:384,s>.6?768:384,d=>bn(d,r.dots,1,r.theme,!1)),h=Ol(a,0,.15,0,new Vr(.958,96),new Le({map:c,transparent:!0}));h.rotation.x=-_e/2,h.renderOrder=1,mn(a,0,.057,0,1,.021,Re),mn(a,0,.2,0,.99,.021,"#ebffff"),mn(a,0,.135,0,.978,.015,"#bee3df"),te(a,0,.129,0,1.006,1.006,.16,new Be({color:"#dcffff",transparent:!0,opacity:.13,roughness:.14,depthWrite:!1}),80);let u=Ol(a,0,.126,0,new In(1.01,1.01,.13,80,1,!0),new gi({color:"#f2ffff",transparent:!0,opacity:.21,shininess:60,depthWrite:!1}));return u.renderOrder=2,{g:a,map:c,base:l}}function D_(n){let t=(f,x,g,m,p)=>{Ot(f,0,x,g,.87,.39,.07,fe,.035),qi(f,0,x,g+.037,.78,.29,Ms(336,128,v=>{v.fillStyle="#163649",v.fillRect(0,0,336,128),v.fillStyle=p,v.font="bold 82px monospace",v.textAlign="center",v.fillText(m,168,94)}),!1,!1)},e=ae(n,-5.45,0,-1.38);e.rotation.y=0,ri(e,0,0,0,2.35,2.19),Ot(e,0,.335,0,1.62,.61,1.37,"#deeff1",.065),Ot(e,0,1.85,-.598,1.62,2.55,.2,"#93c5ce",.055);for(let f of[-1,1]){Ot(e,f*.76,1.86,0,.117,2.55,1.39,"#deeff1",.036),Ot(e,f*.731,1.86,.699,.084,2.4,.043,fe,.012);for(let x of[1.08,2.38])Ot(e,.757,x,.77,.135,.25,.17,Wn)}for(let f of[.633,3.052])Ot(e,0,f,0,1.61,.16,1.39,"#deeff1",.035),Ot(e,0,f,.694,1.54,.061,.054,fe,.012);let i=ae(e,.77,0,.78),s=ae(i,-.77,0,-.78);Ot(s,0,1.86,.699,1.483,2.34,.1,fe,.049),Ot(s,0,1.86,.638,1.369,2.224,.079,"#e7f6f4",.041);for(let f of[1.12,1.86,2.58])Ot(s,0,f,.567,1.3,.091,.16,"#9ecbd5",.024),Ot(s,0,f+.069,.494,1.27,.088,.049,"#f2ffff",.018);Ot(s,0,1.87,.77,1.49,2.39,.14,"#b4e2ef",.06),Ot(s,0,1.86,.838,1.29,2.18,.025,"#d9f4f4"),t(s,2.72,.87,"\u221280\xB0C","#7ef7fe");for(let f of[1.51,2])Ot(s,-.56,f,.91,.14,.12,.19,fe);Ot(s,-.56,1.75,1,.11,.62,.12,xn);for(let f=0;f<6;f++)Ot(e,0,.21+f*.056,.709,1.24,.027,.025,fe,.008);let r=ae(s,.08,1.77,.86);for(let f=0;f<6;f++){let x=ae(r);x.rotation.z=_e*f/3,Ot(x,0,.157,0,.035,.35,.026,"#4c98ba");for(let g of[-1,1])Ot(x,.047*g,.236,0,.03,.143,.029,"#4c98ba").rotation.z=-g*.77}let a=ae(n,4.45,1.27,-1.02);a.rotation.y=-.22,ri(a,0,0,0,2.15,1.91),Ot(a,0,.17,0,1.46,.32,1.36,fe,.075);let o=(f,x,g,m)=>Ol(a,0,f,0,new In(x,x,g,80,1,!0),m);o(.83,.714,1.15,Wn),o(.85,.72,.96,"#f4f5eb");let l=new Be({color:"#74909a",side:He,roughness:.33,metalness:.26});o(.887,.611,1.058,l),te(a,0,.358,0,.613,.613,.069,fe,80),te(a,0,.393,0,.566,.566,.052,Wn,80);for(let f=0;f<3;f++){let x=8+f*6;for(let g=0;g<x;g++){let m=Math.PI*2*g/x,p=.142+.156*f;te(a,Math.sin(m)*p,.419,Math.cos(m)*p,.033,.033,.003,fe,12)}}for(let f of[.34,1.35])mn(a,0,f,0,.707,.044,xn);for(let f of[.47,.79,1.193])mn(a,0,f,0,.604,.013,Wn);Ol(a,0,1.406,0,new Zr(.606,.714,80),fe).rotation.x=-_e/2,mn(a,0,1.414,0,.618,.019,Wn),mn(a,0,1.411,0,.704,.012,Re);for(let f of[-.31,.31])Ot(a,f,1.377,-.682,.153,.226,.189,fe),te(a,f,1.46,-.69,.075,.075,.245,Wn).rotation.z=_e/2;let c=ae(a,0,1.437,-.69),h=ae(c,0,-1.437,.69);mn(h,0,1.48,0,.707,.044,xn),te(h,0,1.373,0,.59,.59,.039,"#dce2dc",64),mn(h,0,1.354,0,.53,.022,Wn),te(h,0,1.445,0,.746,.746,.117,fe,64),ga(h,0,1.513,0,.72,.161,.72,"#d5e5e8");for(let f=0;f<6;f++){let x=ae(a);x.rotation.y=_e*f/3,Ot(x,0,1.45,.728,.108,.322,.113,fe),Ot(x,0,1.6,.67,.148,.09,.24,$i)}te(h,0,1.727,0,.062,.062,.192,fe);let u=ae(h);mn(u,0,1.821,0,.31,.042,"#ef7243");for(let f=0;f<3;f++)Ot(u,0,1.815,0,.62,.039,.05,fe).rotation.y=f*_e/3;t(a,.864,.746,"STEAM","#ffcd78"),Ot(a,0,.53,.721,.63,.12,.058,fe);let d=Array.from({length:5},(f,x)=>Ot(a,(x-2)*.114,.53,.758,.084,.049,.024,xn,.009));for(let f of[-1,1]){let x=ae(a);x.rotation.y=f*1.48;for(let g of[-.15,.15])Ot(x,g,1.11,.738,.072,.091,.2,fe);Ot(x,0,1.11,.834,.423,.104,.086,xn)}return an(c,[u]),an(i),{ice:e,hinge:i,pot:a,pivot:c,wheel:u,lights:d}}function Td(n){let t=ae(n),e=C_(),{view:i,plant:s}=bd(pa),r=(y,M,L,F,V=0,H=t)=>{let G=s(V);return H.add(G),G.position.set(y,M,L),G.scale.setScalar(F),ri(H,y,M,L,.79*F,.75*F),G},a=Ch(12,12,["#b4d3c9","#cde2d6","#bcdacb","#dbe7d5"],"#97c1bd",1);a.wrapS=a.wrapT=Gs,a.repeat.set(3,4),qi(t,0,0,17.35,36,48,a,!0);let o=Ch(26,23,["#d3ebe5","#d9eee6","#cfe8e5","#e1f0e7"],"#b0d4d0",1.1);qi(t,0,6.5,-2.57,13.54,13,o);for(let y of[-1,1]){let M=ae(t,6.75*y,0,-2.56);M.rotation.y=y*.285;let L=qi(M,0,6.5,5,10,13,Ch(17,23,["#b1d4d1","#c7dfd8","#b5dad9","#c4ded6"],"#96bfb9",1));L.rotation.y=-y*_e/2,Ot(M,0,.13,5,.13,.26,10,xn,.016),Ot(M,0,3.66,5,.09,.09,10,Re,.016),Ot(M,0,6.5,0,.13,13,.12,Re)}let l=ae(t,-3.17,4.51,-2.5);l.scale.x=.885,l.scale.y=1.15,l.position.y+=.29,qi(l,0,0,0,7.8,3.89,i,!1,!1);for(let y=-2;y<=2;y++)Ot(l,y*1.922,0,.058,.109,3.95,.117,Re,.012),Ot(l,y*1.922+.047,0,.122,.023,3.95,.02,"#ded8bb",0);for(let y of[-1.93,.85,1.92])Ot(l,0,y,.082,7.84,.112,.124,Re,.012);Ot(l,0,-1.94,.12,8.02,.14,.5,e,.025);for(let y=0;y<4;y++)Ot(l,0,1.8-y*.144,.13,7.86,.035,.18,"#d3b584",.009).rotation.x=.3;for(let y=-1;y<=1;y++)Ot(l,y*2.91,1.58,.206,.019,.7,.016,Re,0);for(let y=0;y<2;y++)r(-6.31+y*.49,2.64,-2.26,.64+y*.12,y);Rh(t,1.15,0,-1.53,10,Bl);let{hood:c,sash:h,props:u,incubator:d,microscope:f,door:x}=Md(pa);t.add(c,d,f),c.position.set(-2.45,1.27,-1.395),c.scale.set(1.29,1.15,1.13),d.position.set(2.56,1.27,-1.395),f.position.set(.35,1.27,-1.218),f.rotation.y=-.48;for(let[y,M]of[[-2.45,4.5],[.35,1.55],[2.56,2.73]])ri(t,y,1.27,-1.36,M,2.34,.67);let g=Ih(t,-2.45,1.525,-1.22,.4,{dots:[],theme:0}),m=D_(t);I_(t,1.29,3.7,-2.42),R_(t,.787,2.6,-2.48,.99,1.25,Fe[4]||Fe[0]).rotation.z=-.068;let p=Rh(t,-5.6,0,3.4,4,"#98cdc2");p.rotation.y=_e/2;for(let y=0;y<4;y++)Ph(p,-1.76+y*.418,1.27,.06+Math.sin(y*9)*.17,1+y%3*.23,[$i,xn,fe,Re][y],y+1);let v=Rh(t,5.366,0,2.79,4,"#e3dec5");v.rotation.y=-_e/2,wd(v,.2,1.27,.121),Sd(t,3.68,.599,"#fba652"),Sd(t,-2.74,2.94,xn);let _=ae(t,.523,1.14,1.98);Ot(_,0,-.635,0,5.33,1.03,2.02,"#327c78",.089),Ot(_,0,-.159,0,5.72,.21,2.293,Re,.096),Ot(_,0,-.08,0,5.9,.16,2.49,e,.079);for(let y=-2;y<=2;y++)Ot(_,y*1.049,-.549,1.018,1.02,.535,.045,Bl),Ot(_,y*1.049,-.4,1.063,.37,.056,.065,Re);let b=Ms(800,576,(y,M,L)=>{y.fillStyle="#429b91",y.fillRect(0,0,M,L);for(let F=0;F<25;F++)y.fillStyle=F%5?"#8ac8b97d":"#b8e8d7b6",y.fillRect(F*32,0,1.8,L),y.fillRect(0,F*32,M,1.8);y.strokeStyle=Re,y.lineWidth=2,y.strokeRect(12,12,M-24,L-24)});Ot(_,0,.014,0,2.974,.025,2.144,"#247f7a",.015),qi(_,0,.028,0,2.95,2.12,b,!0);let A=Ih(_,.1,.03,-.037,.91,Fe[0]);A.g.rotation.y=.18;let w=Ih(_,-1.288,.034,.23,.437,Fe[1]);L_(_,2.18,0,.325),wd(_,1.94,0,-.818);let T=P_(_,-2.68,0,-.862);for(let y=0;y<3;y++)Ph(_,-2.578+y*.304,0,.347+y%2*.272,1.2-y*.11,[xn,"#ee7779",$i][y],y);let R=ae(_,1.153,.094,.122);return R.rotation.y=-.234,te(R,0,0,0,.053,.053,.965,Re).rotation.x=_e/2,te(R,0,0,-.34,.061,.061,.374,$i).rotation.x=_e/2,te(R,0,0,.588,.014,.03,.255,Wn).rotation.x=_e/2,mn(R,0,0,.775,.061,.013,$i),an(T),an(x),an(u),an(p),an(v),an(t,[x,g.g,A.g,w.g,h,u,T,p,v,m.hinge,m.pivot,...m.lights]),{room:t,door:x,plate:g,display:A,smaller:w,devices:{...m,hood:c,sash:h,props:u,lamp:T,side:p,cart:v,plate:g}}}var Yi=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),zl=n=>n*n*(3-2*n),Ad={home:[-.05,2.29,.09,.053,.41,15.46,7.12],hood:[-1.25,2.38,-1.32,.27,.31,7.45,4.47],cold:[-4.36,1.62,-1.29,.23,.24,5.7,4.26],steam:[5.24,2.23,-1.04,.04,.39,4.78,3.48],scope:[.767,1.81,-1.235,.62,.35,3.4,2.35],box:[3.23,2.37,-1.23,-.24,.19,5.48,3.58],table:[.57,1.16,1.99,0,1.444,4.68,2.63]},U_={cold:[-5.45,3.05,-.5],steam:[4.49,2.64,-.41],hood:[-2.48,2.28,-.71],box:[2.55,2.37,-.65],scope:[.33,2.46,-1.26]};function N_(){let n=new Rn(8,8,{depthTexture:new cs(8,8),samples:4}),t=new Js,e=new Vi(-1,1,1,-1,0,1),i={source:{value:n.texture},depth:{value:n.depthTexture},dims:{value:new pt},px:{value:new pt}};return t.add(new De(new Vn(2,2),new pn({uniforms:i,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 st;
    uniform sampler2D source,depth;
    uniform vec2 dims,px;
    float d(vec2 u){return -texture2D(depth,u).x*39.9;}
    void main(){
      vec3 c=texture2D(source,st).rgb;
      float z=d(st);
      float l=z-d(st-vec2(px.x,0)),r=d(st+vec2(px.x,0))-z;
      float b=z-d(st-vec2(0,px.y)),t=d(st+vec2(0,px.y))-z;
      vec3 n=normalize(vec3(-(abs(l)<abs(r)?l:r)/px.x/dims.x,-(abs(b)<abs(t)?b:t)/px.y/dims.y,1.));
      float a=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))*6.283;
      vec2 dir=vec2(cos(a),sin(a));float ao=0.;
      for(int i=0;i<24;i++){
        float u=(float(i)+.5)/24.;
        vec2 v=dir*(.014+.36*u*u);
        vec3 ray=vec3(v,d(st+v/dims)-z);
        float len=length(ray);
        ao+=max(0.,dot(n,ray)/len-.09)*(1.-smoothstep(.04,.48,len));
        dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
      }
      c*=1.-vec3(1.55,1.72,1.6)*min(.39,ao/24.);
      c=1.-exp(-1.16*c);
      c=mix(c,texture2D(source,st).rgb*(1.-min(.54,ao*.067)),.84);
      c=max(vec3(0.),(c-.28)*1.04+.28);
      c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,1.08);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}))),{target:n,post:t,camera:e,uniforms:i}}function Ed(n,t,e){let i=document.createElement("canvas"),s=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"default"});if(!s)throw Error("WebGL 2 unavailable");let r=new Cl({canvas:i,context:s,alpha:!1,antialias:!0});n.append(r.domElement);let a=new Js,o=new Vi(-5,5,3,-3,.1,40);a.background=new Ht("#d2ece1"),r.shadowMap.enabled=!0,r.shadowMap.type=na;let l=new er("#ffedcd",2.24);l.position.set(-5.2,8,3.1),l.castShadow=!0,l.shadow.mapSize.setScalar(2048),Object.assign(l.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:.2,far:21}),l.shadow.normalBias=.014,l.shadow.bias=-23e-5,l.shadow.radius=3;let c=new er("#c6f5ff",.75);c.position.set(5,3,4),a.add(new ea("#fffaf5","#ffebd9",1.39),l,c);let{door:h,plate:u,display:d,devices:f}=Td(a),x=N_(),g=!1,m=0,p=!1,v=0,_=0;function b(){g=!0,i.hidden=!0,n.classList.add("flat"),n.style.backgroundImage='url("'+t+'")';for(let st of document.querySelectorAll("[data-pin]"))st.hidden=!1;cancelAnimationFrame(G);let Y=z?.complete;z=null,Y?.()}r.debug.onShaderError=()=>{m=2,b()},i.addEventListener("webglcontextlost",Y=>{Y.preventDefault(),m++,b()}),i.addEventListener("webglcontextrestored",()=>{m>1||(g=!1,p=!0,n.classList.remove("flat"),i.hidden=!1,xt(),D||Bt(document.querySelector(".menu")?"home":T))});function A(Y){if(D)return P.frame(R,y);let st=Ad[Y].slice();return R/y<.94&&(Y==="home"?(st[3]=.25,st[4]=.658,st[1]-=.44,st[0]=-.21,st[5]=11.84,st[6]=0):Y!=="table"&&(st[0]-={hood:1.2,cold:1.09,steam:.79,scope:.425,box:.67}[Y],st[1]-=st[5]*.15,st[5]*=.72)),st}let w=Ad.home.slice(),T="home",R,y,M,L,F=0,V=0,H=1,G=0,z=null,tt=0,P,D=!1;function $(Y){if(g)return;clearTimeout(tt),P||(P=vd(f));let st=!D||T!==Y.place||Y.event==="again";D=!0,i.style.cursor="pointer",P.update(Y),st?Bt(Y.place,!1,null,null,730):z||ct()}function rt(){D&&(cancelAnimationFrame(G),z=null,D=!1,P.clear(),i.style.cursor="")}function ct(Y=!0){if(g||document.hidden)return;if(D){let K=P.pose();z||(cancelAnimationFrame(G),K&&(G=requestAnimationFrame(()=>ct()))),K&&(Y=!1)}let[st,N,U,Z,W,j,E]=w,S=T==="home";M=Math.max(j,E*R/y)/H,L=M*y/R,W+=V,Z+=F;let B=new k(st,N,U);if(o.position.set(Math.sin(Z)*Math.cos(W),Math.sin(W),Math.cos(Z)*Math.cos(W)).multiplyScalar(16).add(B),o.lookAt(B),Object.assign(o,{left:-M/2,right:M/2,top:L/2,bottom:-L/2}),o.updateProjectionMatrix(),!Y||p?(r.setRenderTarget(null),r.render(a,o)):(x.uniforms.dims.value.set(M,L),r.setRenderTarget(x.target),r.render(a,o),r.setRenderTarget(null),r.render(x.post,x.camera)),S)for(let K of document.querySelectorAll("[data-pin]")){let at=new k(...U_[K.dataset.pin]).project(o),nt=K.offsetWidth/2+4;K.style.left=Yi((at.x*.5+.5)*R,nt,R-nt)+"px",K.style.top=(-at.y*.5+.5)*100+"%",K.hidden=(R>=y||H>1||F!==0)&&(at.x<-.94||at.x>.94||at.y>.85||at.y<-.78)}}function xt(){if(g)return;R=Math.max(1,n.clientWidth),y=Math.max(1,n.clientHeight),z?z.to=A(T):w=A(T);let Y=p?1e6:275e4,st=p?1:devicePixelRatio>1?1.6:1.25,N=Math.min(st,Math.sqrt(Y/R/y));r.shadowMap.enabled=!p,r.setSize(Math.round(R*N),Math.round(y*N),!1);let{width:U,height:Z}=r.domElement;x.target.setSize(p?1:U,p?1:Z),x.uniforms.px.value.set(1/U,1/Z),ct()}function wt(Y){if(!z||g||document.hidden)return;_&&Y-_>70?v++:v=0,_=Y,v>=5&&!p&&!D&&(p=!0,v=0,xt());let{since:st,duration:N,from:U,to:Z,startAngle:W,angle:j,move:E,complete:S}=z,B=Yi((Y-st)/N),K=zl(B);w=U.map((at,nt)=>at+(Z[nt]-at)*K),h.rotation.y=W+(j-W)*K,E?.(B),B<1?(ct(!1),G=requestAnimationFrame(wt)):(z=null,ct(),S?.())}function Bt(Y,st=!1,N=null,U=null,Z=720){if(g){N?.();return}_=v=0;let W=w.slice();W[3]+=F,W[4]+=V,W[5]/=H,W[6]/=H,F=V=0,H=1,T=Y,cancelAnimationFrame(G),matchMedia("(prefers-reduced-motion:reduce)").matches&&(Z=1),z={since:performance.now(),duration:Z,from:W,to:A(T),angle:st?1.88:0,startAngle:h.rotation.y,move:U,complete:N},G=requestAnimationFrame(wt)}function Q(Y,st,N,U,Z){Y.base.material=Hn(["#ffc769","#215472","#88decc"][N]),bn(Y.map.image.getContext("2d"),st,U,N,!1,Z),Y.map.needsUpdate=!0}function J(Y,st,N){Tt(Y,st),u.g.visible=!0,Bt("box",!0,N,U=>{let Z=zl(Yi((U-.48)/.52)),W=zl(Yi(U/.48));u.g.rotation.x=ht*zl(Yi((U-.16)/.44)),u.g.position.set(-2.45+5.01*W,1.525+.79*W+.22*Math.sin(W*ht)+.16*Math.sin(Z*ht),-1.22+2.57*W-2.645*Z),u.g.scale.setScalar(.47)},1350)}let ht=Math.PI;function Tt(Y=[],st=0){u.g.rotation.x=0,u.g.position.set(-2.45,1.525,-1.22),u.g.scale.setScalar(.4),Q(u,Y,st,0)}let mt=null,Et=r.domElement;function Vt(){cancelAnimationFrame(G),clearTimeout(tt),G=requestAnimationFrame(()=>ct(!1)),tt=setTimeout(()=>{z||ct()},128)}Et.onpointerdown=Y=>{Y=yn(Y),!(!D&&(T!=="home"||z))&&(Et.setPointerCapture(Y.pointerId),mt={x:Y.clientX,y:Y.clientY,yaw:F,tilt:V,id:Y.pointerId,moved:!1},Et.classList.add("dragging"))},Et.onpointermove=Y=>{Y=yn(Y),!(!mt||!D&&T!=="home"||z||Y.pointerId!==mt.id)&&(!mt.moved&&Math.hypot(Y.clientX-mt.x,Y.clientY-mt.y)<5||(mt.moved=!0,!D&&(F=Yi(mt.yaw-(Y.clientX-mt.x)/R*1.35,-.78,.57),V=Yi(mt.tilt+(Y.clientY-mt.y)/y*.66,-.21,.48),Vt())))};let Ct=[["cold",[-6.29,0,-2.08],[-4.63,3.2,-.35]],["steam",[3.73,1.27,-1.76],[5.28,3.17,-.24]],["hood",[-4.47,1.27,-2.15],[-.42,3.72,-.55]],["scope",[-.18,1.27,-1.63],[.94,2.44,-.7]],["box",[1.3,1.27,-2.23],[3.82,3.74,-.52]],["free",[-.41,1.17,.95],[1.64,1.4,2.95]]].map(([Y,st,N])=>[Y,new Zn(new k(...st),new k(...N))]);function lt(){mt=null,Et.classList.remove("dragging")}Et.onpointercancel=Et.onlostpointercapture=lt,Et.onpointerup=Y=>{Y=yn(Y);let st=mt&&!mt.moved&&mt.id===Y.pointerId&&!z&&(D||T==="home");if(lt(),!st)return;if(D){let Z=P.pick(o,Y.clientX/R,Y.clientY/y);Z&&e(Z);return}let N=new ps;N.setFromCamera({x:Y.clientX/R*2-1,y:1-Y.clientY/y*2},o);let U=Ct.find(([,Z])=>N.ray.intersectsBox(Z));U&&e(U[0])},Et.onwheel=Y=>{D||T!=="home"||z||(Y.preventDefault(),H=Yi(H*Math.exp(-Y.deltaY*.001),1,1.48),Vt())};let I=0;return document.addEventListener("visibilitychange",()=>{if(document.hidden){I=performance.now(),cancelAnimationFrame(G);return}z?(z.since+=performance.now()-Math.max(I,z.since),_=v=0,G=requestAnimationFrame(wt)):xt()}),xt(),window.addEventListener("resize",xt),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{(n.clientWidth!==R||n.clientHeight!==y)&&xt()}).observe(n),{draw:ct,model:$,finish:rt,focus:Bt,transfer:J,setPlate:Tt,exhibit(Y,st,N,U=600){Q(d,Y,st,U/600,N),ct()},refresh(){z||ct()}}}var Cd=(n,t)=>Math.max(-t,Math.min(t,n));async function F_(n){if(n.type&&(!n.type.startsWith("image/")||n.type==="image/svg+xml"))throw Error();let t=URL.createObjectURL(n);try{let e=new Image;await new Promise((l,c)=>{e.onload=l,e.onerror=c,e.src=t});let i=e.naturalWidth,s=e.naturalHeight;if(!i||!s)throw Error();let r=Math.min(1,2048/Math.max(i,s)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(i*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(e,0,0,a.width,a.height),a}finally{URL.revokeObjectURL(t)}}function Rd(n,t){let{image:e,opacity:i,zoom:s,x:r,y:a}=t,o=n.canvas.width/2,l=o*1.76,c=l*s/Math.min(e.width,e.height),h=e.width*c,u=e.height*c;n.save(),n.beginPath(),n.arc(o,o,l/2,0,2*Math.PI),n.clip(),n.globalAlpha=i/100,n.drawImage(e,o+r*l-h/2,o+a*l-u/2,h,u),n.restore()}function Id({current:n,dialog:t,close:e,render:i,apply:s}){let r=n?{...n}:null;t("\u57F9\u517B\u76BF\u53C2\u8003\u56FE",`<div class="photoLayout">
  <div class="photoView">
   <canvas width="540" height="540" aria-label="\u53C2\u8003\u56FE\u4F4D\u7F6E\u9884\u89C8"></canvas>
   <span></span>
  </div>
  <div class="photoOptions">
   <div class="photoActions">
    <label class="photoPick soft">${Xe("picture")}<b>\u9009\u62E9\u7167\u7247</b><input aria-label="\u9009\u62E9\u7167\u7247" type="file" accept="image/*"></label>
    <button id="togglePhoto" class="soft">\u9690\u85CF</button>
    <button id="removePhoto" class="soft danger">\u79FB\u9664</button>
   </div>
   <p id="photoError" role="status"></p>
   <div class="photoAdjust">
    <label>\u4E0D\u900F\u660E\u5EA6 <output></output><input id="photoOpacity" type="range" min="0" max="100"></label>
    <label>\u7167\u7247\u5927\u5C0F <output></output><input id="photoZoom" type="range" min="25" max="300"></label>
    <button id="centerPhoto">\u5C45\u4E2D\u590D\u4F4D</button>
   </div>
   <p>\u7167\u7247\u53EA\u5728\u672C\u6B21\u753B\u677F\u4E0A\u663E\u793A\uFF0C\u4E0D\u4E0A\u4F20\uFF0C\u4E5F\u4E0D\u5199\u5165\u8349\u7A3F\u548C\u4F5C\u54C1\u3002</p>
   <button class="cta orange" id="applyPhoto">\u56DE\u5230\u753B\u677F</button>
  </div></div>`,"photoDialog");let a=document.querySelector(".photoLayout"),o=_=>a.querySelector(_),l=o("canvas"),c=l.getContext("2d"),h=o("[type=file]"),u=o("#photoOpacity"),d=o("#photoZoom"),f=o("#photoError"),x=o("#applyPhoto"),g=o("#togglePhoto"),m=o("#removePhoto");function p(){if(o(".photoPick b").textContent=r?"\u6362\u7167\u7247":"\u9009\u62E9\u7167\u7247",g.hidden=m.hidden=o(".photoAdjust").hidden=!r,o(".photoView span").textContent=r?r.hidden?"\u53C2\u8003\u56FE\u5DF2\u9690\u85CF":"\u62D6\u52A8\u7167\u7247\u8C03\u6574\u4F4D\u7F6E":"\u9009\u4E00\u5F20\u7167\u7247\u4F5C\u4E3A\u5E95\u7A3F",g.textContent=r?.hidden?"\u663E\u793A":"\u9690\u85CF",r){let{image:_}=r,b=r.zoom/Math.min(_.width,_.height);r.x=Cd(r.x,_.width*b/2),r.y=Cd(r.y,_.height*b/2),u.value=r.opacity,d.value=Math.round(r.zoom*100);for(let A of[u,d])A.previousElementSibling.textContent=A.value+"%"}i(c,r)}h.onchange=async()=>{let _=h.files[0];if(_){h.value="",x.disabled=h.disabled=m.disabled=g.disabled=!0,f.textContent="\u6B63\u5728\u8BFB\u53D6\u7167\u7247\u2026";try{let b=await F_(_);if(!a.isConnected)return;r={image:b,opacity:45,zoom:1,x:0,y:0,hidden:!1},f.textContent="",p()}catch{f.textContent="\u65E0\u6CD5\u6253\u5F00\u8FD9\u5F20\u56FE\u7247\uFF0C\u8BF7\u6362\u4E00\u5F20 JPG \u6216 PNG\u3002"}finally{x.disabled=h.disabled=m.disabled=g.disabled=!1}}},u.oninput=d.oninput=()=>{r.hidden=!1,r.opacity=Number(u.value),r.zoom=Number(d.value)/100,p()},g.onclick=()=>{r.hidden=!r.hidden,p()},o("#centerPhoto").onclick=()=>{Object.assign(r,{x:0,y:0,zoom:1,hidden:!1}),p()},m.onclick=()=>{r=null,f.textContent="",p()},x.onclick=()=>{e(),s(r)};let v;l.onpointerdown=_=>{if(!r||r.hidden||v)return;let b=yn(_);l.setPointerCapture(b.pointerId),v={id:b.pointerId,x:b.clientX,y:b.clientY,dx:r.x,dy:r.y,d:Ti(l).width*.88}},l.onpointermove=_=>{if(!r||v?.id!==_.pointerId)return;let b=yn(_);r.x=v.dx+(b.clientX-v.x)/v.d,r.y=v.dy+(b.clientY-v.y)/v.d,p()},l.onlostpointercapture=l.onpointercancel=l.onpointerup=()=>{v=null},p()}function Pd(n,t,e){let i=n==="eraser"?"\u6A61\u76AE":n==="stamp"?"\u5370\u7AE0":n==="text"?"\u6587\u5B57":n==="dot"||n==="spray"?"\u67AA\u5934":t<=2?"\u63A5\u79CD\u9488":t<=6?"\u63A5\u79CD\u73AF":"\u6D82\u5E03\u68D2",s=i==="\u6D82\u5E03\u68D2",r=i==="\u63A5\u79CD\u73AF"?'<ellipse cx="0" cy="-5" rx="4" ry="5" fill="none" stroke="currentColor" stroke-width="2.3"/>':s?`<path d="M0 -6v6m-${t*1.9} 0h${t*3.8}" stroke="#d6f9f9" stroke-width="5" stroke-linecap="round"/>`:i==="\u67AA\u5934"?'<path d="M-5 -45L0 0 5 -45Z" fill="#d7f4fc" stroke="#5297b6"/><path d="M-3 -37L0 -7 3 -37Z"/>':i==="\u63A5\u79CD\u9488"?'<path d="M-1 -20L0 0 1 -20Z" fill="#c4ebf2"/>':'<rect x="-9" y="-22" width="18" height="22" rx="4"/>';return{type:i,svg:`<svg viewBox="-21 -12 140 145" style="color:${e}" fill="currentColor" aria-hidden="true">
 <g transform="translate(8 112) rotate(36)">
 <path d="M0 -85V${i==="\u67AA\u5934"?-45:s?-5:-10}" stroke="#69818b" stroke-width="${s?7:4}"/>
 <path d="M-1 -85V${i==="\u67AA\u5934"?-45:s?-5:-10}" stroke="#e3f2f0" stroke-width="2"/>
 <rect x="-6" y="-124" width="12" height="69" rx="6" stroke="#214953" stroke-width="1.6"/>
 <rect x="-5" y="-114" width="10" height="41" fill="#fff7e7"/>
 <path d="M-3 -117V-62" stroke="#ffffffae" stroke-width="2"/>${r}
 </g></svg>`}}var pe=n=>document.querySelector(n),_a=(n,t,e)=>Math.min(e,Math.max(t,n)),O_={brush:"\u5212\u7EBF",dot:"\u70B9\u5F69",spray:"\u55B7\u70B9",eraser:"\u6A61\u76AE",text:"\u6587\u5B57",stamp:"\u5370\u7AE0"},Ld=["\u871C\u7CD6","\u6DF1\u6D77","\u8584\u8377"],Lh=["\u2665","\u2605","\u273F","\u263E","\u2744","\u266B"],B_=["\u7231\u5FC3","\u661F\u661F","\u82B1\u6735","\u6708\u7259","\u96EA\u82B1","\u97F3\u7B26"],Dh=32e3;function Uh(n,t){document.querySelectorAll(n).forEach(e=>{e.classList.toggle("on",e.dataset.act===t),e.setAttribute("aria-pressed",e.dataset.act===t)})}function va(n,t,e=320){n.width=n.height=e,bn(n.getContext("2d"),t.dots,(t.minute??600)/600,t.theme,!0,t.seed)}function Nh(n,t){n.querySelectorAll("canvas[data-preview]").forEach(e=>va(e,t[+e.dataset.preview]))}var kl=(n,t,e,i)=>[+n.toFixed(5),+t.toFixed(5),+e.toFixed(5),i];function z_(n,t,e,i,s,r){let a=document.createElement("canvas");a.width=600,a.height=180;let o=a.getContext("2d",{willReadFrequently:!0});o.font='900 140px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillStyle="black",o.textAlign="center",o.textBaseline="middle",o.fillText(n,300,90,570);let l=o.getImageData(0,0,600,180).data,c=[],h=r?8:5,u=600,d=0,f=180,x=0;for(let b=0;b<180;b+=h)for(let A=0;A<600;A+=h)l[4*(A+b*600)+3]<90||(u=Math.min(u,A),d=Math.max(d,A),f=Math.min(f,b),x=Math.max(x,b),c.push([A,b]));let g=(d-u)/2+h,m=(x-f)/2+h,p=Math.min((r?1.7:1)*i/140,.91/Math.hypot(g,m)),v=0,_=1;for(let b=0;b<12;b++){let A=(v+_)/2;Math.hypot(Math.abs(t)*A+g*p,Math.abs(e)*A+m*p)<.995?v=A:_=A}return c.map(([b,A])=>kl(t*v+(b-(u+d)/2)*p,e*v+(A-(f+x)/2)*p,p*h*(.52+Math.random()*.37),s))}function k_(){let n=[];for(let t=0;t<14;t++){let e=t*Math.PI/7;n.push(kl(.79*Math.cos(e),.79*Math.sin(e),t%2?.022:.037,t%2?5:4))}for(let t=0;t<100;t++){let e=t*2.4,i=.162*Math.sqrt(t/100);n.push(kl(i*Math.cos(e),i*Math.sin(e),.023+Math.random()*.01,4))}return{dots:n,theme:1,name:"\u661F\u5149\u5C0F\u82B1"}}function V_(n,t){n.save(),n.strokeStyle=t?"#ffffffba":"#185358b0",n.lineWidth=4,n.setLineDash([10,13]);let e=n.canvas.width;n.translate(e/2,e/2);for(let i=0;i<5;i++)n.beginPath(),n.ellipse(0,-e*.17,e*.087,e*.118,0,0,Math.PI*2),n.stroke(),n.rotate(2*Math.PI/5);n.restore()}var Mi=class{constructor(t,e=!1){this.art=t||(e?k_():{dots:[],theme:0,name:""}),this.tutorial=e,this.color=e?3:0,this.tool="brush",this.size=e?5:3,this.past=[],this.future=[],this.scale=1,this.dx=0,this.dy=0,this.word="\u6625",this.mark=Lh[0],this.didDraw=!1,e&&(this.seedDots=new Set(this.art.dots.slice(0,t?.seedCount??this.art.dots.length)),this.didDraw=this.art.dots.length>this.seedDots.size)}get ready(){return this.art.dots.length>0&&(!this.tutorial||this.didDraw)}mount({stock:t,action:e,dialog:i,close:s,notify:r,changed:a}){this.changed=a,this.notify=r;let o=this.tutorial;pe("#ui").innerHTML=`<section class="pad">
  <header>${Ve("exit-pad","\u56DE\u5230\u753B\u5BA4","back")}<strong>${o?"\u7EC3\u4E60 \xB7 \u661F\u5149\u5C0F\u82B1":"\u81EA\u7531\u7ED8\u753B"}</strong>
   <div class="bar row">${["undo","redo","trash"].map((P,D)=>Ve(P,["\u64A4\u9500","\u91CD\u505A","\u6E05\u7A7A\u753B\u677F"][D],P)).join("")}</div>
   <div class="fill"></div>
   ${tc()}${It("photo","\u53C2\u8003\u56FE","picture","pill",'aria-haspopup="dialog"')}${o?"":It("example","\u8303\u753B",null,"pill")}${It("develop","\u653E\u5165\u57F9\u517B\u7BB1","box","cta orange")}
  </header>
  <div class="stage"><div class="draftStatus"><small id="saveState" role="status"></small>${It("files","\u8349\u7A3F\u6587\u4EF6",null,"")}</div>
   <div class="holder"><canvas id="canvas" width="1200" height="1200" aria-label="\u5706\u5F62\u57F9\u517B\u76BF\u753B\u5E03"></canvas><div id="nib" hidden></div><div id="inHand" hidden></div></div>
  </div>
  <div class="need" hidden></div><div class="pad-dock"><div class="strip" aria-live="polite"></div>
   <div class="zoom row">${It("smaller","","minus","",'aria-label="\u7F29\u5C0F"')}${It("fit","100%","","",'title="\u8FD8\u539F\u753B\u5E03"')}${It("bigger","","plus","",'aria-label="\u653E\u5927"')}${It("move","","move","",'aria-label="\u79FB\u52A8\u753B\u5E03"')}</div>
  </div>
  <aside class="brushes panel"><div class="choices">${Object.entries(O_).map(([P,D])=>It("tool-"+P,D,P)).join("")}</div>
   <label class="size"><span><span id="implement"></span> <b id="width">${this.size}</b></span><input aria-label="\u7B14\u89E6\u5927\u5C0F" type="range" min="1" max="10" value="${this.size}"></label>
   <section id="details"></section>
  </aside>
  <aside class="palette panel"><div class="paints">${Ae.map(({name:P,hex:D},$)=>It("ink-"+$,`<i style="background-color:${D}">${Xe("check")}</i><span>${P}</span>`,null,"",`aria-label="${P}"`)).join("")}</div>
   <section class="gels">${It(o?"notes":"hood",o?"\u624B\u518C":"\u914D\u677F","book","noteLink")}${Ld.map((P,D)=>It("gel-"+D,"",null,"gel g"+D,`title="${P}" aria-label="${P}\u5E95\u8272"`)).join("")}</section>
  </aside>
  </section>`;let l=pe("#canvas"),c=pe(".size input"),h=pe(".stage"),u=pe("#nib"),d=pe("#inHand"),f=pe(".holder"),x=pe(".strip"),g=pe("[data-act=move]"),m=()=>{let P=h.clientWidth,D=h.clientHeight,$=Math.min(P,D),rt=Math.max(0,($*this.scale-P)/2),ct=Math.max(0,($*this.scale-D)/2);this.dx=_a(this.dx,-rt,rt),this.dy=_a(this.dy,-ct,ct),f.style.width=f.style.height=$+"px",f.style.transform=`translate(${this.dx}px,${this.dy}px) scale(${this.scale})`,pe("[data-act=fit]").textContent=Math.round(this.scale*100)+"%",pe("[data-act=smaller]").disabled=this.scale<=1,pe("[data-act=bigger]").disabled=this.scale>=3,g.disabled=this.scale<=1,g.disabled&&(this.panning=!1),g.classList.toggle("on",!!this.panning),g.setAttribute("aria-pressed",!!this.panning),l.style.cursor=this.panning?"grab":"none",d.hidden=u.hidden=!0};if(typeof ResizeObserver<"u"){let P=new ResizeObserver(()=>l.isConnected?m():P.disconnect());P.observe(h)}else{let P=()=>{l.isConnected?m():(D.disconnect(),window.removeEventListener("resize",P))},D=new MutationObserver(P);D.observe(pe("#ui"),{childList:!0}),D.observe(document.documentElement,{attributes:!0,attributeFilter:["style"]}),window.addEventListener("resize",P)}let p=(P,D,$,rt=0,ct=0)=>{let xt=Ti(h),wt=_a(P,1,3)/this.scale;this.dx+=(D-xt.left-xt.width/2-this.dx)*(1-wt)+rt,this.dy+=($-xt.top-xt.height/2-this.dy)*(1-wt)+ct,this.scale=_a(P,1,3),m()},v=()=>{let P=Pd(this.tool,this.size,Ae[this.color].hex);pe("#implement").textContent=P.type,d.innerHTML=P.svg};c.oninput=()=>{pe("#width").textContent=this.size=Number(c.value),v()};let _=()=>Array.from(new Set([...this.tool==="eraser"?[]:[this.color],...this.art.dots.map(P=>P[3])])).filter(P=>!t.has(P)),b=()=>{t.settle();let P=t.data.counts[this.art.theme],D=pe(".need"),$=_();D.hidden=!!P&&!$.length,D.innerHTML=P?It("cold","\u53BB\u51B0\u7BB1\u53D6\u8272 \xB7 "+Ae[$[0]??0].name,"next","cta"):It("hood",Ld[this.art.theme]+"\u5E73\u677F\u4E0D\u8DB3 \xB7 \u53BB\u914D\u677F","next","cta orange"),document.querySelectorAll(".gel").forEach((rt,ct)=>{rt.textContent=t.data.counts[ct]}),document.querySelectorAll(".paints button").forEach((rt,ct)=>rt.classList.toggle("locked",!t.has(ct)))},A=P=>{let D=Ti(l),$=(P.clientX-D.left)/D.width,rt=(P.clientY-D.top)/D.height;d.hidden=this.panning||Math.hypot($-.5,rt-.5)>.44,d.style.cssText="left:"+$*100+"%;top:"+rt*100+"%;transform:translate(-20.71%,-85.52%) scale("+1/this.scale+")"},w=l.getContext("2d"),T=!1;this.update=()=>{v(),b(),pe("[data-act=photo]").classList.toggle("active",!!this.photo?.opacity&&!this.photo.hidden),Uh(".choices button","tool-"+this.tool),Uh(".paints button","ink-"+this.color),Uh(".gels button","gel-"+this.art.theme),pe("[data-act=undo]").disabled=!this.past.length,pe("[data-act=redo]").disabled=!this.future.length,pe("[data-act=trash]").disabled=!this.art.dots.length,pe("[data-act=develop]").disabled=!this.ready;let P=pe("#details");P.innerHTML=this.tool==="stamp"?Lh.map((rt,ct)=>It("pick-"+ct,rt,null,rt===this.mark?"on":"",`aria-label="${B_[ct]}" aria-pressed="${rt===this.mark}"`)).join(""):this.tool==="text"?It("word","\u6539\u5B57 \xB7 "+Ss(this.word)):"";let $={stamp:"\u8F7B\u70B9\u753B\u5E03\u76D6\u7AE0",text:"\u8F7B\u70B9\u753B\u5E03\u5199\u5B57",eraser:"\u62D6\u52A8\u64E6\u9664\u7B14\u8FF9",dot:"\u8F7B\u70B9\u7559\u75D5",spray:"\u62D6\u52A8\u6D12\u4E0B\u7EC6\u75D5"}[this.tool];this.photo&&this.photo.opacity?x.innerHTML=It("hidephoto",this.photo.hidden?"\u663E\u793A\u53C2\u8003\u56FE":"\u9690\u85CF\u53C2\u8003\u56FE"):o?x.innerHTML=($||(this.didDraw?"\u753B\u597D\u540E\u653E\u5165\u57F9\u517B\u7BB1":this.hideOutline?"\u62D6\u52A8\u753B\u51FA\u82B1\u74E3":"\u6CBF\u865A\u7EBF\u753B\u82B1\u74E3"))+It("outline",this.hideOutline?"\u663E\u793A\u865A\u7EBF":"\u9690\u85CF\u865A\u7EBF"):this.guide!=null?x.innerHTML=It("untrace","\u79FB\u9664\u5E95\u7A3F","close"):x.textContent=$||(this.ready?"\u5165\u7BB1\u540E\u663E\u8272":"\u62D6\u52A8\u753B\u7B14\u7559\u4E0B\u6D45\u75D5"),x.innerHTML+=It("forecast",this.noForecast?"\u663E\u793A\u9884\u60F3":"\u9690\u85CF\u9884\u60F3",null,"",`aria-pressed="${!this.noForecast}"`),x.hidden=!x.textContent,m(),y()};let R=(P,D)=>{let $=D&&!D.hidden&&D.opacity>0;bn(P,this.art.dots,0,this.art.theme,!0,0,!this.noForecast,$?()=>Rd(P,D):null),$||(o&&!this.hideOutline&&V_(P,this.art.theme===1),this.guide!=null&&Ra(P,Fe[this.guide].dots,this.art.theme===1,!1,!0))},y=()=>{T||(T=!0,requestAnimationFrame(()=>{T=!1,l.isConnected&&R(w,this.photo)}))},M=null,L=null,F=P=>{let D=Ti(l);return[((P.clientX-D.left)/D.width-.5)/.44,((P.clientY-D.top)/D.height-.5)/.44]},V=()=>.006+this.size*.0054,H=(P,D)=>{let $=V(),rt=this.color,ct=this.tool;if(P*P+D*D>1)return;if(ct==="eraser"){this.art.dots=this.art.dots.filter(([wt,Bt,Q])=>(P-wt)**2+(D-Bt)**2>(2.7*$+Q*.7)**2);return}let xt=(wt,Bt,Q)=>{wt*wt+Bt*Bt<=1&&this.art.dots.length<Dh&&this.art.dots.push(kl(wt,Bt,Q,rt))};if(ct==="dot"&&xt(P,D,$*1.28),ct==="brush"){xt(P,D,$*(.76+.39*Math.random()));for(let wt=0;wt<2;wt++){let Bt=Math.random()*Math.PI*2,Q=$*(.55+Math.random()*.78);xt(P+Math.sin(Bt)*Q,D+Math.cos(Bt)*Q,$*(.15+Math.random()*.42))}}if(ct==="spray")for(let wt=0;wt<11;wt++){let Bt=Math.random()*Math.PI*2,Q=$*Math.random()**.6*4.5;xt(P+Math.cos(Bt)*Q,D+Math.sin(Bt)*Q,$*(.15+Math.random()*.4))}},G=(P,D)=>({x:(P.clientX+D.clientX)/2,y:(P.clientY+D.clientY)/2,span:Math.max(1,Math.hypot(P.clientX-D.clientX,P.clientY-D.clientY))});l.onpointerdown=P=>{if(P=yn(P),P.button!==0||L)return;if(M){if(P.pointerType!=="touch"||M.last.pointerType!=="touch"||M.id===P.pointerId)return;M.before&&(this.art=M.before.art,y()),l.setPointerCapture(P.pointerId),L={points:[M.last,P],...G(M.last,P)},M=null;return}let[D,$]=F(P);if(!(!this.panning&&D*D+$*$>1)){if(!this.panning&&this.tool!=="eraser"){if(t.settle(),!t.data.counts[this.art.theme])return e("hood");if(_().length)return e("cold")}if(A(P),u.hidden=!0,l.setPointerCapture(P.pointerId),M={x:D,y:$,id:P.pointerId,last:P,tx:P.clientX-this.dx,ty:P.clientY-this.dy,move:this.panning},!M.move){if(M.before=this.snapshot(),this.art={...this.art,dots:[...this.art.dots]},["stamp","text"].includes(this.tool)){let rt=this.tool==="stamp",ct=z_(rt?this.mark:this.word,D,$,.12+this.size*.063,this.color,rt);ct.length>Dh-this.art.dots.length?r("\u5269\u4F59\u7A7A\u95F4\u4E0D\u591F\uFF0C\u5148\u64E6\u6389\u90E8\u5206\u7B14\u8FF9"):ct.length?this.art.dots.push(...ct):r("\u65E0\u6CD5\u663E\u793A\u8FD9\u4E2A\u5B57\u7B26\uFF0C\u8BF7\u6362\u4E00\u4E2A\u5B57")}else H(D,$);y()}}},l.onpointermove=P=>{if(P=yn(P),L){d.hidden=!0;let Q=L.points.findIndex(ht=>ht.pointerId===P.pointerId);if(Q===-1)return;L.points[Q]=P;let J=G(...L.points);p(this.scale*J.span/L.span,L.x,L.y,J.x-L.x,J.y-L.y),Object.assign(L,J);return}let[D,$]=F(P);if(A(P),!M){u.hidden=P.pointerType==="touch"||this.panning||D*D+$*$>1;let Q={eraser:2.7,dot:1.28,spray:4.5}[this.tool]||1;u.style.cssText=`left:${50+D*44}%;top:${50+$*44}%;width:${88*V()*Q}%;border-color:${this.tool==="eraser"?"white":Ae[this.color].hex}`;return}if(M.id!==P.pointerId)return;if(M.last=P,M.move){this.dx=P.clientX-M.tx,this.dy=P.clientY-M.ty,m();return}if(["stamp","text"].includes(this.tool))return;let rt=Math.hypot(D-M.x,$-M.y),ct=V()*{dot:3.65,brush:.79,spray:1.26,eraser:1.22}[this.tool],xt=Math.floor(rt/ct);if(!xt)return;let wt=(D-M.x)/rt,Bt=($-M.y)/rt;for(let Q=0;Q<xt;Q++)M.x+=wt*ct,M.y+=Bt*ct,H(M.x,M.y);y()},l.onpointerleave=()=>d.hidden=u.hidden=!0,l.onlostpointercapture=l.onpointercancel=l.onpointerup=P=>{if(P.pointerType==="touch"&&(d.hidden=!0),L?.points.some($=>$.pointerId===P.pointerId)){L=null;return}if(M?.id!==P.pointerId)return;let{before:D}=M;if(M=null,!(!D||!l.isConnected)){if(this.art.dots.length>=Dh&&r("\u753B\u677F\u5DF2\u6EE1\uFF0C\u53EF\u4EE5\u5148\u64E6\u6389\u90E8\u5206\u7B14\u8FF9"),this.art.dots.length===D.art.dots.length){this.art=D.art;return}this.record(D),this.didDraw=o?this.art.dots.some($=>!this.seedDots.has($)):!!this.art.dots.length,this.update(),a()}},l.onwheel=P=>{P.preventDefault();let D=yn(P);!M&&!L&&p(this.scale-P.deltaY*.003,D.clientX,D.clientY)};let z=()=>{i("\u5199\u5728\u753B\u5E03\u4E0A",'<form id="letter"><input class="name" aria-label="\u8981\u5199\u7684\u5B57" maxlength="6" placeholder="\u8F93\u5165 1 \u5230 6 \u4E2A\u5B57"><button type="submit" class="cta">\u786E\u5B9A\u540E\u8F7B\u70B9\u753B\u5E03</button></form>');let P=pe("#letter input");P.value=this.word,P.focus({preventScroll:!0}),P.select(),P.oninput=()=>{pe("#letter button").disabled=!P.value.trim()},pe("#letter").onsubmit=D=>{D.preventDefault(),P.value.trim()&&(this.panning=!1,this.word=P.value.trim(),this.tool="text",s(),this.update())}};this.act=P=>{if(M||L)return;let[D,$]=P.split("-");if(D==="undo"||D==="redo"){let[rt,ct]=D==="undo"?[this.past,this.future]:[this.future,this.past];if(!rt.length)return;ct.push(this.snapshot()),Object.assign(this,rt.pop()),a()}if(D==="tool"&&(this.panning=!1,$==="text"?z():this.tool=$),D==="pick"&&(this.panning=!1,this.mark=Lh[$]),D==="word"&&z(),D==="gel"&&this.art.theme!==+$&&(this.record(),this.art={...this.art,theme:+$},a()),D==="ink"&&(this.panning=!1,this.color=+$,this.tool==="eraser"&&(this.tool="brush"),!t.has(this.color)))return e("cold");if(D==="trash"&&this.art.dots.length&&(this.record(),this.art={...this.art,dots:[]},this.didDraw=!1,this.tool==="eraser"&&(this.tool="brush"),this.scale=1,a(),r("\u753B\u677F\u5DF2\u6E05\u7A7A\uFF0C\u53EF\u64A4\u9500")),D==="photo")return Id({current:this.photo,dialog:i,close:s,render:R,apply:rt=>{this.photo=rt,this.update()}});if(D==="example"&&(i("\u8303\u753B\u518C",`<div class="collection">${Fe.map(({name:rt},ct)=>`<div><canvas data-preview="${ct}"></canvas><b>${rt}</b><div class="row">${It("trace-"+ct,"\u63CF\u6479")}${It("use-"+ct,"\u5957\u7528")}</div></div>`).join("")}</div>`,"wide"),Nh(pe("#overlay"),Fe)),D==="use"&&t.settle(),D==="use"&&!t.data.counts[Fe[$].theme])return s(),this.pendingTemplate=P,e("hood");if(D==="use"&&Fe[$].dots.some(rt=>!t.has(rt[3])))return s(),this.pendingTemplate=P,e("cold");(D==="trace"||D==="use")&&(this.record(),this.guide=D==="trace"?+$:null,this.scale=1,this.panning=!1,D==="use"?(this.art={...Fe[$]},this.didDraw=!0):this.art={...this.art,theme:Fe[$].theme},a(),s()),D==="hidephoto"&&this.photo&&(this.photo.hidden=!this.photo.hidden),D==="forecast"&&(this.noForecast=!this.noForecast),D==="outline"&&(this.hideOutline=!this.hideOutline),D==="untrace"&&(this.record(),this.guide=null,a()),D==="fit"&&(this.scale=1),D==="move"&&(this.panning=!this.panning),(D==="smaller"||D==="bigger")&&(this.scale=_a(this.scale+(D==="smaller"?-.5:.5),1,3)),this.update()},this.update();let tt=t.data.batch;tt?.step==="cool"&&setTimeout(()=>{l.isConnected&&b()},Math.max(0,tt.until-Date.now()+20))}snapshot(){return{art:this.art,didDraw:this.didDraw,guide:this.guide}}record(t=this.snapshot()){this.past.push(t),this.past.length>60&&this.past.shift(),this.future=[]}};function Ss(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var Fh=n=>[Math.floor(n/60),n%60].map(t=>String(t).padStart(2,"0")).join(":");function Dd(n,t){let e=document.createElement("canvas"),i=1800;e.width=e.height=i;let s=e.getContext("2d"),r=n.theme===1,a=s.createLinearGradient(0,0,1600,i);a.addColorStop(0,["#fff8df","#153755","#d8f5e9"][n.theme]),a.addColorStop(1,["#f3d6a7","#082536","#7acbbb"][n.theme]),s.fillStyle=a,s.fillRect(0,0,i,i),s.fillStyle=r?"#ceeede":"#174b4c",s.textAlign="center",s.font='bold 38px "Avenir Next",sans-serif',s.fillText("\u83CC \u843D \u753B \u5BA4    /    A G A R   A T E L I E R",900,94);let o=document.createElement("canvas");return o.width=o.height=1440,bn(o.getContext("2d"),n.dots,(n.minute??600)/600,n.theme,!0,n.seed),s.shadowColor="#142a374b",s.shadowBlur=48,s.shadowOffsetY=24,s.drawImage(o,180,118),s.shadowColor="transparent",s.font='bold 76px "PingFang SC",sans-serif',s.fillText(t,900,1635,1580),s.globalAlpha=.8,s.font='36px "PingFang SC",sans-serif',s.fillText("\u6570\u5B57\u83CC\u843D\u753B  \xB7  \u6A21\u62DF\u65F6\u95F4 "+Fh(n.minute??600)+"  \xB7  \u8272\u5F69\u4E0E\u5F62\u6001\u4E3A\u827A\u672F\u6A21\u62DF",900,1720),e.toDataURL("image/png")}function Ud(n,{source:t,onFinish:e,compare:i}){let s=t==="learn",r=t==="album",a=t==="scope",o=Ea(n.dots,n.seed),c={quiet:["\u770B\u7EC6\u8282","\u540C\u4E00\u7B14\u91CC\u7684\u5C0F\u70B9\u4E5F\u6709\u5927\u6709\u5C0F\u3002\u5207\u5230\u9884\u60F3\u56FE\uFF0C\u6BD4\u6BD4\u8F6E\u5ED3\u3002"],thin:["\u627E\u758F\u5904","\u8FD9\u7247\u957F\u5F97\u7A00\uFF0C\u865A\u7EBF\u5708\u91CC\u7684\u989C\u8272\u6CA1\u80FD\u5168\u8FDE\u8D77\u6765\u3002"],guest:["\u627E\u5947\u6591","\u8FD9\u91CC\u591A\u4E86\u4E00\u56E2\u7ED2\u8FB9\u6591\uFF0C\u539F\u7A3F\u91CC\u6CA1\u6709\u3002\u5B83\u6A21\u62DF\u4E86\u6742\u83CC\u6C61\u67D3\u3002"],split:["\u770B\u88C2\u7EB9","\u743C\u8102\u5C42\u88C2\u5F00\u4E86\u3002\u7EC6\u7EBF\u6709\u5206\u53C9\uFF0C\u548C\u4E00\u56E2\u56E2\u7684\u83CC\u843D\u5F62\u72B6\u4E0D\u540C\u3002"]}[o.kind],h=o.kind==="guest"?"\u54EA\u513F\u591A\u4E86\u4E00\u56E2\u7ED2\u6591\uFF1F\u62D6\u955C\u7247\u627E\u627E\u3002":o.kind==="split"?"\u54EA\u91CC\u6709\u5206\u53C9\u7684\u88C2\u7EB9\uFF1F\u62D6\u955C\u7247\u627E\u627E\u3002":"",u=!1,d=!1,f=Ss(n.name||"\u65E0\u9898"),x=document.querySelector("#ui"),g=J=>x.querySelector(J);x.innerHTML=`<section class="result">
  <header>${Ve(r?"album":s||t==="own"?"edit":"home",r?"\u56DE\u5230\u4F5C\u54C1\u96C6":s||t==="own"?"\u56DE\u5230\u753B\u677F":"\u56DE\u5230\u753B\u5BA4","back")}<strong>${s?'<span class="stepNumber">3 / 3 \xB7 </span>':""}${f}</strong>
   <div class="fill"></div>${It("quiz","\u8BA4\u83CC\u843D","scope","pill")}${It("guide","\u79D1\u666E\u4E0E\u58F0\u660E","book","pill")}${Ve("home","\u753B\u5BA4\u9996\u9875","home")}</header>
  <div class="lightbox">
   <div class="mount">
    <canvas id="print" width="1280" height="1280" aria-label="\u83CC\u843D\u753B\uFF0C\u53EF\u62D6\u52A8\u653E\u5927\u955C\u89C2\u5BDF"></canvas>
    <canvas id="lens" width="460" height="460" hidden></canvas>
   </div>
  </div>
  <aside class="readout">
   <div class="slip"><span>${Xe("box")} \u5012\u7F6E \xB7 \u6A21\u62DF\u65F6\u949F</span><b id="counter"></b></div>
   <div class="scrub row">${Ve("play","\u64AD\u653E","play")}<input type="range" id="time" min="0" max="600" value="0" aria-label="\u6A21\u62DF\u65F6\u95F4\uFF08\u5206\u949F\uFF09">${It("end","\u770B\u6210\u753B")}</div>
   <div class="boundary">${It("before","\u770B\u9884\u60F3",null,"",'aria-pressed="false"')}${It("speed","1800\xD7",null,"",'title="\u5207\u6362\u6A21\u62DF\u500D\u901F"')}<span>10 \u5C0F\u65F6</span></div>
   <div class="observation${i?" compare":""}">
    <div class="row">${It("lens","\u653E\u5927\u955C","lens","soft",'aria-pressed="false"')}${i?It("outer","\u770B\u661F\u70B9",null,"soft jump")+It("center","\u770B\u82B1\u5FC3",null,"soft jump"):(c?It("locate","\u627E\u4E0D\u540C",null,"soft jump"):"")+'<span id="lensHelp">\u62D6\u52A8\u955C\u7247</span>'}</div>
    <p id="observation">${i?"\u54EA\u91CC\u7684\u5C0F\u70B9\u66F4\u5BB9\u6613\u6570\u6E05\uFF1F\u70B9\u300C\u770B\u661F\u70B9\u300D\u548C\u300C\u770B\u82B1\u5FC3\u300D\u6BD4\u4E00\u6BD4\u3002":c?"\u6BD4\u4E00\u6BD4\u9884\u60F3\u548C\u6210\u753B\uFF0C\u770B\u770B\u54EA\u91CC\u53D1\u751F\u4E86\u53D8\u5316\u3002":"\u4E00\u4E2A\u8089\u773C\u53EF\u89C1\u7684\u83CC\u843D\u91CC\uFF0C\u5F80\u5F80\u6709\u8BB8\u591A\u7EC6\u80DE\u3002"}</p>
   </div>
   <div class="actions">
    ${r||a?"":It("save","\u62CD\u7167\u5165\u518C","save","cta orange")}
    ${It("edit",r||a?"\u753B\u4E00\u5E45\u526F\u672C":"\u63A5\u7740\u753B","pen","soft")}
    ${It("export","\u6B64\u523B PNG","down","soft")}
   </div>
  </aside>
 </section>`;let m=g("#print"),p=g("#lens"),v=m.getContext("2d"),_=g("#time"),b=g("[data-act=play]"),A=g("[data-act=lens]"),w=p.getContext("2d"),T=r||a?(n.minute??600)/600:0,R=1800,y=!1,M=!1,L=0,F=null,V=-1,H=!1,G=n.dots.reduce((J,ht)=>J[0]*J[0]+J[1]*J[1]<ht[0]*ht[0]+ht[1]*ht[1]?J:ht),z=.5+.44*G[0],tt=.5+.44*G[1],P=null;function D(){if(p.hidden)return;p.style.left=z*100+"%",p.style.top=tt*100+"%";let J=m.width*.34/2.7;w.clearRect(0,0,460,460),w.drawImage(m,m.width*z-J/2,m.height*tt-J/2,J,J,0,0,460,460)}function $(){p.hidden=!p.hidden,A.classList.toggle("selected",!p.hidden),A.setAttribute("aria-pressed",String(!p.hidden)),i||(g("#lensHelp").textContent=p.hidden?"\u70B9\u5F00\u540E\u62D6\u52A8\u955C\u7247":"\u7EA6 2.7 \u500D"),D()}function rt(J){J=yn(J);let ht=Ti(m),Tt=(J.clientX-ht.left)/ht.width-.5,mt=(J.clientY-ht.top)/ht.height-.5,Et=Math.max(1,Math.hypot(Tt,mt)/.42);if(z=.5+Tt/Et,tt=.5+mt/Et,D(),h&&!u&&T===1&&!y){let Vt=(z-.5)/.44-o.focus[0],Ct=(tt-.5)/.44-o.focus[1];(o.kind==="guest"?Math.hypot(Vt,Ct)<.135:Math.abs(-Vt*Math.sin(o.angle)+Ct*Math.cos(o.angle))<.112&&Math.abs(Vt*Math.cos(o.angle)+Ct*Math.sin(o.angle))<.28)&&(u=!0,g("#observation").textContent=(d?"":"\u627E\u5230\u4E86\uFF01")+c[1],g("[data-act=locate]").textContent=c[0])}}m.onpointerdown=J=>{P===null&&(p.hidden&&$(),P=J.pointerId,m.setPointerCapture(P),rt(J))},m.onpointermove=J=>{P===J.pointerId&&rt(J)},m.onlostpointercapture=m.onpointercancel=m.onpointerup=J=>{P===J.pointerId&&(P=null)};function ct(){let J=M?"\u6682\u505C":T>=1?"\u91CD\u64AD":"\u64AD\u653E";b.setAttribute("aria-label",J),b.title=J,b.innerHTML=Xe(M?"pause":T>=1?"reset":"play")}function xt(){bn(v,n.dots,y?0:Math.round(T*600)/600,n.theme,!0,n.seed,y);let J=g("[data-act=before]");if(J.textContent=y?"\u56DE\u5230\u6B64\u523B":"\u770B\u9884\u60F3",J.setAttribute("aria-pressed",String(y)),c&&!i){let mt=T===1&&!y;g("[data-act=locate]").textContent=mt?h&&!u&&!d?"\u5E2E\u6211\u627E":c[0]:"\u627E\u4E0D\u540C",h&&(g("#observation").textContent=y?"\u8FD9\u662F\u5165\u7BB1\u524D\u7684\u9884\u60F3\u3002\u5BF9\u7167\u6210\u753B\uFF0C\u627E\u627E\u591A\u51FA\u6765\u7684\u75D5\u8FF9\u3002":mt?u||d?(u&&!d?"\u627E\u5230\u4E86\uFF01":"")+c[1]:h:"\u7559\u610F\u539F\u7A3F\u4EE5\u5916\u7684\u53D8\u5316\u3002")}_.value=Math.round(T*600),g("[data-act=export]").disabled=y;let ht=g(".actions [data-act=album]");ht&&ht.dataset.at!==_.value&&(ht.dataset.act="save",ht.innerHTML=Xe("save")+"\u62CD\u7167\u5165\u518C");let Tt=g("[data-act=save]");Tt&&(Tt.disabled=y),g("#counter").textContent=y?"\u9884\u60F3":Fh(+_.value),g("[data-act=end]").disabled=T===1&&!y,V=T,D()}function wt(){cancelAnimationFrame(L),M=!1,F=null,ct()}function Bt(J){H||!M||(F!==null&&(T=Math.min(1,T+(J-F)*R/36e6)),F=J,(Math.round(T*600)!==Math.round(V*600)||T===1)&&xt(),R===1&&T<1&&(g("#counter").textContent=Fh(Math.floor(T*600))+":"+String(Math.floor(T*36e3)%60).padStart(2,"0")),T===1?(wt(),e()):L=requestAnimationFrame(Bt))}function Q(){M||(y=!1,T===1&&(T=0),M=!0,ct(),xt(),L=requestAnimationFrame(Bt))}return _.oninput=()=>{y=!1,T=Number(_.value)/600,wt(),xt()},xt(),ct(),a&&$(),!T&&!r&&!a&&(matchMedia("(prefers-reduced-motion: reduce)").matches?(T=1,xt(),ct()):Q()),{pause:wt,capture(){return wt(),T=Math.round(T*600)/600,xt(),Math.round(T*600)},stop(){H=!0,wt()},act(J){if(J==="speed"&&(R=R===1800?3600:R===3600?1:1800,g("[data-act=speed]").textContent=R+"\xD7",F=null,xt()),J==="play"&&(M?wt():Q()),J==="before"&&(wt(),y=!y,ct(),xt()),J==="end"&&(y=!1,T=1,wt(),xt()),J==="locate"&&c&&(y=!1,T=1,wt(),u||(d=!0),z=.5+.44*o.focus[0],tt=.5+.44*o.focus[1],p.hidden&&$(),xt(),h||(g("#observation").textContent=c[1])),J==="lens"&&$(),J==="center"||J==="outer"){y=!1;let ht=J==="outer";T=1,wt(),z=ht?.5+.79*.44:.5,tt=.5,p.hidden&&$(),xt(),g("#observation").textContent=ht?"\u661F\u70B9\u4E4B\u95F4\u6709\u7A7A\u9699\uFF0C\u8F6E\u5ED3\u5F88\u6E05\u695A\u3002\u4E00\u4E2A\u83CC\u843D\u91CC\u4E5F\u53EF\u4EE5\u6709\u8BB8\u591A\u7EC6\u80DE\u3002":"\u82B1\u5FC3\u7684\u5F69\u70B9\u5F7C\u6B64\u91CD\u53E0\uFF0C\u5F88\u96BE\u6570\u6E05\u3002\u5012\u56DE\u5F00\u5934\uFF0C\u770B\u770B\u5B83\u4EEC\u600E\u6837\u8FDE\u6210\u4E00\u7247\u3002"}}}}var je,pr,Nd,Zi,Oh=0,mr=!1,Fd=[[76,0,79,81,0,79,76,72],[74,0,76,0,79,0,0,0],[72,76,0,79,81,0,84,0],[83,79,0,74,0,0,71,74],[76,0,79,0,84,83,81,79],[76,0,72,74,0,76,0,0],[77,0,76,74,72,0,74,0],[79,0,0,0,0,0,0,0],[84,0,83,79,0,76,0,79],[81,0,76,0,74,0,0,0],[72,0,74,76,0,79,0,81],[79,76,0,74,71,0,0,0],[69,72,76,0,79,0,76,0],[77,0,81,0,84,81,79,0],[76,0,74,72,0,71,74,0],[72,0,0,0,0,0,67,71]],G_=[48,43,45,43,48,45,41,43,45,41,48,43,45,41,43,48];function Vl(n,t,e,i,s){let r=je.createOscillator(),a=je.createGain();r.type=s,r.frequency.value=n,a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(i,t+.008),a.gain.exponentialRampToValueAtTime(1e-4,t+e),r.connect(a),a.connect(pr),r.start(t),r.stop(t+e+.01)}function Od(){if(!(!mr||document.hidden))for(Zi<je.currentTime&&(Zi=je.currentTime+.025);Zi<je.currentTime+.28;){let n=(Oh>>3)%16,t=Oh%8,e=G_[n],i=s=>440*2**((s-69)/12);Fd[n][t]&&Vl(i(Fd[n][t]),Zi,.34,.026,"square"),t%2===0&&Vl(i(e+(t===4?7:0)),Zi,.42,.052,"triangle"),t%2&&Vl(i(e+[0,19,0,24,0,19,0,12][t]),Zi,.14,.012,"square"),Zi+=.19,Oh++}}function ya(n){if(!(n===mr&&(!n||je?.state==="running")))try{if(!n){mr=!1,clearInterval(Nd),pr&&pr.gain.setTargetAtTime(0,je.currentTime,.012);return}if(je||(je=new(window.AudioContext||window.webkitAudioContext),pr=je.createGain(),pr.connect(je.destination)),je.state==="suspended"&&je.resume().catch(()=>{}),mr)return;mr=!0,pr.gain.setTargetAtTime(.85,je.currentTime,.018),Zi=je.currentTime+.08,Od(),Nd=setInterval(Od,110)}catch{}}function ba(n=[660]){if(mr)try{n.forEach((t,e)=>Vl(t,je.currentTime+e*.11,.3,.046,"sine"))}catch{}}var Bd="agar.v1.",Ma=Array.from({length:12},(n,t)=>"art"+t),xr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function gn(n){if(!n)throw new Error("Invalid painting")}function Bh(n){return xr[n>>12]+xr[n>>6&63]+xr[n&63]}function zh(n,t){return xr.indexOf(n[t])*4096+xr.indexOf(n[t+1])*64+xr.indexOf(n[t+2])}function H_(n){gn(typeof n=="string"&&n.length<=32e3*9&&n.length%9===0&&!/[^A-Za-z0-9_-]/.test(n));let t=[];for(let e=0;e<n.length;e+=9){let i=zh(n,e)-1e5,s=zh(n,e+3)-1e5,r=zh(n,e+6);t.push([i/1e5,s/1e5,(r>>3)/1e5,r&7])}return t}function zd(n){let t="";for(let[e,i,s,r]of n)t+=Bh(Math.round(e*1e5)+1e5)+Bh(Math.round(i*1e5)+1e5)+Bh(Math.round(s*1e5)*8+r);return t}function Sa(n,t,e,i=!1){let{name:s="",theme:r,guide:a}=n,o=i?H_(n.dots):n.dots;gn(typeof s=="string"&&s.length<=256&&Number.isInteger(r)&&r>=0&&r<=2),gn(Array.isArray(o)&&o.length<=32e3);let l={name:s,theme:r,dots:i?o:[]};for(let c of o){gn(Array.isArray(c)&&c.length===4);let[h,u,d,f]=c;gn(Number.isFinite(h)&&Number.isFinite(u)&&Math.abs(h)<=1&&Math.abs(u)<=1&&h*h+u*u<=1.00002),gn(Number.isFinite(d)&&d>=1e-5&&d<=.32767&&Number.isInteger(f)&&f>=0&&f<8),i||l.dots.push([h||0,u||0,d,f])}return t==="draft"||t==="practice"?(t==="practice"&&(gn(Number.isInteger(n.seedCount)&&n.seedCount>=0&&n.seedCount<=o.length),l.seedCount=n.seedCount),a!=null&&(gn(Number.isInteger(a)&&a>=0&&a<6),l.guide=a)):(gn(o.length&&Number.isSafeInteger(e)&&e>0&&e<=864e13),n.minute!=null&&(gn(Number.isInteger(n.minute)&&n.minute>=0&&n.minute<=600),l.minute=n.minute),n.seed!=null&&(gn(Number.isInteger(n.seed)&&n.seed>0&&n.seed<=2000000009),l.seed=n.seed),l.date=e,l.id=e.toString(36)+Ma.indexOf(t).toString(36)),l}function kd(n,t){let e=Sa(n,t?"practice":"draft");return JSON.stringify({format:"agar.v1",tutorial:t,art:{...e,dots:zd(e.dots)}})}function Vd(n,t){let e=JSON.parse(n);return gn(e.format==="agar.v1"&&e.tutorial===t),Sa(e.art,t?"practice":"draft",null,!0)}async function Gd(n,t=()=>{}){let e=new Set,i=new Map,s=new Map;async function r(x){try{let g=await n.get(Bd+x);if(g===null||g==="null")return null;gn(typeof g=="string");let m=JSON.parse(g);if(x==="sound")return gn(typeof m=="boolean"),m;let p=Sa(m,x,m.date,!0);return Ma.includes(x)&&s.set(p.id,x),p}catch{return e.add(x),null}}let[a,o,l,...c]=await Promise.all(["sound","draft","practice",...Ma].map(r));e.size&&t("\u90E8\u5206\u8BB0\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u4FDD\u7559\u539F\u5B58\u6863");let h=c.filter(Boolean).sort((x,g)=>g.date-x.date),u=h[0]?.date||0;function d(x,g){let m=async()=>{try{if(!e.has(x)){let b=g&&g.dots?{...g,dots:zd(g.dots)}:g;if(await n.set(Bd+x,JSON.stringify(b))!==!1)return!0}}catch{}let _=x==="sound"?"\u58F0\u97F3\u8BBE\u7F6E":Ma.includes(x)?"\u4F5C\u54C1\u96C6":"\u8349\u7A3F";return t(_+"\u672A\u80FD\u4FDD\u5B58\uFF0C\u672C\u6B21\u66F4\u6539\u4EC5\u5728\u5F53\u524D\u9875\u9762\u6709\u6548"),!1},p=i.get(x),v=p?p.then(m):m();return i.set(x,v),v.then(()=>{i.get(x)===v&&i.delete(x)}),v}function f(){return t("\u753B\u4F5C\u6570\u636E\u6709\u8BEF\uFF0C\u672A\u4FDD\u5B58"),!1}return{items:h,draft:o,practice:l,sound:a??!0,async setSound(x){return this.sound=!!x,d("sound",this.sound)},async setDraft(x,g=!1){let m=g?"practice":"draft";try{this[m]=x===null?null:Sa(x,m)}catch{return f()}return d(m,this[m])},async add(x){let g=new Set(s.values()),m=Ma.filter(b=>!g.has(b)),p=m.find(b=>!e.has(b))||m[0];if(!p)return t("\u4F5C\u54C1\u96C6\u5DF2\u6EE1\uFF0C\u79FB\u9664\u4E00\u5E45\u540E\u518D\u4FDD\u5B58"),!1;let v=Math.max(Date.now(),u+1),_;try{_=Sa(x,p,v)}catch{return f()}return u=v,s.set(_.id,p),h.unshift(_),d(p,_)},async remove(x){let g=s.get(x);return g?(s.delete(x),h.splice(h.findIndex(m=>m.id===x),1),d(g,null)):!1}}}function Xd(n,t,e,i){let s=t?"\u7EC3\u4E60":"\u81EA\u7531\u753B";e("\u8349\u7A3F\u6587\u4EF6",`<p>\u4E0B\u8F7D\u53EF\u7F16\u8F91\u7684${s}\u8349\u7A3F\uFF0C\u6362\u6D4F\u89C8\u5668\u4E5F\u80FD\u63A5\u7740\u753B\u3002\u5728\u76F8\u540C\u6A21\u5F0F\u4E0B\u6253\u5F00\u6587\u4EF6\u5373\u53EF\u6062\u590D\u7B14\u8FF9\u3002</p>
 <div class="row decisions"><button id="exportDraft" class="cta">\u4E0B\u8F7D\u8349\u7A3F</button>
 <button id="openDraft" class="soft">\u6253\u5F00\u8349\u7A3F</button></div>
 <input hidden type="file" accept=".json" id="pickDraft"><p role="status" id="draftInfo"></p>`);let r=document.querySelector("#pickDraft"),a=document.querySelector("#draftInfo");document.querySelector("#exportDraft").onclick=()=>{let o=document.createElement("a");o.href=URL.createObjectURL(new Blob([kd(n,t)],{type:"application/json"})),o.download="\u83CC\u843D\u753B\u5BA4-"+s+"\u8349\u7A3F.json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4)},document.querySelector("#openDraft").onclick=()=>r.click(),r.onchange=async()=>{let o=r.files[0];if(o)try{if(o.size>32e4)throw Error();let l=Vd(await o.text(),t);if(!r.isConnected)return;e("\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F","<p>\u7528\u8FD9\u4EFD"+s+'\u8349\u7A3F\u66FF\u6362\u5F53\u524D\u753B\u677F\u3002\u4F5C\u54C1\u96C6\u4F1A\u4FDD\u7559\u3002</p><button class="cta" id="restoreDraft">\u786E\u8BA4\u66FF\u6362</button>'),document.querySelector("#restoreDraft").onclick=()=>i(l)}catch{a.textContent="\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u9009\u53D6\u83CC\u843D\u753B\u5BA4\u4E0B\u8F7D\u7684"+s+"\u8349\u7A3F\u6587\u4EF6\u3002"}}}var Hd,kh=new Set;function Wd(n,t){return Hd??(Hd=new Promise((e,i)=>{let s=indexedDB.open("agar-atelier",1);s.onupgradeneeded=()=>s.result.createObjectStore("records"),s.onsuccess=()=>e(s.result),s.onblocked=s.onerror=()=>i(Error("storage"))})),Hd.then(e=>new Promise((i,s)=>{let r=e.transaction("records",t===void 0?"readonly":"readwrite"),a=r.objectStore("records"),o=t===void 0?a.get(n):a.put(t,n);r.oncomplete=()=>i(o.result),r.onabort=()=>s(r.error)}))}var qd={async get(n){let t;try{t=localStorage.getItem(n)}catch{}try{let e=await Wd(n);if(e!==void 0||t===void 0)return kh.add(n),e??null}catch(e){if(t===void 0)throw e}return t},async set(n,t){if(!kh.has(n))try{if(localStorage.setItem(n,t),localStorage.getItem(n)===t)return}catch{}await Wd(n,t),kh.add(n)},async saveImage(n,t){let e=document.createElement("a");e.href=n,e.download="\u83CC\u843D\u753B\u5BA4-"+t.replace(/[\\/:*?"<>|]/g,"_")+".png",document.body.appendChild(e),e.click(),e.remove()}};var Vh="data:image/webp;base64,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";var Se=n=>document.querySelector(n),ai=Se("#ui"),Xn=Se("#overlay"),Gl=Se("#room"),wa=qd,Zd={data:{counts:["\u221E","\u221E","\u221E"],inks:255},has:()=>!0,settle(){},spend:()=>!0},Jd="agar.notice.1.3.1",Qt,on,Qe,qh,ee,Ki,Un,ke,gr,$d,Hl,Gh=!1,$h=null,Kd=!0,Wl=!1,Xl=null;function Si(n){clearTimeout($d);let t=Se("#toast");t.textContent=n,t.classList.add("show"),$d=setTimeout(()=>t.classList.remove("show"),3200)}function wi(n,t,e=""){Ki?.pause(),Xn.firstChild||(Hl=document.activeElement),ai.setAttribute("inert",""),Xn.innerHTML=`<div class="veil"><section role="dialog" aria-modal="true" aria-labelledby="title" class="dialog ${e}">
 <div class="row dialogTitle"><h2 id="title">${n}</h2>${Ve("close","\u5173\u95ED","close")}</div>
 <div class="scroll">${t}</div></section></div>`,Se(".dialog").tabIndex=-1,Se(".dialog").focus({preventScroll:!0})}function Yh(){ke==="home"&&!Xn.firstChild&&window.dispatchEvent(new Event("agar:ready"))}function ws(){ai.removeAttribute("inert"),Xn.innerHTML="",Hl?.isConnected&&Hl.focus({preventScroll:!0}),Hl=null,Gh&&(Gh=!1,Kd&&wa.set(Jd,"seen").catch(()=>{}),Yh())}function X_(){wi("\u79D1\u666E\u4E0E\u58F0\u660E",`<div class="book">
 <article><canvas id="miniDish"></canvas><h3>\u4E00\u9897\u5C0F\u70B9\u91CC\u4F4F\u7740\u8C01\uFF1F</h3>
 <p>\u8089\u773C\u770B\u5230\u7684\u4E00\u4E2A\u83CC\u843D\u901A\u5E38\u662F\u8BB8\u591A\u5FAE\u751F\u7269\u7EC6\u80DE\u805A\u5728\u4E00\u8D77\u5F62\u6210\u7684\u3002\u5B83\u53EF\u80FD\u4ECE\u4E00\u4E2A\u7EC6\u80DE\u5F00\u59CB\uFF0C\u4E5F\u53EF\u80FD\u4ECE\u4E00\u5C0F\u56E2\u7EC6\u80DE\u5F00\u59CB\u3002</p></article>
 <article><h3>\u4F1A\u957F\u5927\u7684\u753B</h3><p>\u5728\u743C\u8102\u827A\u672F\uFF08Agar Art\uFF09\u91CC\uFF0C\u4EBA\u4EEC\u7528\u5FAE\u751F\u7269\u7684\u8272\u5F69\u4F5C\u753B\u3002\u843D\u7B14\u65F6\uFF0C\u6D45\u75D5\u6807\u51FA\u7B14\u8FF9\uFF0C\u865A\u7EBF\u5708\u8868\u793A\u4F60\u8BBE\u60F3\u7684\u989C\u8272\u548C\u8303\u56F4\u3002\u5165\u7BB1\u540E\uFF0C\u6709\u4E9B\u5730\u65B9\u957F\u5F97\u5BC6\uFF0C\u6709\u4E9B\u5730\u65B9\u4F1A\u7559\u767D\u3002</p></article>
 ${It("notes","\u7FFB\u5F00\u89C2\u5BDF\u624B\u518C","book","soft")}
 <article style="margin-top:1em"><h3>\u753B\u5BA4\u7684\u7EA6\u5B9A</h3><p>\u672C\u4F5C\u4F9B\u79D1\u666E\u4E0E\u5A31\u4E50\u3002\u56FE\u9274\u4ECB\u7ECD\u771F\u5B9E\u7269\u79CD\u548C\u8272\u7D20\uFF0C\u6E38\u620F\u4E0D\u4FDD\u8BC1\u6240\u5217\u83CC\u682A\u5728\u8FD9\u4E9B\u5E73\u677F\u4E0A\u7684\u5B9E\u9645\u751F\u957F\u60C5\u51B5\u3001\u989C\u8272\u6216\u5F62\u6001\u3002\u8272\u5F69\u3001\u6BD4\u4F8B\u3001\u653E\u5927\u6548\u679C\u548C\u751F\u957F\u8282\u594F\u7ECF\u8FC7\u827A\u672F\u8BBE\u8BA1\uFF0C\u4E0D\u80FD\u636E\u6B64\u9274\u5B9A\u83CC\u79CD\u6216\u6307\u5BFC\u5B9E\u9645\u5B9E\u9A8C\u3002</p></article>
 <small>\u53C2\u8003 \xB7 OpenStax\u300AMicrobiology\u300B9.1\u3000/\u3000\u7F8E\u56FD\u5FAE\u751F\u7269\u5B66\u4F1A ASM Agar Art Contest</small>
 <div class="byline row">Asa\u7684AI Lab \xB7 v1.3.1<div class="fill"></div>${It("news","\u7248\u672C\u516C\u544A","info","soft")}</div></div>`),va(Se("#miniDish"),Fe[2])}function jd(){wi("\u6B22\u8FCE\u6765\u5230\u83CC\u843D\u753B\u5BA4",`<div class="welcome">
 <div class="introArt"><canvas></canvas><canvas></canvas><canvas></canvas></div>
 <p><b>\u7B2C\u4E00\u6B21\u6765\uFF1F</b> \u65B0\u624B\u4F53\u9A8C\u91CC\u5E73\u677F\u548C\u8272\u7BA1\u4E0D\u9650\u91CF\uFF0C\u76F4\u63A5\u753B\u5C31\u597D\u3002\u81EA\u7531\u7ED8\u753B\u65F6\u5230\u5B89\u5168\u67DC\u914D\u677F\uFF0C\u518D\u5230\u51B0\u7BB1\u53D6\u8272\u3002\u62D6\u52A8\u65F6\u949F\uFF0C\u5C31\u80FD\u62CD\u4E0B\u559C\u6B22\u7684\u77AC\u95F4\u3002</p>
 <p class="fine"><b>v1.3.1</b> \xB7 \u753B\u677F\u9876\u90E8\u65B0\u589E\u300C\u53C2\u8003\u56FE\u300D\uFF0C\u53EF\u4EE5\u9009\u7167\u7247\u3001\u8C03\u5927\u5C0F\u548C\u4E0D\u900F\u660E\u5EA6\u3002\u4FEE\u590D\u4E86\u6A2A\u5C4F\u65F6\u753B\u5BA4\u88AB\u538B\u6241\u7684\u95EE\u9898\u3002\u5DF2\u6709\u8349\u7A3F\u3001\u4F5C\u54C1\u548C\u5E93\u5B58\u90FD\u4F1A\u4FDD\u7559\u3002</p>
 ${It("close","\u8FDB\u5165\u753B\u5BA4","next","cta orange")}</div>`,"welcomeCard"),document.querySelectorAll(".introArt canvas").forEach((n,t)=>va(n,Fe[[1,0,4][t]]))}function Ts(n){Ki?.stop(),Ki=null,Xn.firstChild&&ws(),ke=n,ai.innerHTML=""}function Zh(){return Qt.items[0]||Fe[0]}function ql(n=!1){Ts("home"),ee=null,Un=null,$h=null,Xl=null,ai.innerHTML=fu(Qt.sound,!!Qt.draft),on.setPlate();let t=Zh();on.exhibit(t.dots,t.theme,t.seed,t.minute),n||on.focus("home"),n||Yh()}function q_(n){let t=n==="learn",e=t?"hood":n;Ts("station");let i=Zh(),[s,r,a,o]={learn:["\u661F\u5149\u5C0F\u82B1",Qt.practice?"\u4E0A\u6B21\u7684\u7B14\u8FF9\u8FD8\u5728\u3002\u7EC3\u4E60\u65F6\u5E73\u677F\u548C\u8272\u7BA1\u4E0D\u9650\u91CF\u3002":"\u82B1\u5FC3\u548C\u661F\u70B9\u5DF2\u7ECF\u753B\u597D\u3002\u8BD5\u7740\u6DFB\u51E0\u7247\u82B1\u74E3\uFF0C\u5E73\u677F\u548C\u8272\u7BA1\u90FD\u53EF\u4EE5\u968F\u4FBF\u7528\u3002","lesson",Qt.practice?"\u7EE7\u7EED\u7EC3\u4E60":"\u753B\u51FA\u82B1\u74E3"],box:["\u57F9\u517B\u7BB1","\u5E73\u677F\u5DF2\u5012\u7F6E\uFF0C\u76BF\u76D6\u5728\u4E0B\u65B9\u3002\u62D6\u52A8\u6A21\u62DF\u65F6\u949F\uFF0C\u770B\u770B\u753B\u9762\u4EC0\u4E48\u65F6\u5019\u5F00\u59CB\u8FDE\u6210\u4E00\u7247\u3002","demo","\u770B\u751F\u957F\u56DE\u653E"],scope:["\u663E\u5FAE\u955C","\u7528\u653E\u5927\u955C\u5728\u4F5C\u54C1\u4E0A\u6ED1\u52A8\uFF0C\u770B\u770B\u5C0F\u5706\u70B9\u7684\u8FB9\u7F18\u3001\u8272\u5F69\u548C\u5149\u6CFD\u3002\u8FD9\u91CC\u5C55\u793A\u7684\u662F\u753B\u4F5C\u7EB9\u7406\u3002","observe","\u653E\u5927\u770B\u770B"]}[n];t&&(ee=new Mi(Qt.practice,!0));let l=t?ee.art:i;if(e==="hood"){let c=t?l:Qt.draft;on.setPlate(c?.dots,c?.theme)}on.focus(e,e==="box"),ai.innerHTML=`<div class="nav">${Ve("home","\u56DE\u5230\u753B\u5BA4","back")}${It("guide","\u79D1\u666E\u4E0E\u58F0\u660E","book","pill")}</div>
 <aside class="step">
 <div class="eyebrow">${Xe(e)}${t?"\u65B0\u624B\u4F53\u9A8C\u30001 / 3":"\u8BBE\u5907\u63A2\u7D22"}</div>
 <h2>${s}</h2><p>${r}</p>
 ${e==="hood"?"":`<div class="example"><canvas></canvas>${Ss(l.name)}</div>`}
 ${It(a,o,"next","cta orange")}${t&&Qt.practice?It("restart","\u4ECE\u5934\u7EC3\u4E60",null,"soft"):""}</aside>`,Se(".example canvas")&&va(Se(".example canvas"),l,220)}function Hh(n){let t=ke==="pad"?ee:null,e=t?.pendingTemplate,i=e?Fe[Number(e.split("-")[1])]:t?.art,s=i?Array.from(new Set([...e?[]:[t.color],...i.dots.map(r=>r[3])])):[];Qe.settle(),Ts("bench"),qh=_u({stock:Qe,place:n,theme:i?.theme??Qt.draft?.theme??0,needed:s,model:on.model,exit(r,a,o){if(on.finish?.(),!t&&!o)return ql();let l=t||new Mi(Qt.draft);if(t||(l.guide=Qt.draft?.guide),!t&&a!=null&&Qe.has(a)?l.color=a:!t&&!Qe.has(l.color)&&Qe.data.inks&&(l.color=Qe.data.inks.toString(2).length-1),l.pendingTemplate=null,on.focus("hood"),Ji(l),e&&o&&Qe.data.counts[i.theme])return l.act(e);r!=null&&l.act("gel-"+r)}})}function Qd(n){let{dots:t,name:e,theme:i}=n.art,s={dots:t,name:e,theme:i,guide:n.guide};return n.tutorial&&(s.seedCount=t.filter(r=>n.seedDots.has(r)).length),s}function Jh(n){let t=Qd(n),e=Qt.setDraft(n.tutorial||t.dots.length||t.guide!=null||t.theme?t:null,n.tutorial);n.saving=e,n.status="\u4FDD\u5B58\u4E2D\u2026";let i=Se("#saveState");i&&(i.textContent=n.status),e.then(s=>{e===n.saving&&(n.status=s?"\u8349\u7A3F\u5DF2\u4FDD\u5B58":"\u4EC5\u672C\u6B21\u6709\u6548",ee===n&&Se("#saveState")&&(Se("#saveState").textContent=n.status))})}function Ji(n){Ts("pad"),ee=n,ee.mount({action:$l,stock:n.tutorial?Zd:Qe,dialog:wi,close:ws,notify:Si,changed:()=>Jh(n)}),Se("#saveState").textContent=n.status||(n.tutorial?"\u7EC3\u4E60 \xB7 \u4E0D\u9650\u91CF":"\u81EA\u52A8\u5B58\u8349\u7A3F")}function $_(){let n=new Mi(Qt.draft);!Qe.has(n.color)&&Qe.data.inks&&(n.color=Qe.data.inks.toString(2).length-1),!Qt.draft&&!Qe.data.counts[0]&&Qe.data.counts.some(Boolean)&&(n.art.theme=Qe.data.counts.findIndex(Boolean)),n.guide=Qt.draft?.guide,Ji(n)}function Wh(n,t){Ts("result"),Un=n,gr=t;let e=t==="learn"&&Un.dots.length>=ee.seedDots.size&&Un.dots.slice(0,ee.seedDots.size).every(i=>ee.seedDots.has(i));Ki=Ud(Un,{source:gr,compare:e,onFinish(){Qt.sound&&ba([523,659,784,1047])}})}function Y_(){let n=ee.tutorial?Zd:Qe;if(!ee.ready)return;if(n.settle(),!n.data.counts[ee.art.theme])return Hh("hood");if(ee.art.dots.some(e=>!n.has(e[3])))return Hh("cold");Ts("transfer");let t=ee;ai.innerHTML=`<div class="nav">${Ve("edit","\u8FD4\u56DE\u753B\u677F","back")}</div><div class="journey">${Xe("box")}${t.tutorial?"\u65B0\u624B\u4F53\u9A8C\u30002 / 3\u3000\xB7\u3000":""}\u7FFB\u8F6C\u5E73\u677F \xB7 \u5012\u7F6E\u5165\u7BB1\u2026</div>`,on.transfer(t.art.dots,t.art.theme,()=>{ke==="transfer"&&on.focus("box",!1,()=>{ke==="transfer"&&n.spend(t.art.theme)&&Wh({...t.art,seed:lu(t.tutorial)},t.tutorial?"learn":"own")},null,510)})}function Xh(){Ts("album"),ee=null,on.focus("table");let n=Qt.items;ai.innerHTML=`<section class="library">
 <div class="row shelfTitle">${Ve("home","\u56DE\u5230\u753B\u5BA4","back")}<h2>\u4F5C\u54C1\u96C6</h2><small>${n.length} / ${12}</small><div class="fill"></div>${It("free",Qt.draft?"\u7EE7\u7EED\u521B\u4F5C":"\u53BB\u753B\u753B","brush","cta orange")}</div>
 <div class="shelves">${n.length?`<div class="collection">${n.map((t,e)=>`<div class="printTile">
 ${It("open-"+e,`<canvas data-preview="${e}"></canvas><b>${Ss(t.name)}</b>`)}
 <div class="row"><small>${new Date(t.date).toLocaleDateString("zh-CN")}</small>${Ve("remove-"+e,"\u5220\u9664\u4F5C\u54C1","trash")}</div></div>`).join("")}</div>`:`<div class="blank">${vr("album")}<h2>\u7ED9\u7B2C\u4E00\u5E45\u753B\u7559\u4E86\u4F4D\u7F6E</h2><p>\u753B\u5B8C\u540E\u70B9\u300C\u6536\u5165\u4F5C\u54C1\u96C6\u300D\uFF0C\u5C31\u80FD\u5728\u8FD9\u91CC\u56DE\u653E\u548C\u518D\u521B\u4F5C\u3002</p>${It("learn","\u753B\u4E00\u6735\u661F\u5149\u5C0F\u82B1","star","cta")}</div>`}</div></section>`,Nh(ai,n)}function Z_(n){wi("\u4ECE\u4F5C\u54C1\u96C6\u79FB\u9664\uFF1F",`<p>\u5C06\u5220\u9664\u300A${Ss(n.name)}\u300B\u3002\u5DF2\u7ECF\u5BFC\u51FA\u7684\u56FE\u7247\u4F1A\u4FDD\u7559\u3002</p>
 <div class="row decisions">${It("close","\u4FDD\u7559",null,"soft")}${It("delete-"+n.id,"\u5220\u9664\u4F5C\u54C1","trash","soft danger")}</div>`)}function J_(n){let t={name:n.name,theme:n.theme,dots:n.dots};Qt.draft?(Xl=t,wi("\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F",`<p>\u81EA\u7531\u753B\u677F\u4E0A\u5DF2\u6709\u4E00\u4EFD\u8349\u7A3F\u3002\u7528\u8FD9\u5E45\u4F5C\u54C1\u7EE7\u7EED\u753B\u4F1A\u66FF\u6362\u8349\u7A3F\uFF0C\u4F5C\u54C1\u96C6\u91CC\u7684\u539F\u753B\u4F1A\u4FDD\u7559\u3002</p>
  <div class="row decisions">${It("close","\u53D6\u6D88",null,"soft")}${It("replace","\u66FF\u6362\u8349\u7A3F","pen","cta")}</div>`)):tp(t)}function tp(n){Qt.setDraft(n),Xl=null,Ji(new Mi(n))}function ep(){ee?.tutorial&&ee.ready&&ee.art!==$h?wi("\u8981\u79BB\u5F00\u7EC3\u4E60\u5417\uFF1F",`<p>\u7EC3\u4E60\u548C\u81EA\u7531\u7ED8\u753B\u5206\u5F00\u5B58\u6863\u3002${ee.status||""}\u3002</p>
  <div class="row decisions">${It("leave","\u79BB\u5F00\u7EC3\u4E60",null,"soft")}${It("close","\u7EE7\u7EED\u7EC3\u4E60","brush","cta")}</div>`):ql()}function K_(){let n=Ki.capture();if(Qt.items.length>=12){Si("\u4F5C\u54C1\u96C6\u5DF2\u6EE1\uFF0C\u53EF\u5148\u5BFC\u51FA\u56FE\u7247\u6216\u79FB\u9664\u4E00\u5E45\u4F5C\u54C1");return}wi("\u62CD\u7167\u5165\u518C \xB7 "+Se("#counter").textContent,`<form id="nameArt"><input aria-label="\u4F5C\u54C1\u540D\u79F0" class="name" required maxlength="18" autocomplete="off">
 <button class="cta orange">${Xe("save")}\u6536\u5165\u4F5C\u54C1\u96C6</button></form>`);let t=Se("#nameArt"),e=t.querySelector("input");e.value=Un.name||"\u6211\u7684\u753B\u4F5C "+(Qt.items.length+1),e.focus({preventScroll:!0}),e.select(),e.oninput=()=>{t.querySelector("button").disabled=!e.value.trim()},t.onsubmit=async i=>{i.preventDefault();let s=e.value.trim();if(!s||Wl)return;Wl=!0;let r=Un,a=Qt.items.length,o=Qt.add({...Un,name:s,minute:n});if(ws(),Qt.items.length>a){ee&&["learn","own"].includes(gr)&&(ee.art={...ee.art,name:s},ee.tutorial&&($h=ee.art),Jh(ee)),Un={...r,name:s},Se(".result header strong").textContent=s;let l=Se("[data-act=save]");l.disabled=!0;let c=await o;l.isConnected&&(l.innerHTML=Xe(c?"check":"info")+(c?"\u67E5\u770B\u4F5C\u54C1\u96C6":"\u672C\u6B21\u4F5C\u54C1\u96C6"),l.dataset.act="album",l.dataset.at=String(n),l.disabled=!1),c&&(Si("\u5DF2\u6536\u5165\u4F5C\u54C1\u96C6"),Qt.sound&&ba([523,784,1047]))}Wl=!1}}async function j_(){let n=Ki.capture(),t=Se("[data-act=export]");t.disabled=!0;try{let e=Un.name||"\u65E0\u9898";await wa.saveImage(Dd({...Un,minute:n},e),e),Si("\u5DF2\u53D1\u8D77 PNG \u4E0B\u8F7D")}catch{Si("\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u4E0B\u8F7D\u6743\u9650")}t.disabled=!1}function np(){let n=Se(".corner");n&&(n.outerHTML=ec(Qt.sound))}function Q_(){if(Xn.firstChild)return ws();if(ke==="bench")return qh("lab-exit");if(ke==="transfer")return $l("edit");if(ke==="result"&&gr==="album")return Xh();ke!=="home"&&ep()}function $l(n){if(n==="close")return ws();if(n==="guide")return X_();if(n==="news")return jd();if(ke==="bench"&&n.startsWith("lab-"))return qh(n);if(["hood","cold","steam"].includes(n))return Hh(n);if(n==="notes"||n==="quiz")return yu(wi,n==="quiz"?2:0,null,ws);if(n==="audio"){Qt.setSound(!Qt.sound),ya(Qt.sound),np(),Qt.sound&&ba([659,880]);return}if(n==="screen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch(()=>Si("\u5F53\u524D\u7A97\u53E3\u4E0D\u652F\u6301\u5168\u5C4F"));return}if(n==="turn")return au();if(n==="reset")return on.focus("home");if(n==="home"||n==="exit-pad")return ep();if(n==="leave")return ql();if(["learn","scope","box"].includes(n))return q_(n);if(n==="restart")return Ji(new Mi(null,!0));if(n==="lesson")return Ji(ee);if(n==="files"&&ke==="pad")return Xd(Qd(ee),ee.tutorial,wi,t=>{let e=new Mi(t,ee.tutorial);e.guide=t.guide,Ji(e),Jh(e)});if(n==="free")return $_();if(n==="demo"||n==="observe")return Wh(Zh(),n==="demo"?"demo":"scope");if(n==="album")return Xh();if(n==="develop")return Y_();if(n.startsWith("open-"))return Wh(Qt.items[+n.slice(5)],"album");if(n.startsWith("remove-"))return Z_(Qt.items[+n.slice(7)]);if(n.startsWith("delete-"))return Qt.remove(n.slice(7)).then(t=>{t&&Si("\u4F5C\u54C1\u5DF2\u79FB\u9664")}),Xh();if(n==="save"&&!Wl)return K_();if(n==="export")return j_();if(n==="replace")return tp(Xl);if(n==="edit")return ke==="transfer"?(on.setPlate(ee.art.dots,ee.art.theme),on.focus("hood"),Ji(ee)):gr==="own"||gr==="learn"?Ji(ee):J_(Un);ke==="result"&&Ki.act(n),ke==="pad"&&ee.act(n)}function tv(){for(let n of[ai,Xn])n.addEventListener("click",t=>{if(t.target.classList.contains("veil"))return ws();let e=t.target.closest("button[data-act]");!e||e.disabled||n===ai&&Xn.firstChild||(e.dataset.act!=="audio"&&ya(Qt.sound),Qt.sound&&e.dataset.act!=="audio"&&ba([e.dataset.act.startsWith("ink-")?784:552]),$l(e.dataset.act))});document.addEventListener("keydown",n=>{if(!(n.defaultPrevented||Se(".asa-sheet[open]"))){if(n.key==="Escape"){Q_();return}if(Xn.firstChild){if(n.key==="Tab"){let t=Xn.querySelectorAll("button:not(:disabled),input"),e=t[0],i=t[t.length-1];n.shiftKey&&(document.activeElement===e||document.activeElement===Se(".dialog"))?(i.focus(),n.preventDefault()):!n.shiftKey&&document.activeElement===i&&(e.focus(),n.preventDefault())}return}ke==="pad"&&(n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="z"&&(n.preventDefault(),ee.act(n.shiftKey?"redo":"undo"))}}),document.addEventListener("visibilitychange",()=>{document.hidden?(Ki?.pause(),ya(!1)):(navigator.userActivation?.hasBeenActive&&ya(Qt.sound),ke==="pad"&&ee.update())}),document.addEventListener("fullscreenchange",np)}function ev(){try{return Ed(Gl,Vh,n=>{(ke==="home"||ke==="bench"&&n.startsWith("lab-"))&&!Xn.firstChild&&$l(n)})}catch{return Gl.innerHTML="",Gl.style.backgroundImage=`url("${Vh}")`,Gl.classList.add("flat"),{focus(n,t,e){e?.()},setPlate(){},exhibit(){},transfer(n,t,e){e()}}}}async function nv(){let n=wa.get(Jd).catch(()=>(Kd=!1,null));[Qt,Qe]=await Promise.all([Gd(wa,Si),gu(wa,Si)]),on=ev(),tv(),ql(!0),await n||(Gh=!0,jd()),Se("#load").remove(),Yh()}requestAnimationFrame(()=>setTimeout(()=>nv().catch(n=>{console.error(n),Se("#load").textContent="\u753B\u5BA4\u672A\u80FD\u542F\u52A8\uFF0C\u8BF7\u9000\u51FA\u540E\u91CD\u65B0\u6253\u5F00\u3002"}),0));})();

// shared drawing helpers: light filters, background photo, title letters
let gid=0;const GO="'Hiragino Kaku Gothic ProN',sans-serif",MI="'Hiragino Mincho ProN',serif";
const DEF=`<svg width="0" height="0" style="position:absolute"><defs>
<filter id="gDusk" color-interpolation-filters="sRGB"><feColorMatrix values=".95 .50 .10 0 .02  .12 .52 .06 0 -.05  .06 .14 .34 0 .02  0 0 0 1 0"/></filter>
<filter id="gNight" color-interpolation-filters="sRGB"><feColorMatrix values=".20 .16 .06 0 -.02  .16 .28 .12 0 -.01  .22 .34 .36 0 .05  0 0 0 1 0"/></filter>
<filter id="gAsa" color-interpolation-filters="sRGB"><feColorMatrix values="1 .08 .02 0 .055  .04 .98 .02 0 .045  .02 .06 .80 0 .06  0 0 0 1 0"/></filter>
<filter id="gNatsuyo" color-interpolation-filters="sRGB"><feColorMatrix values="0.16 0.128 0.048 0 -0.016 0.128 0.224 0.096 0 -0.008 0.176 0.272 0.288 0 0.04 0 0 0 1 0"/></filter>
<filter id="gNoon" color-interpolation-filters="sRGB"><feColorMatrix values="1.25 .20 .04 0 .06  .14 1.24 .06 0 .07  .06 .16 .92 0 .04  0 0 0 1 0"/></filter>
<filter id="gGrey" color-interpolation-filters="sRGB"><feColorMatrix values=".40 .44 .12 0 -.02  .36 .48 .12 0 -.02  .34 .46 .18 0 -.01  0 0 0 1 0"/></filter>
<filter id="sDusk" color-interpolation-filters="sRGB"><feColorMatrix values=".92 .08 0 0 .02  .06 .72 .02 0 -.02  .08 .06 .66 0 0  0 0 0 1 0"/></filter>
<filter id="sNight" color-interpolation-filters="sRGB"><feColorMatrix values=".42 .07 .02 0 -.01  .08 .46 .06 0 -.01  .10 .14 .46 0 .02  0 0 0 1 0"/></filter>
<filter id="sil" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .02  0 0 0 0 .03  0 0 0 0 .04  0 0 0 1 0"/></filter>
<filter id="b2"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="b20" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="20"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 -.18"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="5" seed="8"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .14  0 0 0 .9 -.34"/></filter>
<filter id="stamp" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter>
<linearGradient id="left"><stop offset="0" stop-color="#000" stop-opacity=".74"/><stop offset=".55" stop-color="#000" stop-opacity=".5"/><stop offset=".85" stop-color="#000" stop-opacity="0"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient></defs></svg>`;
const sprite=(face,x,y,k,f='',o={})=>`<g transform="translate(${x} ${y}) scale(${k})"${f?` filter="url(#${f})"`:''}>${drawAi(face,o)}</g>`;
const svg=(w,h,b,alt='')=>`<svg class="im" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${b}</svg>`;
const bg=(n,f,w=800,h=600,x='')=>`<image href="art/${n}.jpg" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"${f?` filter="url(#${f})"`:''} ${x}/>`;
const over=(w=800,h=600,v=1)=>(v?`<rect width="${w}" height="${h}" fill="url(#vig)"/>`:'')+`<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".28"/>`;
// title: letters drift like weed under water, tied by the red cord
const logo=(x,y,fs,o={})=>{const T=[...'わかめの揺れる頃に'];let s='',cx=x;const dy=[0,-9,4,-3,10,-6,5,-8,2],ro=[-3,2,-2,3,-5,3,-3,2,-2];T.forEach((c,i)=>{const k=c=='揺'?1.5:/[頃]/.test(c)?1.12:1,w=fs*k*.93;s+=`<text transform="translate(${cx+w/2} ${y+dy[i]*fs/80+(k>1.3?fs*.16:0)}) rotate(${ro[i]})" text-anchor="middle" font-family="${MI}" font-weight="600" font-size="${fs*k}" fill="${c=='揺'?(o.key||'#8fd6a4'):(o.col||'#fff')}" stroke="${o.st||'#07100d'}" stroke-width="${fs*.09}" stroke-linejoin="round" paint-order="stroke">${c}</text>`;cx+=w});
 return `<path d="M${x-10} ${y+fs*.42}C${x+fs*2} ${y+fs*.2} ${x+fs*3.4} ${y+fs*.78} ${x+fs*5} ${y+fs*.44}S${x+fs*8} ${y+fs*.3} ${cx+6} ${y+fs*.5}" fill="none" stroke="#c3202b" stroke-width="${fs*.055}" stroke-linecap="round"/>`+s};
const A=(n,x,y,h,f)=>`<image href="art/ai-${n}.png" x="${x}" y="${y}" height="${h}" width="${h*832/1216}"${f?` filter="url(#${f})"`:''}/>`;
const shade=(o,w=800,h=600)=>`<rect width="${w}" height="${h}" fill="url(#left)" opacity="${o}"/>`;

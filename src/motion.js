(()=>{
const c=document.querySelector('#orbit'), reduce=matchMedia('(prefers-reduced-motion: reduce)')
if(c){
 const ctx=c.getContext('2d'),btn=document.querySelector('#pause')
 let visible=true,running=!reduce.matches,time=0,last=0,frame,x=0,y=0,tx=0,ty=0
 const {cos,sin,PI}=Math
 const identity=[1,0,0,0,1,0,0,0,1]
 let rotation=identity,drag=null,paint
 // Apply each drag around the screen axes, even after a full turn.
 function rotate(dx,dy){
   const angle=Math.hypot(dx,dy)
   if(!angle)return
   const a=-dy/angle,b=dx/angle,u=cos(angle),v=sin(angle),k=1-u
   const m=[u+a*a*k,a*b*k,b*v,a*b*k,u+b*b*k,-a*v,-b*v,a*v,u]
   rotation=m.map((_,i)=>{
     const r=i-i%3,j=i%3
     return m[r]*rotation[j]+m[r+1]*rotation[j+3]+m[r+2]*rotation[j+6]
   })
   repaint()
 }
 function repaint(){
   if(!paint)paint=requestAnimationFrame(()=>{paint=0;draw()})
 }
 function draw(){
 const w=Math.min(1440,Math.round(c.clientWidth*Math.min(devicePixelRatio,2)))
 if(!w)return
 if(c.width!==w){c.width=w;c.height=Math.round(w*.86)}
 ctx.setTransform(w/640,0,0,w/640,w*.5,c.height*.5)
 ctx.clearRect(-325,-280,650,560)
 x+=(tx-x)*.08;y+=(ty-y)*.08
 const spin=.34+.075*sin(time*.38)+x,tilt=.12+.045*cos(time*.31)+y*.25
 // Fine elliptical light trails behind the ribbon.
 ctx.save()
 ctx.rotate(-.42+x*.3)
 for(let n=0;n<3;n++){
   const rx=295+n*9,ry=150+n*22,phase=time*.2+n*2.1
   ctx.strokeStyle='rgba(154,212,255,.2)'
   ctx.lineWidth=.95
   ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,2*PI);ctx.stroke()
   const px=rx*cos(phase),py=ry*sin(phase)
   const light=ctx.createRadialGradient(px,py,0,px,py,14)
   light.addColorStop(0,'white');light.addColorStop(.16,'#92faff')
   light.addColorStop(.25,'#57ceff80');light.addColorStop(1,'#57ceff00')
   ctx.fillStyle=light;ctx.fillRect(px-14,py-14,28,28)
 }
 ctx.restore()
 const pts=[]
 for(let i=0;i<=460;i++){
 const t=i*PI/230,u=sin(t)+2*sin(2*t),v=cos(t)-2*cos(2*t),z=-1.18*sin(3*t)
 const a=u*cos(spin)-v*sin(spin),b=u*sin(spin)+v*cos(spin)
 const d=b*cos(tilt)-z*sin(tilt),depth=b*sin(tilt)+z*cos(tilt),m=rotation
 pts.push([(m[0]*a+m[1]*d+m[2]*depth)*80,
   (m[3]*a+m[4]*d+m[5]*depth)*70+14,
   m[6]*a+m[7]*d+m[8]*depth,t])
 }
 const strips=pts.slice(0,-1).map((p,i)=>({p,q:pts[i+1],z:p[2]})).sort((a,b)=>a.z-b.z)
 for(const {p,q,z} of strips){
 const ang=Math.atan2(q[1]-p[1],q[0]-p[0]),r=34+5*cos(3*p[3]+time*.34),l=Math.hypot(q[1]-p[1],q[0]-p[0])
 ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(ang)
 const g=ctx.createLinearGradient(0,-r,0,r),h=214+20*sin(p[3]*2+time*.15),k=1+z*7+4*cos(p[3]*5-time*.55)
 for(const [s,d,j] of [[0,75,0],[.025,94,-8],[.06,65,-14],[.14,53,-4],[.34,37,8],[.55,49,4],[.73,64,-10],[.86,86,-19],[.91,96,-10],[1,48,-3]])g.addColorStop(s,'hsl('+(h+j)+' 96% '+Math.min(99,d+k)+'%)')
 ctx.fillStyle=g;ctx.fillRect(-1.6,-r,l+3.2,2*r)
 ctx.fillStyle='rgba(255,255,255,.19)'
 for(let j=-8;j<9;j+=2)ctx.fillRect(-1.5,j*r/10,l+3,.5)
 ctx.restore()
 }
 }
 function tick(now){if(!running)return;if(!drag&&now-last>32){time+=Math.min(60,now-last)/1000;last=now;draw()}frame=requestAnimationFrame(tick)}
 function update(){document.documentElement.classList.toggle('motion-paused',!running);cancelAnimationFrame(frame);btn.textContent=running?'Ⅱ':'▶';btn.setAttribute('aria-label',running?'Pause animation':'Play animation');draw();if(running&&visible)frame=requestAnimationFrame(tick)}
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   update()
 }).observe(c)
 btn.onclick=()=>{running=!running;update()}
 c.onpointerdown=e=>{
   if(drag||e.button!==0)return
   c.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,x:e.clientX,y:e.clientY}
   tx=x;ty=y
 }
 c.onpointermove=e=>{
   if(!drag){
     if(running&&e.pointerType==='mouse'){
       tx=(e.offsetX/c.clientWidth-.5)*.24
       ty=(e.offsetY/c.clientHeight-.5)*.26
     }
     return
   }
   if(e.pointerId!==drag.id)return
   rotate((e.clientX-drag.x)*2*PI/c.clientWidth,(e.clientY-drag.y)*2*PI/c.clientHeight)
   drag.x=e.clientX;drag.y=e.clientY
 }
 c.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null}
 c.onpointerleave=()=>{if(!drag&&running)tx=ty=0}
 function reset(){rotation=identity;x=y=tx=ty=0;repaint()}
 c.ondblclick=reset
 c.onkeydown=e=>{
   const step=PI/12
   const delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key]
   if(delta)rotate(...delta)
   else if(e.key==='Home')reset()
   else return
   e.preventDefault()
 }
 addEventListener('resize',draw);reduce.onchange=()=>{running=!reduce.matches;update()};update()
}
const tabs=[...document.querySelectorAll('.switch button')]
tabs.forEach((b,i)=>{
 b.onkeydown=e=>{
   const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key]
   if(next===undefined)return
   e.preventDefault()
   tabs[next].focus()
   tabs[next].click()
 }
 b.onclick=()=>{
 document.querySelector("#products").style.setProperty("--light",b.style.getPropertyValue("--tone"))
 tabs.forEach((a,j)=>{a.setAttribute('aria-pressed',String(i===j));document.getElementById('demo'+j).hidden=i!==j})
 }
})
})()


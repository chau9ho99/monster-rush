const winterArenas=['watchtree','nutcracker','silent-choir','antler-eclipse'].map(name=>
  ['','-awakened'].map(suffix=>{
    const image=new Image();
    image.src='assets/yule-'+name+suffix+'.webp';
    return image;
  })
);

function drawWinterArena(stage,wave,time,x,y) {
  const [quiet,awakened]=winterArenas[stage-1];
  if (!quiet.complete || !quiet.naturalWidth) return;
  const reveal=wave===3 ? (reducedMotion ? 1 : clamp((time-33)/1.8,0,1)) : 0;
  ctx.save();
  ctx.translate(-12-x,-10-y);
  const w=width+24,h=height+20;
  if (reveal<1) ctx.drawImage(quiet,0,0,w,h);
  if (reveal>0) {
    ctx.globalAlpha=reveal;
    ctx.drawImage(awakened,0,0,w,h);
    ctx.globalAlpha=1;
  }
  const t=reducedMotion ? 0 : time;
  const curse=wave>1 ? (reducedMotion ? 1 : clamp((time-16)/2,0,1)) : 0;
  if (stage===1) {
    ctx.fillStyle='rgba(32,0,18,'+(.28*curse)+')';ctx.fillRect(0,0,w,h);
    // Lights travel round the branches, then turn red as the power fails.
    for (let i=0;i<26;i++) {
      const k=i/26;
      const px=w*(.51+(.04+k*.22)*Math.sin(i*.9)),py=h*(.04+k*.22);
      ctx.globalAlpha=.35+.55*(.5+.5*Math.sin(t*2-i*.55));
      glow(px,py,5+k*3,curse>.5?'#ff3b40':'#ffe798');
    }
    ctx.globalAlpha=.55;
    for(let i=0;i<36;i++) {
      const py=(i*67+t*(19+i%4*12))%h,px=(i*117+10*Math.sin(t+i))%w;
      ctx.fillStyle='#ffedda';ctx.fillRect(px,py,1+i%2,2);
    }
  } else if (stage===2) {
    glow(w*.5,h*.23,w*(.12+.12*curse),'rgba(255,128,28,'+(.4+.14*Math.cos(t*2))+')');
    ctx.globalAlpha=.75*curse;
    // Crystals branch in from both edges without crossing the central firing lane.
    for(let i=0;i<22;i++){
      const side=i%2?1:-1,edge=side===1?0:w,py=(i*83)%h;
      const reach=(26+i%4*9)*curse;
      line(edge,py,edge+side*reach,py-26,'#b5faff',2);
      line(edge+side*reach*.6,py-16,edge+side*reach*.63,py-31,'#85dfff',2);
      line(edge+side*reach*.45,py-12,edge+side*reach*.8,py-10,'#85dfff',1);
    }
  } else if (stage===3) {
    for(let i=0;i<5;i++){
      const px=i%2?w-18:18,py=125+i*112;
      ctx.beginPath();ctx.moveTo(px,py);
      ctx.bezierCurveTo(px+42*Math.sin(t+i),py-42,px-34*Math.cos(t*.7+i),py-70,px,py-125);
      ctx.strokeStyle='rgba(189,155,255,'+(.11+.3*curse)+')';ctx.lineWidth=3+i%3;ctx.stroke();
    }
    if (curse) {
      const phase=(t*.30)%1;
      ctx.beginPath();ctx.ellipse(w*.50,h*.21,30+phase*190,9+phase*58,0,0,Math.PI*2);
      ctx.lineWidth=3;ctx.strokeStyle='rgba(224,197,255,'+((1-phase)*curse*.58)+')';ctx.stroke();
    }
  } else {
    ctx.fillStyle='rgba(70,11,16,'+(.26*curse)+')';ctx.fillRect(0,0,w,h);
    for(let i=0;i<18;i++){
      const py=(i*107-t*(9+i%5)+h*4)%h;
      const px=(i%2 ? w-28 : 28)+Math.sin(i+t*.5)*15;
      glow(px,py,5+i%4,curse>.5?'#ff684c':'#ffe39c');
    }
    if (curse) glow(w*.50,h*.11,w*.22,'rgba(255,98,29,'+(.23*curse)+')');
  }
  ctx.restore();
}

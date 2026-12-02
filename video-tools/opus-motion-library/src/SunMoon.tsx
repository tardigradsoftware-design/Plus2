import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, registerRoot, Sequence, staticFile, useCurrentFrame} from 'remotion';

const scenes = [
  ['GÜNEŞ & AY', 'Aynı gökyüzü. İki farklı dünya.', 'Güneş ve Ay gökyüzünde benzer büyüklükte görünür. Ama biri bir yıldız, diğeri Dünya’nın doğal uydusudur. Aralarındaki farkları keşfedelim.'],
  ['BİR YILDIZIN KALBİ', 'Enerji kaynağı: nükleer füzyon', 'Güneş, çekirdeğinde hidrojeni helyuma dönüştürür. Nükleer füzyon denen bu süreç enerji açığa çıkarır. Dünya’ya ulaşan ışık ve ısı buradan gelir.'],
  ['8 DAKİKA 20 SANİYE', 'Güneş ışığının Dünya yolculuğu', 'Güneş ışığı Dünya’ya yaklaşık sekiz dakika yirmi saniyede ulaşır. Yani Güneş’e baktığımızda onun birkaç dakika önceki halini görürüz. Güneş’e doğrudan bakmayın.'],
  ['AY IŞIK ÜRETMEZ', 'Gördüğümüz ışık, Güneş’in yansıması.', 'Ay, Güneş gibi kendi ışığını üretmez. Geceleri gördüğümüz parlaklık, yüzeyinden yansıyan Güneş ışığıdır. Ay ışığı, aslında bize dolaylı yoldan ulaşan Güneş ışığıdır.'],
  ['AY NEDEN ŞEKİL DEĞİŞTİRİR?', 'Değişen Ay değil, görüş açımız.', 'Ay’ın yarısı Güneş tarafından aydınlatılır. Dünya çevresinde dolanırken bu aydınlık kısmı farklı açılardan görürüz. Evreler böyle oluşur; normal evrelerin nedeni Dünya’nın gölgesi değildir.'],
  ['KOZMİK BİR DENGE', 'Güneş enerji verir. Ay gelgitleri etkiler.', 'Ay’ın çekimi gelgitlerde önemli rol oynar; Güneş de katkıda bulunur. Güneş yaşam için enerji sağlar. Biri yıldızımız, diğeri yakın komşumuz: aynı gökyüzünün iki farklı kahramanı.'],
];
const Sun: React.FC<{x?:number;y?:number;r?:number}> = ({x=540,y=800,r=210}) => <g>
  <circle cx={x} cy={y} r={r*1.4} fill="url(#glow)"/>
  {Array.from({length:16},(_,i)=><line key={i} x1={x+Math.cos(i*Math.PI/8)*r*1.13} y1={y+Math.sin(i*Math.PI/8)*r*1.13} x2={x+Math.cos(i*Math.PI/8)*r*1.26} y2={y+Math.sin(i*Math.PI/8)*r*1.26} stroke="#fdb956" strokeWidth="5"/>)}
  <circle cx={x} cy={y} r={r} fill="url(#sun)"/>
</g>;
const Moon: React.FC<{x?:number;y?:number;r?:number}> = ({x=540,y=800,r=200}) => <g>
  <circle cx={x} cy={y} r={r} fill="#dce3ed"/>
  {[[.3,-.2,.2],[-.4,.3,.14],[-.25,-.45,.12],[.25,.5,.1]].map(([a,b,c],i)=><circle key={i} cx={x+a*r} cy={y+b*r} r={c*r} fill="#aab8cc"/>)}
  <path d={`M ${x} ${y-r} A ${r} ${r} 0 0 1 ${x} ${y+r} A ${r*.4} ${r} 0 0 0 ${x} ${y-r}`} fill="#172638" opacity=".7"/>
</g>;
const Clip: React.FC<{i:number}> = ({i}) => {
  const f=useCurrentFrame(); const t=f/30;
  const alpha=interpolate(f,[0,12,282,299],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{opacity:alpha}}>
    <div style={{position:'absolute',top:155,left:84,color:'#f6c778',fontSize:27,letterSpacing:6}}>GÖKYÜZÜ NOTLARI / 0{i+1}</div>
    <div style={{position:'absolute',top:255,left:80,right:80,fontSize:i===4?72:84,fontWeight:800,lineHeight:1.08,letterSpacing:-3}}>{scenes[i][0]}</div>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <defs><radialGradient id="sun"><stop stopColor="#fff6b1"/><stop offset=".6" stopColor="#ffbf4b"/><stop offset="1" stopColor="#f76c30"/></radialGradient><radialGradient id="glow"><stop stopColor="#f8b33c" stopOpacity=".5"/><stop offset="1" stopColor="#f8b33c" stopOpacity="0"/></radialGradient></defs>
      {i===0&&<><Sun x={350} y={850} r={205}/><Moon x={760} y={1040} r={140}/></>}
      {i===1&&<><Sun r={260}/><circle cx="540" cy="800" r={95+Math.sin(t*2)*8} fill="#fff7c4"/><text x="540" y="815" fill="#a04716" fontSize="38" textAnchor="middle">H → He</text></>}
      {i===2&&<><Sun x={230} y={740} r={135}/><line x1="370" y1="740" x2="830" y2="1040" stroke="#ffda85" strokeWidth="4" strokeDasharray="15 20"/><circle cx={370+(t%3)/3*460} cy={740+(t%3)/3*300} r="15" fill="#fff5bd"/><circle cx="830" cy="1040" r="100" fill="#409de2"/><ellipse cx="820" cy="1025" rx="45" ry="75" fill="#62bb9a"/><text x="540" y="1240" fill="#ffdb96" fontSize="60" textAnchor="middle">≈ 150 milyon km</text></>}
      {i===3&&<><Sun x={180} y={750} r={110}/><Moon x={700} y={890} r={205}/><path d="M 310 750 L 650 820 L 400 1170" stroke="#ffdb96" fill="none" strokeWidth="6" strokeDasharray="15 15"/><text x="410" y="1240" fill="#dce3ed" fontSize="38">YANSIYAN IŞIK</text></>}
      {i===4&&<>{[0,1,2,3].map((p)=><g key={p}><circle cx={240+p%2*570} cy={760+Math.floor(p/2)*350} r="112" fill="#253649"/><clipPath id={'phase'+p}><circle cx={240+p%2*570} cy={760+Math.floor(p/2)*350} r="112"/></clipPath><circle cx={240+p%2*570+(p===0?180:p===1?80:p===2?0:-80)} cy={760+Math.floor(p/2)*350} r="112" fill="#e2e7ee" clipPath={`url(#phase${p})`}/></g>)}</>}
      {i===5&&<><Sun x={230} y={710} r={125}/><ellipse cx="540" cy="1020" rx="230" ry="185" fill="none" stroke="#70b9ed" strokeWidth="4"/><circle cx="540" cy="1020" r="170" fill="#398dc8"/><ellipse cx="540" cy="1020" rx="200" ry="160" fill="none" stroke="#a0dcfc" strokeWidth="14" opacity=".6"/><Moon x={540+350*Math.cos(t*.4)} y={1020+250*Math.sin(t*.4)} r={65}/></>}
    </svg>
    <div style={{position:'absolute',top:1340,left:80,right:80,color:'#ffda96',fontSize:44,fontWeight:600,lineHeight:1.3}}>{scenes[i][1]}</div>
    <div style={{position:'absolute',top:1500,left:80,right:80,fontSize:35,lineHeight:1.55,color:'#ced8e9'}}>{scenes[i][2]}</div>
  </AbsoluteFill>;
};
const Film: React.FC = () => {
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 65% 40%, #142b43, #050b17 75%)',color:'#f4f6fc',fontFamily:'DejaVu Sans, sans-serif'}}>
 {Array.from({length:65},(_,i)=><div key={i} style={{position:'absolute',left:(i*173%1080),top:(i*277%1920),width:3,height:3,borderRadius:3,background:'#c4dbf5',opacity:.15+(i%5)*.1}}/>)}
 {scenes.map((_,i)=><Sequence key={i} from={i*300} durationInFrames={300}><Clip i={i}/></Sequence>)}
 <Audio src={staticFile('sun-moon/narration.wav')}/>
 <div style={{position:'absolute',bottom:60,left:80,right:80,color:'#8292ab',fontSize:23,display:'flex',justifyContent:'space-between'}}><span>Şematik gösterim · Ölçekli değildir</span><span>{String(Math.min(60,Math.floor(f/30))).padStart(2,'0')} / 60</span></div>
 <div style={{position:'absolute',bottom:0,height:6,background:'#ffd58a',width:`${f/1800*100}%`}}/>
 </AbsoluteFill>;
};
registerRoot(()=><Composition id="SunMoon" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800}/>);

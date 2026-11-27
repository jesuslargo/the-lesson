import {load} from './font.mjs'
import fs from 'fs'
const f=load(500)
const TRACK=-0.02*2048 // tight headline tracking
const OUT='/workspace/the-lesson-design/logo'
fs.mkdirSync(OUT,{recursive:true})

// custom glyphs: return {d, adv, top(optional extra height)}
const custom={
  flagL(){ // L whose stem is a flagstick with a pennant
    const d=[
      // the stick rises above the cap height, like a pin on the green
      'M165 0L165-1780L393-1780L393-196L1068-196L1068 0Z',
      // pennant flying from the top of the stick
      'M393-1780L900-1620L393-1460Z',
    ].join('')
    return {d,adv:1158,bb:[165,-1780,1068,0]}
  },
  cupO(){ // o drawn as the cup, ball dropping in
    const o=f.charToGlyph('o').getPath(0,0,2048).toPathData(1)
    const r=128, cx=619, cy=-163-r-36
    const ball=`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`
    return {d:o+ball,adv:1237,bb:[96,-1132,1141,23]}
  },
  teeT(){ // T as a tee, with a ball sitting on it
    // crossbar keeps the T's width; its top dips into a shallow cup that cradles the ball
    const head='M90-1490L520-1490Q668-1390 817-1490L1247-1490L1247-1294L784-1294L730 -60L668.5 0L607 -60L553-1294L90-1294Z'
    const r=190, cx=668.5, cy=-1490-r+95
    const ball=`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`
    return {d:head+ball,adv:1337,bb:[90,-1490-2*190+95,1247,0]}
  },
}

function word(text, sub){ // sub: {index: customFn}
  let x=0, parts=[]
  const sp=f.charToGlyph(' ').advanceWidth
  ;[...text].forEach((c,i)=>{
    if(c===' '){x+=sp+TRACK;return}
    if(sub[i]){const g=custom[sub[i]](); parts.push(`<path transform="translate(${x.toFixed(1)} 0)" d="${g.d}"/>`); x+=g.adv+TRACK; return}
    const g=f.charToGlyph(c); parts.push(`<path d="${g.getPath(x,0,2048).toPathData(1)}"/>`); x+=g.advanceWidth+TRACK
  })
  return {svg:parts.join(''), width:x-TRACK}
}

const concepts={
  'a-flagstick':{name:'Flagstick L',text:'The Lesson',sub:{4:'flagL'},mark:'flagL'},
  'b-holed':{name:'Holed o',text:'The Lesson',sub:{8:'cupO'},mark:'cupO'},
  'c-tee':{name:'Tee T',text:'The Lesson',sub:{0:'teeT'},mark:'teeT'},
}
const top=-1900, bottom=60 // vertical bounds covering ball over T
const manifest={}
for(const [id,c] of Object.entries(concepts)){
  const w=word(c.text,c.sub); const m0=custom[c.mark]()
  const pad=0
  const t=Math.min(-1490,m0.bb[1]); const vb=`0 ${t-10} ${w.width.toFixed(0)} ${-t+40}`
  const wordSvg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="currentColor" role="img" aria-label="The Lesson">${w.svg}</svg>`
  fs.writeFileSync(`${OUT}/${id}-wordmark.svg`,wordSvg)
  const m=custom[c.mark]()
  // mark alone, cropped to a square box with glyph centered
  const markSvg=(bg,fg,size=1024,scale=0.5)=>{
    // glyph occupies x 0..adv, y top..bottom; center it
    const [x1,y1,x2,y2]=m.bb, gw=x2-x1, gh=y2-y1, s=size*scale/Math.max(gw,gh)
    const tx=size/2-(x1+gw/2)*s, ty=size/2-(y1+gh/2)*s
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${bg?`<rect width="${size}" height="${size}" fill="${bg}"/>`:''}<path fill="${fg}" transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(5)})" d="${m.d}"/></svg>`
  }
  fs.writeFileSync(`${OUT}/${id}-mark.svg`,markSvg(null,'currentColor'))
  fs.writeFileSync(`${OUT}/${id}-icon-1024.svg`,markSvg('#1E4D36','#FFFFFF'))
  manifest[id]={name:c.name, vb, wordInner:w.svg, width:w.width, mark:m}
}
fs.writeFileSync('/tmp/logo/manifest.json',JSON.stringify(manifest))
console.log('ok')

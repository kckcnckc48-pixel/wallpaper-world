const fs=require('fs');
const ext=/\.(jpe?g|png|webp|gif|svg)$/i;
const items=fs.readdirSync('.').filter(f=>ext.test(f)).sort().map(f=>{
  const p=f.replace(ext,'').replace(/-/g,' ').split('__');
  return {file:f,cat:p.length>1?p[0].trim():'عام',title:(p[1]||p[0]).trim()};
});
fs.writeFileSync('images.json',JSON.stringify({site:'wallpaper_world2010',tagline:'خلفيات وصور مجانية للتحميل',items}));

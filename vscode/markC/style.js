// 扩展宿主与设置页使用同一个格式化器，避免预览、标题和目录各自编号。
const AtlasStyle = (() => {
  const palettes = {
    night: ['#FFD166', '#63C8FF', '#65E6BD', '#D9A6FF'],
    day: ['#904600', '#085D99', '#006E59', '#773599'],
    ocean: ['#A8E8FF', '#74C2FD', '#8DAAFF', '#AFA3FF'],
    paper: ['#F2F2F2', '#D5DBE0', '#BBC4CD', '#A5ADB6']
  };
  const presets = {
    night: '经典 · 四色', day: '浅色编辑器', ocean: '深海蓝', paper: '灰阶',
  };
  const formats = {decimal:'数字 1', padded:'补零 01', upper:'字母 A', lower:'字母 a',
    roman:'罗马 I', chinese:'中文 一', none:'隐藏本级编号'};
  const modes = {tree:'分级 1.2.3', flat:'全文连续', local:'仅当前层'};
  const base = () => ({
    hideMarkers:true, numberHeadings:true, mode:'tree', separator:'.',
    start:1, pad:2, sidebar:true, showLines:true,
    levels:palettes.night.map((color,i)=>({
      color, size:18-i, font:'Microsoft YaHei', bold:i===0, italic:false,
      underline:false, format:'decimal', prefix:'', suffix:''
    }))
  });
  const bool = (v,d) => typeof v === 'boolean' ? v : d;
  const int = (v,d,min,max) => Number.isInteger(v) && v>=min && v<=max ? v : d;
  const text = (v,d) => typeof v === 'string' && /^[^\x00-\x1f\x7f]{0,12}$/u.test(v) ? v : d;
  // 字体名用于 CSS 声明，只允许单个字体名，拒绝引号、分号和 URL。
  const validFont = v => typeof v === 'string' && /^[\p{L}\p{M}\p{N} _.-]{0,64}$/u.test(v);
  function normalize(raw) {
    const d=base(), x=raw||{};
    for(const k of ['hideMarkers','numberHeadings','sidebar','showLines']) d[k]=bool(x[k],d[k]);
    if(typeof x.mode==='string' && Object.hasOwn(modes,x.mode)) d.mode=x.mode;
    d.separator=text(x.separator,d.separator);
    d.start=int(x.start,1,1,999);
    d.pad=int(x.pad,2,2,5);
    d.levels.forEach((l,i)=>{
      const row=x.levels?.[i]||{};
      if(typeof row.color==='string' && /^#[\da-f]{6}$/i.test(row.color)) l.color=row.color;
      if(validFont(row.font)) l.font=row.font.trim();
      if(typeof row.format==='string' && Object.hasOwn(formats,row.format)) l.format=row.format;
      l.size=int(row.size,l.size,9,40);
      for(const k of ['bold','italic','underline']) l[k]=bool(row[k],l[k]);
      for(const k of ['prefix','suffix']) l[k]=text(row[k],'');
    });
    return d;
  }
  function numeral(n,format,pad) {
    if(format==='none') return '';
    if(format==='padded') return String(n).padStart(pad,'0');
    if(format==='upper'||format==='lower'){
      let out='';
      while(n>0){n--; out=String.fromCharCode(65+n%26)+out; n=Math.floor(n/26);}
      return format==='upper'?out:out.toLowerCase();
    }
    if(format==='roman' && n<=3999) {
      let out='';
      for(const [value,symbol] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]){
        while(n>=value){out+=symbol;n-=value;}
      }
      return out;
    }
    if(format==='chinese' && n<10000){
      const digits='零一二三四五六七八九';
      let out='',zero=false;
      for(let i=3;i>=0;i--){
        const v=Math.floor(n/10**i)%10;
        if(!v){zero=!!out;continue;}
        if(zero) out+='零';
        if(!(i===1 && v===1 && !out)) out+=digits[v];
        out+=['','十','百','千'][i];
        zero=false;
      }
      return out;
    }
    return String(n);
  }
  function ordinal(profile,level,index,serial,parentParts=[]) {
    const row=profile.levels[level-1];
    const value=(profile.mode==='flat'?serial:index)+profile.start;
    const segment=numeral(value,row.format,profile.pad);
    const parts=segment ? [...parentParts,segment] : parentParts;
    const label=profile.mode==='tree'?parts.join(profile.separator):segment;
    return {parts, number:profile.numberHeadings && segment ? row.prefix+label+row.suffix : ''};
  }
  function read(vscode,uri) {
    const cfg=vscode.workspace.getConfiguration('headingFolds',uri);
    return normalize({...cfg.get('profile',{}), hideMarkers:cfg.get('hideMarkers',true),
      numberHeadings:cfg.get('numberHeadings',true)});
  }
  return {base, normalize, ordinal, read, formats, modes, palettes, presets, validFont};
})();
if(typeof module!=='undefined') module.exports=AtlasStyle;

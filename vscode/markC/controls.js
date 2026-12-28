const api=acquireVsCodeApi();
const $=id=>document.getElementById(id);
const levelFields=['font','size','color','bold','italic','underline','prefix','suffix','format'];
const globalFields=['mode','start','pad','separator','numberHeadings','hideMarkers','sidebar','showLines'];
const drafts={};
let scope='user', saved, profile, level=0;
const clone=x=>JSON.parse(JSON.stringify(x));
const dirty=()=>JSON.stringify(saved)!==JSON.stringify(profile);
const status=msg=>{$('status').textContent=msg;};
const busy=value=>{
  $('scope').disabled=value;
  document.querySelector('.layout').inert=value;
  for(const id of ['save','inherit','reset','revert']) $(id).disabled=value;
};
busy(true);
for(const [id, choices] of [['mode',AtlasStyle.modes],['format',AtlasStyle.formats],['palette',AtlasStyle.presets]]) {
  for(const [value,label] of Object.entries(choices)) $(id).add(new Option(label,value));
}
function selectLevel(i){
  if(!valid())return;
  level=i; show();
}
for(let i=0;i<4;i++){
  const b=document.createElement('button');
  b.textContent='一二三四'[i]+'级';
  b.onclick=()=>selectLevel(i);
  $('tabs').append(b);
}
function valid(){
  if(!profile)return false;
  for(const id of ['font','hex','size','start','pad']){
    if(!$(id).reportValidity())return false;
  }
  return true;
}
function preview(){
  const box=$('preview');
  box.replaceChildren();
  const numbers=[];
  let visible=0;
  const counts=[0,0,0,0];
  const sample=[[1,'设备管理'],[2,'状态读取'],[3,'离线处理'],[4,'返回错误码'],[4,'记录状态'],[3,'在线处理'],[2,'按键采样'],[1,'通信管理']];
  sample.forEach(([depth,label])=>{
    const i=depth-1, row=profile.levels[i];
    const value=AtlasStyle.ordinal(profile,depth,counts[i]++,row.format==="none"?visible:visible++,numbers[i-1]);
    numbers[i]=value.parts;
    counts.fill(0,i+1);
    const text=document.createElement('div');
    const marker=profile.hideMarkers?'':'// '+'#'.repeat(depth)+' ';
    text.textContent=marker+(value.number?value.number+' ':'')+label;
    Object.assign(text.style,{fontFamily:row.font||'var(--vscode-editor-font-family)',fontSize:row.size+'px',
      color:row.color,fontWeight:row.bold?'bold':'normal',fontStyle:row.italic?'italic':'normal',
      textDecoration:row.underline?'underline':'none',marginLeft:i*12+'px'});
    text.classList.toggle('active',level===i);
    text.onclick=()=>selectLevel(i);
    box.append(text);
  });
  $('separator').disabled=profile.mode!=='tree';
  $('save').disabled=$('revert').disabled=!dirty();
  status(dirty()?'尚未保存':'');
}
function show(){
  Array.from($('tabs').children).forEach((b,i)=>b.classList.toggle('on',i===level));
  for(const id of [...globalFields,...levelFields]){
    const input=$(id),value=(globalFields.includes(id)?profile:profile.levels[level])[id];
    input.setCustomValidity('');
    if(input.type==='checkbox') input.checked=value;
    else input.value=value;
  }
  $('hex').setCustomValidity('');
  $('hex').value=profile.levels[level].color;
  preview();
}
for(const id of [...globalFields,...levelFields,'hex']){
  const input=$(id);
  input.oninput=()=>{
    const target=globalFields.includes(id)?profile:profile.levels[level];
    const value=input.type==='number'?input.valueAsNumber:input.type==='checkbox'?input.checked:input.value;
    if(id==='hex')input.setCustomValidity(/^#[a-f0-9]{6}$/i.test(value)?'':'请输入 #RRGGBB 色值');
    if(id==='font')input.setCustomValidity(AtlasStyle.validFont(value)?'':'请输入单个字体名，可用中文、英文、数字、空格、短横线、下划线和点号。');
    if(!input.checkValidity()){status('请检查输入');return;}
    if(id==='hex')$('color').value=value;
    if(id==='color'){$('hex').value=value;$('hex').setCustomValidity('');}
    target[id==='hex'?'color':id]=value;
    preview();
  };
}
$('palette').onchange=()=>{
  const colors=AtlasStyle.palettes[$('palette').value];
  if(colors) profile.levels.forEach((r,i)=>r.color=colors[i]);
  $('palette').value=''; show();
};
$('copy').onclick=()=>{if(valid()){profile.levels.forEach(r=>r.font=profile.levels[level].font);show();}};
$('resetLevel').onclick=()=>{profile.levels[level]=AtlasStyle.base().levels[level];show();};
$('reset').onclick=()=>{profile=AtlasStyle.base();show();};
$('revert').onclick=()=>{profile=clone(saved);show();};
$('scope').onchange=()=>{
  if(!valid()){$('scope').value=scope;return;}
  drafts[scope]=dirty()?profile:null;
  busy(true);
  api.postMessage({type:'load',scope:$('scope').value});
};
$('save').onclick=()=>{
  if(!valid())return;
  busy(true);status('保存中…');drafts[scope]=null;
  api.postMessage({type:'save',scope,value:profile});
};
$('inherit').onclick=()=>{
  busy(true);drafts[scope]=null;
  api.postMessage({type:'inherit',scope});
};
window.addEventListener('message',event=>{
  const msg=event.data;
  busy(false);
  if(msg.type==='error'){status(msg.notice);return;}
  scope=msg.scope;
  $('scope').value=scope;
  $('scope').options[1].disabled=!msg.workspace;
  $('inherit').hidden=scope!=='workspace';
  $('override').textContent=msg.overridden?'当前工作区有独立设置，优先于用户设置。':'';
  saved=msg.value;
  profile=drafts[scope]||clone(saved);
  show();
  if(msg.notice)status(msg.notice);
});
api.postMessage({type:'ready'});

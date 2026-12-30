const {Plugin,PluginSettingTab,Setting,ItemView,Notice}=require('obsidian')
const ID='starry-home'
function run(fn){return async()=>{try{await fn()}catch(e){new Notice(e.message)}}}
const ORBIT_VIEW='starry-theme-colors'
const schemes={'雾蓝灰':['#181A20','#99B9EA','#B5AADF','#E1A4B9'],'月光银':['#1B1C1F','#C4CEDC','#A9B8C9','#DCB59A'],'蓝紫星轨':['#171822','#93ADFF','#BF9CF9','#F0A7CD'],'暮色玫瑰':['#211B21','#E7A6B9','#CFB6E9','#EDBA91'],'纸白':['#FAF9F6','#335D94','#69528B','#A83A61']}
const colorKeys=['bg','primary','secondary','accent']
const rgbOf=x=>x.match(/[a-f0-9]{2}/ig).map(v=>parseInt(v,16))
const bright=x=>{const [r,g,b]=rgbOf(x);return r*.299+g*.587+b*.114>146}
function validPalette(list){return Array.isArray(list)&&list.length===4&&list.every(x=>/^#[a-f0-9]{6}$/i.test(x))}
function setupColors(p){
 const style=document.createElement('style');style.id='starry-theme-palette';document.head.append(style)
 p.colors=()=>validPalette(p.s.palette)?p.s.palette:schemes[document.body.classList.contains('theme-light')?'纸白':'雾蓝灰']
 p.paintColors=()=>{
 const list=p.colors(),light=bright(list[0])
 const vars=validPalette(p.s.palette)?colorKeys.map((k,i)=>'--op-'+k+':'+list[i]+';--op-'+k+'-rgb:'+rgbOf(list[i]).join(',')+';').join('')+'--op-shade:'+(light?'96%':'84%')+';--op-on:'+(bright(list[1])?'#151821':'#fff')+';--op-fg:'+(light?'#292E39':'#F2F4F9')+';':''
 style.textContent='body.theme-dark,body.theme-light{'+vars+'}'
 for(const leaf of p.app.workspace.getLeavesOfType(ID))leaf.view.syncColors?.()
 for(const leaf of p.app.workspace.getLeavesOfType(ORBIT_VIEW))leaf.view.update?.()
 }
 p.setColors=(list,save=true)=>{
 if(!validPalette(list))return
 p.s.palette=list.map(v=>v.toUpperCase())
 p.paintColors()
 if(save){clearTimeout(p.colorTimer);p.colorTimer=setTimeout(()=>{p.colorTimer=null;p.saveData(p.s).catch(e=>new Notice(e.message))},120)}
 }
 p.openColors=async()=>{
 const ws=p.app.workspace
 let leaf=ws.getLeavesOfType(ORBIT_VIEW)[0]
 if(!leaf){leaf=ws.getRightLeaf(false);if(!leaf)return;await leaf.setViewState({type:ORBIT_VIEW,active:true})}
 await ws.revealLeaf(leaf)
 }
 p.registerView(ORBIT_VIEW,l=>new PalettePanel(l,p))
 p.addRibbonIcon('palette','主题配色',run(p.openColors))
 p.addCommand({id:'palette',name:'主题配色',callback:run(p.openColors)})
 p.registerEvent(p.app.workspace.on('css-change',()=>p.paintColors()))
 p.register(()=>{
 style.remove()
 if(p.colorTimer){clearTimeout(p.colorTimer);p.saveData(p.s).catch(e=>new Notice(e.message))}
 requestAnimationFrame(()=>{for(const leaf of p.app.workspace.getLeavesOfType(ID))leaf.view.syncColors?.()})
 })
 p.paintColors()
}
class PalettePanel extends ItemView{
 constructor(leaf,p){super(leaf);this.p=p}
 getViewType(){return ORBIT_VIEW}
 getDisplayText(){return '主题配色'}
 getIcon(){return 'palette'}
 async onOpen(){
 const el=this.contentEl,p=this.p;el.empty();el.classList.add('orbit-palette')
 el.createEl('h3',{text:'主题配色'})
 el.createEl('small',{text:'预设'})
 const options=Object.entries(schemes).map(([name,list])=>{
 const b=el.createEl('button',{text:name,cls:'orbit-scheme'})
 const dots=b.createSpan()
 for(const color of list)dots.createSpan().style.backgroundColor=color
 b.onclick=()=>p.setColors(list)
 return b
 })
 el.createEl('small',{text:'自定义颜色'})
 const inputs=['背景','主色','辅助色','强调色'].map((name,i)=>{
 const row=el.createDiv({cls:'orbit-tone'});row.createSpan({text:name})
 const text=row.createEl('input',{type:'text'}),sw=row.createEl('input',{type:'color'})
 text.maxLength=7;text.setAttribute('aria-label',name+' HEX');sw.setAttribute('aria-label',name);text.spellcheck=false
 const change=v=>{const copy=p.colors().slice();copy[i]=v;p.setColors(copy)}
 sw.oninput=()=>change(sw.value)
 text.onfocus=()=>text.select()
 text.oninput=()=>{let v=text.value.trim().replace(/^#/,'');if(/^[a-f0-9]{6}$/i.test(v))change('#'+v)}
 text.onblur=()=>text.value=p.colors()[i]
 text.onkeydown=e=>{if(e.key==='Enter')text.blur()}
 return [text,sw]
 })
 const reset=el.createEl('button',{cls:'orbit-reset',text:'恢复默认配色'})
 reset.onclick=()=>p.setColors(schemes['雾蓝灰'])
 const msg=el.createEl('p')
 this.update=()=>{
 const list=p.colors()
 inputs.forEach(([t,sw],i)=>{if(t!==t.ownerDocument.activeElement)t.value=list[i];sw.value=list[i]})
 options.forEach((b,i)=>b.setAttribute('aria-pressed',String(Object.values(schemes)[i].join()===list.join())))
 msg.textContent=bright(list[0])===bright(list[1])?'主色与背景明暗接近，链接可能不易辨认。':'点击色块选色，或输入 HEX 色值。配色自动保存在当前库。'
 };this.update()
 }
}
class ThemeSettings extends PluginSettingTab{
 display(){
 this.containerEl.empty()
 new Setting(this.containerEl).setName('主题配色').setDesc('五套预设与自定义颜色').addButton(b=>b.setButtonText('打开配色面板').onClick(()=>{
 this.app.setting.close()
 run(this.plugin.openColors)()
 }))
 }
}
module.exports=class StarryTheme extends Plugin{
 async onload(){
 this.s=await this.loadData()||{}
 setupColors(this)
 const tab=new ThemeSettings(this.app,this)
 tab.plugin=this
 this.addSettingTab(tab)
 }
}

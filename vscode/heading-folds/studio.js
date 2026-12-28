const fs = require('node:fs');
const {randomBytes} = require('node:crypto');
const style = require('./style');

function register(vscode, context) {
  let panel;
  context.subscriptions.push(vscode.commands.registerCommand('headingFolds.edit', () => {
    if (panel) return panel.reveal();
    const active = vscode.window.activeTextEditor?.document.uri;
    const folder = (active && vscode.workspace.getWorkspaceFolder(active)) || vscode.workspace.workspaceFolders?.[0];
    const win = vscode.window.createWebviewPanel('headingFolds.studio', '章序 · 标题设置',
      vscode.ViewColumn.Active, {enableScripts:true, retainContextWhenHidden:true, localResourceRoots:[]});
    panel=win;
    const web=win.webview;
    const read=name=>fs.readFileSync(context.asAbsolutePath(name),'utf8');
    const keys=['profile','hideMarkers','numberHeadings'];
    const cfg=vscode.workspace.getConfiguration('headingFolds',folder?.uri);
    const hasLocal=()=>keys.some(k=>cfg.inspect(k)?.workspaceValue!==undefined);
    function send(scope, notice='') {
      const local=scope==='workspace' && !!folder;
      const get=key=>local?cfgValue(key):cfgValue(key,true);
      function cfgValue(key, globalOnly=false) {
        const latest=vscode.workspace.getConfiguration('headingFolds',folder?.uri);
        const values=latest.inspect(key);
        return (globalOnly ? undefined : values?.workspaceValue) ?? values?.globalValue ?? values?.defaultValue;
      }
      const value=style.normalize({...get('profile'), hideMarkers:get('hideMarkers'), numberHeadings:get('numberHeadings')});
      const latest=vscode.workspace.getConfiguration('headingFolds',folder?.uri);
      const overridden=keys.some(k=>latest.inspect(k)?.workspaceValue!==undefined);
      web.postMessage({type:'load',scope:local?'workspace':'user',value,workspace:!!folder,notice,
        overridden:!local && overridden});
    }
    let saving=false;
    const listener=web.onDidReceiveMessage(async msg=>{
      if (saving) return;
      if (msg?.type==='ready') return send(hasLocal()?'workspace':'user');
      if (msg?.type==='load') return send(msg.scope);
      if (!['save','inherit'].includes(msg?.type)) return;
      const local=msg.scope==='workspace';
      if ((!local && msg.scope!=='user') || (local && !folder) || (!local && msg.type==='inherit')) return;
      const target=local?vscode.ConfigurationTarget.Workspace:vscode.ConfigurationTarget.Global;
      const {hideMarkers, numberHeadings, ...profile}=style.normalize(msg.value);
      const values={profile,hideMarkers,numberHeadings};
      saving=true;
      try {
        for (const key of keys) {
          await cfg.update(key,msg.type==='inherit'?undefined:values[key],target);
        }
        send(msg.scope,msg.type==='inherit'?'已恢复继承用户设置':'已保存，标题和目录已更新');
      } catch(error) {
        web.postMessage({type:'error',notice:error.message});
      } finally { saving=false; }
    });
    win.onDidDispose(()=>{listener.dispose();panel=undefined;});
    web.html=read('studio.html').replaceAll('__NONCE__',randomBytes(20).toString('hex'))
      .replace('__SCRIPT__',()=>read('style.js')+'\n'+read('controls.js'));
  }), {dispose:()=>panel?.dispose()});
}
module.exports={register};

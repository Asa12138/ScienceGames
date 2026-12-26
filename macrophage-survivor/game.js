(()=>{
const meta=document.createElement('meta')
meta.name='application-version'
meta.content="1.7.0"
document.head.appendChild(meta)
document.body.innerHTML="\n<header class=\"mast\"><div class=\"brand\"><i class=\"cell-logo\"></i>免疫观测站 <small>Immunity Observatory</small></div><span class=\"live\"><i></i> 显微视野在线</span></header>\n<main class=\"bench\">\n<aside class=\"side left\">\n<p class=\"eyebrow\">SPECIMEN ATLAS</p><h2>显微图鉴馆</h2>\n<div id=\"index-list\"></div>\n</aside>\n<section class=\"scope\" id=\"scope\" aria-label=\"竖屏游戏视野\">\n<canvas id=\"field\" aria-label=\"显微战场，拖动或用方向键移动\"></canvas>\n<fieldset id=\"home\" class=\"screen\" aria-label=\"免疫观测站\" disabled><div class=\"home-layout\">\n<div class=\"cover-top\"><button id=\"settings-open\" class=\"sound\" aria-label=\"设置\" aria-haspopup=\"dialog\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m9 4 1-2h4l1 2 2 1 2 .1 2 3.5-1.1 2V13l1.1 2-2 3.5-2 .2-2 1-1 2.3h-4l-1-2.3-2-1-2-.2L3 15l1.1-2v-2.4L3 8.6l2-3.5 2-.1Z\"/><circle cx=\"12\" cy=\"12\" r=\"3.2\"/></svg></button>\n<button id=\"wallet-pill\" class=\"funds\" aria-label=\"ATP 余额，打开细胞培养室\" aria-haspopup=\"dialog\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 2 8.5 5v10L12 22l-8.5-5V7Z M13.2 6.5l-5 6h3.6l-1 5 5-7h-3.4Z\"/></svg><b id=\"wallet\">0 ATP</b><small>培养 ›</small></button><button id=\"science-open\" aria-haspopup=\"dialog\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 6C9 4 5 4 2.5 5.2v12.5c3-.8 6-.6 9.5 1.5 3.5-2.1 6.5-2.3 9.5-1.5V5.2C19 4 15 4 12 6Zm0 0v13M5.5 8l3 .6M15.5 8.6l3-.6\"/></svg>免疫科普</button></div>\n<div class=\"titleblock\"><div class=\"title-meta\"><p>MACROPHAGE SURVIVOR <i>V1.7.0</i></p><button id=\"rank-open\" aria-label=\"查看称号和排行\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4h14v8c0 4-4 6-7 8-3-2-7-4-7-8Z M8.5 10l3.5-2.3 3.5 2.3 M8.5 13.5l3.5-2.3 3.5 2.3\"/></svg><b id=\"rank-label\">见习巡逻员</b></button></div><h1>巨噬幸存者<span>免疫防线</span></h1></div>\n<div id=\"stage\" aria-label=\"左右滑动切换出战细胞\"><canvas id=\"hero-view\" aria-hidden=\"true\"></canvas><button id=\"prev-hero\" aria-label=\"上一位细胞\">‹</button><button id=\"next-hero\" aria-label=\"下一位细胞\">›</button><p id=\"boot-status\" role=\"status\">正在准备显微视野… 如长时间停留，请重新打开。</p></div>\n<div id=\"stage-caption\" aria-live=\"polite\" aria-atomic=\"true\"><div class=\"spec-name\"><b id=\"hero-name\">巨噬细胞</b><small id=\"hero-trait\">吞噬与消化</small><small id=\"hero-active\">主动 · 伪足猛扑</small></div><div id=\"hero-stats\"><span>生命<b id=\"hero-hp\">100</b></span><span>移速<b id=\"hero-speed\">2档</b></span></div><button id=\"relic-open\" type=\"button\" aria-haspopup=\"dialog\">遗物匣<small>白细胞</small></button></div>\n<div class=\"cover-bottom\">\n<div class=\"mode-switch\" role=\"group\" aria-label=\"巡逻模式\"><button id=\"mode-campaign\" aria-pressed=\"true\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 8 3v5c0 5-5 8-8 10-3-2-8-5-8-10V6Z M8 11h8m-4-4v8\"/></svg>防线战役</button><button id=\"mode-endless\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 12c-2-3.3-3.4-5-5.8-5-5.7 0-5.7 10 0 10 2.4 0 4-2 5.8-5s3.4-5 5.8-5c5.7 0 5.7 10 0 10-2.4 0-4-2-5.8-5Z\"/></svg>无尽深渊</button></div>\n<div class=\"route-line\"><button id=\"route-open\"><b id=\"route-label\">第 1 关 · 破口初阵</b><span aria-hidden=\"true\">›</span></button><button id=\"choose-map\" disabled>器官战场</button><button id=\"new-run\" class=\"text-btn\" hidden>另开一局</button></div>\n<button id=\"start\" class=\"primary\" disabled><i class=\"play-mark\" aria-hidden=\"true\"></i><b id=\"start-label\">开始第 1 关</b><small id=\"start-meta\">60 秒实训</small></button>\n<nav class=\"dock\" aria-label=\"观测站导航\">\n<button id=\"atlas-open\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m14.5 3 4 2-4 7-4-2ZM13 11l-2 3M6 17h8M3 21h18M9 20c9 0 12-5 7.5-9.5M13.5 2.5l2.8 1.6\"/></svg><b>显微图鉴</b><small id=\"atlas-count\"></small></button>\n<button id=\"stamps-open\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 16c0-3 2-3.5 4.2-4-.3-2.5-1.7-3.5-1.7-5.2a4.5 4.5 0 1 1 9 0c0 1.7-1.4 2.7-1.7 5.2 2.2.5 4.2 1 4.2 4v1H5Z M4 21h16\"/></svg><b>成就印章</b></button>\n<button id=\"tree-open\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 2 3 3-3 3-3-3Zm0 6v4H5v4m7-4h7v4 M2 16h6v5H2Zm14 0h6v5h-6Z\"/></svg><b>技能树</b></button>\n<button id=\"rank-dock\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6.5 3h11v5c0 4-2.5 6.5-5.5 6.5S6.5 12 6.5 8Zm-.4 2H3v2.5c0 2.5 1.5 4 4.5 4m10.4-6.5H21v2.5c0 2.5-1.5 4-4.5 4 M12 15v4m-5 2h10\"/></svg><b>荣耀排行</b></button>\n<button class=\"manual\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 6C8.8 4.3 5 4.2 2 5v14c3-.8 6.8-.7 10 1 3.2-1.7 7-1.8 10-1V5c-3-.8-6.8-.7-10 1Zm0 0v14 M5 8.5l4 .4m6 0 4-.4\"/></svg><b>生存手册</b></button>\n<button id=\"share-game\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 15V3m-4.5 4.5L12 3l4.5 4.5M6 11H4v10h16V11h-2\"/></svg><b>分享游戏</b></button></nav>\n<div class=\"cover-foot\"><button id=\"statement-open\" aria-haspopup=\"dialog\">免责与科普声明 <span aria-hidden=\"true\">›</span></button><small id=\"storage-note\" role=\"status\"></small></div>\n</div></div></fieldset>\n<div id=\"hud\" hidden><div class=\"meter xp\" aria-label=\"升级经验\"><i id=\"xp\"></i></div><div class=\"hud-top\">\n<div class=\"vitals\"><div class=\"avatar\"><i></i><b id=\"level\">Lv.1</b></div>\n<div class=\"gauges\"><div class=\"meter life\" aria-label=\"生命值\"><i id=\"hp\"></i><b id=\"hpnum\">100/100</b></div>\n</div></div>\n<div class=\"telemetry\"><small id=\"clock-label\">存活时间</small><strong id=\"time\" aria-label=\"存活时间\">00:00</strong><span id=\"phase-dots\" aria-label=\"防御进程\"><i></i><i></i><i></i><i></i></span></div>\n<div class=\"combat-tally\"><span title=\"已清除目标\"><i aria-hidden=\"true\">🦠</i><b id=\"kills\">0</b></span><small id=\"virulence\" hidden></small></div>\n<button id=\"pause\" aria-label=\"暂停游戏\"><i></i><i></i></button><button id=\"time-scale\" type=\"button\" aria-label=\"切换战斗倍速\" aria-keyshortcuts=\"V\">1×</button></div>\n<div id=\"bossbar\" hidden aria-label=\"首领生命\"></div>\n<div id=\"cargo\"><span id=\"cargo-title\">溶酶体消化舱</span><b id=\"cargo-num\"></b><canvas id=\"slots\" aria-hidden=\"true\"></canvas></div>\n<div id=\"fixed-stick\" hidden aria-hidden=\"true\"><i></i></div>\n<div id=\"active-pad\" hidden><button id=\"active-1\" aria-label=\"职业主动技能\" aria-keyshortcuts=\"J Space\" title=\"职业技能（J 或空格）\"><canvas aria-hidden=\"true\"></canvas><b></b></button><button id=\"active-2\" aria-label=\"战术主动技能\" aria-keyshortcuts=\"K E\" title=\"战术技能（K 或 E）\"><canvas aria-hidden=\"true\"></canvas><b></b></button></div>\n<canvas id=\"core-dock\" aria-label=\"常驻技能\"></canvas><canvas id=\"relic-dock\" aria-label=\"首领遗物\" hidden></canvas><div id=\"barrier-readout\" role=\"meter\" aria-label=\"血脑屏障完整度\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"100\" hidden><span>血脑屏障</span><b id=\"barrier-percent\">100%</b></div><canvas id=\"status-rings\" aria-label=\"短效状态\"></canvas><div id=\"threat\" hidden aria-label=\"增援方位预警\"></div><p id=\"banner\" hidden role=\"status\"></p></div>\n<div id=\"coach\" hidden><div id=\"coach-ring\"></div><div id=\"coach-card\"><p id=\"coach-text\"></p><div class=\"coach-actions\"><button id=\"coach-skip\" type=\"button\">跳过指引</button><button id=\"coach-next\" class=\"primary\" type=\"button\">下一步</button></div></div></div>\n<section id=\"sheet\" class=\"overlay\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sheet-title\"><div class=\"panel\"><p id=\"sheet-kicker\" class=\"eyebrow\"></p><h2 id=\"sheet-title\"></h2><div id=\"sheet-body\"></div></div></section>\n<div id=\"home-toast\" hidden role=\"status\" aria-live=\"polite\"></div>\n<div id=\"outro\" hidden role=\"status\"><div><strong id=\"outro-title\"></strong><span id=\"outro-reason\"></span></div></div>\n<section id=\"result\" class=\"overlay\" hidden aria-labelledby=\"result-title\"><div class=\"report-wrap\">\n<header class=\"result-head\"><h2 id=\"result-title\" tabindex=\"-1\"></h2><p id=\"result-reason\"></p></header>\n<img id=\"report-img\" alt=\"虚拟游戏战报 · 免疫防线创意模拟\"><div id=\"atp-earned\" role=\"status\"></div><p id=\"retry-tip\" hidden></p><div class=\"report-buttons\"><button id=\"next-stage\" class=\"primary\" hidden>下一关</button><button id=\"back-home\" class=\"back-nav\">返回观测站</button><button id=\"restart\" class=\"primary\">再来一局</button></div>\n<div class=\"report-secondary\"><button id=\"export\">保存战报图片</button><button id=\"share-report\">发表笔记</button><button id=\"rank-submit\" hidden>提交到平台榜</button></div>\n<small id=\"rank-status\" role=\"status\"></small><small id=\"result-storage\" role=\"status\"></small><small id=\"export-status\" role=\"status\"></small></div></section>\n\n</section>\n<aside class=\"side right\"><p class=\"eyebrow\">PATROL TIMELINE</p><h2>防御进程</h2>\n<ol class=\"timeline\"><li><b>00:00</b><span>免疫防线启动</span></li><li><b>01:00</b><span>局部炎症反应</span></li><li><b>01:30</b><span>高烧免疫加速</span></li><li><b>02:00</b><span>MRSA 菌王入侵</span></li><li><b>03:00</b><span>防守目标达成</span></li></ol>\n<section class=\"record\" id=\"records\" aria-label=\"个人最长存活\"></section>\n</aside>\n</main>\n<footer class=\"foot\"><span><i class=\"cross\"></i> 显微观测台</span><span><kbd>W A S D</kbd> / 方向键移动 <i>·</i> <kbd>J</kbd> 职业技能 <i>·</i> <kbd>K</kbd> 战术技能</span></footer>\n"
})();
(function () {
  'use strict';
  var memory = Object.create(null), guest = false;
  function webHost(){
    var host={
      available:function(){return false;},
      read:function(){return null;},
      write:function(){return false;},
      saveImage:function(){throw new Error('无可用战报');},
      shareImage:function(){return Promise.resolve('当前环境无法打开发笔记页，可截屏保留战报。');},
      shareLink:function(){return Promise.resolve('');},
      vibrate:function(){},
      label:function(){return '发表笔记';},
      canShare:function(){return false;}
    };
    /*<web-host>*/
    host=(function(){
      var PREFIX='macrophage-survivor.v1.';
      var usable=null;
      function available(){
        if(window.xhs)return false;
        if(usable!=null)return usable;
        usable=false;
        try{
          var probe=PREFIX+'probe',store=window.localStorage;
          store.setItem(probe,'1');
          usable=store.getItem(probe)==='1';
          store.removeItem(probe);
        }catch(err){usable=false;}
        return usable;
      }
      function read(key){
        try{
          var raw=window.localStorage.getItem(PREFIX+key);
          return raw==null?null:JSON.parse(raw);
        }catch(err){return null;}
      }
      function write(key,data){
        try{
          window.localStorage.setItem(PREFIX+key,data);
          var raw=window.localStorage.getItem(PREFIX+key);
          return raw!=null||data==='null';
        }catch(err){return false;}
      }
      function saveImage(url){
        if(typeof url!=='string'||url.indexOf('data:image/')!==0)throw new Error('无可用战报');
        var link=document.createElement('a');
        link.href=url;
        link.download='免疫防线战报.png';
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
      function fileFromReport(url){
        var comma=url.indexOf(',');
        if(comma<0)throw new Error('无可用战报');
        var header=url.slice(0,comma),payload=url.slice(comma+1),mime=/^data:([^;,]+)/.exec(header);
        var binary=atob(payload),bytes=new Uint8Array(binary.length),i;
        for(i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i)&255;
        return new File([bytes],'免疫防线战报.png',{type:mime?mime[1]:'image/png'});
      }
      function shareImage(url,draft){
        var text=draft&&draft.content?draft.content:'本局免疫战报';
        var title=draft&&draft.title?draft.title:'巨噬幸存者：免疫防线';
        var nav=window.navigator;
        if(nav&&nav.share){
          return Promise.resolve().then(function(){
            var file=fileFromReport(url),payload={title:title,text:text};
            if(!nav.canShare||nav.canShare({files:[file]}))payload.files=[file];
            return nav.share(payload);
          }).then(function(){return '已打开系统分享。';},function(){
            try{saveImage(url);}catch(err){return '暂时无法分享战报，可截屏保留。';}
            return '战报图片已下载，可自行发布。';
          });
        }
        try{saveImage(url);return Promise.resolve('战报图片已下载，可自行发布。');}
        catch(err){return Promise.resolve('暂时无法下载战报，可截屏保留。');}
      }
      function shareLink(){
        var url=location.href.split('#')[0],nav=window.navigator;
        if(nav&&nav.share){
          return nav.share({title:'巨噬幸存者：免疫防线',text:'来显微战场巡逻一轮。',url:url}).then(function(){return '';},function(){return '';});
        }
        if(nav&&nav.clipboard&&nav.clipboard.writeText){
          return nav.clipboard.writeText(url).then(function(){return '游戏链接已复制。';},function(){return '游戏地址：'+url;});
        }
        return Promise.resolve('游戏地址：'+url);
      }
      function vibrate(){
        var nav=window.navigator;
        if(nav&&nav.vibrate){try{nav.vibrate(12);}catch(err){}}
      }
      return {available:available,read:read,write:write,saveImage:saveImage,shareImage:shareImage,shareLink:shareLink,vibrate:vibrate,label:function(){return '分享战报';},canShare:function(){return true;}};
    })();
    /*</web-host>*/
    return host;
  }
  var host=webHost();
  function invoke(name, options, timeout, lateSuccess) {
    return new Promise(function (resolve, reject) {
      var timer,expired=false;
      function done(value) {
        clearTimeout(timer);
        if(expired && lateSuccess){expired=false;lateSuccess(value);}
        resolve(value);
      }
      function fail(err) { clearTimeout(timer); reject(err); }
      try {
        var tool = window.xhs && window.xhs.miniTool;
        if (!tool || typeof tool[name] !== 'function') { fail(new Error(name)); return; }
        timer = setTimeout(function () { expired=true;fail(new Error('接口未响应')); }, timeout || 1800);
        options.success = done;
        options.fail = fail;
        var result = tool[name](options);
        if (result && typeof result.then === 'function') result.then(done, fail);
      } catch (err) { fail(err); }
    });
  }
  function clientVersion(options) {
    return Math.floor(Number(options && options.miniToolEnv && options.miniToolEnv.buildVersion) / 1000) || 0;
  }
  var version = 0;
  var ready = Promise.resolve().then(function () {
    var direct = clientVersion(window.xhs && window.xhs.launchOptions);
    return direct || invoke('getLaunchOptions', {}).then(clientVersion);
  }).catch(function () { return 0; }).then(function (v) { version=v;return v; });
  function supported(name,min) {
    var api=window.xhs && window.xhs.miniTool;
    return version>=min && api && typeof api[name]==='function';
  }
  var writes=Object.create(null), dirty=Object.create(null), failed=Object.create(null);
  var retryTimer=0,retries=0,confirmed=false;
  function nativeStorage(){return supported('getStorage',9460)&&supported('setStorage',9460);}
  function status(){
    if(guest)return '临时试玩 · 关闭游戏后本次进度消失';
    if(!nativeStorage()){
      if(version&&version<9460)return '请升级小红书以保存进度';
      if(window.xhs)return '当前环境仅保留本次进度';
      if(!host.available())return '这台浏览器不保存进度，本次游玩结束即清空';
      if(Object.keys(failed).length)return '保存未完成 · 本次进度暂存在页面里';
      if(Object.keys(dirty).length)return '正在保存进度…';
      return confirmed?'进度已保存在这台浏览器':'本机存档可用';
    }
    if(Object.keys(failed).length)return '保存未完成 · 本次进度暂存';
    if(Object.keys(dirty).length)return '正在保存进度…';
    return confirmed?'进度已保存到本机':'本机存档可用';
  }
  function showStatus(){
    ['storage-note','result-storage'].forEach(function(id){var node=document.getElementById(id);if(node)node.textContent=status();});
  }
  var keyListRequest;
  function confirmedReply(reply,method){
    return reply && typeof reply==='object' && (!reply.errMsg || reply.errMsg===method+':ok') &&
      (reply.errCode==null || reply.errCode===0);
  }
  function nativeKeys(){
    if(!keyListRequest){
      keyListRequest=invoke('getStorageInfo',{},5000).then(function(r){
        if(!confirmedReply(r,'getStorageInfo')||!Array.isArray(r.keys)||
          !r.keys.every(function(k){return typeof k==='string';}))throw new Error('目录未确认');
        return r.keys;
      });
      function release(){keyListRequest=null;}
      keyListRequest.then(release,release);
    }
    return keyListRequest;
  }
  async function readNative(key){
    var data;
    try{
      var reply=await invoke('getStorage',{key:key},5000);
      if(!confirmedReply(reply,'getStorage')||reply.data===undefined||reply.data==='')throw new Error('读取未确认');
      data=reply.data;
    }catch(err){
      // Some hosts reject a missing key. Only a successful listing can confirm absence.
      if(supported('getStorageInfo',9460)){
        var keys=await nativeKeys();
        if(keys.indexOf(key)<0)return null;
      }
      throw err;
    }
    if(data===null)return null;
    if(typeof data!=='string')throw new Error('存档格式异常');
    return JSON.parse(data);
  }
  function writeNative(key,data){
    return invoke('setStorage',{key:key,data:data},5000,function(){
      // An older call can complete after the WebView timed out and saved a newer revision.
      if(key in memory && JSON.stringify(memory[key])!==data){
        (writes[key]||Promise.resolve()).then(function(){return readNative(key);}).then(function(value){
          if(!writes[key] && JSON.stringify(value)!==JSON.stringify(memory[key]))set(key,memory[key]);
        },function(){if(!writes[key]){failed[key]=true;showStatus();scheduleRetry();}});
      }
    }).then(function(r){
      if(r===false||(r&&r.errMsg&&r.errMsg!=='setStorage:ok'))throw new Error('写入未确认');
    });
  }
  var migration;
  function migrateLegacyOnce(){
    if(migration)return migration;
    migration=(async function(){
      if(!supported('setStorage',9460)||!supported('getStorage',9460))return;
      var marker='immune.migrated03';
      var flagError;
      try{if(await readNative(marker)!=null)return;}catch(err){flagError=err;}
      var historic={},keys=['immune.best','immune.muted','immune.profile2','immune.atp','immune.unlocks','immune.atlas','immune.selectedHero','immune.selectedMap','immune.survival','immune.lastDeathBy'];
      keys.forEach(function(key){
        try{
          var old=window.localStorage.getItem(key);
          if(old!=null){JSON.parse(old);historic[key]=old;}
        }catch(err){}
      });
      keys=Object.keys(historic);
      if(!keys.length)return;
      if(flagError)throw flagError;
      var account=await readNative('immune.profile2'),bank=await readNative('immune.atp');
      for(var i=0;i<keys.length;i++){
        var key=keys[i];
        if((account!=null||bank!=null)&&key!=='immune.best'&&key!=='immune.muted')continue;
        if(await readNative(key)==null)await writeNative(key,historic[key]);
      }
      await writeNative(marker,'true');
    }()).catch(function(err){migration=null;throw err;});
    return migration;
  }
  function get(key) {
    return ready.then(function(){
      if(key in memory)return memory[key];
      if(guest)return null;
      if(supported('getStorage',9460))return migrateLegacyOnce().then(function(){return readNative(key);}).catch(function(err){
        var fault=new Error(err&&err.message||'读取未确认');
        fault.storageItem=key.replace(/^immune\./,'');
        if(err&&Number.isInteger(err.errCode))fault.storageCode=err.errCode;
        throw fault;
      });
      if(window.xhs||!host.available()){showStatus();return null;}
      var value=host.read(key);
      if(value!=null)memory[key]=value;
      showStatus();
      return value;
    });
  }
  function beginGuest(){
    guest=true;
    memory=Object.create(null);
    showStatus();
  }
  function scheduleRetry(){
    if(retryTimer||retries>=3||document.hidden)return;
    retries++;
    retryTimer=setTimeout(function(){retryTimer=0;retryWrites();},retries*900);
  }
  function retryWrites(){
    return Promise.all(Object.keys(failed).map(function(key){return writes[key]||set(key,memory[key]);}));
  }
  function set(key,value) {
    var data;
    try{data=JSON.stringify(value);}catch(err){return Promise.resolve(false);}
    if(typeof data!=='string')return Promise.resolve(false);
    memory[key]=value;
    if(guest)return Promise.resolve(true);
    if(writes[key]&&dirty[key]===data)return writes[key];
    dirty[key]=data;
    var pending=(writes[key]||ready).then(function(){
      if(!nativeStorage()){
        if(window.xhs||!host.available())return false;
        return host.write(key,data);
      }
      if(failed[key]){
        // The host may have saved the previous write and lost its acknowledgement.
        return readNative(key).then(function(current){
          return JSON.stringify(current)===data?true:writeNative(key,data).then(function(){return true;});
        });
      }
      return writeNative(key,data).then(function(){return true;});
    }).catch(function(){return false;}).then(function(ok){
      if(writes[key]===pending){
        delete writes[key];
        if(ok){confirmed=true;delete dirty[key];delete failed[key];if(!Object.keys(failed).length)retries=0;}
        else if(nativeStorage()||(!window.xhs&&host.available())){failed[key]=true;scheduleRetry();}
        showStatus();
      }
      return ok;
    });
    writes[key]=pending;showStatus();return pending;
  }
  function layout() {
    return ready.then(function(){return supported('getWindowInfo',9490)?invoke('getWindowInfo',{}):null;}).catch(function(){return null;});
  }
  function nativeMethod(name) {
    var api=window.xhs && window.xhs.miniTool;
    return !!(api && typeof api[name]==='function');
  }
  var rankDenied=false,rankCache=Object.create(null);
  function rankAvailable(){
    return !guest&&!rankDenied&&supported('submitScore',9510)&&nativeMethod('getRankList')&&nativeMethod('getMyRank');
  }
  function rankRequest(method,options,attempt){
    if(!rankAvailable())return Promise.reject({errCode:1005});
    return invoke(method,options,5000).catch(function(err){
      var code=err&&err.errCode;
      if(code===1005||code===10003)rankDenied=true;
      if(method!=='submitScore'&&code===2002&&attempt<2){
        return new Promise(function(resolve){setTimeout(resolve,500*Math.pow(2,attempt));})
          .then(function(){return rankRequest(method,options,attempt+1);});
      }
      throw err;
    });
  }
  function readRanks(board,period){
    var key=board+'/'+period,entry=rankCache[key];
    if(!rankAvailable())return Promise.reject({errCode:1005});
    if(entry&&Date.now()<entry.expires)return entry.promise;
    entry={expires:Infinity};rankCache[key]=entry;
    entry.promise=Promise.all([
      rankRequest('getRankList',{board:board,period:period},0),
      rankRequest('getMyRank',{board:board,period:period},0)
    ]).then(function(results){
      var list=results[0],mine=results[1];
      if(!list||!Array.isArray(list.data)||!mine||
        ['EXACT','OVER_LIMIT','NO_SCORE','NOT_PARTICIPATING'].indexOf(mine.status)<0){
        throw new Error('榜单数据不完整');
      }
      entry.expires=Date.now()+30000;
      return {rows:list.data,mine:mine};
    }).catch(function(err){
      if(rankCache[key]===entry)delete rankCache[key];
      throw err;
    });
    return entry.promise;
  }
  async function submitRank(board,score){
    try{
      var response=await rankRequest('submitScore',{board:board,score:score},0);
      if(response&&Number.isFinite(response.score)&&response.score>=score)return 'confirmed';
    }catch(err){
      if(err&&Number.isInteger(err.errCode)&&err.errCode!==2004)throw err;
    }finally{
      ['all','month','week','day'].forEach(function(period){delete rankCache[board+'/'+period];});
    }
    // A lost acknowledgement is resolved through a read for today's board.
    try{
      var mine=await rankRequest('getMyRank',{board:board,period:'day'},0);
      if(mine&&mine.status==='EXACT'&&Number.isFinite(mine.score)&&mine.score>=score)return 'confirmed';
    }catch(err){}
    return 'unknown';
  }
  function canShareGame(){return !!supported('share',9530)||(!window.xhs&&host.canShare());}
  function shareGame(){
    if(supported('share',9530))return invoke('share',{type:'card'},120000).then(function(){return '';},function(err){
      if(err&&err.errCode===15503)return '已达今日分享次数上限。';
      if(err&&err.errCode===15502)return '请在小红书 App 全屏打开游戏后分享。';
      return '暂时无法打开分享面板，请稍后再试。';
    });
    if(window.xhs)return Promise.resolve('请在小红书 9.53 及以上版本打开后分享。');
    return host.shareLink();
  }
  function reportActionLabel(){return nativeMethod('postNote')?'发表笔记':host.label();}
  function toFilePath(url) {
    if(typeof url!=='string'||!/^data:image\/(?:png|jpeg|webp);base64,/.test(url)){
      return Promise.reject(new Error('无可用战报'));
    }
    if(!nativeMethod('writeTempFile'))return Promise.resolve(url);
    return invoke('writeTempFile',{data:url},12000).then(function(result){
      return result && result.filePath || url;
    },function(){return url;});
  }
  function exportReport(url){
    return ready.then(function(){
      if(!supported('saveImageToPhotosAlbum',9420)){
        if(window.xhs||!host.available())return '当前环境无法保存到相册，可截屏保留战报。';
        try{host.saveImage(url);return '战报图片已下载。';}
        catch(err){return '暂时无法下载战报，可截屏保留。';}
      }
      return toFilePath(url).then(function(path){return invoke('saveImageToPhotosAlbum',{filePath:path},60000);})
        .then(function(){return '已保存至相册';});
    }).catch(function(){return '保存未完成，可检查相册权限后重试，或截屏保留战报。';});
  }
  function postReport(url,draft){
    if(!nativeMethod('postNote')){
      if(window.xhs||!host.available())return Promise.resolve('当前环境无法打开发笔记页，可截屏保留战报。');
      return host.shareImage(url,draft);
    }
    return toFilePath(url).then(function(path){
      var options={title:draft.title,content:draft.content,mediaInfo:{image_resources:[{url:path}]}};
      if(supported('postNote',9430))options.pageType='photo_publish';
      return invoke('postNote',options,300000);
    }).then(function(){return '已提交笔记，可在小红书查看发布进度。';}).catch(function(){return '发笔记流程已结束，可保存战报后再试。';});
  }
  window.XhsBridge={ready:ready,storage:{get:get,set:set,retry:retryWrites,status:status,beginGuest:beginGuest,available:function(){return !guest&&(nativeStorage()||(!window.xhs&&host.available()));}},layout:layout,
    ranks:{available:rankAvailable,read:readRanks,submit:submitRank},canShareGame:canShareGame,shareGame:shareGame,
    vibrate:function(type){
      if(supported('vibrateShort',9500)){invoke('vibrateShort',{type:type==='heavy'?'heavy':'light'}).catch(function(){});return;}
      if(!window.xhs)host.vibrate();
    },
    toFilePath:toFilePath,exportReport:exportReport,postReport:postReport,reportActionLabel:reportActionLabel
  };
  if(typeof document!=='undefined'&&document.getElementById){
    var shareNode=document.getElementById('share-report');
    if(shareNode)shareNode.textContent=reportActionLabel();
  }
}());

;
(function () {
  'use strict';
  var ctx,bus,sfx,music,noise,enabled=true,bgm=true,hidden=document.hidden;
  var state='home',run=null,active=0,last={},note=0,seed=1931;
  var steps=[523,587,659,784,880,1046];
  var tones={eat:[280,720,.10],digest:[680,980,.09],hit:[170,48,.15],up:[460,1150,.27],shot:[500,320,.06],pulse:[220,840,.24]};
  function random(){
    seed=(1664525*seed+1013904223)>>>0;
    return seed/4294967296;
  }
  function unlock(){
    if(hidden)return false;
    try{
      var Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return true;
      if(!ctx&&Audio){
        ctx=new Audio();bus=ctx.createDynamicsCompressor();bus.threshold.value=-18;bus.ratio.value=8;bus.connect(ctx.destination);
        sfx=ctx.createGain();sfx.gain.value=enabled?1:0;sfx.connect(bus);
        noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.26),ctx.sampleRate);
        var samples=noise.getChannelData(0);
        for(var i=0;i<samples.length;i++)samples[i]=random()*2-1;
        music=window.ImmuneScore.create(ctx,bus,noise);music.enable(bgm);music.scene(state,run);
      }
      if(ctx&&(ctx.state==='suspended'||ctx.state==='interrupted'))ctx.resume().catch(function(){});
      return !!music && ctx.state==='running';
    }catch(err){return false;}
  }
  function background(isHidden){
    hidden=isHidden;
    if(!ctx||!music)return;
    if(isHidden){
      if(ctx.state!=='closed')ctx.suspend().catch(function(){});
      music.background(true);
    }else{
      music.background(false);unlock();
    }
  }
  function voice(source,at,dur,vol,filter){
    var gain=ctx.createGain();gain.gain.setValueAtTime(.0001,at);
    gain.gain.exponentialRampToValueAtTime(vol,at+.006);gain.gain.exponentialRampToValueAtTime(.0001,at+dur);
    if(filter){source.connect(filter);filter.connect(gain);}else source.connect(gain);
    gain.connect(sfx);active++;
    source.addEventListener('ended',function(){active--;source.disconnect();gain.disconnect();if(filter)filter.disconnect();});
    source.start(at);source.stop(at+dur+.003);
  }
  function tone(type,f,end,at,dur,vol){
    var osc=ctx.createOscillator();osc.type=type;osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(end,at+dur);
    voice(osc,at,dur,vol);
  }
  function air(f,end,at,dur,vol){
    var src=ctx.createBufferSource(),bp=ctx.createBiquadFilter();src.buffer=noise;src.loop=true;
    bp.type='bandpass';bp.Q.value=1.8;bp.frequency.setValueAtTime(f,at);bp.frequency.exponentialRampToValueAtTime(end,at+dur);
    voice(src,at,dur,vol,bp);
  }
  var chords={
    victory:[523,659,784,988],defeat:[392,311,261,196],ready:[880,1320],
    phase:[146,155,233],equip:[523,784,1046],gate:[659,831,988],epoch:[293,349,277]
  };
  function play(k){
    if(k==='boss')k='boss_warn';if(k==='end')k='defeat';
    if(!enabled||hidden||!ctx||ctx.state!=='running')return;
    var t=ctx.currentTime,prior=last[k],interval=k==='heart'?.87:k==='impact'?.045:.075;
    if(prior!=null&&t-prior<interval)return;
    var critical=chords[k]||['boss_warn','stamp','discover','cast','flip'].indexOf(k)>=0;
    if(active>=(critical?42:17))return;
    last[k]=t;
    var pitch=1+(random()-.5)*.12;
    if(music&&(k==='boss_warn'||k==='victory'))music.warn();
    if(k==='boss_warn'){
      tone('sawtooth',280,93,t,.75,.055);tone('triangle',420,128,t+.16,.83,.07);tone('sine',69,37,t,.98,.13);return;
    }
    if(k==='cast'){air(420,2900,t,.28,.25);tone('sine',170,58,t,.22,.10);return;}
    if(k==='deny'){tone('triangle',230,200,t,.06,.07);tone('triangle',180,155,t+.06,.06,.05);return;}
    if(k==='discover'){air(3200,950,t,.045,.22);tone('sine',784,830,t+.08,.46,.064);tone('sine',1175,1244,t+.12,.37,.024);return;}
    if(k==='stamp'){air(480,200,t,.07,.28);tone('triangle',130,40,t,.22,.15);return;}
    if(k==='flip'){air(1300,3900,t,.10,.18);tone('triangle',720,1050,t+.06,.06,.03);return;}
    var chord=chords[k];
    if(chord){
      var finale=k==='victory'||k==='defeat',stride=finale?.13:.065,dur=finale?.54:.22;
      chord.forEach(function(f,i){tone(k==='phase'||k==='epoch'?'triangle':'sine',f,f,t+i*stride,dur,.07);});
      if(k==='victory')tone('sine',1976,2093,t+.43,.75,.035);
      return;
    }
    if(k==='impact'){tone('triangle',620*pitch,290*pitch,t,.038,.05);return;}
    if(k==='burst'){air(950*pitch,620*pitch,t,.082,.10);tone('sine',240*pitch,75*pitch,t,.085,.08);return;}
    if(k==='shield'){[1180,1740].forEach(function(f){tone('sine',f*pitch,f*.89*pitch,t,.07,.025);});return;}
    if(k==='pickup'){note=prior!=null&&t-prior<=1.6?Math.min(5,note+1):0;tone('sine',steps[note],steps[note]*1.13,t,.085,.05);tone('sine',steps[note]*2,steps[note]*1.8,t,.055,.014);return;}
    if(k==='heart'){tone('sine',55,50,t,.14,.07);tone('sine',55,48,t+.19,.13,.052);return;}
    if(k==='super'){[330,415,494].forEach(function(f,i){tone('sine',f,f*1.01,t+i*.07,.22,.06);});tone('sine',120,46,t,.25,.08);return;}
    var s=tones[k];if(s)tone(k==='hit'?'triangle':'sine',s[0]*pitch,s[1]*pitch,t,s[2],.058);
  }
  window.ImmuneAudio={
    unlock:unlock,play:play,background:background,
    enable:function(on){enabled=on;if(sfx)sfx.gain.setTargetAtTime(on?1:0,ctx.currentTime,.012);},
    music:function(on){bgm=on;if(music)music.enable(on);},
    scene:function(next,g){state=next;run=g;if(music)music.scene(next,g);}
  };
}());

;
(function () {
  'use strict';
  // Sixteenth-note scores for the original scenes. Zero is a rest.
  var TRACKS = {
    home: {
      // 观测站 · 暗视野静息 · 主界面 / 图鉴 · F Lydian 梦幻八音盒
      bpm: 82,
      leadWave: 'sine',
      arpWave: 'triangle',
      bassWave: 'triangle',
      leadVol: 0.08, arpVol: 0.04, bassVol: 0.09, drumVol: 0.02,
      lead: [
        77,0,0,81, 84,0,83,0, 81,0,0,79, 77,0,0,0,
        76,0,0,79, 81,0,77,0, 74,0,0,0,  0,0,0,0,
        77,0,0,81, 86,0,84,0, 83,0,0,81, 79,0,0,0,
        81,0,79,0, 77,0,76,0, 77,0,0,0,  0,0,0,0
      ],
      arp: [
        65,69,72,77, 65,69,72,77, 64,67,71,76, 64,67,71,76,
        62,65,69,74, 62,65,69,74, 60,64,67,72, 60,64,67,72,
        65,69,72,77, 65,69,72,77, 67,71,74,79, 67,71,74,79,
        62,65,69,74, 60,64,67,72, 65,69,72,77, 65,0,0,0
      ],
      bass: [
        53,0,0,0, 53,0,0,0, 52,0,0,0, 52,0,0,0,
        50,0,0,0, 50,0,0,0, 48,0,0,0, 48,0,0,0,
        53,0,0,0, 53,0,0,0, 55,0,0,0, 55,0,0,0,
        50,0,0,0, 48,0,0,0, 53,0,0,0, 53,0,0,0
      ],
      drums: 'H.......H.......H.......H.......H.......H.......H.......H...H...'
    },
    skin: {
      // 皮肤战场 · 毛细血管初阵 · 皮肤破口 · 轻快英雄 NES 动作风 (4/4)
      bpm: 126,
      leadWave: 'square',
      arpWave: 'square',
      bassWave: 'triangle',
      leadVol: 0.062, arpVol: 0.032, bassVol: 0.11, drumVol: 0.055,
      lead: [
        72,0,76,0, 79,0,76,79, 81,0,79,0, 76,0,0,0,
        74,0,77,0, 79,0,74,0, 76,0,72,0, 67,0,0,0,
        72,0,76,0, 79,0,84,0, 83,0,81,0, 79,0,0,0,
        77,0,76,0, 74,0,71,0, 72,0,0,0, 0,0,0,0
      ],
      arp: [
        60,64,67,64, 60,64,67,64, 57,60,64,60, 57,60,64,60,
        53,57,60,57, 55,59,62,59, 60,64,67,64, 55,59,62,59,
        60,64,67,64, 60,64,67,64, 57,60,64,60, 55,59,62,59,
        53,57,60,57, 55,59,62,59, 60,64,67,72, 60,0,0,0
      ],
      bass: [
        48,0,60,0, 48,0,60,0, 45,0,57,0, 45,0,57,0,
        41,0,53,0, 43,0,55,0, 48,0,60,0, 43,0,55,0,
        48,0,60,0, 48,0,60,0, 45,0,57,0, 43,0,55,0,
        41,0,53,0, 43,0,55,0, 48,0,43,45, 48,0,0,0
      ],
      drums: 'K.H.S.H.K.H.S.HKK.H.S.H.K.K.S.HHK.H.S.H.K.H.S.HKK.H.S.H.K.K.S.SH'
    },
    lung: {
      // 肺泡战场 · 呼吸气浪圆舞 · 肺泡黏液 · 3/4 拍漂浮气浪与纤毛律动
      bpm: 112,
      leadWave: 'triangle',
      arpWave: 'sine',
      bassWave: 'triangle',
      leadVol: 0.09, arpVol: 0.045, bassVol: 0.10, drumVol: 0.045,
      lead: [
        74,0,0,0, 77,0,81,0, 79,0,0,0,
        76,0,0,0, 74,0,72,0, 74,0,0,0,
        77,0,0,0, 81,0,84,0, 81,0,0,0,
        79,0,77,0, 76,0,74,0, 72,0,0,0
      ],
      arp: [
        62,65,69, 62,65,69, 60,64,67, 60,64,67,
        58,62,65, 58,62,65, 62,65,69, 62,65,69,
        65,69,72, 65,69,72, 62,65,69, 62,65,69,
        60,64,67, 58,62,65, 60,64,67, 60,0,0
      ],
      bass: [
        50,0,0, 57,0,0, 48,0,0, 55,0,0,
        46,0,0, 53,0,0, 50,0,0, 57,0,0,
        53,0,0, 60,0,0, 50,0,0, 57,0,0,
        48,0,0, 46,0,0, 48,0,0, 48,0,0
      ],
      drums: 'K..H..H..H..K..H..H..H..K..W..H..H..K..H..S..H..'
    },
    gut: {
      // 肠道战场 · 绒毛丛林放克 · 肠道黏膜 · 俏皮切分低音与丛林打击乐
      bpm: 118,
      leadWave: 'triangle',
      arpWave: 'square',
      bassWave: 'sawtooth',
      leadVol: 0.095, arpVol: 0.025, bassVol: 0.065, drumVol: 0.062,
      lead: [
        74,0,77,79, 0,74,0,72, 74,0,0,77, 79,81,79,0,
        77,0,74,0, 72,69,72,0, 74,0,0,0,  0,0,72,74,
        81,0,79,77, 0,79,77,74, 72,0,74,77, 0,74,72,0,
        69,0,72,0, 74,0,77,0, 74,0,0,0,  0,0,0,0
      ],
      arp: [
        62,0,65,0, 69,0,65,0, 62,0,65,0, 67,0,65,0,
        60,0,64,0, 67,0,64,0, 62,0,65,0, 69,0,0,0,
        65,0,69,0, 72,0,69,0, 60,0,64,0, 67,0,64,0,
        57,0,60,0, 62,0,65,0, 62,0,0,0, 0,0,0,0
      ],
      bass: [
        38,0,0,38, 0,50,38,0, 38,0,41,0, 43,0,45,0,
        36,0,0,36, 0,48,36,0, 38,0,0,38, 50,0,48,45,
        41,0,0,41, 0,53,41,0, 36,0,0,36, 0,48,36,0,
        33,0,36,0, 38,0,41,0, 38,0,50,0, 38,0,0,0
      ],
      drums: 'K..KS.H.K.K.S.HHK..KS.H.K.H.S.SHK..KS.H.K.K.S.HHK.K.S.H.KKHKS.SH'
    },
    brain: {
      // 血脑屏障 · 神经矩阵脉冲 · 血脑禁区 · 冷峻 F# 小调电音矩阵
      bpm: 132,
      leadWave: 'sine',
      arpWave: 'sawtooth',
      bassWave: 'triangle',
      leadVol: 0.085, arpVol: 0.028, bassVol: 0.11, drumVol: 0.058,
      lead: [
        78,0,0,0, 81,0,0,0, 80,0,0,78, 76,0,0,0,
        78,0,0,0, 83,0,0,0, 81,0,0,80, 78,0,0,0,
        85,0,0,0, 83,0,81,0, 80,0,0,78, 76,0,0,0,
        78,0,80,0, 81,0,83,0, 85,0,0,0, 0,0,0,0
      ],
      arp: [
        54,61,66,61, 54,61,66,61, 52,59,64,59, 52,59,64,59,
        50,57,62,57, 50,57,62,57, 49,56,61,56, 49,56,61,56,
        54,61,66,61, 54,61,66,61, 52,59,64,59, 52,59,64,59,
        50,57,62,57, 52,59,64,59, 54,61,66,69, 66,61,54,0
      ],
      bass: [
        42,42,42,42, 42,42,42,42, 40,40,40,40, 40,40,40,40,
        38,38,38,38, 38,38,38,38, 37,37,37,37, 37,37,49,37,
        42,42,42,42, 42,42,42,42, 40,40,40,40, 40,40,40,40,
        38,38,38,38, 40,40,40,40, 42,0,42,0, 42,0,0,0
      ],
      drums: 'K..H..S.K.H...S.K..H..S.K.H.K.SHK..H..S.K.H...S.K..H..S.K.K.S.HH'
    },
    boss: {
      // MRSA 菌王 · 弗里吉亚决战 · 首领战 · 高压半音阶双踩 Boss 战歌
      bpm: 152,
      leadWave: 'sawtooth',
      arpWave: 'square',
      bassWave: 'triangle',
      leadVol: 0.06, arpVol: 0.036, bassVol: 0.125, drumVol: 0.075,
      lead: [
        76,0,76,77, 80,0,77,76, 74,0,76,74, 72,71,69,71,
        76,0,77,0, 80,0,83,0, 81,0,80,77, 76,0,0,0,
        76,0,80,0, 83,0,84,83, 81,0,80,0, 77,0,76,0,
        74,0,76,77, 80,0,83,0, 88,0,0,0, 0,0,0,0
      ],
      arp: [
        64,68,71,68, 65,69,72,69, 64,68,71,68, 62,65,69,65,
        64,68,71,68, 65,69,72,69, 64,68,71,68, 64,68,71,76,
        64,68,71,68, 64,68,71,68, 65,69,72,69, 65,69,72,69,
        62,65,69,65, 65,69,72,69, 64,68,71,76, 71,68,64,0
      ],
      bass: [
        40,40,40,41, 40,40,41,40, 38,38,40,38, 36,35,33,35,
        40,40,41,40, 44,40,47,40, 45,45,44,41, 40,40,52,40,
        40,40,40,40, 43,43,43,43, 41,41,41,41, 40,40,40,40,
        38,38,40,41, 44,44,47,47, 40,0,40,0, 40,0,52,0
      ],
      drums: 'KKHSKKHSKKHSKKSSKKHSKKHSKKHKS.SSKKHSKKHSKKHSKKSSKKHSKKHSKKKKS.SS'
    },
    endless: {
      // 无尽深渊 · 免疫超载纪元 · 无尽模式 · 赛博疾走 4-on-the-floor 合成波
      bpm: 142,
      leadWave: 'square',
      arpWave: 'sawtooth',
      bassWave: 'triangle',
      leadVol: 0.068, arpVol: 0.03, bassVol: 0.12, drumVol: 0.068,
      lead: [
        73,0,76,0, 80,0,78,0, 76,0,75,0, 73,0,71,0,
        69,0,73,0, 76,0,80,0, 78,0,76,75, 76,0,0,0,
        85,0,83,0, 80,0,78,0, 80,0,83,0, 85,0,0,0,
        81,0,80,0, 78,0,75,0, 73,0,0,0, 0,0,0,0
      ],
      arp: [
        61,64,68,73, 61,64,68,73, 59,63,66,71, 59,63,66,71,
        57,61,64,69, 57,61,64,69, 56,60,63,68, 56,60,63,68,
        61,64,68,73, 61,64,68,73, 59,63,66,71, 59,63,66,71,
        57,61,64,69, 56,60,63,68, 61,64,68,73, 68,64,61,0
      ],
      bass: [
        37,49,37,49, 37,49,37,49, 35,47,35,47, 35,47,35,47,
        33,45,33,45, 33,45,33,45, 32,44,32,44, 32,44,47,48,
        37,49,37,49, 37,49,37,49, 35,47,35,47, 35,47,35,47,
        33,45,33,45, 32,44,32,44, 37,49,37,49, 37,0,0,0
      ],
      drums: 'K.H.S.H.K.H.S.H.K.H.S.H.K.H.S.HHK.H.S.H.K.H.S.H.K.H.S.H.K.K.S.SS'
    }
  };

  // Eight bars per variation. Roots, syncopation and responses differ by scene.
  function variation(id,bpm,wave,roots,phrase,answer,pattern,beat){
    var score=TRACKS[id]={bpm:bpm,leadWave:wave,arpWave:'sine',bassWave:'triangle',
      leadVol:wave==='square'?.035:.075,arpVol:.036,bassVol:.085,drumVol:bpm<100?.016:.046,
      lead:[],arp:[],bass:[],drums:beat.repeat(8)};
    roots.forEach(function(root,bar){
      for(var i=0;i<16;i++){
        var note=(bar%2?answer:phrase)[i],arp=pattern[i%8];
        score.lead.push(note?root+note+(bar===6?12:0):0);
        score.arp.push(arp?root+arp:0);
        score.bass.push(i===0||i===10?root:i===6?root+7:0);
      }
    });
  }
  // 微光漂流 / 潮间带 / 脉冲航线 / 暗流
  variation('drift',88,'sine',[41,38,45,43,41,38,40,43],
    [31,0,0,0,36,0,0,33,0,0,26],[38,0,36,0,0,0,31,0,0,28,0,0,26],
    [0,0,19,0,24,0,0,26],'W...........H...');
  variation('tide',116,'triangle',[38,41,36,43,38,45,41,36],
    [0,0,31,0,33,0,0,36,0,31,0,0,26],[28,0,0,31,0,0,26,0,24,0,0,0,0,0,31],
    [12,0,19,0,0,26,24,0],'K..H..S.K.H.S..H');
  variation('radar',134,'sine',[40,43,38,45,40,36,43,38],
    [36,0,0,31,0,26,0,0,33,0,31,0,0,0,26],[0,24,0,26,0,0,31,0,0,0,38,0,36],
    [0,19,0,24,0,19,26,0],'K.H.S..HK..HS.H.');
  variation('undertow',149,'square',[37,37,40,35,42,40,35,37],
    [24,0,26,0,0,0,31,0,0,26,0,31,0,0,36],[33,0,0,36,0,31,0,0,26,0,0,0,24,0,19],
    [12,19,0,24,19,0,26,19],'K.H.S.KH.KH.S.HH');

  function create(ctx, out, noise) {
    var filter=ctx.createBiquadFilter(), duck=ctx.createGain(), cutoff=18000;
    filter.type='lowpass';filter.frequency.value=cutoff;filter.Q.value=.7;
    filter.connect(duck);duck.connect(out);
    var track=null, layer=null, timer=null, step=0, next=0;
    var rate=1, targetRate=1, phase=0, epoch=0, enabled=true, hidden=false;

    function voice(source, at, duration, volume, attack, color) {
      var gain=ctx.createGain();
      if(attack){
        gain.gain.setValueAtTime(.0001,at);
        gain.gain.exponentialRampToValueAtTime(volume,at+attack);
      }else gain.gain.setValueAtTime(volume,at);
      gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
      if(color){source.connect(color);color.connect(gain);}else source.connect(gain);
      gain.connect(layer);
      source.addEventListener('ended',function(){
        source.disconnect();gain.disconnect();if(color)color.disconnect();
      });
      source.start(at);source.stop(at+duration+.005);
    }
    function tone(wave,midi,at,len,vol){
      if(!midi)return;
      var osc=ctx.createOscillator();osc.type=wave;
      osc.frequency.value=440*Math.pow(2,(midi-69)/12);
      voice(osc,at,len,vol,.008);
    }
    function drum(type,at,vol){
      if(type==='.')return;
      if(type==='K'){
        var kick=ctx.createOscillator();kick.type='sine';
        kick.frequency.setValueAtTime(145,at);kick.frequency.exponentialRampToValueAtTime(42,at+.085);
        voice(kick,at,.095,vol*1.9,0);
      }else{
        var src=ctx.createBufferSource(),color=ctx.createBiquadFilter();
        var wind=type==='W',snare=type==='S';
        src.buffer=noise;color.type=type==='H'?'highpass':'bandpass';
        color.frequency.value=wind?750:snare?1850:6400;
        if(wind)color.Q.value=1.4;
        voice(src,at,wind?.22:snare?.09:.032,vol*(wind?.9:snare?1.15:.52),wind?.07:0,color);
        if(snare){
          var body=ctx.createOscillator();body.type='triangle';body.frequency.value=200;
          voice(body,at,.045,vol*.65,.008);
        }
      }
    }
    var lastRun,changedAt=0;
    function sound(i,at,duration){
      var score=TRACKS[track];
      tone(score.leadWave,score.lead[i],at,duration*1.6,score.leadVol);
      tone(score.arpWave,score.arp[i],at,duration*.72,score.arpVol);
      tone(score.bassWave,score.bass[i],at,duration*.92,score.bassVol);
      drum(score.drums.charAt(i),at,score.drumVol);
      // Later phases double notes from the new score in a quiet upper register.
      var arp=score.arp[i];
      if(track==='boss'&&phase>=3&&i%2&&arp)tone('square',arp+12,at,duration*.48,.013);
      if(track==='endless'&&epoch){
        if(i%4===1&&arp)tone('triangle',arp+12,at,duration*1.3,.028);
        if(epoch>=2&&i%4===2)drum('K',at,.035);
        if(epoch>=3&&i%4===3)drum('H',at,.035);
      }
    }
    function pump(){
      if(!layer||ctx.state!=='running')return;
      var now=ctx.currentTime;
      if(next<now-.02)next=now+.015;
      while(next<now+.12){
        rate+=(targetRate-rate)*.23;
        var score=TRACKS[track],duration=15/(score.bpm*rate);
        sound(step,next,duration);
        next+=duration;step=(step+1)%score.lead.length;
      }
    }
    function restart(){
      if(timer!==null){clearInterval(timer);timer=null;}
      if(layer){
        var old=layer;layer=null;
        if(hidden||!enabled)old.disconnect();
        else{
          old.gain.setTargetAtTime(.0001,ctx.currentTime,.085);
          setTimeout(function(){old.disconnect();},520);
        }
      }
      if(enabled&&!hidden&&track){
        layer=ctx.createGain();layer.gain.value=.0001;
        layer.gain.setTargetAtTime(1,ctx.currentTime,.085);layer.connect(filter);
        next=ctx.currentTime+.02;timer=setInterval(pump,40);pump();
      }
    }
    function scene(state,g){
      var field=g&&!g.settled&&state!=='home';
      var boss=field&&g.boss&&!g.boss.dead&&!g.boss.elite;
      var endless=field&&g.mode==='endless';
      var id=!field?'home':boss?'boss':endless?'endless':g.map==='tumor'?'tide':g.map;
      if(endless){
        // Events still have a voice when a long-lived boss spans multiple eras.
        if(g.event&&g.event.id==='coffee')id='drift';
        else if(g.event&&g.event.id==='stayup')id='undertow';
        else if(g.antibioticWaveAt>g.time||g.waveMusicUntil>g.time)id='radar';
        if(lastRun===g&&track&&g.time>=changedAt&&g.time-changedAt<5)id=track;
      }
      lastRun=field?g:null;
      if(!TRACKS[id])id='skin';
      var hot=field&&!endless&&(g.hot||g.map==='brain'&&g.barrier<40);
      targetRate=hot?1.12:1;
      var f=id==='home'?(state==='home'?18000:2500):state==='playing'?18000:620;
      if(f!==cutoff){cutoff=f;filter.frequency.setTargetAtTime(f,ctx.currentTime,.08);}
      phase=boss?g.boss.phase:0;epoch=field?g.epoch||0:0;
      if(id!==track){track=id;changedAt=field?g.time:0;step=0;rate=1;restart();}
    }
    return {
      scene:scene,
      enable:function(on){if(enabled!==on){enabled=on;restart();}},
      background:function(on){if(hidden!==on){hidden=on;restart();}},
      warn:function(){
        var t=ctx.currentTime;duck.gain.cancelScheduledValues(t);
        duck.gain.setTargetAtTime(.4,t,.02);duck.gain.setTargetAtTime(1,t+1.2,.09);
      }
    };
  }
  window.ImmuneScore={create:create};
}());

;
(function () {
  'use strict';
  var species = {
    staph:{name:'金黄色葡萄球菌',tag:'聚团 · 二分裂',color:'#ffb703',hp:12,r:10,speed:17,info:'金色菌团存活五秒就会分裂。优先吞下落单个体，给消化槽留一点余量。'},
    pneumo:{name:'荚膜肺炎链球菌',tag:'荚膜 · 抗吞噬',color:'#ff6288',hp:28,r:13,speed:22,info:'多糖荚膜让吞噬细胞难以抓牢。等 Y 形 IgG 附着，或借酸化消化产生的酸蚀波破盾，再贴近吞噬。'},
    rod:{name:'绿脓杆菌',tag:'冲刺 · 减速',color:'#70e000',hp:17,r:11,speed:52,info:'绿脓杆菌也叫铜绿假单胞菌。留意鞭毛转向，绕开冲刺留下的绿色减速区。'},
    latent:{name:'潜伏感染细胞',tag:'裂解 · 散射',color:'#ed6bae',hp:28,r:17,speed:10,info:'游戏把再激活后的裂解压缩为倒计时。它无法被整颗吞下，CTL 会优先攻击它。'},
    boss:{name:'MRSA 耐药菌王',tag:'首领 · 群体护盾',color:'#d2a1ea',hp:520,r:32,speed:18,info:'留意红色冲撞预警。菌王血量低于三成时，先拆两侧供能菌，或用破盾火力击穿双层外壳。'}
  };
  var upgrades = {
    acid:{name:'溶酶体酸化',effect:'槽位 +2，基础消化耗时 −20%，消化时释放酸蚀波。',science:'吞噬溶酶体的酸性环境有利于水解酶分解货物。'},
    actin:{name:'肌动蛋白重构',effect:'基础移速 +10%。扩大吞噬范围，远程职业提升射程与拾取距离。',science:'膜下肌动蛋白重排，推动伪足包围颗粒。'},
    ros:{name:'呼吸爆发（ROS）',effect:'每次消化释放活性氧环，升级增加半径和灼伤。',science:'吞噬细胞在呼吸爆发中生成活性氧。'},
    igg:{name:'IgG 抗体弹幕',effect:'自动发射 Y 型弹，优先标记荚膜菌；升级提高火力。',science:'IgG 的 Fc 段可被吞噬细胞的 Fc 受体识别。'},
    c3:{name:'补体 C3b 级联',effect:'消化或其他攻击清除目标时发射两颗电球，间隔至少 0.55 秒。每球弹射一次，弹射伤害为 65%，电球击杀终止级联。',science:'C3b 沉积在微生物表面，促进调理吞噬。'},
    ctl:{name:'细胞毒性 T 细胞',effect:'每级召唤一名环绕巡逻的 CTL，优先点杀感染和癌细胞。',science:'CTL 通过穿孔素与颗粒酶促使靶细胞凋亡。'},
    ifn:{name:'γ-干扰素增敏',effect:'增强光束与弹幕火力。命中后标记目标 3 秒，队友也能利用易伤。',science:'γ-干扰素是免疫细胞传递活化信号的一种细胞因子。'},
    peptide:{name:'防御素脉冲',effect:'每 3 秒向周围释放一次抗菌肽。',science:'部分防御素能破坏微生物的膜。'},
    iron:{name:'乳铁蛋白',effect:'每 3 秒使附近的敌人减速 40%。',science:'乳铁蛋白能结合铁，限制部分微生物获取铁。'},
    mhc:{name:'抗原呈递加速',effect:'缩短主动技能与自动武器冷却。每清除 12 个敌人，额外掉落一颗金色记忆抗原。',science:'抗原呈递细胞将抗原肽展示给 T 细胞，帮助启动特异性免疫应答。'}
  };
  var supers = {
    mac:{name:'攻膜复合物 MAC',needs:['igg','c3'],effect:'锁定高生命目标破膜'},
    storm:{name:'细胞因子风暴',needs:['acid','ros'],effect:'积满四格释放范围冲击'},
    synapse:{name:'免疫突触猎杀阵',needs:['actin','ctl'],effect:'优先狙击供能菌与感染细胞'},
    bloom:{name:'锁铁莲华',needs:['peptide','iron'],effect:'每 2 秒绽放双环，范围扩大至 120，减速并追加 24 点伤害'},
    matrix:{name:'单克隆精准制导矩阵',needs:['ifn','igg'],alternate:'ctl',effect:'三枚制导抗体集中追击易伤目标'}
  };
  function vulnerability(level){return level?10+10*level:0;}
  function cooldownScale(levels){return 1-.08*(levels.mhc||0);}
  var tips = {
    staph:['葡萄串又长大了？金黄色葡萄球菌在多个平面分裂，聚团是它的招牌。','吞噬体也要周转。溶酶体和它融合之后，分解才真正加速。'],
    pneumo:['又滑了一跤？多糖荚膜妨碍吞噬，IgG 调理能帮你抓稳目标。','Y 字不是小叉子。吞噬细胞识别抗体露在外面的 Fc 段。'],
    rod:['追尾了吧？铜绿假单胞菌能借鞭毛运动，生物被膜则有助于群体黏附。','绿地不好走。真实生物被膜的细胞外基质为微生物群落提供支撑。'],
    latent:['盯紧倒计时。CTL 识别感染细胞呈递的抗原肽，清除的是宿主靶细胞。','穿孔素负责开路，颗粒酶随后入场。这次该让 CTL 打头阵。'],
    virus:['颗粒已经散开了。下回让 CTL 在裂解前赶到，收拾一个靶子省事多了。'],
    boss:['菌王的金甲是游戏特效。MRSA 的耐药表型与低亲和力青霉素结合蛋白有关。'],
    clear:['你的伪足收工了。巨噬细胞还能处理并呈递抗原，把线索交给适应性免疫。']
  };
  function clock(seconds) { var n = Math.floor(seconds); var m=Math.floor(n/60);return (m<10?'0':'')+m+':'+('0'+n%60).slice(-2); }
  var heroes={
    macrophage:{name:'巨噬细胞',trait:'吞噬与消化',hp:100,speed:104,mode:'cargo',cost:0},
    neutrophil:{name:'中性粒细胞',trait:'触杀蓄网，持续耗血',hp:90,speed:128,mode:'nets',cost:150},
    nk:{name:'NK 细胞',trait:'多束齐射，优先异常细胞',hp:85,speed:112,mode:'laser',cost:250},
    dc:{name:'树突状细胞',trait:'触手采集，召唤军团',hp:75,speed:92,mode:'summon',cost:350},
    baso:{name:'嗜碱性粒细胞',trait:'颗粒追击，全屏击退',hp:96,speed:102,mode:'granule',cost:900},
    eos:{name:'嗜酸性粒细胞',trait:'嗜酸性颗粒，溅射控场',hp:100,speed:100,mode:'eosin',cost:900}
  };
  var maps={
    skin:{name:'皮肤毛细血管破口',short:'皮肤',info:'金色纤维蛋白网会减缓大型敌人与玩家。',unlock:'初始开放'},
    lung:{name:'肺泡黏液前线',short:'肺泡',info:'周期性呼吸推动单位，底部纤毛将单位向上推。',unlock:'完成第 3 关开放肺泡战场'},
    gut:{name:'肠道黏膜丛林',short:'肠道',info:'双歧杆菌会撞击敌人并掉落回血球，小心误吞。',unlock:'完成第 5 关开放无尽选图'},
    tumor:{name:'肿瘤战场',short:'肿瘤',info:'癌细胞会分裂一次。NK 光束和 CTL 对癌细胞造成双倍伤害。',unlock:'完成第 5 关开放无尽选图'},
    brain:{name:'血脑屏障禁区',short:'血脑屏障',info:'手动释放活性氧聚爆会消耗 8% 屏障。',unlock:'完成第 5 关开放无尽选图'}
  };
  var events={
    coffee:{label:'冰美式 · 肾上腺素飙升',info:'移速提升 30%，范围扩大 20%，消化耗时减半',duration:15,speedMult:1.3,radiusMult:1.2,digestMult:.5},
    stayup:{label:'熬夜刷手机 · 皮质醇升高',info:'增援加密，武器节奏变慢，抗原经验增加 40%',duration:15,cooldownMult:1.25,spawnMult:1.4,xpMult:1.4},
    antibiotic:{label:'广谱抗生素空投',info:'普通菌群消退，5 秒后耐药波次抵达',duration:0},
    vaccine:{label:'疫苗记忆唤醒',info:'克制技能 +1，15 秒克制伤害 +35%',duration:0}
  };
  var memorySkills={pneumo:'igg',latent:'ctl',virus:'ctl',tb:'acid',rod:'actin',staph:'ros',boss:'c3',candida:'ctl',ecoli:'igg',pylori:'ctl'};
  var achievements={overeat:'胃口太好也是病',waterloo:'滑铁卢',poison:'以毒攻毒',enemy_of_enemy:'敌人的敌人',sterile:'无菌肠道'};
  Object.assign(achievements,{precision:'精准微创外科',coffee:'早八咖啡因成瘾',night:'熬夜冠军',cutter:'断线钳工',sweep:'一发清屏',icu:'重症监护奇迹',grand:'免疫大满贯',watch:'深渊守夜人'});
  var stampHints={overeat:'满舱硬撞十五次，或在满载时阵亡。',waterloo:'不带抗体啃荚膜，连滑十跤。',poison:'扛住抗生素后的紫环反扑并通关。',enemy_of_enemy:'引导长腿 T4，裂解一次精英或首领。',sterile:'肠道通关，一口益生菌也别误吃。',precision:'脑屏障保住至少 92%，带它通关。',coffee:'喝完两杯冰美式，再活着下班。',night:'同一次熬夜，十五秒内连升两级。',cutter:'在绿线接合完成前拆散五次。',sweep:'一次主动或超武，在半秒内清掉十二只。',icu:'生命跌破 12%，再撑二十秒并获胜。',grand:'集齐四种细胞，各赢下一场战役。',watch:'深渊巡逻超过六分钟。'};
  Object.assign(achievements,{spore_breaker:'破壳消杀',true_eye:'火眼金睛',abyss_lord:'四王巡礼'});
  Object.assign(stampHints,{spore_breaker:'在倒计时内拆掉芽孢巨兽的三颗子核。',true_eye:'保留镜像，击破隐球菌真身并通关。',abyss_lord:'在同一局无尽深渊击败四种领主。'});
  Object.assign(achievements,{oncology:'异常清道夫',twins:'双星共振',lotus:'铁树开花',escort:'四人小队',finale:'终夜破晓',deep:'十分钟防线'});
  Object.assign(stampHints,{oncology:'在肿瘤战场一局清除 50 个癌细胞。',twins:'单局合成两件不同超武。',lotus:'合成锁铁莲华。',escort:'带着四名白细胞护卫通关。',finale:'通过第 16 关屏障终夜。',deep:'在无尽深渊坚持 10 分钟。'});
  Object.assign(memorySkills,{malassezia:'igg',moraxella:'actin',campy:'actin',strepto:'ros',salmonella:'actin',meningo:'igg',clostrid:'acid',cmv:'ctl',acineto:'c3',boss_cdiff:'ros',boss_crypto:'igg',boss_biofilm:'ctl',boss_chain:'ros'});
  var bossKinds=['boss','boss_cdiff','boss_crypto','boss_biofilm','boss_chain'];
  function infected(k){return k==='latent'||k==='cmv';}
  function capsule(k){return k==='pneumo'||k==='meningo';}
  function cargoSlots(k){return k==='tb'||k==='clostrid'?2:1;}
  var actives={
    dash:{name:'伪足猛扑',hero:'macrophage',cd:7.5,effect:'向前突进并短暂免伤，沿路吞入最多两只，推进消化 40%。'},
    net:{name:'胞外诱捕网',hero:'neutrophil',cd:0,effect:'蓄满后在当前位置张开 120 半径网域，定身约 4.5 秒并造成 5 段共 60 点绞杀，期间停止耗血且暂停蓄能。高阶防线与无尽 4 分钟后首领约 2.2 秒脱困。'},
    salvo:{name:'穿孔素过载',hero:'nk',cd:10,effect:'连续射出六道穿透光束，末段引发范围爆裂。'},
    eet:{name:'线粒体 DNA 网',hero:'eos',cd:12,effect:'向最近目标释放线粒体 DNA，在落点织网 4 秒。网内敌人减速 40%，每半秒受到 10 点伤害。'},
    histamine:{name:'组胺释放',hero:'baso',cd:15,guardCd:18,effect:'清除普通 B 级。普通 A 级生命减半、推至场边。S 级、首领与特殊单位仅击退一个身位。'},
    rally:{name:'趋化集结令',hero:'dc',cd:11,effect:'召回军团守卫身边光环，四秒内攻速大幅提升并牵引全场抗原。'},
    mist:{range:140,arc:Math.acos(.42),ink:'#beff78',name:'高压酸雾排空',cd:12,cdStep:1.5,power:55,gain:20,effect:'排空消化舱并向前喷射酸雾，每排空一格额外增伤并掉落抗原；扇形破荚膜、腐蚀并减速 40%。',science:'游戏将溶酶体的酸性降解改编为定向酸雾。'},
    pulse:{range:125,ink:'#ffbc58',name:'活性氧聚爆',cd:13,cdStep:2,power:60,gain:30,effect:'击退近敌、蒸发黏液；脑图手动引爆消耗 8% 屏障。',science:'游戏将局部活性氧反应放大为战术冲击环。'},
    bind:{name:'纤维束缚',range:112,ink:'#bbafff',cd:15,cdStep:2,power:20,gain:10,effect:'定身周围敌人 3 秒，首领只受 1 秒影响。',science:'纤维状结构被改编为定身圈。'},
    mend:{name:'修复波',range:105,ink:'#67ffcd',cd:19,cdStep:2,power:18,gain:6,effect:'立即恢复生命，清除附近敌方弹丸。',science:'修复信号被改编为回血和消弹。'},
    veil:{name:'白介素护膜',cd:17,cdStep:2,power:30,gain:15,effect:'护盾持续 4.5 秒，立即回血 15 并解除减速。',science:'游戏将细胞因子信号改编为保护膜。'}
  };
  var tactics=Object.keys(actives).filter(function(k){return !actives[k].hero;});
  tactics.forEach(function(k){upgrades[k]=actives[k];});
  var entries={
    cancer:['癌细胞','异常增殖 · 分裂一次','#ff7196',34,16,18,'存活 9 秒后分裂一次。不能直接吞噬或触杀，近战可撞击削血。NK 光束与 CTL 对它造成双倍伤害。'],
    tb:['结核分枝杆菌','蜡质壳 · 慢消化','#e63946',36,12,15,'占两格，基础消化 6 秒。未酸化时可能休眠后被吐出一次；酸化可将耗时降到 2 秒。'],
    pylori:['幽门螺杆菌','氨云 · 范围庇护','#cc90ff',24,11,24,'紫色云圈保护圈内单位免受酸蚀与 ROS。近身吞噬或用单体武器清除。'],
    ecoli:['大肠杆菌','接合 · 耐药精英','#95dafa',24,11,28,'绿色接合管持续 2.5 秒会强化目标。打断连线可以阻止这轮强化。'],
    candida:['白色念珠菌','孢子 · 菌丝变形','#f9c4df',22,9,18,'孢子 10 秒后伸长为菌丝体，贴身穿刺。尽早吞噬，或交给 CTL、NETs 和 NK。'],
    strepto:['化脓性链球菌','珠链 · 断尾','#ff947c',10,10,24,'移动中的橙色珠链会在被击碎时脱下一颗尾珠，整条吞入能一次清除。'],
    salmonella:['沙门氏菌','双游 · 突袭','#eeb86b',16,10,43,'常有第二只紧跟在旁。观察短鞭毛转向，横移避开两次交错冲刺。'],
    meningo:['脑膜炎奈瑟菌','荚膜 · 微雾','#acb8ff',30,13,23,'用 IgG 或酸雾拆掉双球外的荚膜。击碎后绕开暂时留下的蓝雾。'],
    clostrid:['产气荚膜梭菌','双槽 · 气浪','#bc95ba',34,13,18,'吞入时预留两格消化舱。武器击碎它会将附近单位推开。'],
    cmv:['巨细胞感染母体','宿主细胞 · 双环裂解','#a5a0ff',48,20,11,'双环倒计时结束后散出两圈颗粒。用 NK 或 CTL 优先处理。'],
    malassezia:['糠秕马拉色菌','出芽 · 一次分身','#ffb478',22,12,19,'橙色芽体会在第 6 秒脱落，变成一只小酵母。趁橙环合拢前清除母体。'],
    moraxella:['卡他莫拉菌','双球 · 连冲两次','#86c6ff',24,12,26,'冰蓝双球亮起时锁定方向，随后连续短冲两次。第一冲后继续横移。'],
    campy:['空肠弯曲菌','弯杆 · 摆动追击','#60f4c5',16,11,42,'青绿弯杆一边左右摆动一边接近。贴近后改走直线，别沿着它的来路后退。'],
    acineto:['鲍曼不动杆菌','盾卫 · 天生耐药','#a6c9d7',34,12,14,'钢蓝盾卫出现时有短时护甲，外围紫环持续减伤。穿透或吞噬能绕过护甲。'],
    boss_cdiff:['艰难梭菌 · 芽孢巨兽','首领 · 芽孢再生','#d5bb79',520,31,22,'绕开琥珀色酸滩，准备连续两次侧移。休眠期在八秒内拆掉三颗子核，巨兽会陷入虚弱。'],
    boss_crypto:['新型隐球菌 · 巨荚膜母体','首领 · 潮汐镜像','#d3a4ee',520,32,18,'击穿荚膜，沿着缺口穿过潮汐弹环。末阶段认准发出金光的真身。'],
    boss_biofilm:['超级铜绿 · 生物被膜母巢','首领 · 菌膜共鸣','#75dfbd',520,33,20,'绿色菌膜加速敌军。横移避开四面交叉的援军，切断共鸣线以削弱母巢护甲。'],
    boss_chain:['化脓性链球菌 · 赤链女王','首领 · 锁定连射','#ff806f',520,31,21,'红线会锁定你刚才的位置。横移避开一串珠弹，血量越低，女王同时瞄准的方向越多。'],
    phage:['T4 噬菌体','友军 · 贴附裂解','#91ffda',1,10,22,'触碰即可引导它锁定高血量敌人。游戏把 T4 的宿主范围扩展为彩蛋打击效果。'],
    bifido:['双歧杆菌','益生菌 · 回血','#bbef97',1,9,34,'留它在肠道巡游，它会协助清除敌人。误吞将占用消化舱 3 秒。']
  };
  Object.keys(entries).forEach(function(k){var a=entries[k];species[k]={name:a[0],tag:a[1],color:a[2],hp:a[3],r:a[4],speed:a[5],info:a[6]};});
  var atlasInfo={
    cancer:['Cancer cell','A','异常增殖','红色大核亮起来时，离分裂就不远了。优先让 NK 和 T 细胞处理。'],
    staph:['Staphylococcus aureus','B','抱团出镜','金色一串看着好吃，空槽不够就该松口。'],
    pneumo:['Streptococcus pneumoniae','A','荚膜滑手','它的多糖外衣很滑，调理抗体才是你的防滑手套。'],
    rod:['Pseudomonas aeruginosa','A','鞭毛飙车','旗杆一甩就转弯。穿过它的黏液，追尾的多半是你。'],
    latent:['Virus-infected host cell','A','倒计时警报','裂解环跑完一圈，现场就从一个靶子变成八个。'],
    boss:['Methicillin-resistant S. aureus','S','首领护盾','紫环加成是这局菌王的招牌，清掉小怪再追核心。'],
    tb:['Mycobacterium tuberculosis','S','消化钉子户','一位客人占两张桌，酸化以后才能加快翻台。'],
    pylori:['Helicobacter pylori','A','氨云保护伞','一团紫云撑起小区保护伞，先拆伞心。'],
    ecoli:['Escherichia coli','A','质粒交换生','绿线不是友谊线，读条完毕，邻居就穿上了护甲。'],
    candida:['Candida albicans','A','十秒变身','刚才还是一颗孢子，转眼已经长出了穿刺长矛。'],
    strepto:['Streptococcus pyogenes','B','珠链断尾','击碎前排，留意背后脱落的短链。'],
    salmonella:['Salmonella enterica','B','成对突袭','躲过第一只，再看第二只从哪边来。'],
    meningo:['Neisseria meningitidis','A','双球微雾','蓝色微雾散去后再回头拾取抗原。'],
    clostrid:['Clostridium perfringens','A','气浪鼓手','预留两格，或者借一阵气浪挪开菌群。'],
    cmv:['CMV-infected host cell','S','双层倒计时','盯住猫头鹰眼，在两个光环合拢前动手。'],
    malassezia:['Malassezia furfur','A','出芽倒计时','橙环合拢前吞下它，就能少追一只小酵母。'],
    moraxella:['Moraxella catarrhalis','A','双球连冲','蓝光一亮就横移，第二冲仍沿原方向。'],
    campy:['Campylobacter jejuni','B','弯道追兵','远看像海鸥展翅，近了却会沿直线追来。'],
    acineto:['Acinetobacter baumannii','A','天生盾卫','紫环后面，往往还藏着更脆弱的靶子。'],
    boss_cdiff:['Clostridioides difficile','S','三核倒计时','八秒之内打碎三颗琥珀核，迎接破壳窗口。'],
    boss_crypto:['Cryptococcus neoformans','S','潮汐镜像','锁定闪金核，别让半透明的影子带走火力。'],
    boss_biofilm:['Pseudomonas aeruginosa','S','共鸣网络','追着青色连线找护卫，拆光它们再打母巢。'],
    boss_chain:['Streptococcus pyogenes','S','锁定连射','站在红线上等一等，你就会收到一整串快递。'],
    phage:['Escherichia phage T4','B','敌人的敌人','长腿小卫星报到。碰一下，给它派个靶子。'],
    bifido:['Bifidobacterium spp.','B','肠道好邻居','别把队友塞进消化舱。留着它巡逻，回血球更划算。']
  };
  Object.keys(species).forEach(function(k){
    var a=atlasInfo[k];species[k].latin=a[0];species[k].danger=a[1];species[k].tags=['#'+a[2],'#'+species[k].tag.split(' · ')[0]];
    species[k].roast=a[3];species[k].milestones=[10,50,200];
    if(!tips[k])tips[k]=[a[3]];
  });
  tips.timeout=['实训时间已到。盯住关底标记，优先处理首领，再把火力留给周围的菌群。'];
  tips.barrier=['屏障先一步失守。换用 IgG、补体和 CTL，把伤害集中在单个目标。'];
  tips.bleed=['中性粒细胞巡逻时持续耗血。及时接触小怪补充生命，才能等到下一张网。'];
  upgrades.basic={name:'普攻强化',effect:'每级提升 20% 职业普攻伤害。吞噬和触杀额外向周围溅射伤害。',science:'普攻数值用来表现不同细胞的攻击特点。'};
  upgrades.haste={name:'主动冷却缩减',effect:'每级缩短 10% 职业和战术技能冷却。中性粒细胞改为加快蓄网。',science:'冷却表示再次发动技能前的等待时间，具体比例为游戏设定。'};
  function basicPower(g,n){return n*(1+.2*(g.levels.basic||0));}
  function activeScale(levels){return 1-.1*(levels.haste||0);}
  upgrades.turret={name:'B 细胞抗体炮台',effect:'每级增加一名 B 细胞，偶尔发出 IgE。嗜碱性粒细胞自带肥大细胞，其他角色在 B 细胞 Lv.2 获得嗜碱护卫。',science:'B 细胞可分化为分泌抗体的浆细胞。'};
  var thresholds=[8,12,16,18,25,34,45,58,73,92,108,136,172,194];
  function nextXP(level){return level<=thresholds.length?thresholds[level-1]:194+(level-14)*45+7*Math.pow(level-14,2);}
  function antigenValue(e,digested){
    if(bossKinds.indexOf(e.kind)>=0)return 9;
    if(e.cloned)return .5;
    if(['cancer','tb','pylori','ecoli','candida','latent','cmv','clostrid','meningo','malassezia','moraxella'].indexOf(e.kind)>=0||e.resistant)return digested?3:2.5;
    return digested?1.5:1;
  }
  // Display ranks describe an upgrade at rest. The pause instruments map the live
  // simulation values separately, so event buffs never change a skill's level.
  function upperTier(value,edges){
    for(var i=0;i<edges.length;i++)if(value<=edges[i])return i+1;
    return edges.length+1;
  }
  function speedTier(speed){return upperTier(speed,[96,108,120,131,144,158,172]);}
  function reachTier(radius){return upperTier(radius,[13.5,16,18.5,21.5]);}
  function digestTier(seconds){return upperTier(-seconds,[-1.70,-1.35,-1.00,-.75]);}
  var growth={ros:['威力','范围',0,1],igg:['威力','射速',0,1],ctl:['威力','攻速',1,1]};
  function attributes(k,level,hero){
    var h=(typeof hero==='string'?heroes[hero]:hero)||heroes.macrophage;
    var a=actives[k],pair=growth[k];
    if(pair&&k!=='ctl')return [[pair[0],level+pair[2],'档'],[pair[1],level+pair[3],'档']];
    if(k==='actin')return [['移速',Math.min(8,speedTier(h.speed)+level),'档'],[h.mode==='cargo'?'吞噬':'射程',Math.min(5,1+level),'档']];
    if(k==='acid')return h.mode==='nets'?[['每',4,'次触杀'],['酸伤',level,'档']]:
      [['容量',5+level*2,'槽'],['消化',Math.min(5,1+level),'档']];
    if(k==='c3')return [['',2,'颗追踪球'],['威力',level,'档']];
    if(k==='ifn')return [['火力',5*level,'%'],['易伤',vulnerability(level),'%']];
    if(k==='basic')return h.mode==='nets'||h.mode==='cargo'?[['普攻 +',20*level,'%'],['溅射',4*level,'点']]:[['普攻 +',20*level,'%']];
    if(k==='haste')return [[h.mode==='nets'?'蓄网需求 −':'主动冷却 −',10*level,'%']];
    if(k==='peptide')return [['伤害',6+6*level,'点']];
    if(k==='iron')return [['减速',600+400*level,'毫秒']];
    if(k==='mend')return [['回血',a.power+a.gain*(level-1),'点'],['冷却',a.cd-a.cdStep*(level-1),'秒']];
    if(k==='mhc')return [['冷却缩短',8*level,'%'],['记忆抗原',1,'颗/12次']];
    if(k==='turret')return [['',(h.mode==='summon'?2:0)+level,'名 B 细胞'],['威力',level,'档']];
    if(k==='ctl')return [['',level,'名 CTL'],['威力',level,'档']];
    if(a&&!a.hero)return [[k==='veil'?'护盾':'威力',level,'档'],['冷却',Math.ceil(a.cd-a.cdStep*(level-1)),'秒']];
    return [];
  }
  function metricText(m){
    return (m[0]?m[0]+' ':'')+m[1]+m[2];
  }
  function tierDesc(k,level,hero){
    var a=actives[k];
    if(a&&a.hero)return k==='net'?'触杀蓄能 100%':'冷却 '+Math.ceil(a.cd)+'秒';
    if(!level&&k!=='actin'&&k!=='acid'&&k!=='turret')return '待解锁';
    return attributes(k,level,hero).map(metricText).join(' · ');
  }
  function upgradeDelta(k,from,to,hero){
    var base=attributes(k,from,hero),next=attributes(k,to,hero);
    if(!from&&k!=='actin'&&k!=='acid'&&k!=='turret')return '解锁：'+tierDesc(k,to,hero);
    return next.map(function(m,i){
      var old=base[i][1];
      if(old===m[1]||(!from&&old===0))return metricText(m);
      if(k==='turret'&&!i)return 'B 细胞 '+old+'▸'+m[1]+'名';
      return (m[0]&&m[0]!=='容量'?m[0]+' ':'')+old+m[2]+'▸'+m[1]+m[2];
    }).join(' · ');
  }
  var releaseNote=window.miniRelease && window.miniRelease.note /*<web-host>*/ || {
  "version": "1.7.0",
  "title": "无尽进化 · 突破极限",
  "items": [
    [
      "补体追猎",
      "无尽满 8 分钟，自动锁定重装队长。血条降到一半会出现绿色标记，此时可吞噬或触杀。队长最多同时出现 6 只。"
    ],
    [
      "五种超武都能升级",
      "无尽合成后，在升级页切换到「追猎与超武」。升至 Lv.5 解锁新效果，之后还能继续强化伤害。"
    ],
    [
      "免疫记忆",
      "击败领主可额外进化。满 20 分钟后每两分钟再送一次，升级或暂停时可选择自动进化方向。"
    ],
    [
      "长局成长",
      "无尽升级最多只需 2000 经验，领主和队长掉落更多抗原。20 分钟后敌人血量和接触伤害增长放缓。"
    ],
    [
      "六种细胞的纪录",
      "在荣耀排行一眼看齐六种细胞的个人无尽最佳。点角色查成绩，再点一次返回全部。"
    ],
    [
      "观测站主题曲",
      "主界面固定播放《暗视野静息》。无尽中，咖啡、熬夜、耐药菌潮和领主登场各有配乐。"
    ]
  ]
} /*</web-host>*/;
  window.DisplayTier={speedTier:speedTier,reachTier:reachTier,digestTier:digestTier,tierDesc:tierDesc,upgradeDelta:upgradeDelta};
  var bossRelicMap={boss:'plasmid_crown',boss_cdiff:'spore_carapace',boss_crypto:'capsule_prism',boss_biofilm:'biofilm_tendrils',boss_chain:'chain_beads'};
  var relicSlotCap=3,relicMaxLevel=3,teamSlots=4,cellCost=10;
  var contributors=['赵思浩','幸运萌可&月夜秋霜','平衡之神','喵玖彡'];
  var relics=Object.assign(Object.create(null),{
    plasmid_crown:{
      name:'紫金质粒皇冠',short:'质粒冠',glyph:'冠',color:'#d8a6ff',accent:'#ffd875',bossKind:'boss',
      tag:'周期护膜 · 受击反震',stage:5,unlockHint:'击败第 5 关或无尽深渊中的 MRSA 耐药菌王解锁',
      science:'夺取耐药菌王的耐药质粒，将其改写为细胞膜外抗压屏障。',
      levels:[
        {cooldown:9,reduction:.45,damage:24,desc:'每 9 秒生成护膜，抵挡单次伤害的 45%（至少抵挡 4 点）。破膜时反震 72px，造成 24 伤害并击退小怪。'},
        {cooldown:7.5,reduction:.55,damage:36,desc:'每 7.5 秒生成护膜，抵挡单次伤害的 55%（至少抵挡 4 点）。破膜时反震 72px，造成 36 伤害并击退小怪。'},
        {cooldown:6,reduction:.65,damage:50,desc:'每 6 秒生成护膜，抵挡单次伤害的 65%（至少抵挡 4 点）。破膜时反震 72px，造成 50 伤害并击退小怪。'}
      ]
    },
    spore_carapace:{
      name:'琥珀芽孢甲壳',short:'芽孢甲',glyph:'壳',color:'#f2c976',accent:'#fff3ba',bossKind:'boss_cdiff',
      tag:'抗减速 · 危急复苏',stage:6,unlockHint:'击败第 6 关或无尽深渊中的芽孢巨兽解锁',
      science:'仿生芽孢抗逆外壳，将剧毒休眠机制转化为免疫细胞应急再生。',
      levels:[
        {cooldown:28,resist:.5,heal:.22,damage:35,desc:'减免 50% 地面减速，毒滩伤害减半。生命降至 35% 时回复最大生命的 22%，释放 90px、35 伤害的冲击波。冷却 28 秒。'},
        {cooldown:24,resist:.7,heal:.28,damage:50,desc:'减免 70% 地面减速，毒滩伤害减半。生命降至 35% 时回复最大生命的 28%，释放 90px、50 伤害的冲击波。冷却 24 秒。'},
        {cooldown:20,resist:1,heal:.35,damage:68,desc:'免疫地面减速，毒滩伤害减半。生命降至 35% 时回复最大生命的 35%，释放 90px、68 伤害的冲击波。冷却 20 秒。'}
      ]
    },
    capsule_prism:{
      name:'棱光多糖晶冠',short:'棱光冠',glyph:'棱',color:'#b8f3ff',accent:'#ffe39a',bossKind:'boss_crypto',
      tag:'拦截弹幕 · 金核反击',stage:7,unlockHint:'击败第 7 关或无尽深渊中的巨荚膜母体解锁',
      science:'驯化隐球菌多糖荚膜与折射特性，偏折来袭弹幕并反击穿透光刺。',
      levels:[
        {cooldown:3.5,count:2,damage:16,desc:'每 3.5 秒可拦截 46px 内的弹幕，或蓄满后攻击近敌。发射 2 道金刺，每道造成 16 穿透伤害并破荚膜。'},
        {cooldown:2.8,count:3,damage:22,desc:'每 2.8 秒可拦截 46px 内的弹幕，或蓄满后攻击近敌。发射 3 道金刺，每道造成 22 穿透伤害并破荚膜。'},
        {cooldown:2.2,count:4,damage:28,desc:'每 2.2 秒可拦截 46px 内的弹幕，或蓄满后攻击近敌。发射 4 道金刺，每道造成 28 穿透伤害并破荚膜。'}
      ]
    },
    biofilm_tendrils:{
      name:'青脉共鸣菌丝',short:'共鸣丝',glyph:'丝',color:'#79efb8',accent:'#d6ffea',bossKind:'boss_biofilm',
      tag:'移速拾取 · 群体虹吸',stage:8,unlockHint:'击败第 8 关或无尽深渊中的生物被膜母巢解锁',
      science:'反向接管生物被膜的群体感应网络，抽取周围病原体活力滋养自身。',
      levels:[
        {cooldown:1.8,count:2,speed:.08,magnet:.18,damage:10,heal:.8,desc:'移速 +8%，拾取范围 +18%。每 1.8 秒虹吸 115px 内最多 2 敌，每条连线造成 10 伤害并减速，回复 0.8 生命。'},
        {cooldown:1.4,count:3,speed:.12,magnet:.26,damage:15,heal:1.1,desc:'移速 +12%，拾取范围 +26%。每 1.4 秒虹吸 115px 内最多 3 敌，每条连线造成 15 伤害并减速，回复 1.1 生命。'},
        {cooldown:1.1,count:4,speed:.16,magnet:.35,damage:21,heal:1.5,desc:'移速 +16%，拾取范围 +35%。每 1.1 秒虹吸 115px 内最多 4 敌，每条连线造成 21 伤害并减速，回复 1.5 生命。'}
      ]
    },
    chain_beads:{
      name:'赤链回响珠',short:'回响珠',glyph:'链',color:'#ff8778',accent:'#ffe0ac',bossKind:'boss_chain',
      tag:'连锁攻击 · 穿透护甲',stage:9,unlockHint:'击败第 9 关或无尽深渊中的赤链女王解锁',
      science:'将女王的珠链串成手环，攻击从近敌跳向周围目标。',
      levels:[3.6,3,2.4].map(function(cooldown,i){
        var count=3+i,damage=26+8*i;
        return {cooldown:cooldown,count:count,damage:damage,desc:'每 '+cooldown+' 秒连击最多 '+count+' 个不同目标，每个受到 '+damage+' 点穿透伤害。'};
      })
    }
  });
  window.ImmuneData = {teamSlots:teamSlots,cellCost:cellCost,contributors:contributors,basicPower:basicPower,activeScale:activeScale,relics:relics,bossRelicMap:bossRelicMap,relicSlotCap:relicSlotCap,relicMaxLevel:relicMaxLevel,releaseNote:releaseNote,bossKinds:bossKinds,capsule:capsule,cargoSlots:cargoSlots,infected:infected,vulnerability:vulnerability,cooldownScale:cooldownScale,actives:actives,tactics:tactics,stampHints:stampHints,nextXP:nextXP,antigenValue:antigenValue,heroes:heroes,maps:maps,events:events,achievements:achievements,memorySkills:memorySkills,species:species,upgrades:upgrades,supers:supers,tips:tips,clock:clock};
}());

;
(function(){
  'use strict';
  var D=window.ImmuneData,primary={cargo:'dash',nets:'net',laser:'salvo',summon:'rally',granule:'histamine',eosin:'eet'},tactics=D.tactics;
  function status(g,slot){
    var k=slot===1?primary[g.hero.mode]:tactics.filter(function(id){return g.levels[id]>0;})[0];
    var a=D.actives[k],locked=(g.mode!=='endless'&&g.stage<3)||!a,cd=a?a.cd-(a.cdStep||0)*Math.max(0,(g.levels[k]||1)-1):0;
    cd*=D.activeScale(g.levels)*D.cooldownScale(g.levels)*(1-(g.coolBonus||0)/100);
    var left=Math.max(0,(g['actUntil'+slot]||0)-g.time),ratio=cd?Math.min(1,left/cd):0;
    if(k==='net'){ratio=1-g.netEnergy/100;left=0;}
    return {key:k||'',name:a?a.name:'战术槽',locked:locked,ready:!locked&&ratio<=0,ratio:ratio,left:left,cd:cd};
  }
  function gap(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
  function fireRay(g,kind,target,angle,range){
    var ray={kind:kind,target:target,tx:target?target.x:g.p.x,ty:target?target.y:g.p.y,
      angle:angle,range:range,born:g.time,until:g.time+(kind==='nk'||kind==='nk_crit'?.19:.22)};
    g.rays.push(ray);
    if(g.hero.mode==='laser'){g.laserAt=g.time;g.laserAngle=angle;}
    return ray;
  }
  function aimRay(g,r){
    // Even a defeated target retains its final coordinates for the brief impact flash.
    if(r.target){r.tx=r.target.x;r.ty=r.target.y;if(r.target.dead)r.target=null;}
    var p=g.p,angle=r.kind==='salvo'?r.angle:Math.atan2(r.ty-p.y,r.tx-p.x);
    var dx=Math.cos(angle),dy=Math.sin(angle),radius=g.hitRadius||g.radius||12;
    var distance=r.kind==='salvo'?r.range:Math.hypot(r.tx-p.x,r.ty-p.y);
    var lip=Math.min(radius*.89,distance);
    var hit=r.kind==='salvo'?r.hitDistance:distance;
    return {x:p.x+dx*lip,y:p.y+dy*lip,angle:angle,length:distance-lip,
      impact:hit!=null,impactX:p.x+dx*(hit||0),impactY:p.y+dy*(hit||0)};
  }
  function dash(g,ops){
    var p=g.p,a=g.stick&&(g.stick.dx||g.stick.dy)?Math.atan2(g.stick.dy,g.stick.dx):p.angle;
    var start={x:p.x,y:p.y};p.angle=a;
    p.x=Math.max(g.hitRadius,Math.min(360-g.hitRadius,p.x+68*Math.cos(a)));
    p.y=Math.max(g.hitRadius,Math.min(ops.height()-g.hitRadius,p.y+68*Math.sin(a)));
    var dx=p.x-start.x,dy=p.y-start.y,d2=dx*dx+dy*dy;
    var crossed=g.enemies.map(function(e){
      var f=Math.max(0,Math.min(1,((e.x-start.x)*dx+(e.y-start.y)*dy)/(d2||1)));
      return {e:e,f:f,d:Math.hypot(e.x-start.x-f*dx,e.y-start.y-f*dy)};
    }).filter(function(v){return !v.e.dead&&v.d<g.reachRadius+v.e.r;}).sort(function(a,b){return a.f-b.f;});
    var count=0;crossed.forEach(function(v){if(count<2&&ops.swallow(v.e))count++;});
    p.cargo.forEach(function(v){v.progress=Math.min(1,v.progress+.4);});p.inv=Math.max(p.inv,.45);
    g.rays.push({kind:'dash',x:start.x,y:start.y,xx:p.x,yy:p.y,born:g.time,until:g.time+.22});ops.fx('ring',p.x,p.y,24,'#a4ffe5');
  }
  function beam(g,ops){
    var p=g.p,h=ops.height(),target=null,score=-Infinity;
    g.enemies.forEach(function(e){if(e.dead||e.x<0||e.y<0||e.x>360||e.y>h)return;
      var priority=(D.infected(e.kind)||e.kind==='cancer'||e.hypha?3000:e.bossSerial?2000:e.resistant?1000:0)-gap(p,e);
      if(priority>score){score=priority;target=e;}
    });
    var angle=target?Math.atan2(target.y-p.y,target.x-p.x):p.angle,dx=Math.cos(angle),dy=Math.sin(angle),range=Math.hypot(360,h);
    var ray=fireRay(g,'salvo',null,angle,range);ray.hitDistance=target?gap(p,target):null;ray.finisher=g.beams===1;
    var before=g.kills;
    g.enemies.forEach(function(e){
      var x=e.x-p.x,y=e.y-p.y,d=x*dx+y*dy;
      if(!e.dead&&d>=0&&d<=range&&Math.abs(x*dy-y*dx)<=e.r+4)ops.damage(e,30,true,angle,null,'beam','nk');
    });
    if(g.beams===1)ops.area(target||p,65,55,'#ffd39f',false,false,null,'nk');
    var kills=g.kills-before;
    if(kills+(g.time-g.lastBeamAt<=.5?g.lastBeamKills:0)>=12)g.swept=true;
    g.lastBeamKills=kills;g.lastBeamAt=g.time;g.beams--;g.nextBeam+=.4;
  }
  function cast(g,slot,ops){
    var s=status(g,slot);if(!s.ready)return false;
    var k=s.key,p=g.p,a=D.actives[k],power=a.power+(g.levels[k]-1)*a.gain;
    g['actUntil'+slot]=g.time+s.cd;
    var before=g.kills;
    if(k==='dash')dash(g,ops);
    if(k==='net'){
      var netR=window.PatrolRules.netRadius;
      g.netEnergy=0;g.netUntil=g.time+4.5;g.netTick=g.time+.85;g.netTicks=5;g.netX=p.x;g.netY=p.y;
      g.enemies.forEach(function(e){
        if(e.dead||gap(e,p)>netR+e.r)return;
        e.root=Math.max(e.root,window.PatrolRules.netRoot(g,e));
        if(e.chargeLeft>0||e.dashLeft>0){e.chargeLeft=0;e.dashLeft=0;e.chargeIn=9;}
      });
      ops.fx('ring',p.x,p.y,netR,'#f3ffff',.55);
    }
    if(k==='eet'){
      var center=ops.nearest(p,null,260+22*g.levels.actin)||p;
      g.eetX=center.x;g.eetY=center.y;g.eetUntil=g.time+4;g.eetTick=g.time;g.eetTicks=8;
      ops.fx('ring',center.x,center.y,94,'#ffab86',.5);
    }
    if(k==='histamine'){
      g.igeUsed=false;
      var height=ops.height();
      g.enemies.slice().forEach(function(e){
        if(e.dead)return;
        var special=e.bossSerial||e.elite||e.captain||e.mirrorFor||e.coreFor||e.supplyFor;
        var rank=special?'S':(D.species[e.kind]||{}).danger;
        if(rank==='B'){ops.kill(e,'histamine');return;}
        var theta=Math.atan2(e.y-p.y,e.x-p.x),dx=Math.cos(theta),dy=Math.sin(theta);
        var limit=Math.min(Math.abs(dx)<1e-8?Infinity:((dx>0?360-e.r:e.r)-p.x)/dx,Math.abs(dy)<1e-8?Infinity:((dy>0?height-e.r:e.r)-p.y)/dy);
        var step=rank==='A'?limit:Math.min(limit,gap(p,e)+e.r*2);
        if(rank==='A')e.hp*=.5;
        if(step>gap(p,e)){e.x=p.x+dx*step;e.y=p.y+dy*step;}
        e.hurt=.15;
      });
      window.PatrolRules.rebuildGrid(g,height);
      ops.fx('ring',p.x,p.y,Math.hypot(height,360),'#e6aaff',.7);
    }
    if(k==='salvo'){g.beams=6;g.nextBeam=g.time+.4;g.lastBeamAt=-1;g.lastBeamKills=0;}
    if(k==='rally'){g.rallyUntil=g.time+4;g.army.forEach(function(f){f.x=p.x;f.y=p.y;});ops.fx('ring',p.x,p.y,95,'#ffda85',.6);}
    if(a.range){
      g.castKey=k;g.castAt=g.time;g.castX=p.x;g.castY=p.y;g.castAngle=p.angle;
    }
    if(k==='bind'){
      g.enemies.forEach(function(e){
        if(e.dead||gap(e,p)>a.range+e.r)return;
        e.root=Math.max(e.root||0,e.bossSerial?1:3);ops.damage(e,power);
      });
    }
    if(k==='mend'){
      p.hp=Math.min(g.hero.hp,p.hp+power);
      g.shots.forEach(function(b){if((b.kind==='sporebolt'||b.kind==='plasmid')&&gap(b,p)<=a.range)b.life=0;});
    }
    if(k==='mist'){
      var bonus=0;
      p.cargo.forEach(function(v){
        if(v.kind!=='bifido'){
          window.PatrolRules.countClear(g,v.kind,p,ops);
          if(ops.orb)ops.orb(p.x,p.y,D.antigenValue(v,false));
          bonus+=10*D.cargoSlots(v.kind);
        }
      });
      p.cargo=[];
      var mistPower=power+Math.min(50,bonus);
      g.enemies.forEach(function(e){var d=gap(e,p);
        if(!e.dead&&d<=a.range+e.r&&(d<=e.r||((e.x-p.x)*Math.cos(p.angle)+(e.y-p.y)*Math.sin(p.angle))/d>=Math.cos(a.arc)-1e-9)){
          if(D.capsule(e.kind))e.mark=true;e.slowUntil=g.time+3;ops.damage(e,mistPower,false,null,null,'mist');
        }
      });
    }
    if(k==='pulse'){
      window.PatrolRules.barrier(g,ops);ops.area(p,a.range,power,a.ink,false,true);
      g.films=g.films.filter(function(v){return gap(v,p)>a.range+v.r;});
      g.enemies.forEach(function(e,i){var d=gap(e,p);if(!e.dead&&d>0&&d<=a.range+e.r){e.x+=(e.x-p.x)*25/d;e.y+=(e.y-p.y)*25/d;window.PatrolRules.trackEnemy(g,e,i);}});
    }
    if(k==='veil'){
      g.shieldHP=power;g.shieldUntil=g.time+4.5;p.hp=Math.min(g.hero.hp,p.hp+15);
      ops.fx('ring',p.x,p.y,32,'#a7eaff');
    }
    if(g.kills-before>=12)g.swept=true;
    return true;
  }
  function tick(g,ops){
    if(g.eetUntil>g.time){
      var center={x:g.eetX,y:g.eetY},pulse=g.eetTicks>0&&g.time>=g.eetTick;
      if(pulse){g.eetTick+=.5;g.eetTicks--;}
      g.enemies.forEach(function(e){
        if(e.dead||gap(e,center)>94+e.r)return;
        e.slowUntil=Math.max(e.slowUntil||0,g.time+.05);
        if(pulse)ops.damage(e,10,false,null,null,null,'web');
      });
    }
    while(g.beams>0&&g.time>=g.nextBeam)beam(g,ops);
    if(g.shieldUntil<=g.time)g.shieldHP=0;
  }
  window.ActiveSkills={primary:primary,status:status,cast:cast,tick:tick,fireRay:fireRay,aimRay:aimRay};
}());

;
(function () {
  'use strict';
  var D=window.ImmuneData;
  var stages=[
    {id:1,name:'破口初阵',map:'skin',duration:60,bossAt:25,elite:'staph',label:'巨型金葡聚落',hp:120},
    {id:2,name:'荚膜防线',map:'skin',duration:75,bossAt:35,elite:'pneumo',label:'荚膜卫队长',hp:105,targets:2},
    {id:3,name:'胞内警报',map:'skin',duration:90,bossAt:45,elite:'latent',label:'感染细胞巢',hp:290},
    {id:4,name:'气浪抗药',map:'lung',duration:120,bossAt:60,elite:'tb',label:'蜡壳重装菌团',hp:420},
    {id:5,name:'菌王总决战',map:'lung',duration:150,bossAt:75,bossHp:1380},
    {id:6,name:'肠道协防',map:'gut',duration:180,bossAt:115,lords:['boss_cdiff'],bossHp:1950,enemyHp:1.08},
    {id:7,name:'屏障守夜',map:'brain',duration:180,bossAt:112,lords:['boss_crypto'],bossHp:2150,enemyHp:1.15},
    {id:8,name:'禁区双王',map:'brain',duration:180,bossAt:105,targets:2,lords:['boss_crypto','boss_biofilm'],bossHp:1520,enemyHp:1.22},
    {id:9,name:'创面溃烂',map:'skin',duration:195,bossAt:105,targets:2,lords:['boss_chain','boss_biofilm'],bossHp:1750,affixes:['迅捷','厚甲'],enemyHp:1.32,enemySpeed:1.06,contact:1.12,captainAt:80,captainStep:32,resistant:.12,formationStep:32,spawnBoost:1.22},
    {id:10,name:'肺叶风暴',map:'lung',duration:210,bossAt:105,targets:2,lords:['boss','boss_cdiff'],bossHp:1950,affixes:['裂变护卫','迅捷'],enemyHp:1.48,enemySpeed:1.09,contact:1.18,captainAt:70,captainStep:30,resistant:.16,formationStep:32,spawnBoost:1.30},
    {id:11,name:'菌群失衡',map:'gut',duration:210,bossAt:100,targets:2,lords:['boss_cdiff','boss_biofilm'],bossHp:2150,affixes:['再生','厚甲'],enemyHp:1.65,enemySpeed:1.12,contact:1.25,captainAt:60,captainStep:28,resistant:.20,formationStep:28,spawnBoost:1.38},
    {id:12,name:'终极耐药潮',map:'brain',duration:240,bossAt:95,targets:2,lords:['boss_crypto','boss'],bossHp:2350,affixes:['厚甲 · 再生','迅捷 · 裂变护卫'],reinforce:{at:165,kind:'boss_biofilm',hp:2200,affix:'迅捷 · 厚甲'},enemyHp:1.85,enemySpeed:1.15,contact:1.32,captainAt:55,captainStep:26,resistant:.24,formationStep:28,spawnBoost:1.48},
    {id:13,name:'皮下围城',map:'skin',duration:240,bossAt:92,targets:2,lords:['boss_biofilm','boss_cdiff'],bossHp:2550,affixes:['再生','厚甲'],reinforce:{at:160,kind:'boss',hp:2450,affix:'迅捷'},enemyHp:1.95,enemySpeed:1.16,contact:1.34,captainAt:50,captainStep:24,resistant:.25,formationStep:24,spawnBoost:1.52},
    {id:14,name:'肺泡回旋',map:'lung',duration:255,bossAt:100,targets:2,lords:['boss_crypto','boss_biofilm'],bossHp:2700,affixes:['迅捷','裂变护卫'],reinforce:{at:168,kind:'boss_cdiff',hp:2650,affix:'厚甲 · 再生'},enemyHp:2.05,enemySpeed:1.18,contact:1.36,captainAt:48,captainStep:23,resistant:.27,formationStep:24,spawnBoost:1.56},
    {id:15,name:'肠壁拉锯',map:'gut',duration:270,bossAt:95,targets:2,lords:['boss_cdiff','boss'],bossHp:2950,affixes:['再生 · 厚甲','迅捷'],reinforce:{at:175,kind:'boss_crypto',hp:2800,affix:'裂变护卫'},enemyHp:2.14,enemySpeed:1.19,contact:1.38,captainAt:46,captainStep:22,resistant:.29,formationStep:23,spawnBoost:1.60},
    {id:16,name:'屏障终夜',map:'brain',duration:300,bossAt:105,targets:2,lords:['boss_biofilm','boss_crypto'],bossHp:3250,affixes:['厚甲 · 裂变护卫','迅捷 · 再生'],reinforce:{at:185,kind:'boss',hp:3400,affix:'迅捷 · 厚甲'},enemyHp:2.25,enemySpeed:1.20,contact:1.42,captainAt:45,captainStep:21,resistant:.30,formationStep:22,spawnBoost:1.65}
  ];
  var gates={basic:1,haste:3,actin:1,acid:1,ros:2,igg:2,ctl:3,c3:3,turret:4,ifn:3,mhc:4,peptide:3,iron:3,bind:3,mend:3,mist:3,pulse:3,veil:3};
  function configure(g,mode,stage,map){
    var s=stages[stage-1]||stages[0],endless=mode==='endless';
    g.mode=endless?'endless':'campaign';g.stage=s.id;g.duration=g.goal=endless?0:s.duration;
    g.map=endless&&D.maps[map]?map:s.map;g.bossAt=endless?epochLength:s.bossAt;
    g.waveClock=0;g.actUntil1=0;g.actUntil2=0;g.shieldHP=0;g.shieldUntil=0;g.rallyUntil=0;
    g.beams=0;g.coffeeDone=0;g.cutLinks=0;g.phageElite=0;g.lowSince=-1;
    g.nextFormation=40;g.epoch=0;g.bossCount=0;g.synapseIn=2;g.stormLoad=0;g.netKills=0;
    g.nextCaptain=endless?240:(s.captainAt||99999);g.formationCount=0;g.reinforceSpawned=false;
    if(endless)g.eventSchedule=[45,90];
    if(!endless&&g.stage<3)g.phageSchedule=[];
    if(!endless&&g.stage<2)g.eventSchedule=[];
    if(!endless&&g.stage===3)g.phageSchedule=[34];
  }
  function tier(g){return g.mode==='endless'?stages.length:g.stage;}
  function skillAllowed(g,key){
    if(!gates[key]||gates[key]>tier(g))return false;
    if(key==='mist'&&g.hero.mode!=='cargo')return false;
    if(D.actives[key])return !D.tactics.some(function(other){return other!==key&&g.levels[other]>0;});
    if(key==='ros'||key==='acid')return g.hero.mode==='cargo'||g.hero.mode==='nets';
    return true;
  }
  var favored={cargo:['acid','ros','actin','mist'],nets:['acid','ros','haste','basic'],laser:['basic','ifn','haste'],summon:['turret','ctl','mhc'],granule:['turret','haste','basic'],eosin:['basic','actin','haste']};
  function drawSkills(g,reroll){
    var levels=g.levels,previous=g.lastChoices||[],draw=[],mates=[];
    var pool=Object.keys(levels).filter(function(k){return skillAllowed(g,k)&&levels[k]<skillCap(g,k);});
    var fresh=pool.filter(function(k){return previous.indexOf(k)<0;});
    function pick(test){
      var bag=pool.filter(test);
      if(reroll&&fresh.length){
        var next=bag.filter(function(k){return fresh.indexOf(k)>=0;});
        bag=next.length?next:fresh;
      }
      if(!bag.length)return;
      var k=bag[Math.floor(Math.random()*bag.length)];
      pool.splice(pool.indexOf(k),1);
      fresh=fresh.filter(function(n){return k!==n;});draw.push(k);
    }
    function owned(k){return levels[k]>0;}
    Object.keys(D.supers).forEach(function(id){
      if(!recipeAllowed(g,id)||g.super[id])return;
      var groups=recipeGroups(D.supers[id]);
      groups.forEach(function(group,i){
        if(group.some(function(k){return levels[k]>=3;}))mates=mates.concat(groups[1-i]);
      });
    });
    var core=favored[g.hero.mode];
    pick(function(k){return core.indexOf(k)>=0;});
    var output=tier(g)===1?['basic']:['igg','ctl','turret'];
    if(!g.offeredFire&&!draw.some(function(k){return output.indexOf(k)>=0;}))
      pick(function(k){return output.indexOf(k)>=0;});
    if(draw.length<2){
      var prefer=mates.length&&Math.random()<.8?mates:[];
      pick(function(k){return prefer.length?prefer.indexOf(k)>=0:owned(k);});
    }
    if(g.noOwned>=2&&!draw.some(owned))pick(owned);
    while(draw.length<3&&pool.length)pick(function(){return true;});
    if(draw.some(function(k){return output.indexOf(k)>=0;}))g.offeredFire=true;
    g.noOwned=draw.some(owned)?0:(g.noOwned||0)+1;
    return draw;
  }
  function skillCap(g,k){return !D.actives[k]&&k!=='ifn'&&k!=='mhc'&&k!=='basic'&&k!=='haste'&&g.mode==='endless'&&g.time>=120?5:3;}
  function recipeGroups(recipe){return [[recipe.needs[0]],recipe.alternate?[recipe.needs[1],recipe.alternate]:[recipe.needs[1]]];}
  function recipeAllowed(g,key){
    return tier(g)>=(key==='synapse'?4:3)&&recipeGroups(D.supers[key]).every(function(group){
      return group.some(function(id){return skillAllowed(g,id);});
    });
  }
  function recipeReady(g,key){
    return recipeAllowed(g,key)&&recipeGroups(D.supers[key]).every(function(group){
      return group.some(function(id){return g.levels[id]>=3;});
    });
  }
  function skillValue(g,k,level){return window.DisplayTier.tierDesc(k,level,g.hero);}
  var pools={
    skin:[['strepto',2],['malassezia',3],['clostrid',6],['acineto',7]],
    lung:[['moraxella',4],['tb',4],['ecoli',4],['strepto',2],['pylori',5],['candida',5],['cmv',6]],
    gut:[['campy',6],['salmonella',5],['ecoli',4],['pylori',5],['candida',5],['clostrid',6]],
    tumor:[['strepto',2],['rod',2],['latent',3]],
    brain:[['meningo',7],['acineto',7],['cmv',6],['candida',5]]
  };
  function spawnKind(g){
    var level=tier(g),pool=pools[g.map]||pools.skin;
    if(g.map==='tumor'&&g.mode==='endless'&&g.time>3&&Math.random()<.18+.2*Math.min(1,g.time/120))return 'cancer';
    if(g.time>8 && Math.random()<(level>=6?.56:.35)){
      var available=pool.filter(function(row){
        return level>=row[1] && !(row[0]==='acineto'&&g.mode==='endless'&&g.time<120);
      });
      if(available.length)return available[Math.floor(Math.random()*available.length)][0];
    }
    var roll=Math.random();if(level>=3&&g.time>=9&&roll<.13)return 'latent';
    if(level>=2&&g.time>=7&&roll<.36)return 'rod';
    if(level>=2&&g.time>=4&&roll<.62)return 'pneumo';return 'staph';
  }
  var eras=['潜伏定植','耐药扩散','生物被膜','细胞因子枯竭'];
  function era(g){return Math.floor(g.time/120);}
  // Keep the entity cap fixed. Raise pursuit and reinforcement frequency instead.
  function pressure(g){return Math.min(1,Math.max(0,(g.time-1200)/4800));}
  function speedCap(g){return 1.42+.28*pressure(g);}
  function spawnLimit(g){return g.mode==='endless'?90+15*Math.min(3,era(g)):g.stage>=11?120:g.stage>=9?110:100;}
  function spawnDelay(g){
    var t=g.time;
    if(g.mode!=='endless'){
      var s=stages[g.stage-1],boost=s&&s.spawnBoost?s.spawnBoost+.60*Math.min(1,t/55):g.stage>=6?1.10+.55*Math.min(1,t/55):1;
      return Math.max(g.stage>=9?.22:.32,(1.05-t*.004)/boost)*(g.stage>=6&&t>=g.duration?1.7:1);
    }
    if(t<120)return .95-.53*t/120;
    if(t<240)return .42-.18*(t-120)/120;
    if(t<360)return .24-.07*(t-240)/120;
    return .14-.04*pressure(g);
  }
  function hpScale(g){
    var t=g.time,x;
    if(t<120)return 1+.48*t/120;
    if(t<240){x=(t-120)/120;return 1.48+x*(.72+.4*x);}
    if(t<360){x=(t-240)/120;return 2.6+x*(1.5+.7*x);}
    // Match both value and slope at 20 minutes, then grow linearly.
    x=(t-360)/30;
    return x>28?63.32+3.63*(x-28):4.8+x*(.55+.055*x);
  }
  function contactScale(g){
    if(g.mode!=='endless'){var s=stages[g.stage-1];return s&&s.contact||1;}
    if(era(g)>10)return 3.11+2.2*Math.log(era(g)/10);
    if(era(g)===0)return 1;
    return era(g)===1?1.15:1.35+.22*(era(g)-2);
  }
  function scaleEnemy(g,e){
    if(tier(g)<4||D.bossKinds.indexOf(e.kind)>=0||e.kind==='virus')return;
    var periods=Math.floor(g.time/30);
    if(g.mode==='endless'){
      e.hp=e.max=Math.max(1,Math.round(e.max*hpScale(g)));
      e.speed*=Math.min(speedCap(g),1+periods*.04);
      if(g.time>=360)e.frenzied=true;
      return;
    }
    var s=stages[g.stage-1];
    e.hp=e.max=Math.round(e.max*(1+periods*.16)*(s&&s.enemyHp||1));
    e.speed*=(1+periods*.04)*(s&&s.enemySpeed||1);
  }
  function virulence(g){
    var lv=Math.floor(g.time/60)+1,index=era(g);
    var details=['新生菌群生命 '+Math.round(hpScale(g)*100)+'%','自然刷新耐药率 18%','重装队长降至 50% 可处决','接触伤害 '+Math.round(contactScale(g)*100)+'% · 领主双词缀'];
    if(g.time>=1200)return {level:lv,name:g.time>=6000?'极限深渊':g.time>=3600?'三王围猎':'加速侵袭',
      detail:(g.time>=3600?'三':'双')+'领主 · 追击速度上限 '+Math.round(speedCap(g)*100)+'%'};
    return {level:lv,name:eras[Math.min(3,index)],detail:index>=4?'双领主入场 · 接触伤害 '+Math.round(contactScale(g)*100)+'%':details[Math.min(3,index)]};
  }
  function captainLimit(t){return t<1200?2:t<2400?3:t<3600?4:t<6000?5:6;}
  function promoteCaptain(g,ops){
    if(g.mode==='endless'){
      g.nextCaptain=g.time+22-10*pressure(g);
      if(g.enemies.filter(function(e){return e.captain&&!e.dead;}).length>=captainLimit(g.time))return;
    }
    // At the population ceiling promote a live patrol instead of skipping the encounter.
    var e=ops.spawn('staph');
    if(!e)e=g.enemies.find(function(v){return !v.dead&&!v.captain&&!v.bossSerial&&!v.supplyFor&&(v.kind==='staph'||v.kind==='rod'||v.kind==='tb');});
    if(!e)return;
    e.captain=true;e.r*=1.35;e.max=Math.max(32,Math.round(e.max*2));e.hp=e.max;
    var s=stages[g.stage-1];
    if(g.mode!=='endless')g.nextCaptain=g.time+(s&&s.captainStep||30);
    ops.notice('重装队长入场');
  }
  function formation(g,ops){
    var level=tier(g),h=ops.height(),wave=++g.formationCount,s=stages[g.stage-1];
    g.nextFormation=g.time+(g.mode==='endless'&&g.time>=360?24-10*pressure(g):(g.mode==='campaign'&&s&&s.formationStep)||40);
    var cross=level===4||wave%2===1,n=g.mode==='campaign'&&g.stage>=11?10:level>=6?8:5;
    for(var i=0;i<n;i++){
      var edge=i%4,across=.27+(.46*(i+.5)/n),kind=cross?'rod':i%4===0?'pylori':'pneumo';
      var x=edge===0?-6:edge===1?366:360*across,y=edge===2?-6:edge===3?h+6:h*across;
      var e=ops.spawn(kind,x,y);if(e&&(!cross||level>=6&&i%2===0))e.resistant=true;
    }
    ops.notice(cross?'十字冲锋菌潮':'氨云护卫编队',4);
  }
  var epochLength=120;
  function briefing(mode,stage,map){
    if(mode==='endless')return {
      title:'无尽深渊',location:D.maps[map].name,icon:map==='tumor'?'cancer':'boss',
      goal:'尽可能长时间存活，挑战轮番登场的变异领主。',
      clockLabel:'时间限制',clock:'无时限',arrivalLabel:'领主间隔',arrival:D.clock(epochLength),
      note:map==='tumor'?D.maps.tumor.info:'每个纪元都有新领主加入。生存时长决定当前器官的巡逻排名。'
    };
    var s=stages[stage-1],timed=stage<=5,count=s.targets||1;
    var lordKinds=(s.lords||['boss']).concat(s.reinforce?[s.reinforce.kind]:[]);
    var names=lordKinds.map(function(k){return D.species[k].name;});
    var target=s.label?(count===2?'两名':'')+s.label:names.length>2?names.slice(0,-1).join('、')+'与'+names[names.length-1]:names.join('与');
    var note=timed?'目标登场前，视野内不足两个敌人时倒计时加倍。登场后恢复正常。':'清完全部目标可提前 15 秒过关。到时仍可追击，普通敌人减少，前 30 秒首领不加速。';
    if(s.captainAt)note+=' 高阶防线将周期性刷出重装队长与词缀首领。';
    if(s.reinforce)note+=' 第 '+s.reinforce.at+' 秒将有第三位首领增援。';
    if(s.map==='brain')note+=' 手动释放活性氧聚爆会消耗 8% 屏障，耗尽即失败。';
    var lead=timed?'倒计时结束前击败':'守住防线，并击败';
    var tipKinds=s.elite?[s.elite]:lordKinds;
    return {title:s.name,target:target,location:'第 '+stage+' 关 · '+D.maps[s.map].name,icon:s.elite||(s.lords||['boss'])[0],
      elite:!!s.elite,goalLead:lead,goalName:target,goalTail:'。',goal:lead+target+'。',
      clockLabel:timed?'波次时限':'防守时间',clock:D.clock(s.duration),
      arrivalLabel:'目标登场时剩余',arrival:D.clock(s.duration-s.bossAt),note:note+' '+tipKinds.map(function(k){return bossTip(k,1);}).join(' ')};
  }
  function bossTip(kind,phase){
    var tips={
      staph:['绕着小怪消化并用酸波擦到精英，硬碰每次损失 4 生命。'],
      pneumo:['两名队长各自带盾。先用 IgG 或酸波标记，再撞击或远程集火。'],
      latent:['巢会追着你走，无法吞入。绕圈，让 CTL 或 NK 持续攻击。'],
      tb:['重装菌团无法吞入。边退边打，横移躲开同时进场的杆菌。'],
      boss:['避开追身的菌王。放射质粒会给周围小怪上甲。','红带锁定冲撞方向，横着走出红带。','先清两只连线供能菌，再集火菌王。'],
      boss_cdiff:['离开即将成形的三块毒滩。','连续侧移两次，第二次突刺会重新瞄准。','八秒内拆三核，随后三秒集中攻击。'],
      boss_crypto:['绕过弯曲弹，用抗体或穿透火力破荚膜。','向双缺口移动，小心近身潮汐的牵引。','瞄准金色真核，真身与镜像轮流发射三连弹。'],
      boss_chain:['红线锁定后横移，躲开连射的珠弹。','三路齐射，往红线之间走。','五路齐射，拉远距离再穿过空隙。'],
      boss_biofilm:['离开绿色菌膜，避免被加速的援军包围。','偏离场地中轴，绕过十字增援和扇形弹。','沿青线拆护卫，每拆一只少一层减伤。']
    };
    return tips[kind][phase-1]||tips[kind][0];
  }
  function missionClock(g){
    if(g.mode==='endless')return {label:'存活时间',seconds:g.time};
    if(g.stage<=5)return {label:'限时剩余',seconds:Math.max(0,Math.ceil(g.duration-g.waveClock))};
    if(g.bossDead&&(!stages[g.stage-1].reinforce||g.reinforceSpawned))return {label:'撤离倒计时',seconds:Math.max(0,Math.ceil(g.duration-15-g.time))};
    if(g.time>=g.duration)return {label:'追击用时',seconds:g.time-g.duration};
    return {label:'防守剩余',seconds:Math.ceil(g.duration-g.time)};
  }
  function addBoss(g,ops,s,index,override,chosen){
    var endless=g.mode==='endless',cycle=endless?Math.max(0,g.epoch-1):Math.max(0,g.stage-5);
    var kind=chosen||(override?override.kind:s.elite||(s.lords?s.lords[index]:'boss'));
    var x=override||index===2?180:index?288:92;
    var e=ops.spawn(kind,x,-12,true);
    e.bossSerial=++g.bossCount;e.elite=!override&&!!s.elite;e.phase=1;e.variant=0;e.label=(!override&&s.label)||D.species[kind].name;
    if(e.elite){e.hp=e.max=s.hp;e.r*=1.82;e.speed=18;e.fuse=99999;}
    else{
      var baseSpeed=kind==='boss'?26:D.species[kind].speed;
      var life=override?override.hp:endless?1450*(cycle>9?8.155+1.29*(cycle-9):1+.30*cycle+.055*cycle*cycle):(s.bossHp||1380);
      e.speed=baseSpeed;e.affix='';
      if(endless&&g.epoch>=2){
        var affixes=['迅捷','厚甲','再生','裂变护卫'];
        var first=(cycle-1+index)%affixes.length,second=(first+1)%affixes.length;
        e.affix=affixes[first]+(g.epoch>=3?' · '+affixes[second]:'');
      }else if(override&&override.affix){
        e.affix=override.affix;
      }else if(!endless&&s.affixes&&s.affixes[index]){
        e.affix=s.affixes[index];
      }
      if(e.affix){
        if(e.affix.indexOf('迅捷')>=0)e.speed*=1.14;
        if(e.affix.indexOf('厚甲')>=0)life*=1.22;
        e.regenerates=e.affix.indexOf('再生')>=0;e.fission=e.affix.indexOf('裂变')>=0;
      }
      e.speed=Math.min(baseSpeed*1.32/1.15,e.speed*(1+(endless?cycle*.035:0)));
      e.hp=e.max=Math.round(life);
      if(kind==='boss_crypto')e.capsuleHP=e.max*.08;
    }
    if(!g.boss||g.boss.dead)g.boss=e;
    g.bossDead=false;g.bossSpawned=true;
    ops.notice((override?'最终增援 · ':'')+e.label+'入场',4);ops.sound('boss');return e;
  }
  function tick(g,ops){
    if(tier(g)>=4&&g.time>=g.nextFormation)formation(g,ops);
    var s=stages[g.stage-1];
    if((g.mode==='endless'||(g.mode==='campaign'&&s&&s.captainAt))&&g.time>=g.nextCaptain)promoteCaptain(g,ops);
    if(g.mode==='campaign'&&s&&s.reinforce&&!g.reinforceSpawned&&g.time>=s.reinforce.at){
      g.reinforceSpawned=true;addBoss(g,ops,s,2,s.reinforce);
    }
    if((g.mode==='campaign'&&g.stage<=5?Math.max(g.waveClock||0,g.time):g.time)<g.bossAt)return;
    if(g.mode==='endless'){
      g.epoch++;ops.sound('epoch');g.bossAt+=epochLength;
      var active=g.enemies.filter(function(v){return !v.dead&&v.bossSerial;});
      var count=g.time>=3600?3:2,attempts=g.time>=1200?D.bossKinds.length:g.epoch>=4?2:1;
      for(var i=0;i<attempts&&active.length<count;i++){
        var kind=D.bossKinds[(g.epoch-1+i)%D.bossKinds.length];
        if(!active.some(function(v){return v.kind===kind;})){
          active.push(addBoss(g,ops,{},g.time>=1200?active.length:i,null,kind));
        }
      }
    }
    else if(!g.bossSpawned){
      g.actualTarget=briefing('campaign',s.id,g.map).target;
      addBoss(g,ops,s,0);if(s.targets===2)addBoss(g,ops,s,1);
    }
  }
  function bossGone(g){
    g.boss=g.enemies.filter(function(e){return e.bossSerial&&!e.dead;})[0]||null;
    g.bossDead=!g.boss;
  }
  var grades=[
    [0,'见习巡逻员',10],[30,'防线实习生',25],[60,'驻站免疫员',45],[120,'主治免疫官',65],
    [300,'主任免疫官',72],[600,'助理研究员',78],[1200,'防线研究员',82],
    [1800,'资深研究员',86],[2700,'首席研究员',90],[3600,'免疫学院士',94],
    [4800,'资深院士',96],[6000,'首席院士',98],[7200,'终身荣誉院士',99]
  ];
  function rank(seconds){
    var row=grades[0];grades.forEach(function(v){if(seconds>=v[0])row=v;});
    return {seconds:row[0],title:row[1],percent:row[2]};
  }
  function reportRow(g){
    var skillKeys=Object.keys(g.levels).filter(function(k){return g.levels[k]>0;}).sort(function(a,b){
      return Number(!!D.actives[b])-Number(!!D.actives[a])||g.levels[b]-g.levels[a];
    });
    var row={time:Math.floor(g.time),kills:g.kills,level:g.level,hero:g.heroId,map:g.map,epoch:g.epoch,
      skills:skillKeys.slice(0,6).map(function(k){return {key:k,level:g.levels[k]};})};
    if(g.mode==='campaign')row.stage=g.stage;
    if(g.reportMeta){
      var threat={S:3,A:2,B:1},species=Object.keys(g.tallies).filter(function(k){return D.species[k]&&k!=='phage'&&k!=='bifido';});
      species.sort(function(a,b){return threat[D.species[b].danger]-threat[D.species[a].danger]||D.species[b].hp-D.species[a].hp;});
      var fresh=g.newStamps||[];
      row.report=Object.assign({},g.reportMeta,{atp:g.earnedAtp,specimen:species[0],
        relics:(g.relics||[]).map(function(r){return {id:r.id,level:r.level};}),
        evolution:g.mode==='endless'?{levels:Object.assign({},g.super),hunt:g.hunt||0,memory:g.memoryCount||0}:null,
        supers:Object.keys(D.supers).filter(function(k){return g.super[k];}),
        stamps:fresh.concat(g.stamps.filter(function(k){return fresh.indexOf(k)<0;}))});
    }
    return row;
  }
  function compare(a,b){return b.time-a.time||b.kills-a.kills||b.level-a.level;}
  function standings(board,map,hero){
    if(hero==='all')return board[map]||[];
    var rows=[];
    Object.keys(D.maps).forEach(function(k){
      if(map==='all'||k===map)rows=rows.concat((board[k]||[]).filter(function(r){return r.hero===hero;}));
    });
    // Beyond the map top ten keep compact entries, so a popular hero cannot crowd out another.
    (board.extra||[]).forEach(function(r){
      if(r[0]===hero&&(map==='all'||map===r[1]))rows.push({hero:r[0],map:r[1],time:r[2],kills:r[3],level:r[4],epoch:r[5],skills:r[6].map(function(pair){return {key:pair[0],level:pair[1]};})});
    });
    return rows.sort(compare).slice(0,10);
  }
  function record(board,g){
    var row=reportRow(g),result=Object.assign({},board);
    ['all',g.map].forEach(function(k){
      var entries=(result[k]||[]).concat(row).sort(compare);
      result[k]=entries.slice(0,10);
      if(k==='all'||entries.length<=10)return;
      var r=entries[10],slots=10-result[k].filter(function(v){return v.hero===r.hero;}).length;
      var extra=(result.extra||[]).concat([[r.hero,k,r.time,r.kills,r.level,r.epoch,r.skills.map(function(s){return [s.key,s.level];})]]);
      result.extra=extra.sort(function(a,b){return b[2]-a[2]||b[3]-a[3]||b[4]-a[4];}).filter(function(v){return v[0]!==r.hero||v[1]!==k||slots-- > 0;});
    });
    return result;
  }
  window.Campaign={captainLimit:captainLimit,standings:standings,drawSkills:drawSkills,stages:stages,bossTip:bossTip,configure:configure,briefing:briefing,missionClock:missionClock,tier:tier,skillAllowed:skillAllowed,skillCap:skillCap,skillValue:skillValue,recipeGroups:recipeGroups,recipeAllowed:recipeAllowed,recipeReady:recipeReady,
    speedCap:speedCap,spawnLimit:spawnLimit,spawnDelay:spawnDelay,hpScale:hpScale,contactScale:contactScale,virulence:virulence,
    canReroll:function(g){return tier(g)>=1;},spawnKind:spawnKind,scaleEnemy:scaleEnemy,tick:tick,bossGone:bossGone,rank:rank,reportRow:reportRow,record:record};
}());

;
(function(){
  'use strict';
  var B=window.XhsBridge.storage,D=window.ImmuneData;
  var defaults={atp:0,unlocks:{heroes:['macrophage'],maps:['skin']},atlas:{},selectedHero:'macrophage',selectedMap:'skin',survival:0,lastDeathBy:null,stamps:[],seen:[]};
  var profile={},savedRun,queue=Promise.resolve(),keys=Object.keys(defaults);
  var advanced=[350,600,950,1400,2000,2800];
  var culture={
    power:{name:'效应增强',unit:'攻击伤害 +',values:[0,4,8,12,16,20,24],suffix:'%',prices:advanced},
    guard:{name:'膜骨架加固',unit:'受击减伤 ',values:[0,3,6,9,12,15,18],suffix:'%',prices:advanced},
    recovery:{name:'信号再激活',unit:'主动冷却缩短 ',values:[0,2,4,6,8,10,12],suffix:'%',prices:advanced},
    membrane:{name:'膜活性强化',unit:'初始生命 +',values:[0,8,16,25]},
    receptor:{name:'趋化受体敏锐',unit:'拾取距离 +',values:[0,15,30,45],suffix:'%'},
    reserve:{name:'生发中心储备',unit:'额外换牌 ',values:[0,1,2,3],suffix:' 次'},
    mitochondria:{name:'线粒体超频',unit:'初始经验 ',values:[0,30,60,100],suffix:'%'}
  };
  var stains={dark:'暗场荧光',giemsa:'瑞氏–吉姆萨紫红染',phase:'相差金青',aurora:'极光冰蓝',sunset:'落日琥珀',orchid:'星云兰紫'},prices=[120,260,480];
  function counter(value){return Math.max(0,Math.floor(Number(value)||0));}
  function owned(items,table,first){
    var result=[first];(Array.isArray(items)?items:[]).forEach(function(k){if(table[k] && result.indexOf(k)<0)result.push(k);});return result;
  }
  function restore(raw){
    raw=raw||{};var u=raw.unlocks||{};
    profile.atp=counter(raw.atp);profile.survival=counter(raw.survival);profile.lastDeathBy=raw.lastDeathBy||null;
    profile.unlocks={heroes:owned(u.heroes,D.heroes,'macrophage'),maps:owned(u.maps,D.maps,'skin')};
    profile.selectedHero=profile.unlocks.heroes.indexOf(raw.selectedHero)>=0?raw.selectedHero:'macrophage';
    profile.selectedMap=profile.unlocks.maps.indexOf(raw.selectedMap)>=0?raw.selectedMap:'skin';
    profile.stamps=(Array.isArray(raw.stamps)?raw.stamps:[]).filter(function(k){return D.achievements[k];});
    profile.seen=Array.isArray(raw.seen)?raw.seen:[];
    profile.relics=owned((Array.isArray(raw.relics)?raw.relics:[]).filter(function(id){return typeof id==='string';}),D.relics,null).filter(Boolean);
    var equipped=Array.isArray(raw.equippedRelics)?raw.equippedRelics:[raw.equippedRelic];
    profile.equippedRelics=equipped.filter(function(id,i){
      return profile.relics.indexOf(id)>=0&&equipped.indexOf(id)===i;
    }).slice(0,D.relicSlotCap);
    profile.equippedRelic=profile.equippedRelics[0]||null;
    profile.cellFragments=counter(raw.cellFragments);
    profile.equippedCells=Math.min(counter(raw.equippedCells),cellCount(),D.teamSlots-profile.equippedRelics.length);
    profile.cleared=Math.min((window.Campaign&&window.Campaign.stages.length)||12,counter(raw.cleared));
    profile.culture={};
    if(profile.cleared>=5&&profile.unlocks.maps.indexOf('tumor')<0)profile.unlocks.maps.push('tumor');
    Object.keys(culture).forEach(function(k){profile.culture[k]=Math.min(culture[k].values.length-1,counter(raw.culture&&raw.culture[k]));});
    profile.stains=owned(raw.stains,stains,'dark');
    profile.stain=profile.stains.indexOf(raw.stain)>=0?raw.stain:'dark';
    profile.introduced=(Array.isArray(raw.introduced)?raw.introduced:[]).filter(function(k){return typeof k==='string';});
    profile.lastSettled=typeof raw.lastSettled==='string'?raw.lastSettled:'';
    profile.heroWins=owned(raw.heroWins,D.heroes,'').filter(Boolean);
    profile.heroBest={};Object.keys(D.heroes).forEach(function(k){profile.heroBest[k]=counter(raw.heroBest&&raw.heroBest[k]);});
    profile.mapBest={};Object.keys(D.maps).forEach(function(k){profile.mapBest[k]=counter(raw.mapBest&&raw.mapBest[k]);});
    profile.board={};
    ['all'].concat(Object.keys(D.maps)).forEach(function(k){
      var entries=raw.board && raw.board[k];
      profile.board[k]=(Array.isArray(entries)?entries:[]).filter(function(r){
        return r && D.heroes[r.hero] && D.maps[r.map] && r.time>=0 && Array.isArray(r.skills);
      }).slice(0,10);
    });
    // Only old reports identify the hero. A standalone best has no attribution.
    Object.keys(profile.board).forEach(function(k){profile.board[k].forEach(function(row){
      recordBest(row.hero,row.map,row.time);
    });});
    profile.board.extra=(raw.board&&Array.isArray(raw.board.extra)?raw.board.extra:[]).filter(function(r){
      return Array.isArray(r)&&D.heroes[r[0]]&&D.maps[r[1]]&&r[2]>=0&&Array.isArray(r[6])&&r[6].every(Array.isArray);
    });
    profile.atlas={};Object.keys(D.species).forEach(function(k){profile.atlas[k]={kills:counter(raw.atlas&&raw.atlas[k]&&raw.atlas[k].kills)};});
  }
  function recordBest(hero,map,time){
    if(D.heroes[hero])profile.heroBest[hero]=Math.max(profile.heroBest[hero]||0,counter(time));
    if(D.maps[map])profile.mapBest[map]=Math.max(profile.mapBest[map]||0,counter(time));
  }
  restore(defaults);
  function load(){
    return B.get('immune.profile2').then(function(raw){
      if(raw!=null){
        if(raw.version!==2)throw new Error('无法识别用户档案版本');
        restore(raw);savedRun=raw.savedRun;return;
      }
      return Promise.all(keys.map(function(k){return B.get('immune.'+k);})).then(function(vals){
        var legacy={};keys.forEach(function(k,i){legacy[k]=vals[i];});restore(legacy);savedRun=undefined;
      });
    });
  }
  var ready=load();
  // Rewards and the active run share a single host write. A restart sees both changes or neither.
  function save(){
    var snap=JSON.parse(JSON.stringify(profile));snap.version=2;
    if(savedRun!==undefined)snap.savedRun=savedRun;
    queue=B.set('immune.profile2',snap);return queue;
  }
  function saveRun(snapshot){savedRun=snapshot;return save();}
  function cultureCost(key){
    if(Object.prototype.hasOwnProperty.call(culture,key))return (culture[key].prices||prices)[profile.culture[key]];
    if(Object.prototype.hasOwnProperty.call(stains,key))return profile.stains.indexOf(key)>=0?0:({aurora:1800,sunset:3600,orchid:7200})[key]||300;
  }
  function cultivate(key){
    var cost=cultureCost(key);
    if(cost==null||profile.atp<cost)return false;
    if(key===profile.stain)return true;
    profile.atp-=cost;
    if(culture[key])profile.culture[key]++;
    else{
      if(profile.stains.indexOf(key)<0)profile.stains.push(key);
      profile.stain=key;
    }
    save();return true;
  }
  function unlockRelic(id,deferSave){
    if(typeof id!=='string'||!D.relics[id]||profile.relics.indexOf(id)>=0)return false;
    profile.relics.push(id);
    if(!deferSave)save();
    return true;
  }
  function cellCount(){return Math.min(D.teamSlots,Math.floor(profile.cellFragments/D.cellCost));}
  function equipCell(remove){
    var n=profile.equippedCells+(remove?-1:1);
    if(n<0||n>cellCount()||n+profile.equippedRelics.length>D.teamSlots)return false;
    profile.equippedCells=n;save();return true;
  }
  function equipRelic(id,remove,replaceAt){
    var list=profile.equippedRelics,index=list.indexOf(id);
    if(id===null)list.length=0;
    else if(profile.relics.indexOf(id)<0)return false;
    else if(remove){if(index<0)return false;list.splice(index,1);}
    else if(index>=0)return true;
    else if(replaceAt===list.length&&list.length<D.relicSlotCap&&profile.equippedCells){
      profile.equippedCells--;list.push(id);
    }else if(replaceAt!=null){
      if(!Number.isInteger(replaceAt)||!list[replaceAt])return false;
      list[replaceAt]=id;
    }else if(list.length<D.relicSlotCap&&list.length+profile.equippedCells<D.teamSlots)list.push(id);
    else return false;
    profile.equippedRelic=list[0]||null;save();return true;
  }
  function value(key){return culture[key].values[profile.culture[key]];}
  function prepareRun(g){
    g.relics=[];g.relicDrops=[];g.relicState={};g.pendingRelicDrop=null;g.newRelics=[];g.relicBonusAtp=0;
    g.guards=[];
    for(var i=0;i<profile.equippedCells;i++)g.guards.push({x:g.p.x,y:g.p.y,ready:1+i*1.5});
    profile.equippedRelics.forEach(function(relic){
      g.relics.push({id:relic,level:1});
      g.relicState[relic]=relic==='biofilm_tendrils'?D.relics[relic].levels[0].cooldown:0;
    });
    g.attackBonus=value('power');g.guardBonus=value('guard');g.coolBonus=value('recovery');
    g.bonusHP=value('membrane');g.magnetBonus=value('receptor');
    g.rerollLimit=1+value('reserve');g.rerollsUsed=0;
    g.hero=Object.assign({},g.hero,{hp:g.hero.hp+g.bonusHP});
    g.p.hp=g.hero.hp;g.xp=g.next*value('mitochondria')/100;
  }
  function select(type,k){
    var isHero=type==='hero',list=isHero?profile.unlocks.heroes:profile.unlocks.maps;
    if(list.indexOf(k)<0){
      var cost=isHero?D.heroes[k].cost:k==='brain'?400:Infinity;
      if(profile.atp<cost)return false;
      profile.atp-=cost;list.push(k);
    }
    profile[isHero?'selectedHero':'selectedMap']=k;save();return true;
  }
  function stampReward(count){return 50+25*count;}
  function settle(g,won){
    if(g.settled)return queue;
    g.settled=true;
    if(g.runId && profile.lastSettled===g.runId){g.earnedAtp=0;g.newMaps=[];g.newRelics=[];return queue;}
    if(g.runId)profile.lastSettled=g.runId;
    if(!savedRun||savedRun.runId===g.runId)savedRun=null;
    g.earnedAtp=Math.floor(g.time/3)+Math.floor(g.kills/5)+(won?(g.mode==='campaign'&&g.stage>=9?65:40):0);
    g.earnedAtp+=g.relicBonusAtp||0;
    g.newRelics=g.newRelics||[];
    (g.relics||[]).concat(g.relicDrops||[],g.pendingRelicDrop||[]).forEach(function(row){
      if(unlockRelic(row.id,true))g.newRelics.push(row.id);
    });
    recordBest(g.heroId,g.map,g.time);
    if(won&&g.mode==='campaign'&&D.heroes[g.heroId]&&profile.heroWins.indexOf(g.heroId)<0)profile.heroWins.push(g.heroId);
    if(profile.heroWins.length>=4&&profile.unlocks.heroes.length>=4&&g.stamps.indexOf('grand')<0)g.stamps.push('grand');
    g.newStamps=(g.stamps||[]).filter(function(k){return profile.stamps.indexOf(k)<0;});
    g.stampAtp=g.newStamps.reduce(function(sum,k,i){return sum+stampReward(profile.stamps.length+i);},0);
    g.earnedAtp+=g.stampAtp;
    profile.atp+=g.earnedAtp;profile.survival+=Math.floor(g.time);if(!won)profile.lastDeathBy=g.lastHit;
    Object.keys(g.tallies).forEach(function(k){if(profile.atlas[k])profile.atlas[k].kills+=g.tallies[k];});
    (g.stamps||[]).forEach(function(k){if(profile.stamps.indexOf(k)<0)profile.stamps.push(k);});
    var maps=profile.unlocks.maps;g.newMaps=[];
    function unlock(k){if(maps.indexOf(k)<0){maps.push(k);g.newMaps.push(D.maps[k].short);}}
    if(won && g.mode==='campaign' && g.stage===profile.cleared+1){
      profile.cleared=Math.min(window.Campaign.stages.length,g.stage);
      if(profile.cleared===3)unlock('lung');
      if(profile.cleared===5)Object.keys(D.maps).forEach(unlock);
    }
    if(g.mode==='endless')profile.board=window.Campaign.record(profile.board,g);
    return save();
  }
  function introduce(key){
    if(typeof key==='string' && profile.introduced.indexOf(key)<0){profile.introduced.push(key);return save();}
    return queue;
  }
  window.PatrolProfile={data:profile,stampReward:stampReward,cellCount:cellCount,equipCell:equipCell,ready:ready,load:load,culture:culture,stains:stains,cultureCost:cultureCost,cultivate:cultivate,prepareRun:prepareRun,unlockRelic:unlockRelic,equipRelic:equipRelic,readRun:function(){return savedRun;},adoptRun:function(run){savedRun=run;},saveRun:saveRun,select:select,introduce:introduce,readAll:function(ids){profile.seen=profile.seen.concat(ids);save();},markSeen:function(k){if(profile.atlas[k] && (profile.atlas[k].kills||profile.introduced.indexOf('species/'+k)>=0) && profile.seen.indexOf(k)<0){profile.seen.push(k);save();}},settle:settle};
}());

;
(function () {
  'use strict';
  var store=window.XhsBridge.storage, D=window.ImmuneData, profile=window.PatrolProfile;
  var serial=0,lastSaveTime=0;
  var groups=['shots','orbs','films','allies','nets','phages','bifidos','hearts','army','fibrinNets','delayedC3'];
  var refKeys=['target','exclude','partner'], listRefs=['hit','caught'];

  function scalars(source){
    var row={};
    Object.keys(source||{}).forEach(function(k){
      if(k==='__proto__'||k==='constructor'||k==='prototype')return;
      var value=source[k],type=typeof value;
      if(type==='string'||type==='boolean'||(type==='number' && isFinite(value)))row[k]=value;
    });
    return row;
  }
  function plainList(list){
    return (list||[]).map(function(v){return typeof v==='object'?scalars(v):v;});
  }
  function livingEnemies(g){
    var alive=g.enemies.filter(function(e){return !e.dead;});
    if(alive.length<=60)return alive;
    // Keep every live boss and its energy suppliers even during a crowded wave.
    var essential=alive.filter(function(e){return e===g.boss || e.bossSerial || e.kind==='boss' || e.coreFor || e.mirrorFor || e.supplyFor!=null;});
    var rest=alive.filter(function(e){return essential.indexOf(e)<0;});
    return essential.concat(rest.filter(function(e){return e.captain||e.wave;}),rest.filter(function(e){return !e.captain&&!e.wave;})).slice(0,60);
  }
  function encode(list,enemies){
    var rows=list.map(function(item){
      var r=scalars(item);
      refKeys.forEach(function(k){if(item[k])r[k]=enemies.indexOf(item[k]);});
      listRefs.forEach(function(k){
        if(Array.isArray(item[k]))r[k]=item[k].map(function(v){return enemies.indexOf(v);}).filter(function(i){return i>=0;});
      });
      return r;
    });
    // Shared values such as radius, armor and life flags appear only once per group.
    var fields=[],defaults={},values=[];
    rows.forEach(function(row){Object.keys(row).forEach(function(k){if(fields.indexOf(k)<0)fields.push(k);});});
    fields=fields.filter(function(k){
      var v=rows[0][k];
      if(v===undefined || !rows.every(function(row){return row[k]===v;}))return true;
      defaults[k]=v;return false;
    });
    rows.forEach(function(row){values.push(fields.map(function(k){return row[k]===undefined?null:row[k];}));});
    return {f:fields,d:defaults,v:values};
  }
  function decode(table){
    return table.v.map(function(values){
      var row=scalars(table.d);
      // Array-valued defaults can occur in one-item hit lists.
      listRefs.forEach(function(k){if(Array.isArray(table.d[k]))row[k]=table.d[k].slice();});
      table.f.forEach(function(k,i){
        if(values[i]!=null && k!=='__proto__' && k!=='prototype' && k!=='constructor')row[k]=values[i];
      });
      return row;
    });
  }
  function relink(row,enemies){
    refKeys.forEach(function(k){if(typeof row[k]==='number')row[k]=enemies[row[k]]||null;});
    listRefs.forEach(function(k){if(Array.isArray(row[k]))row[k]=row[k].map(function(i){return enemies[i];}).filter(Boolean);});
  }
  function serialize(g,height){
    if(!g.runId)g.runId=Date.now().toString(36)+'-'+(++serial).toString(36)+'-'+Math.floor(performance.now()*1000).toString(36);
    var s=scalars(g),enemies=livingEnemies(g);
    delete s.coaching;
    s.v=1;s.height=height;s.bossIndex=enemies.indexOf(g.boss);
    s.p=scalars(g.p);s.p.cargo=plainList(g.p.cargo);s.ctl=scalars(g.ctl);
    s.levels=scalars(g.levels);s.super=scalars(g.super);s.tallies=scalars(g.tallies);s.event=g.event?scalars(g.event):null;
    ['eventSchedule','phageSchedule','lastChoices'].forEach(function(k){if(Array.isArray(g[k]))s[k]=plainList(g[k]);});
    s.guards=plainList(g.guards);s.cellDrops=plainList(g.cellDrops);
    s.scout=g.scout?scalars(g.scout):null;
    s.relics=plainList(g.relics);
    s.relicState=scalars(g.relicState);
    s.relicDrops=plainList(g.relicDrops);
    s.pendingRelicDrop=g.pendingRelicDrop?scalars(g.pendingRelicDrop):null;
    s.newRelics=(g.newRelics||[]).slice();
    s.entities={enemies:encode(enemies,enemies)};
    groups.forEach(function(k){s.entities[k]=encode(g[k]||[],enemies);});
    return s;
  }
  function valid(s){
    return !!(s && s.v===1 && (s.mode==='campaign'||s.mode==='endless') && s.stage>=1 && s.stage<=window.Campaign.stages.length &&
      D.heroes[s.heroId] && D.maps[s.map] && s.runId && s.time>=0 && s.level>=1 && s.p && s.p.hp>0 &&
      typeof s.p.x==='number' && typeof s.p.y==='number' && Array.isArray(s.p.cargo) && s.levels && s.entities &&
      s.height>0 && ['enemies'].concat(groups).every(function(k){
        var t=s.entities[k];return t && Array.isArray(t.f) && t.d && Array.isArray(t.v) && t.v.every(Array.isArray);
      }));
  }
  function restore(g,s,height){
    if(!valid(s))return false;
    lastSaveTime=s.time;
    var ratio=height/s.height,loaded=scalars(s);
    ['v','height','bossIndex','coaching'].forEach(function(k){delete loaded[k];});
    Object.assign(g,loaded);
    if([1,1.5,2].indexOf(g.timeScale)<0)g.timeScale=1;
    if(typeof g.eetY==='number')g.eetY*=ratio;
    if(s.waveClock==null){
      g.waveClock=s.time;
      if(g.mode==='campaign'&&g.stage<=5){
        var route=window.Campaign.stages[g.stage-1];
        // An in-flight 0.4.0 run keeps its earned time and gets a full boss window.
        g.bossAt=g.bossSpawned?s.bossAt:Math.max(s.time,route.bossAt);
        g.duration=g.goal=Math.max(route.duration,s.time+route.duration-route.bossAt);
      }
    }
    if(g.mode==='campaign'&&g.stage<=5)g.duration=g.goal=Math.max(g.duration,window.Campaign.stages[g.stage-1].duration);
    g.hero=D.heroes[g.heroId];g.p=Object.assign({},g.p,s.p,{cargo:plainList(s.p.cargo)});
    if(s.bonusHP)g.hero=Object.assign({},g.hero,{hp:g.hero.hp+s.bonusHP});
    g.rerollLimit=Math.max(1,s.rerollLimit||0);
    g.rerollsUsed=s.rerollsUsed==null?Number(!!s.rerolled):s.rerollsUsed;
    g.ctl=scalars(s.ctl);g.levels=Object.assign({},g.levels,scalars(s.levels));g.super=scalars(s.super);
    g.tallies=scalars(s.tallies);g.event=s.event?scalars(s.event):null;
    ['eventSchedule','phageSchedule','lastChoices'].forEach(function(k){if(Array.isArray(s[k]))g[k]=plainList(s[k]);});
    if(s.formationCount==null)g.formationCount=Math.max(0,Math.floor((g.nextFormation||40)/40)-1);
    if(s.nextCaptain==null){
      g.nextCaptain=g.time<240?240:240+22*(1+Math.floor((g.time-240)/22));
      // The previous release exhausted its finite event list at 135s.
      if(g.mode==='endless'&&g.eventSchedule&&g.nextEventIdx>=g.eventSchedule.length){
        var count=g.eventSchedule.length,last=g.eventSchedule[count-1];
        if(count)g.nextEventIdx=Math.max(g.nextEventIdx,count+Math.floor((g.time-last)/50));
      }
    }
    function scale(row){if(typeof row.y==='number')row.y*=ratio;if(typeof row.yy==='number')row.yy*=ratio;}
    g.relics=[];
    (Array.isArray(s.relics)?s.relics:[]).forEach(function(row){
      if(row&&typeof row.id==='string'&&D.relics[row.id]&&Number.isInteger(row.level)&&row.level>=1&&row.level<=D.relicMaxLevel&&
        g.relics.length<D.relicSlotCap&&!g.relics.some(function(slot){return slot.id===row.id;}))g.relics.push({id:row.id,level:row.level});
    });
    // Optional groups keep pre-squad checkpoints valid. Preselecting a new team never changes a saved run.
    function cellRows(rows,key){
      return (Array.isArray(rows)?rows:[]).filter(function(v){
        return v&&[v.x,v.y,v[key]].every(Number.isFinite);
      }).map(function(v){var row=scalars(v);scale(row);return row;});
    }
    g.guards=cellRows(s.guards,'ready').slice(0,Math.min(profile.cellCount(),D.teamSlots-g.relics.length));
    g.scout=g.map==='brain'?cellRows([s.scout],'ready')[0]:null;
    g.cellDrops=g.map==='brain'?cellRows(s.cellDrops,'until').filter(function(v){return v.until>g.time;}):[];
    g.relicState={};
    g.relics.forEach(function(row){
      var ready=s.relicState&&s.relicState[row.id];
      if(Number.isFinite(ready)&&ready>=0)g.relicState[row.id]=ready;
    });
    g.relicDrops=(Array.isArray(s.relicDrops)?s.relicDrops:[]).filter(function(row){
      return row&&typeof row.id==='string'&&D.relics[row.id]&&[row.x,row.y,row.dx,row.dy,row.age,row.life].every(Number.isFinite)&&row.life>0;
    }).map(function(row){var drop=scalars(row);scale(drop);return drop;});
    var pending=s.pendingRelicDrop;
    g.pendingRelicDrop=pending&&typeof pending.id==='string'&&D.relics[pending.id]?{id:pending.id,bossKind:D.relics[pending.id].bossKind}:null;
    g.newRelics=(Array.isArray(s.newRelics)?s.newRelics:[]).filter(function(id,index,list){
      return typeof id==='string'&&D.relics[id]&&list.indexOf(id)===index;
    });
    g.relicBonusAtp=Number.isFinite(s.relicBonusAtp)&&s.relicBonusAtp>=0?s.relicBonusAtp:0;
    g.relicLinks=[];
    scale(g.p);scale(g.ctl);if(typeof g.netY==='number')g.netY*=ratio;
    if(g.netUntil>g.time&&g.netTicks==null){
      g.netTicks=Math.max(0,Math.ceil((g.netUntil-(g.netTick||g.time))/.85));
      if(g.netX==null){g.netX=g.p.x;g.netY=g.p.y;}
    }
    g.enemies=decode(s.entities.enemies);
    ['enemies'].concat(groups).forEach(function(k){
      if(k!=='enemies')g[k]=decode(s.entities[k]);
      g[k].forEach(function(row){relink(row,g.enemies);scale(row);});
    });
    if(!s.actualTarget&&g.mode==='campaign'&&g.stage>=6&&g.stage<=8&&s.bossSpawned){
      // These targets may already have died in the saved 0.4.x defense window.
      var legacy=['疾行冲锋领主','质粒风暴领主','紫金耐药菌王与疾行冲锋领主'];
      g.actualTarget=legacy[g.stage-6];
      if(!g.lastBossKind)g.lastBossKind='boss';
    }
    g.boss=g.enemies[s.bossIndex]||null;g.p.inv=Math.max(1.5,g.p.inv||0);
    g.rays=[];g.laserTarget=null;g.effects=[];g.floaters=[];g.stick=null;g.resumeAge=0;g.hitStop=0;
    return true;
  }
  function load(){
    if(profile.readRun()!==undefined)return Promise.resolve();
    // Through v0.4.2 the checkpoint lived in its own key. An explicit null in the profile retires it.
    return store.get('immune.savedRun').then(function(s){profile.adoptRun(valid(s)?s:null);});
  }
  var ready=profile.ready.then(load);
  function get(){var s=profile.readRun();return s && s.runId!==profile.data.lastSettled && valid(s)?s:null;}
  function save(g,h){
    if(!g||g.settled||g.p.hp<=0)return Promise.resolve(false);
    lastSaveTime=g.time;return profile.saveRun(serialize(g,h));
  }
  function periodic(g,h){if(g.time<lastSaveTime||g.time-lastSaveTime>=5)save(g,h);}
  function clear(){return profile.saveRun(null);}
  window.PatrolCheckpoint={ready:ready,load:load,get:get,save:save,periodic:periodic,clear:clear,serialize:serialize,valid:valid,restore:restore};
}());

;
(function(){
  'use strict';
  var D=window.ImmuneData,TAU=2*Math.PI,W=360;
  function occupancy(p){return p.cargo.reduce(function(sum,v){return sum+D.cargoSlots(v.kind);},0);}
  function tally(g,k){g.tallies[k]=(g.tallies[k]||0)+1;}
  function countClear(g,kind,at,ops){
    g.kills++;tally(g,kind);
    if(!g.levels.mhc)return;
    g.memoryClears=(g.memoryClears||0)+1;
    if(g.memoryClears===12){g.memoryClears=0;ops.orb(at.x,at.y,5,true);}
  }
  function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
  function normal(e){return !e.bossSerial&&!e.coreFor&&['staph','pneumo','rod','strepto','salmonella','meningo','clostrid','moraxella','campy'].indexOf(e.kind)>=0;}
  function nearest(list,at,test){
    var found=null,best=Infinity;
    list.forEach(function(e){
      if(e.dead||!test(e))return;
      var dx=e.x-at.x,dy=e.y-at.y,d=dx*dx+dy*dy;
      if(d<best){best=d;found=e;}
    });return found;
  }
  function cell(value,count){return Math.max(0,Math.min(count-1,Math.floor(value/60)));}
  function rebuildGrid(g,height){
    if(g.enemies.length<24){g.enemyGrid=null;return;}
    var rows=Math.ceil(height/60),grid=g.enemyGrid;
    if(!grid||grid.rows!==rows){
      grid=g.enemyGrid={rows:rows,bins:[],items:new WeakMap(),generation:0};
      for(var i=0;i<6*rows;i++)grid.bins.push([]);
    }
    grid.bins.forEach(function(bin){bin.length=0;});
    grid.generation++;grid.list=g.enemies;grid.maxRadius=0;
    g.enemies.forEach(function(e,i){if(!e.dead)trackEnemy(g,e,i);});
  }
  function trackEnemy(g,e,index){
    var grid=g.enemyGrid;
    if(!grid||grid.list!==g.enemies)return;
    var bin=6*cell(e.y,grid.rows)+cell(e.x,6),record=grid.items.get(e);
    if(!record){record={};grid.items.set(e,record);}
    grid.maxRadius=Math.max(grid.maxRadius,e.r);
    if(record.generation===grid.generation){
      if(record.bin===bin)return;
      var old=grid.bins[record.bin];old.splice(old.indexOf(e),1);
    }else record.index=index;
    record.generation=grid.generation;record.bin=bin;grid.bins[bin].push(e);
  }
  // Buckets give candidates only. Callers apply exact distance and trait rules.
  function nearby(g,at,range,body){
    var grid=g.enemyGrid;
    if(!grid||grid.list!==g.enemies)return g.enemies;
    if(body)range+=grid.maxRadius;
    var left=cell(at.x-range,6),right=cell(at.x+range,6),top=cell(at.y-range,grid.rows),bottom=cell(at.y+range,grid.rows);
    if((right-left+1)*(bottom-top+1)>=grid.bins.length*.65)return g.enemies;
    var found=[];
    for(var y=top;y<=bottom;y++)for(var x=left;x<=right;x++){
      var bin=grid.bins[y*6+x];
      for(var i=0;i<bin.length;i++)found.push(bin[i]);
    }
    // Keep spawn order for ties and for effects that chain when a target dies.
    return found.sort(function(a,b){return grid.items.get(a).index-grid.items.get(b).index;});
  }
  function nearLine(v,s){
    var dx=s.xx-s.x,dy=s.yy-s.y,k=Math.max(0,Math.min(1,((v.x-s.x)*dx+(v.y-s.y)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(v.x-s.x-k*dx,v.y-s.y-k*dy)<v.r+3;
  }
  function fibrin(g,v,player){
    if(g.map!=='skin'||(!player&&v.r<12))return 1;
    return g.fibrinNets.some(function(s){return nearLine(v,s);})?(player ? .8 : .3):1;
  }
  function config(g,profile){
    Object.assign(g,{heroId:profile.selectedHero,hero:D.heroes[profile.selectedHero],map:profile.selectedMap,tallies:{},event:null,
      eventSchedule:[45,90,135],nextEventIdx:0,lastEvent:'',antibioticWaveAt:0,wavePending:false,survivedAntibiotic:false,vaccineTested:false,
      guards:[],scout:null,cellDrops:[],cellPickups:0,
      phages:[],phageKills:0,fullBounces:0,pneumoStreak:0,bestPneumoStreak:0,fullDeath:false,ateProbiotic:false,
      fibrinNets:[],nextFibrin:20,nextBreath:15,windUntil:0,windDir:-1,bifidos:[],nextBifido:8,hearts:[],barrier:100,
      timeScale:1,netEnergy:0,netUntil:0,netTick:0,netTicks:0,netX:null,netY:null,laserIn:0,army:[],armyCap:0,summonIn:0,delayedC3:[],rays:[],
      relics:[],relicDrops:[],relicState:{},relicLinks:[],pendingRelicDrop:null,relicBonusAtp:0,newRelics:[]});
    g.p.hp=g.hero.hp;
    var count=1+Math.floor(Math.random()*2);g.phageSchedule=[];
    while(count--)g.phageSchedule.push(30+Math.random()*120);g.phageSchedule.sort(function(a,b){return a-b;});
  }
  function event(g,id,ops){
    var e=D.events[id];if(id==='stayup')g.nightLevels=0;g.lastEvent=id;g.event=e.duration?{id:id,label:e.label,until:g.time+e.duration}:null;
    ops.notice(e.label+' · '+e.info,5);ops.sound('pulse');
    if(id==='antibiotic'){
      var pool=g.enemies.filter(function(v){return !v.dead&&!v.captain&&normal(v);}),n=Math.round(pool.length*.7);
      while(n--){var victim=pool.splice(Math.floor(Math.random()*pool.length),1)[0];ops.kill(victim);}
      g.bifidos=[];g.antibioticWaveAt=g.time+5;g.waveMusicUntil=g.time+15;g.beamAt=g.time;
    }ops.stats();
  }
  function clocks(g,ops){
    if(g.event && g.time>=g.event.until){if(g.event.id==='coffee')g.coffeeDone=(g.coffeeDone||0)+1;g.event=null;ops.stats();}
    if(g.time>=15 && !g.vaccineTested){
      g.vaccineTested=true;var k=D.memorySkills[window.PatrolProfile.data.lastDeathBy];
      if(k && window.Campaign.skillAllowed(g,k) && g.levels[k]<window.Campaign.skillCap(g) && Math.random()<.5){g.levels[k]++;g.vaccineUntil=g.time+15;g.counterKind=window.PatrolProfile.data.lastDeathBy;ops.evolve();ops.stats();ops.notice('疫苗记忆唤醒 · '+D.upgrades[k].name+' Lv.'+g.levels[k],5);ops.sound('up');}
    }
    var n=g.eventSchedule.length,idx=g.nextEventIdx;
    var next=idx<n?g.eventSchedule[idx]:g.mode==='endless'&&n?g.eventSchedule[n-1]+50*(idx-n+1):Infinity;
    if(g.time>=next){
      g.nextEventIdx++;
      var keys=['coffee','stayup','antibiotic'].filter(function(k){return k!==g.lastEvent;});
      event(g,keys[Math.floor(Math.random()*keys.length)],ops);
    }
    if(g.antibioticWaveAt && g.time>=g.antibioticWaveAt){
      g.antibioticWaveAt=0;
      var arrivals=0;
      for(var i=0;i<7;i++){
        var e=ops.spawn(['staph','pneumo','rod'][i%3],i%2?-8:W+8,ops.height()*(i+1)/8,g.mode!=='endless');
        if(!e)e=g.enemies.find(function(v){return !v.dead&&!v.wave&&!v.captain&&!v.supplyFor&&normal(v);});
        if(!e)break;
        e.resistant=true;e.wave=true;arrivals++;
      }
      if(arrivals){g.wavePending=true;ops.notice('耐药菌潮抵达 · 紫环目标受到的伤害减半');}
      else g.antibioticWaveAt=g.time+1;
    }
    waveCleared(g);
    g.delayedC3=g.delayedC3.filter(function(v){if(v.at>g.time)return true;ops.c3(v);return false;});
  }
  function waveCleared(g){
    if(g.wavePending && !g.enemies.some(function(e){return e.wave&&!e.dead;}) && !g.p.cargo.some(function(v){return v.wave;})){
      g.wavePending=false;g.survivedAntibiotic=true;
    }
  }
  function phages(g,dt,ops){
    if(g.phageSchedule.length && g.time>=g.phageSchedule[0]){
      g.phageSchedule.shift();g.phages.push({x:W*(.2+Math.random()*.6),y:ops.height()*(.24+Math.random()*.52),phase:'idle',age:0});
      ops.notice('T4 噬菌体到达 · 触碰它可引导裂解');
    }
    g.phages=g.phages.filter(function(f){
      f.age+=dt;
      if(f.phase==='idle'){
        f.x+=Math.cos(f.age*.7)*dt*7;f.y+=Math.sin(f.age*.55)*dt*8;
        if(dist(f,g.p)<g.radius+12)f.phase='hunt';else return true;
      }
      if(!f.target||f.target.dead){
        f.phase='hunt';f.target=null;var score=-1;
        g.enemies.forEach(function(e){var rank=(e.bossSerial?20000:e.resistant?10000:0)+e.hp;if(!e.dead&&rank>score){score=rank;f.target=e;}});
      }
      var t=f.target;if(!t)return true;
      if(f.phase==='hunt'){var d=dist(f,t),v=Math.min(1,dt*150/(d||1));f.x+=(t.x-f.x)*v;f.y+=(t.y-f.y)*v;
        if(d>t.r+6)return true;f.phase='attached';f.until=g.time+3;
      }
      f.x=t.x;f.y=t.y-t.r*.65;
      if(g.time<f.until)return true;
      if(t.bossSerial){
        if(g.mode==='endless')ops.damage(t,0,true,null,null,null,null,.08);
        else ops.damage(t,t.max*.08,true);
      }
      else ops.kill(t);
      g.hitStop=.03;if(t.dead){g.phageKills++;if(t.elite||t.bossSerial||t.resistant)g.phageElite=(g.phageElite||0)+1;}tally(g,'phage');ops.fx('ring',t.x,t.y,44,'#9cffe2');return false;
    });
  }
  function enemyTraits(g,e,dt,ops){
    if(e.kind==='malassezia'&&!e.cloned&&!e.budded&&e.age>=6){
      e.budded=true;
      var bud=ops.spawn('malassezia',e.x+12*Math.cos(e.angle),e.y+12*Math.sin(e.angle));
      if(bud){
        bud.cloned=true;bud.r=7;bud.hp=bud.max=Math.ceil(bud.max*.4);bud.speed*=1.5;
        ops.fx('ring',e.x,e.y,23,'#ffbf83');
      }
    }
    if(e.kind==='candida' && !e.hypha && e.age>=10){e.hypha=true;e.r=16;ops.fx('ring',e.x,e.y,23,'#f8bade');}
    if(e.kind!=='ecoli'||e.supplyFor)return;
    var t=e.partner;
    if(!t||t.dead||t.resistant||dist(e,t)>80){
      if(t&&e.linkTime>0&&e.linkTime<2.5&&!t.resistant)g.cutLinks++;
      e.partner=nearest(nearby(g,e,80),e,function(o){return o!==e&&normal(o)&&!o.resistant&&dist(e,o)<=80;});e.linkTime=0;
    }
    if(e.partner){e.linkTime+=dt;if(e.linkTime>=2.5){
      t=e.partner;t.resistant=true;t.hp*=2;t.max*=2;e.partner=null;e.linkTime=0;ops.fx('ring',t.x,t.y,23,'#c39cff');
    }}
  }
  function pursuit(g,e){
    var heading=Math.atan2(g.p.y-e.y,g.p.x-e.x);
    if(e.kind==='campy'){
      e.angle=heading+(dist(e,g.p)>65?.94*Math.sin(e.age*5):0);
      return 1;
    }
    // Both dashes keep the heading shown by the warning, even if the player dodges.
    var phase=e.age%3.6;
    if(phase<2.25){e.angle=heading;return 1;}
    if(phase<2.8)return .15;
    return phase<3.08||phase>=3.32?3.4:.12;
  }
  function alkali(g,e){return nearby(g,e,38).some(function(v){return !v.dead&&v.kind==='pylori'&&dist(v,e)<=38;});}
  function cargoDuration(g,v){
    if(v.kind==='bifido')return 3;
    var coffee=g.event&&g.event.id==='coffee'?D.events.coffee.digestMult:1;
    var duration=v.kind==='tb'?(g.levels.acid?2:6)*coffee:v.kind==='clostrid'?3.6*coffee:g.digest;
    return duration/(g.hot?1.5:1);
  }
  function cargoStep(g,v,dt,ops){
    if(v.kind==='bifido'){v.progress+=dt/3;return v.progress>=1?'empty':'';}
    if(v.dormantUntil){
      if(g.levels.acid)v.dormantUntil=0;
      else if(g.time>=v.dormantUntil){var a=g.p.angle+Math.PI;
        var e=ops.spawn('tb',g.p.x+Math.cos(a)*(g.radius+18),g.p.y+Math.sin(a)*(g.radius+18),true);e.ejected=true;return 'empty';
      }else return '';
    }
    v.progress+=dt/cargoDuration(g,v);
    if(v.kind==='tb' && !v.checked && v.progress>=.5){v.checked=true;
      if(!v.ejected && !g.levels.acid && Math.random()<.30){v.dormantUntil=g.time+3;v.progress=.5;ops.float('休眠 3 秒',g.p.x,g.p.y-18,'#ffb0b4');return '';}
    }
    return v.progress>=1?'digest':'';
  }
  function environmental(g,dt,ops){
    var h=ops.height(),p=g.p,i;
    if(g.map==='skin'){
      if(g.time>=g.nextFibrin){g.nextFibrin+=20;
        var count=2+Math.floor(Math.random()*2);for(i=0;i<count;i++){
          var x=30+Math.random()*(W-60),y=h*(.18+Math.random()*.68),a=Math.random()*TAU;
          g.fibrinNets.push({x:x,y:y,xx:x+Math.cos(a)*72,yy:y+Math.sin(a)*72,until:g.time+12});
        }}
      g.fibrinNets=g.fibrinNets.filter(function(v){return v.until>g.time;});
    }else if(g.map==='lung'){
      if(g.time>=g.nextBreath){g.nextBreath+=15;g.windUntil=g.time+3.5;g.windDir*=-1;}
      var wind=g.time<g.windUntil?38*g.windDir:0,threshold=h-55;
      function push(v){v.x+=wind*dt;if(v.y>threshold)v.y-=65*dt;}
      [g.enemies,g.allies,g.phages,g.army].forEach(function(list){list.forEach(push);});push(p);
      p.x=Math.min(W-g.radius,Math.max(g.radius,p.x));p.y=Math.min(h-g.radius,Math.max(g.radius,p.y));
    }else if(g.map==='gut'){
      if(g.time>=g.nextBifido){g.nextBifido+=11;if(g.bifidos.length<6)g.bifidos.push({x:W*(.12+Math.random()*.76),y:h*(.17+Math.random()*.65),age:0});}
      g.bifidos=g.bifidos.filter(function(b){
        b.age+=dt;
        if(g.hero.mode==='cargo'&&dist(p,b)<g.radius+6&&occupancy(p)<g.capacity){
          p.cargo.push({kind:'bifido',progress:0});p.biteTime=g.time;g.ateProbiotic=true;tally(g,'bifido');ops.float('误吞益生菌',p.x,p.y-16,'#acffaf');return false;
        }
        var t=nearest(g.enemies,b,function(e){return e.kind!=='virus';});if(!t)return true;
        var d=dist(b,t),v=Math.min(1,34*dt/(d||1));b.x+=(t.x-b.x)*v;b.y+=(t.y-b.y)*v;
        if(d<t.r+7){ops.damage(t,20);if(Math.random()<.55)g.hearts.push({x:b.x,y:b.y,until:g.time+20});return false;}return true;
      });
      g.hearts=g.hearts.filter(function(v){if(dist(p,v)<g.radius+9){p.hp=Math.min(g.hero.hp,p.hp+5);ops.float('+5 HP',p.x,p.y-14,'#9cff95');return false;}return v.until>g.time;});
    }
  }
  function patrolCells(g,dt,ops){
    var p=g.p,h=ops.height(),brain=g.map==='brain';
    if(!brain&&!g.guards.length)return;
    function move(cell,i,wild){
      var a=g.time*.82+TAU*i/Math.max(1,g.guards.length);
      var target=cell.ready<=g.time&&nearest(g.enemies,cell,function(e){
        return !e.captain&&!e.elite&&!e.supplyFor&&!e.mirrorFor&&normal(e)&&
          e.x>=0&&e.x<=W&&e.y>=0&&e.y<=h&&(wild||dist(p,e)<=115);
      });
      var x=target?target.x:bounded(p.x+Math.cos(a)*(wild?86:42),10,W-10);
      var y=target?target.y:bounded(p.y+Math.sin(a)*(wild?86:42),14,h-14);
      var step=Math.min(1,dt*(wild?94:175)/(Math.hypot(x-cell.x,y-cell.y)||1));
      cell.x+=(x-cell.x)*step;cell.y+=(y-cell.y)*step;
      if(!target||dist(cell,target)>target.r+7)return;
      cell.ready=g.time+(wild?6:8);
      ops.kill(target,'monocyte');
      ops.fx('ring',cell.x,cell.y,20,'#dffaff');
      if(brain)g.cellDrops.push({x:cell.x,y:cell.y,until:g.time+30});
    }
    if(brain){
      if(!g.scout)g.scout={x:p.x>180?p.x-85:p.x+85,y:p.y-40,ready:g.time+.8};
      move(g.scout,0,true);
    }
    g.guards.forEach(function(cell,i){move(cell,i,false);});
  }
  function collectCells(g,dt,ops){
    if(!g.cellDrops.length)return false;
    var p=g.p,profile=window.PatrolProfile,got=false;
    g.cellDrops=g.cellDrops.filter(function(v){
      if(v.until<=g.time)return false;
      var d=dist(p,v);
      if(d<85){
        var step=Math.min(1,225*dt/(d||1));
        v.x+=(p.x-v.x)*step;v.y+=(p.y-v.y)*step;
      }
      if(dist(p,v)>g.radius+9)return true;
      var before=profile.cellCount(),n=++profile.data.cellFragments;
      got=true;g.cellPickups++;
      ops.float('白细胞碎片 +1',p.x,p.y-18,'#aefaff');
      if(profile.cellCount()>before)ops.notice('解锁第 '+profile.cellCount()+' 名白细胞 · 回遗物匣装备',3);
      else if(before<D.teamSlots)ops.notice('碎片 '+n%D.cellCost+'/'+D.cellCost);
      return false;
    });
    return got;
  }
  function barrier(g,ops){
    if(g.map!=='brain')return;g.barrier=Math.max(0,g.barrier-8);
    if(!g.barrier){g.lastHit='barrier';g.p.hp=0;}else if(g.barrier<=28)ops.notice('血脑屏障完整度仅余 '+g.barrier+'%');
  }
  var netRadius=120;
  function netOrigin(g){return {x:g.netX!=null?g.netX:g.p.x,y:g.netY!=null?g.netY:g.p.y};}
  function inNet(g,e){return !e.dead&&dist(e,netOrigin(g))<=netRadius+e.r;}
  function armyInterval(kind){return kind==='ctl'?1.55:1.05;}
  // This third orbit is derived from simulation time, including on resume.
  function escort(g){
    var mast=g.heroId==='baso';
    if(!mast&&!(g.levels.turret>=2))return null;
    var a=g.time*.89+1.1;
    return {kind:mast?'mast':'baso',x:g.p.x+68*Math.cos(a),y:g.p.y+68*Math.sin(a)};
  }
  function localHistamine(g,at,ops){
    var radius=86,height=ops.height();
    g.enemies.slice().forEach(function(e){
      var d=dist(e,at);
      if(e.dead||d>radius+e.r)return;
      var special=e.bossSerial||e.elite||e.captain||e.mirrorFor||e.coreFor||e.supplyFor;
      var rank=special?'S':(D.species[e.kind]||{}).danger;
      if(rank==='B')ops.damage(e,18);
      if(rank==='A')e.hp*=.75;
      if(e.dead)return;
      var a=Math.atan2(e.y-at.y,e.x-at.x),push=rank==='S'?e.r:26;
      e.x=bounded(e.x+push*Math.cos(a),e.r,W-e.r);
      e.y=bounded(e.y+push*Math.sin(a),e.r,height-e.r);e.hurt=.12;
    });
    rebuildGrid(g,height);
    ops.fx('ring',at.x,at.y,radius,'#ffb0e5',.52);
    ops.float('局部组胺',at.x,at.y-12,'#ffb0e5');
  }
  function secreteIgE(g,f){
    var guard=escort(g);
    if(!guard||g.igeNext>g.time||g.shots.length>=239||Math.random()>=.24)return;
    var mast=guard.kind==='mast',player=mast&&g.actUntil1>g.time&&!g.igeUsed;
    if(!mast&&(!(g.guardUntil>g.time)||g.guardUsed))return;
    var receiver=player?'player':guard.kind;
    g.shots.push({kind:'ige',receiver:receiver,x:f.x,y:f.y,life:1.6,speed:310,a:0});
    g.igeNext=g.time+3;
  }
  function moveIgE(g,s,dt,ops){
    var at=s.receiver==='player'?g.p:escort(g);
    if(!at){s.life=0;return;}
    s.a=Math.atan2(at.y-s.y,at.x-s.x);
    if(dist(at,s)>s.speed*dt+9){s.x+=Math.cos(s.a)*s.speed*dt;s.y+=Math.sin(s.a)*s.speed*dt;return;}
    s.life=0;
    if(s.receiver==='mast'){localHistamine(g,at,ops);return;}
    var hero=s.receiver==='player',key=hero?'actUntil1':'guardUntil',used=hero?'igeUsed':'guardUsed';
    if(g[used]||!(g[key]>g.time))return;
    g[key]=g.time+(g[key]-g.time)*.5;g[used]=true;
    ops.float('IgE · 冷却减半',at.x,at.y-16,'#ffdf8a');
    ops.fx('ring',at.x,at.y,24,'#ffdf8a');
  }
  function heroTick(g,dt,ops){
    var p=g.p;
    if(g.hero.mode==='nets'){
      // Only the part of this step after protection expires costs health.
      var drainFrom=Math.max(g.netUntil||0,g.map==='brain'?60:0);
      var drain=Math.max(0,Math.min(dt,g.time-drainFrom));
      p.hp=Math.max(0,p.hp-1.5*drain);if(p.hp<=0)g.lastHit='bleed';
      if(g.netUntil && g.time<=g.netUntil+.04){
        g.enemies.forEach(function(e){if(inNet(g,e))e.root=Math.max(e.root,netRoot(g,e));});
        while((g.netTicks||0)>0 && g.netTick<=g.time){
          var before=g.kills;
          g.enemies.forEach(function(e){if(inNet(g,e))ops.damage(e,12);});
          if(g.kills-before>=12)g.swept=true;
          g.netTicks--;g.netTick+=.85;
        }
      }
    }
    if(g.hero.mode==='granule'||g.hero.mode==='eosin'){
      g.laserIn=Math.max(0,g.laserIn-dt/D.cooldownScale(g.levels));
      if(!g.laserIn){
        var aim=ops.nearest(p,null,270+22*g.levels.actin);
        if(aim){
          var eos=g.hero.mode==='eosin';
          ops.shot(eos?'eosin':'granule',p,aim,D.basicPower(g,eos?17:20));g.laserIn=.6;
        }
      }
    }
    if(g.hero.mode==='laser'){
      g.laserIn=Math.max(0,g.laserIn-dt/D.cooldownScale(g.levels));
      var reach=340+g.levels.actin*22,tar=g.laserTarget;
      if(!g.laserIn||!tar||tar.dead||dist(p,tar)>reach){
        var best=Infinity;tar=null;
        nearby(g,p,reach).forEach(function(e){if(e.dead||dist(e,p)>reach)return;var score=e.hp-((D.infected(e.kind)||e.kind==='cancer'||e.hypha||e.bossSerial)?100000:0);if(score<best){best=score;tar=e;}});
        g.laserTarget=tar;
      }
      if(!g.laserIn&&tar){
          var weak=D.infected(tar.kind)||tar.hypha,theta=Math.atan2(tar.y-p.y,tar.x-p.x);
          g.laserIn=g.mode==='endless'&&g.time>=240?.48:.6;window.ActiveSkills.fireRay(g,weak?'nk_crit':'nk',tar,theta);
          ops.damage(tar,D.basicPower(g,16)*(weak?3+.1*(g.levels.ifn||0):1),false,theta,null,weak?'weakBeam':'beam','nk');
          // Secondary rays never stack on the primary target.
          var secondary=nearby(g,p,reach).filter(function(e){return !e.dead&&e!==tar&&dist(p,e)<=reach;});
          secondary.sort(function(a,b){return dist(p,a)-dist(p,b);});
          var extra=g.mode==='endless'&&g.time>=240&&secondary[2]&&dist(p,secondary[2])<=95&&ordinary(secondary[2]);
          secondary.slice(0,extra?3:2).forEach(function(e){
            var a=Math.atan2(e.y-p.y,e.x-p.x);
            window.ActiveSkills.fireRay(g,'nk',e,a);ops.damage(e,D.basicPower(g,10),false,a,null,'beam','side');
          });
          if(weak)ops.float('突触暴击',tar.x,tar.y-tar.r,'#ffda86');
      }
    }
    var guard=escort(g);
    if(guard&&guard.kind==='baso'&&!(g.guardUntil>g.time)&&ops.nearest(guard,null,86)){
      localHistamine(g,guard,ops);g.guardUntil=g.time+D.actives.histamine.guardCd;g.guardUsed=false;
    }
    var summoner=g.hero.mode==='summon';
    if(summoner||g.levels.ctl||g.levels.turret){
      var kinds={ctl:g.levels.ctl||0,turret:(summoner?2:0)+(g.levels.turret||0)},serial=0;
      Object.keys(kinds).forEach(function(k){var n=kinds[k];
        for(var i=0;i<n;i++,serial++){
          var f=g.army[serial];if(!f||f.kind!==k)f=g.army[serial]={kind:k,cool:i*.15};
          var a=g.time*(k==='ctl'?1.6:-1.2)+i*Math.PI*2/n;
          var r=(k==='ctl'?31:50)*(g.rallyUntil>g.time?.72:1);
          f.x=p.x+Math.cos(a)*r;f.y=p.y+Math.sin(a)*r;
          var cooldown=armyInterval(k);
          var fatigue=g.event&&g.event.id==='stayup'?1.25:1;
          f.cool-=dt*(g.rallyUntil>g.time?1.85:1)*(r<=52?1.35:1)/(fatigue*D.cooldownScale(g.levels));
          if(f.cool<=0){var target=ops.nearest(f,k==='ctl'?function(e){return D.infected(e.kind)||e.kind==='cancer'||e.hypha;}:function(e){return D.capsule(e.kind)&&!e.mark;},280+g.levels.actin*22);
            if(summoner&&g.mode==='endless'&&g.time>=120)target=ops.nearest(p,ordinary,95)||target;
            if(target){
              var power=k==='ctl'?8+3*g.levels.ctl:6+g.levels.turret;
              if(!summoner&&k==='ctl')power=(15+8*n+(D.infected(target.kind)?18:0))/Math.sqrt(n);
              if(k==='turret'){
                if(summoner&&i<2)power=D.basicPower(g,power);
                secreteIgE(g,f);
              }
              ops.shot(k==='ctl'?'ctl':'igg',f,target,power,0,null,summoner?'army':'');f.cool=cooldown;
            }}
        }
      });g.army.length=serial;g.armyCap=serial;
      if(summoner)g.summonIn-=dt;if(summoner&&g.summonIn<=0){var gather=78+g.levels.actin*12,enemy=nearest(nearby(g,p,gather),p,function(e){return dist(e,p)<gather;});
        if(enemy){ops.orb(enemy.x,enemy.y,1);g.summonIn=2.5;}}
    }
    g.rays=g.rays.filter(function(r){return r.until>g.time;});
  }
  // Close defence is independent of armour, crits and permanent attack upgrades.
  function ordinary(e){
    return !e.bossSerial&&!e.elite&&!e.mirrorFor&&!e.captain&&!e.supplyFor&&!e.coreFor&&!e.hypha&&e.kind!=='virus';
  }
  function closeBonus(g,e,attack){
    if(g.mode!=='endless'||g.time<=120||!ordinary(e)||dist(g.p,e)>95)return 0;
    var ratio=attack==='side'?.55:attack==='army'?.4:attack==='eosin'?.45:0;
    return ratio*e.max*Math.min(1,(g.time-120)/120);
  }
  function recover(g,attack,ops){
    if(g.mode!=='endless'||g.recoverAt>g.time||g.p.hp<=0||g.p.hp>=g.hero.hp)return;
    if(!(g.heroId==='nk'&&(attack==='nk'||attack==='side')||
        g.heroId==='dc'&&attack==='army'||g.heroId==='eos'&&(attack==='eosin'||attack==='web')))return;
    g.recoverAt=g.time+3;
    g.p.hp=Math.min(g.hero.hp,g.p.hp+2);
    ops.float('+HP',g.p.x,g.p.y+23,'#87ffc1');
  }
  function armoredCaptain(e){return e.captain&&e.hp>e.max*.5;}
  function netRoot(g,e){
    var resistant=((g.mode==='endless'&&g.time>=240)||(g.mode==='campaign'&&g.stage>=9))&&(e.bossSerial||e.captain);
    return Math.max(0,g.netUntil-g.time-(resistant?2.3:0));
  }
  function neutroKill(g,e,ops){
    if(armoredCaptain(e))return;
    var isVirus=e.kind==='virus';
    ops.kill(e);
    if(g.levels.basic)ops.area(e,42,4*g.levels.basic,'#ffc682');
    if(!isVirus){
      g.netKills++;ops.storm(1);
      if(g.netKills%4===0){
        if(g.levels.acid)ops.area(g.p,28+g.levels.acid*5,2+g.levels.acid,'#b3e595',true);
        if(g.levels.ros){ops.area(g.p,46+g.levels.ros*14,7+g.levels.ros*6,'#ffcc76',false,true);}
      }
    }
    var late=g.mode==='endless'&&g.time>=240;
    var charge=isVirus?2:late?(g.time>=360?4:5):7;
    if(g.time>=g.netUntil)g.netEnergy=Math.min(100,g.netEnergy+charge/D.activeScale(g.levels));
    g.p.hp=Math.min(g.hero.hp,g.p.hp+(isVirus?.4:1.2));

  }
  function phaseImpact(g,e,ops){
    g.hitStop=Math.max(g.hitStop||0,.06);
    ops.fx('ring',e.x,e.y,e.r+24,'#ffdb96',.25);
    e.plasmid=Math.max(e.plasmid||0,.25);
    g.shots=g.shots.filter(function(s){
      if((s.kind==='plasmid'||s.kind==='sporebolt')&&dist(e,s)<=36){s.life=0;return false;}
      return true;
    });
  }
  function bounded(value,min,max){return Math.max(min,Math.min(max,value));}
  function relicLevel(g,id){
    var row=(g.relics||[]).find(function(slot){return slot.id===id;});
    return row?row.level:0;
  }
  function relicTier(g,id){
    var level=relicLevel(g,id);
    return level?D.relics[id].levels[level-1]:null;
  }
  function relicSpeed(g){
    var tier=relicTier(g,'biofilm_tendrils');
    return tier?1+tier.speed:1;
  }
  function relicMagnet(g){
    var tier=relicTier(g,'biofilm_tendrils');
    return tier?1+tier.magnet:1;
  }
  function relicGroundSpeed(g,multiplier){
    var tier=relicTier(g,'spore_carapace');
    return tier?1-(1-multiplier)*(1-tier.resist):multiplier;
  }
  function relicToxinDamage(g,damage){
    return relicLevel(g,'spore_carapace')?damage*.5:damage;
  }
  function spawnRelicDrop(g,e,ops){
    var id=D.bossRelicMap[e.kind],relic=D.relics[id];
    if(!relic||!e.bossSerial||e.elite||e.mirrorFor||e.coreFor)return;
    var x=bounded(e.x,26,W-26),y=bounded(e.y,44,ops.height()-44),a=Math.random()*TAU;
    var profile=window.PatrolProfile,others=profile?profile.data.relics.filter(function(k){return k!==id;}):[];
    var bonus=others.length?others[Math.floor(Math.random()*others.length)]:null;
    function drop(key,px,angle){
      g.relicDrops.push({id:key,bossKind:e.kind,x:px,y:y,dx:Math.cos(angle)*42,dy:Math.sin(angle)*42,age:0,life:45});
      ops.fx('ring',px,y,52,D.relics[key].accent,.65);
    }
    drop(id,x,a);
    if(bonus)drop(bonus,x+(x>W/2?-42:42),a+Math.PI);
    ops.notice('首领遗物掉落 · '+relic.name+(bonus?' + '+D.relics[bonus].short:''),4);
  }
  function rememberRelic(g,id,ops){
    var profile=window.PatrolProfile;
    var unlock=ops.unlockRelic||(profile&&profile.unlockRelic);
    if(unlock&&unlock(id))g.newRelics.push(id);
  }
  function activateRelic(g,id,ops){
    var relic=D.relics[id];
    g.relicState[id]=g.time+(id==='biofilm_tendrils'?relic.levels[0].cooldown:0);
    rememberRelic(g,id,ops);
    ops.sound('equip');ops.float('已装备 '+relic.short,g.p.x,g.p.y-g.radius,relic.accent);
    ops.stats();
  }
  function relicRecovery(g,hp,atp,ops){
    var p=g.p;
    p.hp=Math.min(g.hero.hp,p.hp+hp);
    for(var i=0;i<3;i++){
      var a=i*TAU/3;
      ops.orb(bounded(p.x+Math.cos(a)*20,8,W-8),bounded(p.y+Math.sin(a)*20,8,ops.height()-8),5,false,true);
    }
    g.relicBonusAtp=(g.relicBonusAtp||0)+atp;
  }
  function collectRelicDrop(g,drop,ops){
    var id=drop.id,relic=D.relics[id],slot=g.relics.find(function(row){return row.id===id;});
    if(!relic||g.pendingRelicDrop)return;
    if(slot){
      if(slot.level<D.relicMaxLevel){
        var oldCooldown=relic.levels[slot.level-1].cooldown,left=(g.relicState[id]||0)-g.time;
        slot.level++;
        if(left>0)g.relicState[id]=g.time+left*relic.levels[slot.level-1].cooldown/oldCooldown;
        ops.float(relic.short+'共鸣 Lv.'+slot.level,g.p.x,g.p.y-g.radius,relic.accent);
        ops.sound('super');ops.stats();return 'upgraded';
      }
      relicRecovery(g,20,15,ops);
      ops.float('遗物过载 +15 ATP',g.p.x,g.p.y-g.radius,relic.accent);
      ops.sound('super');return 'overload';
    }
    if(g.relics.length<D.relicSlotCap&&g.relics.length+g.guards.length<D.teamSlots){
      g.relics.push({id:id,level:1});activateRelic(g,id,ops);return 'equipped';
    }
    g.pendingRelicDrop={id:id,bossKind:drop.bossKind};
    return 'choose';
  }
  function replaceRelic(g,slotIndex,id,ops){
    if(!g.pendingRelicDrop||g.pendingRelicDrop.id!==id||!D.relics[id]||relicLevel(g,id))return false;
    if(slotIndex===g.relics.length&&slotIndex<D.relicSlotCap&&g.guards.length)g.guards.pop();
    else if(g.relics[slotIndex])delete g.relicState[g.relics[slotIndex].id];
    else return false;
    g.relics[slotIndex]={id:id,level:1};g.pendingRelicDrop=null;
    activateRelic(g,id,ops);return true;
  }
  function salvageRelic(g,id,ops){
    if(!g.pendingRelicDrop||g.pendingRelicDrop.id!==id||!D.relics[id])return false;
    g.pendingRelicDrop=null;rememberRelic(g,id,ops);relicRecovery(g,25,10,ops);
    ops.float('遗物回收 +10 ATP',g.p.x,g.p.y-g.radius,D.relics[id].accent);
    ops.sound('super');return true;
  }
  function relicDropsTick(g,dt,ops){
    if(!g.relicDrops.length||g.pendingRelicDrop)return;
    var p=g.p,h=ops.height(),damping=Math.exp(-4*dt),result;
    g.relicDrops=g.relicDrops.filter(function(drop){
      drop.life-=dt;if(drop.life<=0)return false;
      drop.age+=dt;
      drop.x=bounded(drop.x+drop.dx*dt,18,W-18);drop.y=bounded(drop.y+drop.dy*dt,25,h-25);
      drop.dx*=damping;drop.dy*=damping;
      if(g.pendingRelicDrop)return true;
      var distance=dist(drop,p);
      if(distance<95){
        var pull=Math.min(distance,165*dt)/(distance||1);
        drop.x+=(p.x-drop.x)*pull;drop.y+=(p.y-drop.y)*pull;
      }
      if(drop.age>.35&&dist(drop,p)<g.radius+14){result=collectRelicDrop(g,drop,ops);return false;}
      return true;
    });
    return result;
  }
  function relicPulse(g,radius,amount,ink,source,ops){
    var p=g.p,h=ops.height();
    ops.fx('ring',p.x,p.y,radius,ink,.48);
    g.enemies.forEach(function(e,index){
      if(e.dead||dist(p,e)>radius)return;
      ops.damage(e,amount,false,undefined,null,source);
      if(source!=='plasmid_crown'||e.dead||e.bossSerial||e.captain||e.coreFor||e.mirrorFor)return;
      var a=Math.atan2(e.y-p.y,e.x-p.x);
      e.x=bounded(e.x+22*Math.cos(a),6,W-6);e.y=bounded(e.y+22*Math.sin(a),8,h-8);
      trackEnemy(g,e,index);
    });
  }
  function relicDefense(g,amount,ops){
    var id='plasmid_crown',tier=relicTier(g,id);
    if(amount<=0||!tier||g.relicState[id]>g.time)return amount;
    g.relicState[id]=g.time+tier.cooldown;
    relicPulse(g,72,tier.damage,D.relics[id].color,id,ops);
    ops.float('质粒反震',g.p.x,g.p.y-g.radius,D.relics[id].accent);
    return Math.max(0,amount-Math.max(4,amount*tier.reduction));
  }
  function relicAfterHit(g,ops){
    var id='spore_carapace',tier=relicTier(g,id),p=g.p;
    if(!tier||p.hp>g.hero.hp*.35||g.relicState[id]>g.time)return;
    g.relicState[id]=g.time+tier.cooldown;
    p.hp=Math.min(g.hero.hp,Math.max(0,p.hp)+g.hero.hp*tier.heal);p.inv=Math.max(p.inv,.8);
    relicPulse(g,90,tier.damage,D.relics[id].color,id,ops);
    ops.float('芽孢复苏',p.x,p.y-g.radius,D.relics[id].accent);ops.sound('super');
  }
  function prismHit(g,shot,target,ops){
    if(!shot.hit)shot.hit=[];
    if(shot.hit.indexOf(target)>=0||target.dead)return;
    shot.hit.push(target);
    if(D.capsule(target.kind)&&!target.mark){target.mark=true;g.marked=(g.marked||0)+1;}
    ops.damage(target,shot.damage,true,shot.a,null,'prism');
  }
  function prismTarget(g,at,range,hit){
    return nearest(nearby(g,at,range),at,function(e){return hit.indexOf(e)<0&&dist(at,e)<=range;});
  }
  function prismTick(g,ops){
    var id='capsule_prism',tier=relicTier(g,id),p=g.p,ready=g.relicState[id]||0;
    if(!tier||ready>g.time)return;
    var bolt=nearest(g.shots,p,function(s){return s.life>0&&(s.kind==='sporebolt'||s.kind==='plasmid')&&dist(p,s)<=46;});
    if(!bolt&&g.time-ready<1.5)return;
    var target=prismTarget(g,p,140,[]);
    if(!target&&!bolt)return;
    g.relicState[id]=g.time+tier.cooldown;
    if(bolt){bolt.life=0;ops.fx('ring',bolt.x,bolt.y,22,D.relics[id].accent,.3);}
    var aim=target||bolt,a=Math.atan2(aim.y-p.y,aim.x-p.x);
    for(var i=0;i<tier.count;i++){
      g.shots.push({kind:'prism',x:p.x,y:p.y,target:target,a:a+(i-(tier.count-1)/2)*.28,damage:tier.damage,speed:260,life:1.5,hit:[]});
    }
  }
  function tendrilsTick(g,ops){
    var id='biofilm_tendrils',tier=relicTier(g,id),p=g.p;
    if(!tier||g.relicState[id]>g.time)return;
    g.relicState[id]=g.time+tier.cooldown;
    nearby(g,p,115).filter(function(e){return !e.dead&&dist(p,e)<=115;}).sort(function(a,b){return dist(p,a)-dist(p,b);})
      .slice(0,tier.count).forEach(function(e){
        if(e.dead)return;
        e.slowUntil=Math.max(e.slowUntil||0,g.time+1.2);
        g.relicLinks.push({x:e.x,y:e.y,until:g.time+.28});
        ops.damage(e,tier.damage,false,undefined,null,id);
        p.hp=Math.min(g.hero.hp,p.hp+tier.heal);
      });
  }
  function chainTick(g,ops){
    var id='chain_beads',tier=relicTier(g,id),at=g.p,hit=[];
    if(!tier||g.relicState[id]>g.time)return;
    while(hit.length<tier.count){
      var next=prismTarget(g,at,hit.length?110:190,hit);
      if(!next)break;
      g.relicState[id]=g.time+tier.cooldown;
      hit.push(next);
      g.relicLinks.push({fromX:at.x,fromY:at.y,x:next.x,y:next.y,until:g.time+.28});
      ops.damage(next,tier.damage,true,undefined,null,id);at=next;
    }
  }
  function relicTick(g,dt,ops){
    // Ready times are absolute simulation times so a pause freezes every relic.
    if(g.p.hp>0)relicAfterHit(g,ops);
    prismTick(g,ops);tendrilsTick(g,ops);chainTick(g,ops);
    if(g.relicLinks.length)g.relicLinks=g.relicLinks.filter(function(link){return link.until>g.time;});
  }
  function atEdge(e,h,dx,dy){
    return {x:bounded(e.x+dx,20,W-20),y:bounded(e.y+dy,28,h-28)};
  }
  function bolt(g,e,angle,speed,curve){
    if(g.shots.length<220)g.shots.push({kind:'sporebolt',x:e.x,y:e.y,a:angle,life:3.6,speed:speed,curve:curve||0,from:e.kind});
  }
  function onRemoval(g,e,ops,swallowed){
    if(e.resonant){g.cutLinks++;e.resonant=false;}
    if(e.bossSerial){
      var lord=D.bossKinds.indexOf(e.kind);
      if(g.mode==='endless'&&lord>=0)g.lordMask=(g.lordMask||0)|(1<<lord);
      g.enemies.forEach(function(v){
        if(v.dead)return;
        if(v.mirrorFor===e.bossSerial){g.trueEye=true;v.dead=true;}
        if(v.coreFor===e.bossSerial)v.dead=true;
        if(v.supplyFor===e.bossSerial){delete v.supplyFor;v.resonant=false;}
      });
    }
    if(swallowed||e.coreFor||e.mirrorFor)return;
    if(e.kind==='strepto'&&!e.cloned){
      var tail=ops.spawn('strepto',e.x-6,e.y+5);
      if(tail){tail.cloned=true;tail.r*=.64;tail.hp=tail.max=Math.max(1,Math.round(tail.max*.4));}
    }else if(e.kind==='meningo'){
      g.films.push({kind:'haze',x:e.x,y:e.y,r:26,life:1});
    }else if(e.kind==='clostrid'){
      ops.fx('ring',e.x,e.y,48,'#e3b6de');
      [g.p].concat(g.enemies).forEach(function(v,i){
        if(v===e||v.dead||v.coreFor||v.bossSerial)return;
        var d=dist(v,e);if(d>=48)return;
        var a=d?Math.atan2(v.y-e.y,v.x-e.x):0;
        v.x=bounded(v.x+18*Math.cos(a),6,W-6);v.y=bounded(v.y+18*Math.sin(a),8,ops.height()-8);
        if(i)trackEnemy(g,v,i-1);
      });
    }
  }
  function linked(g,e,key){
    return g.enemies.filter(function(v){return !v.dead&&v[key]===e.bossSerial;});
  }
  function bossDefense(g,e,n,pierce,source,ops){
    if(!e.bossSerial)return n;
    if(e.kind==='boss_cdiff'){
      if(e.coreUntil)return n*.10;
      if(e.weakUntil>g.time)return n*1.5;
    }else if(e.kind==='boss_crypto'&&e.capsuleHP>0){
      var breaker=pierce||['igg','mist','beam','weakBeam','synapse'].indexOf(source)>=0;
      e.capsuleHP=Math.max(0,e.capsuleHP-n*(breaker?2:1));
      if(!e.capsuleHP){e.regrowAt=g.time+12;window.PatrolRules.phaseImpact(g,e,ops);}
      if(!breaker)return n*.55;
    }else if(e.kind==='boss_biofilm'&&e.phase===3){
      return n*(1-.18*linked(g,e,'supplyFor').length);
    }
    return n;
  }
  function aimDash(g,e,wait){
    e.chargeAngle=Math.atan2(g.p.y-e.y,g.p.x-e.x);e.chargeLeft=wait;
  }
  function doubleDash(g,e,dt,h){
    if(e.dashLeft>0){
      var step=Math.min(e.dashLeft,dt)*290;e.dashLeft-=dt;
      e.x=bounded(e.x+Math.cos(e.chargeAngle)*step,16,W-16);
      e.y=bounded(e.y+Math.sin(e.chargeAngle)*step,20,h-20);
      if(e.dashLeft<=0&&e.returnDash){e.returnDash=false;aimDash(g,e,.48);}
      return true;
    }
    if(e.chargeLeft>0){e.chargeLeft-=dt;if(e.chargeLeft<=0)e.dashLeft=.49;return true;}
    return false;
  }
  function sporeBeast(g,e,dt,ops){
    var h=ops.height();
    if(e.phase===3&&e.coreUntil){
      var cores=linked(g,e,'coreFor');
      if(!cores.length){
        g.sporeBreaker=true;e.weakUntil=g.time+3;e.coreUntil=0;window.PatrolRules.phaseImpact(g,e,ops);ops.notice('子核清空 · 巨兽虚弱');
      }else if(g.time>=e.coreUntil){
        e.hp=Math.min(e.max,e.hp+e.max*.06*cores.length);e.coreUntil=0;
        cores.forEach(function(v){v.coreFor=0;v.speed=D.species.clostrid.speed;v.r=D.species.clostrid.r;});
        ops.notice('剩余子核孵化 · 巨兽恢复');
      }else return true;
    }
    if(e.weakUntil>g.time)return true;
    if(e.phase===2&&doubleDash(g,e,dt,h))return true;
    if(e.plasmid>0)return false;
    if(e.phase===2){
      e.plasmid=7;e.returnDash=true;aimDash(g,e,.95);ops.notice('二连突刺 · 连续侧移');return true;
    }
    var aim=Math.atan2(g.p.y-e.y,g.p.x-e.x);
    for(var i=-1;i<=1;i++){
      var spot=atEdge(g.p,h,Math.cos(aim+1.57)*i*40,Math.sin(aim+1.57)*i*40);
      g.films.push({kind:'toxin',x:spot.x,y:spot.y,r:23,life:6.7,warm:.7});
    }
    e.plasmid=5.5;return false;
  }
  function cryptoQueen(g,e,dt,ops){
    var h=ops.height(),aim=Math.atan2(g.p.y-e.y,g.p.x-e.x);
    if(!e.capsuleHP&&e.regrowAt&&g.time>=e.regrowAt){e.capsuleHP=e.max*.08;e.regrowAt=0;}
    if(e.tideUntil>g.time&&e.phase===2){
      var d=dist(e,g.p);if(d<180&&d>2){
        var pull=Math.min(d,dt*21);
        g.p.x=bounded(g.p.x-Math.cos(aim)*pull,g.hitRadius,W-g.hitRadius);
        g.p.y=bounded(g.p.y-Math.sin(aim)*pull,g.hitRadius,h-g.hitRadius);
      }
    }
    if(e.plasmid>0)return false;
    if(e.phase===1){
      ops.spawn('candida',e.x+Math.cos(e.age)*20,e.y+8);
      for(var i=0;i<6;i++)bolt(g,e,aim+i*TAU/6,52,.42);
      e.plasmid=5;
    }else if(e.phase===2){
      e.tideUntil=g.time+3;e.plasmid=6;
      var gap=Math.floor(e.age)%13;
      for(var j=0;j<13;j++)if(j!==gap&&j!==(gap+1)%13)bolt(g,e,j*TAU/13+.17,61);
      ops.fx('ring',e.x,e.y,180,'#bf9be8',.7);ops.notice('潮汐环 · 穿过缺口');
    }else{
      var image=linked(g,e,'mirrorFor')[0],shooter=e.imageTurn&&image?image:e;
      e.imageTurn=!e.imageTurn;e.plasmid=1.55;
      var direction=Math.atan2(g.p.y-shooter.y,g.p.x-shooter.x);
      for(var k=-1;k<=1;k++)bolt(g,shooter,direction+k*.21,89);
    }
    return false;
  }
  function filmColony(g,e,dt,ops){
    if(e.trail<=0||e.trail==null){e.trail=1.25;g.colonyFilmUntil=g.time+6.5;g.films.push({kind:'colony',x:e.x,y:e.y,r:24,life:6.5});}else e.trail-=dt;
    if(e.plasmid>0)return false;
    var aim=Math.atan2(g.p.y-e.y,g.p.x-e.x),h=ops.height();
    if(e.phase===2){
      var cross=[[0,h*.5],[W,h*.5],[W*.5,0],[W*.5,h]];
      cross.forEach(function(pos){
        var rod=ops.spawn('rod',pos[0],pos[1]);
        if(rod){rod.crossUntil=g.time+2.6;rod.angle=Math.atan2(h*.5-pos[1],W*.5-pos[0]);}
      });
      for(var i=-2;i<=2;i++)bolt(g,e,aim+i*.24,82);
      ops.notice('四侧增援 · 避开十字线');e.plasmid=6.5;
    }else if(e.phase===3){
      var guards=linked(g,e,'supplyFor');
      if(!e.linkedOnce){
        var pool=g.enemies.filter(function(v){return !v.dead&&!v.bossSerial&&!v.supplyFor&&!v.mirrorFor&&!v.coreFor&&v.kind!=='virus';});
        for(var j=0;j<3;j++){
          var guard=pool[j]||ops.spawn('rod',bounded(e.x+(j-1)*32,18,W-18),bounded(e.y+30,18,h-18));
          if(guard){guard.supplyFor=e.bossSerial;guard.resonant=true;guards.push(guard);}
        }
        e.linkedOnce=true;ops.notice('共鸣护甲 · 击破连线护卫');
      }
      guards.forEach(function(v){bolt(g,v,Math.atan2(g.p.y-v.y,g.p.x-v.x),68);});
      e.plasmid=3;
    }else e.plasmid=2;
    return false;
  }
  // Freeze each fan's aim for the entire warning and the three volleys.
  function chainQueen(g,e,dt,ops){
    if(e.volley){
      if(e.plasmid<=0){
        for(var i=1-e.phase;i<e.phase;i++)bolt(g,e,e.chargeAngle+i*.37,132);
        e.volley--;e.plasmid=e.volley ? .17 : 4.6-.5*e.phase;
      }
      return true;
    }
    if(e.plasmid>0)return false;
    e.chargeAngle=Math.atan2(g.p.y-e.y,g.p.x-e.x);
    e.volley=3;e.plasmid=1;
    ops.notice('避开红线');
    return true;
  }
  function organBoss(g,e,dt,ops){
    var fraction=e.hp/e.max,phase=Math.max(e.phase||1,fraction>.65?1:fraction>.3?2:3);
    if(phase!==e.phase){
      e.phase=phase;e.plasmid=.35;e.chargeLeft=0;e.dashLeft=0;e.tideUntil=0;e.volley=0;ops.sound('phase');
      window.PatrolRules.phaseImpact(g,e,ops);
      if(phase===3&&e.kind==='boss_cdiff'){
        e.coreUntil=g.time+8;
        for(var i=0;i<3;i++){var a=i*TAU/3,at=atEdge(e,ops.height(),66*Math.cos(a),66*Math.sin(a));
          var core=ops.spawn('clostrid',at.x,at.y,true);core.coreFor=e.bossSerial;core.r=8;core.speed=0;core.hp=core.max=27;}
        ops.notice('芽孢再生 · 八秒拆三核',4);
      }
      if(phase===3&&e.kind==='boss_crypto'){
        e.x=bounded(e.x,46,W-46);e.y=bounded(e.y,60,ops.height()-60);
        var image=ops.spawn('boss_crypto',W-e.x,ops.height()-e.y,true);
        image.mirrorFor=e.bossSerial;image.hp=image.max=Math.round(e.max*.30);image.speed=0;image.r=e.r*.91;
        ops.notice('双相镜像 · 找金色核仁',4);
      }
    }
    if(e.root>0)return true;
    var chase=g.mode==='campaign'&&g.stage>=6?Math.min(5,Math.floor(Math.max(0,g.time-g.duration-15)/15)):0;
    var winding=e.plasmid>0;
    e.plasmid-=dt*(1+.12*chase);
    if(chase&&winding&&e.plasmid<=0)bolt(g,e,Math.atan2(g.p.y-e.y,g.p.x-e.x)+.15,76);
    if(e.kind==='boss_chain')return chainQueen(g,e,dt,ops);
    return e.kind==='boss_cdiff'?sporeBeast(g,e,dt,ops):e.kind==='boss_crypto'?cryptoQueen(g,e,dt,ops):filmColony(g,e,dt,ops);
  }
  function bossAction(g,e,dt,ops){
    if(e.regenerates&&!(e.coreUntil||e.weakUntil>g.time))e.hp=Math.min(e.max,e.hp+dt*e.max*.0015);
    if(e.fission&&g.time>=(e.fissionAt||0)){
      e.fissionAt=g.time+14;ops.spawn('strepto',e.x-12,e.y+8);ops.spawn('strepto',e.x+12,e.y+8);
    }
    if(e.kind!=='boss')return organBoss(g,e,dt,ops);
    if(e.root>0)return true;
    var fraction=e.hp/e.max,phase=Math.max(e.phase||1,fraction>.65?1:fraction>.30?2:3),h=ops.height();
    if(e.phase!==phase){
      ops.sound('phase');phaseImpact(g,e,ops);e.phase=phase;e.chargeLeft=0;e.dashLeft=0;e.chargeIn=2;
      if(phase===3){
        e.shell=Math.round(e.max*.14);
        [-1,1].forEach(function(dir){
          var node=ops.spawn('ecoli',Math.max(18,Math.min(W-18,e.x+dir*56)),Math.max(45,Math.min(h-26,e.y+34)),true);
          node.hp=node.max=Math.round(46+e.max*.015);node.supplyFor=e.bossSerial;node.speed*=.42;node.resistant=true;
        });
        ops.notice('先清除两只供能菌',4);
      }
    }
    if(phase===3&&e.shell>0&&!g.enemies.some(function(v){return !v.dead&&v.supplyFor===e.bossSerial;})){
      e.shell=0;phaseImpact(g,e,ops);ops.notice('供能已断 · 外壳瓦解',3);
    }
    var bossChase=g.mode==='campaign'&&g.stage>=6?Math.min(5,Math.floor(Math.max(0,g.time-g.duration-15)/15)):0;
    e.plasmid-=dt*(1+.12*bossChase);
    if(e.plasmid<=0){
      var n=e.variant===2?20:14;
      for(var i=0;i<n&&g.shots.length<240;i++)g.shots.push({kind:'plasmid',x:e.x,y:e.y,a:i*TAU/n+e.age*.2,life:3.2,speed:73});
      e.plasmid=e.variant===2?3.6:5;
      if(phase===1&&(e.guardsAt==null||e.guardsAt<=g.time)){
        e.guardsAt=g.time+14;ops.spawn('pneumo',e.x-20,e.y+16);ops.spawn('rod',e.x+20,e.y+16);
      }
    }
    if(phase!==2)return false;
    if(e.dashLeft>0){
      var travel=Math.min(dt,e.dashLeft)*340;e.dashLeft-=dt;
      e.x=Math.max(12,Math.min(W-12,e.x+Math.cos(e.chargeAngle)*travel));
      e.y=Math.max(16,Math.min(h-16,e.y+Math.sin(e.chargeAngle)*travel));return true;
    }
    if(e.chargeLeft>0){
      e.chargeLeft-=dt;
      if(e.chargeLeft<=0){e.dashLeft=.59;ops.fx('ring',e.x,e.y,34,'#ff827c');}
      return true;
    }
    e.chargeIn-=dt;if(e.chargeIn<=0){
      e.chargeIn=9;e.chargeLeft=1.1;e.chargeAngle=Math.atan2(g.p.y-e.y,g.p.x-e.x);
      ops.notice('冲撞预警 · 横移躲避',3);
      return true;
    }
    return false;
  }
  function stamps(g,won){
    var ids=[];if(g.fullDeath||g.fullBounces>=15)ids.push('overeat');if(g.bestPneumoStreak>=10)ids.push('waterloo');
    if(won&&g.survivedAntibiotic)ids.unshift('poison');if(g.phageElite>=1)ids.push('enemy_of_enemy');if(won&&g.map==='gut'&&!g.ateProbiotic)ids.push('sterile');
    if(won&&g.map==='brain'&&g.barrier>=92)ids.push('precision');
    if(won&&g.coffeeDone>=2)ids.push('coffee');
    if(g.nightStamp)ids.push('night');
    if(g.cutLinks>=5)ids.push('cutter');
    if(g.swept)ids.push('sweep');
    if(won&&g.lowSince>=0&&g.time-g.lowSince>=20)ids.push('icu');
    if(g.mode==='endless'&&g.time>360)ids.push('watch');
    if(g.map==='tumor'&&g.tallies.cancer>=50)ids.push('oncology');
    if(Object.keys(g.super||{}).filter(function(k){return g.super[k];}).length>=2)ids.push('twins');
    if(g.super&&g.super.bloom)ids.push('lotus');
    if(won&&g.guards&&g.guards.length===4)ids.push('escort');
    if(won&&g.stage===16&&g.mode==='campaign')ids.push('finale');
    if(g.mode==='endless'&&g.time>=600)ids.push('deep');
    if(g.sporeBreaker)ids.push('spore_breaker');
    if(g.trueEye&&won)ids.push('true_eye');
    if(g.mode==='endless'&&D.bossKinds.filter(function(k,i){return g.lordMask&(1<<i);}).length>=4)ids.push('abyss_lord');
    return ids;
  }
  function levelUp(g){if(g.event&&g.event.id==='stayup'&&g.time<g.event.until){g.nightLevels=(g.nightLevels||0)+1;if(g.nightLevels>=2)g.nightStamp=true;}}
  window.PatrolRules={patrolCells:patrolCells,collectCells:collectCells,pursuit:pursuit,escort:escort,moveIgE:moveIgE,relicLevel:relicLevel,relicSpeed:relicSpeed,relicMagnet:relicMagnet,relicGroundSpeed:relicGroundSpeed,relicToxinDamage:relicToxinDamage,
    spawnRelicDrop:spawnRelicDrop,collectRelicDrop:collectRelicDrop,replaceRelic:replaceRelic,salvageRelic:salvageRelic,
    relicDropsTick:relicDropsTick,relicDefense:relicDefense,relicAfterHit:relicAfterHit,relicTick:relicTick,prismHit:prismHit,prismTarget:prismTarget,
    netRadius:netRadius,inNet:inNet,armyInterval:armyInterval,onRemoval:onRemoval,bossDefense:bossDefense,levelUp:levelUp,bossAction:bossAction,phaseImpact:phaseImpact,countClear:countClear,waveCleared:waveCleared,config:config,occupancy:occupancy,tally:tally,event:event,clocks:clocks,phages:phages,fibrin:fibrin,
    closeBonus:closeBonus,recover:recover,cargoDuration:cargoDuration,rebuildGrid:rebuildGrid,trackEnemy:trackEnemy,nearby:nearby,armoredCaptain:armoredCaptain,netRoot:netRoot,
    enemyTraits:enemyTraits,alkali:alkali,cargoStep:cargoStep,environmental:environmental,barrier:barrier,heroTick:heroTick,neutroKill:neutroKill,stamps:stamps};
}());

;
(function(){
  'use strict';
  var tau=Math.PI*2, hues={macrophage:'#69efd4',neutrophil:'#f0ead0',nk:'#bbacff',dc:'#ffcba3',baso:'#efadff',eos:'#ff9871',mast:'#ff92b6'};
  function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();}
  function line(c,x,y,u,v,color,width){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  function contour(c,n,r,wiggle){c.beginPath();for(var i=0;i<n;i++){var a=i*tau/n,d=r*(1+wiggle*Math.sin(i*3));if(i)c.lineTo(Math.cos(a)*d,Math.sin(a)*d);else c.moveTo(d,0);}c.closePath();}
  function gel(c,x,y,r,inner,edge){var g=c.createRadialGradient(x-r*.27,y-r*.3,.1,x,y,r);g.addColorStop(0,inner);g.addColorStop(.73,edge);g.addColorStop(1,inner);dot(c,x,y,r,g);}
  function trace(c,path,ink,width){
    c.strokeStyle=ink;c.lineWidth=width;c.stroke(new Path2D(path));
  }
  // Pigment, cortical grain and a narrow refracting rim are baked into each sprite.
  function stainedMembrane(c,outline,depth,light,pigment,shade,seed){
    var body=new Path2D(outline),g=c.createLinearGradient(-1,-depth,2,depth);
    g.addColorStop(0,shade);g.addColorStop(.16,light);g.addColorStop(.42,pigment);
    g.addColorStop(.83,shade);g.addColorStop(1,pigment);
    c.fillStyle=g;c.fill(body);c.strokeStyle=light;c.lineWidth=.48;c.stroke(body);
    c.save();c.clip(body);
    for(var i=0;i<55;i++){
      var x=(noise(seed+i)-.5)*26,y=(noise(seed+i+83)-.5)*depth*2;
      dot(c,x,y,.11+.20*noise(seed+i+187),i%3?'rgba(248,255,234,.48)':'rgba(30,21,53,.44)');
    }
    c.restore();
  }
  function spore(c,x,y,rx,ry,light,amber,dark){
    c.save();c.translate(x,y);c.rotate(-.21);c.scale(rx,ry);
    var coat=c.createRadialGradient(-.32,-.38,.03,0,0,1);
    coat.addColorStop(0,light);coat.addColorStop(.46,amber);coat.addColorStop(.77,dark);coat.addColorStop(1,light);
    dot(c,0,0,1,coat);oval(c,-.28,-.36,.29,.16,-.45,'rgba(255,252,223,.92)');c.restore();
  }
  function salmonella(c){
    // Long, swept peritrichous flagella surround a short amber body.
    trace(c,'M-6 -2 C-9 -4 -6 -8 -10 -10 M-1 -4 C-1 -7 3 -8 2 -11 M5 -4 C8 -6 6 -9 10 -11 M8 -2 C12 -4 11 -7 14 -8 M8 1 C10 4 12 2 13.4 4.6 M3 3 C4 7 8 5 9 9 M-3 4 C-6 6 -1 9 -6 10 M-7 3 C-12 5 -10 8 -14 8','#eeb573',.45);
    stainedMembrane(c,'M-9 0 C-9 -3 -7 -4.5 -3 -4.8 L4 -5 C8 -5 10 -3.5 10 -.4 C10 2.6 8 4 4 4.3 L-3 4.7 C-7 4.8 -9.5 3 -9 0 Z',5,'#ffe2a1','#ef9a39','#94501d',41);
    trace(c,'M-7.4 -.7 Q-6.9 -3.3 -3.3 -3.5 L2 -3.7','#fff0b5',.62);
    trace(c,'M-5.7 1 Q-4.1 -1.9 -2 .1 T1.1 .1 Q2.6 -1.8 5.9 -.7','#91502b',.78);
    dot(c,-4,2.4,.48,'#ffd96f');dot(c,6,-2,.48,'#fff3c7');
  }
  function clostridium(c,boss){
    if(boss){
      trace(c,'M-8 -2 C-11 -4 -12.7 -3 -14.1 -5.7 M-9 .4 C-12 -1 -13.1 1 -15 -.3 M-9 2 C-14 3 -12 6 -15.3 7.5 M-7 3 C-10 6 -9 8 -12 9','#c2cb8b',.54);
      stainedMembrane(c,'M-11 -.9 C-10 -5.6 -5 -7.7 1 -7.2 C6 -7.2 11.5 -5.2 12.1 -1.3 C12.8 3.3 8 6.4 3.3 6.2 C-1.4 6 -3.4 4.8 -7.3 4.7 C-10 4.4 -12 2.4 -11 -.9 Z',7.3,'#e1eaa0','#759e66','#294e4c',307);
      trace(c,'M-9.7 -1.4 C-8.8 -5.1 -4.2 -6.6 -.5 -6 M3 -5.9 Q7.8 -5.5 9.6 -3.8','#fcf5ad',.7);
      trace(c,'M-8.1 3.1 Q-5.2 3.2 -3 3.8 T2.7 4.7 Q7.5 5.1 10.8 1.3','#97cc8e',.53);
      trace(c,'M-4.5 -5.5 Q-2.9 -2.7 -4.1 .6 M2.9 -5.6 Q5.5 -3.1 4.3 .4','#456e59',.68);
      spore(c,-6.6,-.5,2.6,2.25,'#fff6b8','#edc16c','#905723');
      spore(c,-.3,-.1,3.25,2.75,'#fff6b8','#f4c675','#915628');
      spore(c,6.5,-.1,2.9,2.45,'#fff4b5','#eebc66','#8f5126');
    }else{
      stainedMembrane(c,'M-10 -1 C-9.6 -3.8 -7.6 -4.6 -3.4 -4.4 L5.1 -4.9 C9 -5.4 11 -3.4 11 -.2 C11 3.1 8.3 4.4 4.6 4 L-5.6 4.7 C-8.8 4.7 -10.5 2.9 -10 -1 Z',4.7,'#f1c5d9','#ba7499','#704564',103);
      trace(c,'M-8.3 -.8 Q-8 -3 -5.3 -3.2 L-.8 -3.4','#ffe2df',.65);
      trace(c,'M-6 1.1 Q-4.4 -1.3 -3.6 .4 T-.5 .4','#744165',.68);
      spore(c,5.5,-.1,4.3,3.45,'#fff4de','#e2c8ae','#976f77');
    }
  }
  function ecoli(c){
    trace(c,'M-6 -1 C-10 -3 -9 -6 -13 -6 M-9 .7 C-13 1 -11 3 -15 4 M-6.5 3 C-10 5 -8.5 8 -12 8','#88bec9',.39);
    stainedMembrane(c,'M-9 .1 C-8.8 -3.6 -4.8 -4.8 -.8 -5.1 C2 -5.4 8 -6 9.8 -3.6 C12 .1 9.3 3.5 5.5 3.7 C1.4 3.5 -.9 4.9 -4.5 5.5 C-7.8 6 -10.1 3.8 -9 .1 Z',5.6,'#b9f7f1','#4abbd0','#266782',157);
    trace(c,'M-7.5 .1 Q-6.8 -3.4 -1.3 -3.9','#ddffed',.6);
    trace(c,'M-4.9 1.9 Q-3.6 -2.9 .4 -1 Q4 1.2 6.2 -1.7 Q5.2 2.2 2 1 Q-1.4 -1 -4.9 1.9 Z','#b4edb0',.64);
    dot(c,7.8,-2.5,.61,'#d5fbe9');dot(c,-5.6,3.3,.45,'#a0deea');
  }
  function pylori(c){
    trace(c,'M-8.7 3.7 C-12 3.1 -12.3 7.3 -15.1 6 M-8.6 3.6 C-12.4 6.8 -11.7 9 -14.1 9.1 M-8.5 4.1 C-11 7 -9.4 8.7 -11.8 10.5 M-8.1 4 C-9.6 7.6 -7.8 9 -9.5 11.1','#dcb6e5',.44);
    stainedMembrane(c,'M-11.4 3.5 C-10.6 -.5 -8 -4 -4.8 -4.2 C-1.3 -4.5 .5 .2 3 -.5 C5.4 -1.4 4.8 -6.9 7.6 -8 C9.2 -8.8 11.7 -7.6 11.9 -6.1 C12 -4.8 10.7 -4.6 9.3 -4.7 C8.4 -1.1 7.6 3.7 4.1 4.3 C.7 5.2 -1 .9 -3.7 .4 C-6.3 .2 -6.9 4.3 -8.8 5.4 C-10.3 6.3 -11.8 5.3 -11.4 3.5 Z',7.2,'#ead2f2','#b17bd1','#674a9d',202);
    trace(c,'M-9.6 2.8 Q-7.3 -3 -4.2 -2.6 M-1.4 -.4 Q2.5 4.6 5 1 M7.4 -4.4 Q8 -7.6 10 -6.5','#f3dff9',.55);
    trace(c,'M-5 -1.6 Q-1.7 -2.2 .7 .5 M5.4 1.8 Q7 .2 7.2 -2.5','#7854a5',.59);
  }
  var organKinds=['malassezia','moraxella','campy','strepto','salmonella','meningo','clostrid','cmv','acineto','boss_cdiff','boss_crypto','boss_biofilm','boss_chain'];
  function organSpecimen(c,k){
    var i,a,x,y;
    if(k==='malassezia'){
      stainedMembrane(c,'M-11 -1 C-11 -9 -3 -11 3 -7 Q8 -4 6 1 C5 8 -2 11 -8 6 Q-11 4 -11 -1Z',9,'#ffe8b4','#e78b48','#93493f',523);
      spore(c,-3,1,4.8,4.1,'#fff1bd','#f7b877','#9f513c');
      trace(c,'M-9 -2 Q-8 -8 -2 -7 M-7 6 Q-3 8 1 6','#ffdf9a',.68);
      for(i=0;i<9;i++){
        a=i*tau/9;dot(c,-2.5+6*Math.cos(a),6*Math.sin(a),.4+noise(i)*.34,'#ffea9a');
      }
    }else if(k==='moraxella'){
      for(i=0;i<2;i++){
        c.save();if(i)c.rotate(Math.PI);
        stainedMembrane(c,'M.8 -5 Q5 -9 9 -5 C14 1 10 8 5 7 Q1 7 .7 4 Q2 0 .8 -5Z',7,'#d5f9ff','#509af3','#253873',611+i*113);
        trace(c,'M2 -4 Q6 -7 9 -3 M3.2 -2 Q6 1 3.5 4','#b7eaff',.64);
        gel(c,6,.3,2.5,'#bbf7ff','#4655bc');dot(c,6.8,-1,.65,'#e2fcff');
        c.restore();
      }
    }else if(k==='campy'){
      trace(c,'M-10 3 Q-14 5 -14 1 T-17 -2 M10 3 Q14 6 15 2 T17 0','#9af9ce',.45);
      stainedMembrane(c,'M-12 2 Q-8 -10 0 -3 Q8 -10 12 2 C13 5 10 6 8 3 Q5 -2 2 2 Q0 5 -2 2 Q-5 -2 -8 3 C-10 6 -13 5 -12 2Z',6,'#baffd9','#32d7a2','#12625d',719);
      trace(c,'M-10 1 Q-6 -6 0 -.8 Q6 -6 10 1','#dbffe0',.68);
      for(i=-2;i<=2;i++)dot(c,i*4,1.25-3*Math.abs(i%2),.63,'#b4ffd6');
    }else if(k==='strepto'){
      for(i=0;i<5;i++){x=-9+i*4.3;y=Math.sin(i*.95)*2;
        gel(c,x,y,2.8+i*.17,'#ffbf99','#bc5054');dot(c,x-.8,y-.7,.55,'#fff4d5');}
    }else if(k==='salmonella'){
      salmonella(c);
    }else if(k==='meningo'){
      oval(c,0,0,11,8.4,0,'rgba(119,216,240,.26)');c.strokeStyle='#a7e5ed';c.lineWidth=.6;c.stroke();
      [-1,1].forEach(function(side){c.save();c.scale(side,1);
        c.beginPath();c.moveTo(1,-4);c.bezierCurveTo(4,-9,10,-4,9,1);c.bezierCurveTo(8,8,3,7,1,3);c.quadraticCurveTo(4,0,1,-4);
        c.fillStyle='#8b80cb';c.fill();c.strokeStyle='#d5c5ff';c.lineWidth=.8;c.stroke();c.restore();});
    }else if(k==='clostrid'||k==='boss_cdiff'){
      clostridium(c,k==='boss_cdiff');
    }else if(k==='cmv'){
      gel(c,0,0,10.2,'#9494ca','#454575');
      [-1,1].forEach(function(side){var xx=side*4.1;
        oval(c,xx,-.8,3.4,4.6,side*.18,'#d1c8ea');oval(c,xx,-.9,1.9,2.7,side*.18,'#453857');dot(c,xx-.6,-2, .7,'#f6dea3');});
      for(i=0;i<14;i++){a=i*tau/14;dot(c,Math.cos(a)*8.6,Math.sin(a)*8.6,.47,'#cebcea');}
    }else if(k==='acineto'){
      contour(c,6,10.3,0);c.strokeStyle='#aab5e6';c.lineWidth=.95;c.stroke();
      oval(c,0,0,7.7,5.2,-.16,'#7492a4');oval(c,-.8,-1,5.7,3.2,-.2,'#a9c6cb');
      line(c,-4,.4,3,-1.1,'#587785',1.1);
    }else if(k==='boss_chain'){
      gel(c,0,0,8.9,'#ffb589','#a03051');
      for(i=0;i<16;i++){
        a=i*tau/16;x=9.3*Math.cos(a);y=9.3*Math.sin(a);
        gel(c,x,y,2.25,i%4?'#ffe4ba':'#fff6de',i%4?'#d24b62':'#ff9067');
      }
      trace(c,'M-5 2L-5 -3L-2 0L0 -5L2 0L5 -3L5 2Z M-4 4H4','#ffe1a4',1);
    }else if(k==='boss_crypto'){
      gel(c,0,0,11.5,'rgba(172,222,235,.23)','rgba(188,151,223,.46)');
      for(i=0;i<3;i++){c.beginPath();c.ellipse(0,0,10.9-i,10.5-i,.35*i,0,tau);c.strokeStyle=['#cdebe5','#b899c8','#96bbce'][i];c.lineWidth=.38;c.stroke();}
      gel(c,0,0,5,'#c989ba','#713f79');gel(c,3.1,-3.8,2.7,'#cca1cf','#8d558e');
      for(i=0;i<12;i++){a=i*2.4;dot(c,Math.cos(a)*(7+i%3),Math.sin(a)*(7+i%3),.36,'#d4ece9');}
    }else if(k==='boss_biofilm'){
      contour(c,18,10,.105);c.fillStyle='#42756c';c.fill();c.strokeStyle='#a3dfc0';c.lineWidth=.85;c.stroke();
      for(i=0;i<7;i++){a=i*2.4;gel(c,Math.cos(a)*5.9,Math.sin(a)*5.9,2.65,'#b7f4ce','#44887c');}
      for(i=0;i<3;i++){c.save();c.translate(-5+i*4,1-i%2*3);contour(c,6,3.6,0);c.strokeStyle='#9dd9b7';c.lineWidth=.42;c.stroke();c.restore();}
    }
  }
  var microbes=['tb','ecoli','pylori','candida','phage','bifido'].concat(organKinds);
  function special(c,k,r,t,hypha){
    c.save();c.scale(r/12,r/12);c.lineCap='round';
    if(organKinds.indexOf(k)>=0)organSpecimen(c,k);
    else if(k==='ecoli'){ecoli(c);}
    else if(k==='tb'){
      c.beginPath();c.moveTo(-6,2);c.quadraticCurveTo(0,-2,7,-1);c.strokeStyle='#9a3046';c.lineWidth=9;c.stroke();c.strokeStyle='#ff7580';c.lineWidth=6;c.stroke();
      for(var i=0;i<4;i++)line(c,i*3-5,-2,i*3-4,2,'#ffc5a0',1);
    }else if(k==='pylori'){
      pylori(c);
    }else if(k==='candida'){
      if(hypha){for(var m=0;m<3;m++){var a=m*2.02;c.save();c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(6,-5,14,1);c.strokeStyle='#f6b9db';c.lineWidth=3;c.stroke();line(c,7,-2,9,-7,'#efc9e6',1.7);c.restore();}}
      gel(c,0,0,hypha?5:7,'#fce5ec','#c279af');gel(c,6,-5,3,'#ffced9','#a96893');
    }else if(k==='phage'){
      line(c,0,-4,0,6,'#b9ffdb',2.5);
      for(var z=0;z<3;z++){line(c,0,4+z,5+z,4+z,'#65dec4',1.2);line(c,5+z,4+z,10-z,10+z,'#b2fddf',1);line(c,0,4+z,-5-z,4+z,'#65dec4',1.2);line(c,-5-z,4+z,-10+z,10+z,'#b2fddf',1);}
      c.translate(0,-7);contour(c,6,6,0);c.fillStyle='#5dc8bd';c.fill();c.strokeStyle='#d8fff1';c.lineWidth=1;c.stroke();
      for(var f=0;f<6;f++)line(c,0,1,6*Math.cos(f*tau/6),6*Math.sin(f*tau/6),'#b8fff0',.7);
    }else{line(c,-7,4,2,0,'#b6f5a3',4);line(c,2,0,7,-6,'#a6e58e',3);line(c,2,0,9,2,'#d1ffa8',3);}
    c.restore();
  }
  var palettes={
    neutrophil:{edge:'#cffffc',rim:'#5dabb4',inside:'#5c8390',core:'#81acb3',nucleus:'#594c83',speck:'#b7a5d8'},
    nk:{edge:'#f2ddff',rim:'#a190f4',inside:'#433064',core:'#776299',nucleus:'#383060',speck:'#9e8bdf'},
    eos:{edge:'#ffe6c0',rim:'#ff8958',inside:'#b4523b',core:'#ffa678',nucleus:'#562d63',speck:'#ff9772'},
    mast:{edge:'#ffe0e7',rim:'#eb65a4',inside:'#893968',core:'#e482b8',nucleus:'#572660',speck:'#ffaed0'},
    baso:{edge:'#ffe5ff',rim:'#ce8df5',inside:'#5e347b',core:'#ab7cc6',nucleus:'#452260',speck:'#f8b2ff'},
    dc:{edge:'#ffdfa4',rim:'#f1a665',inside:'#6b4945',core:'#b37b5c',nucleus:'#504256',speck:'#b3a0b7'}
  };
  var atlases=Object.create(null);
  function noise(i){var x=Math.sin(i*72.413+3.71)*76199;return x-Math.floor(x);}
  function oval(c,x,y,rx,ry,rot,color){
    c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);c.fillStyle=color;c.fill();
  }
  // Each atlas contains separate cytoplasm and chromatin panels. Their motion is independent.
  function atlas(k){
    if(atlases[k])return atlases[k];
    var p=palettes[k],cv=document.createElement('canvas');cv.width=440;cv.height=220;
    var c=cv.getContext('2d'),i,x,y,a,d;
    c.save();c.translate(110,110);
    var field=c.createRadialGradient(-40,-39,4,0,0,117);
    field.addColorStop(0,p.core);field.addColorStop(.68,p.inside);field.addColorStop(.90,p.rim);field.addColorStop(1,p.edge);
    c.fillStyle=field;c.fillRect(-110,-110,220,220);
    for(i=0;i<4200;i++){
      x=noise(i+517)*220-110;y=noise(i+4859)*220-110;
      c.fillStyle=i%2?'rgba(255,245,221,.12)':'rgba(21,19,44,.17)';
      c.fillRect(x,y,1+noise(i+217)*1.2,.7+noise(i+71)*.9);
    }
    for(i=0;i<58;i++){
      a=noise(i+76)*tau;d=45+noise(i+91)*53;
      c.beginPath();c.ellipse(0,0,d,d*(.70+.2*noise(i)),a,a,a+.3+noise(i+108));c.lineWidth=.55;
      c.strokeStyle=i%3?'rgba(255,238,215,.16)':'rgba(35,32,61,.3)';c.stroke();
    }
    var count=k==='neutrophil'?180:k==='nk'?45:110;
    for(i=0;i<count;i++){
      a=k==='nk'?(noise(i+51)-.5)*2.9:noise(i+17)*tau;
      d=k==='nk'?(22+Math.sqrt(noise(i+200))*64):Math.sqrt(noise(i+1124))*95;
      x=Math.cos(a)*d;y=Math.sin(a)*d;
      var s=(k==='nk'?1.7:.85)+noise(i+400)*(k==='nk'?3:2.7);
      var inner=k==='nk'?(i%3?'#ffc5df':'#ffe7b0'):k==='neutrophil'?(i%3?'#e3b8d6':'#ffe2a6'):'#efd29b';
      var outer=k==='nk'?'#a84284':k==='neutrophil'?'#89758e':'#976459';
      oval(c,x,y,s*1.35,s*1.05,a,'rgba(33,29,53,.46)');oval(c,x-.4,y-.4,s,s*.72,a,outer);dot(c,x-.4*s,y-.38*s,s*.4,inner);
    }
    c.restore();c.save();c.translate(330,110);
    var stain=c.createRadialGradient(-32,-38,4,0,0,99);
    stain.addColorStop(0,p.speck);stain.addColorStop(.27,p.nucleus);stain.addColorStop(.76,'#352c55');stain.addColorStop(.94,p.nucleus);stain.addColorStop(1,p.speck);
    c.beginPath();c.arc(0,0,97,0,tau);c.fillStyle=stain;c.fill();c.clip();
    for(i=0;i<1250;i++){
      x=noise(i+182)*200-100;y=noise(i+2312)*200-100;c.globalAlpha=.18+noise(i+321)*.42;
      oval(c,x,y,.8+noise(i+211)*4,.55+noise(i+187)*2.5,noise(i)*tau,i%3?p.speck:'#222343');
    }
    c.restore();atlases[k]=cv;return cv;
  }
  function perimeter(c,points){
    var n=points.length,last=points[n-1],first=points[0];
    c.beginPath();c.moveTo((last[0]+first[0])/2,(last[1]+first[1])/2);
    for(var i=0;i<n;i++){var a=points[i],b=points[(i+1)%n];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);}
    c.closePath();
  }
  function kernel(c,cv,x,y,rx,ry,angle){
    c.save();c.translate(x,y);c.rotate(angle);c.drawImage(cv,220,0,220,220,-rx,-ry,2*rx,2*ry);c.restore();
  }
  function nearestAngle(list,p,reach){
    var result=null,best=Infinity,limit=reach*reach;
    for(var i=0;i<list.length;i++){
      var o=list[i],dx=o.x-p.x,dy=o.y-p.y,d=dx*dx+dy*dy;
      if(o.dead||d>limit)continue;
      if(d<best){best=d;result=Math.atan2(dy,dx);}
    }
    return result;
  }
  function hero(c,k,x,y,r,t,g){
    if(k==='monocyte'){
      c.save();c.translate(x,y);c.scale(r/10,r/10);c.rotate(.25*Math.sin(t*2));
      gel(c,0,0,10,'#ffffff','#94daee');
      trace(c,'M4 -4C-5 -10 -10 4 -1 5Q4 6 4 3','#475e9a',4.3);
      dot(c,3,-1,1,'#63adc2');dot(c,6,1,.65,'#63adc2');dot(c,-4,-6,1.1,'#fff');
      c.restore();return;
    }
    if(!palettes[k]||r<7){
      gel(c,x,y,r,hues[k]||'#b6f2d9',k==='nk'?'#665399':'#488888');
      dot(c,x-r*.2,y-r*.1,r*.36,k==='nk'?'#634891':'#557295');return;
    }
    var p=palettes[k],cv=atlas(k),dc=k==='dc',nk=k==='nk',n=dc?32:24;
    var lagX=g?g.p.nucleusX||0:Math.cos(t*.7)*.04,lagY=g?g.p.nucleusY||0:Math.sin(t*.8)*.035;
    var points=[],tips=[],rotation=dc?.08*Math.sin(t*.6):nk?-.26:0;
    var target=null,charge=0,recoil=0;
    if(nk&&g){
      var lock=g.laserTarget;
      rotation=lock&&!lock.dead?Math.atan2(lock.y-g.p.y,lock.x-g.p.x):(g.laserAngle==null?g.p.angle:g.laserAngle);
      charge=1-Math.min(1,g.laserIn/.6);
      var firing=g.rays[g.rays.length-1];
      if(firing&&firing.kind!=='dash'&&firing.until>t){
        rotation=window.ActiveSkills.aimRay(g,firing).angle;recoil=Math.max(0,1-(t-firing.born)/.2);charge=0;
      }
    }else if(nk){charge=.5+.35*Math.sin(t*1.7);}
    if(dc&&g)target=nearestAngle(g.orbs,g.p,150);
    c.save();c.translate(x,y);c.rotate(rotation);c.scale(r*(1-.12*recoil),r*(1+.055*recoil));
    for(var i=0;i<n;i++){
      var a=i*tau/n,rad=1+.032*Math.sin(a*5+t*1.8)+.024*Math.cos(a*7-t*.8);
      if(dc){
        a+=.07*Math.sin(t*.75+i)+.04*Math.sin(i*3.7);
        var reach=target===null?0:.40*Math.pow(Math.max(0,Math.cos(a+rotation-target)),10);
        rad=i%4===0?1.63+.25*Math.sin(i*5+t*.69)+reach:i%4===1?.65:i%4===2?.60:.72;
      }else if(nk)rad+=.07*Math.cos(a)+.017*Math.sin(9*a+t*5);
      var xx=Math.cos(a)*rad,yy=Math.sin(a)*rad*(dc?.93:.92);
      points.push([xx,yy]);if(dc&&i%4===0)tips.push([xx,yy,a]);
    }
    // Bifurcated dendrites taper from the undulating cell cortex into receptor-bearing tips.
    if(dc)tips.forEach(function(v,j){
      var xx=v[0],yy=v[1],side=j%2?1:-1,ux=Math.cos(v[2]+side*.7),uy=Math.sin(v[2]+side*.7);
      var sx=xx*.75,sy=yy*.75,tx=sx+ux*.42,ty=sy+uy*.42;
      c.beginPath();c.moveTo(xx*.62,yy*.62);c.quadraticCurveTo(sx+.035,sy-.04,tx,ty);c.quadraticCurveTo(sx,sy+.04,xx*.62,yy*.62);
      c.fillStyle='#b77d60';c.fill();c.lineWidth=.014;c.strokeStyle=p.edge;c.stroke();
      dot(c,tx,ty,.027+.01*Math.sin(t*2+j),'#ffecaa');
      line(c,xx*.75,yy*.75,xx*.93,yy*.93,'#ffdd9b',.025);dot(c,xx*.93,yy*.93,.036,'#ffecb4');
    });
    perimeter(c,points);c.fillStyle=p.core;c.fill();c.shadowColor=p.rim;c.shadowBlur=r>24?8:2;
    c.strokeStyle=p.edge;c.lineWidth=.037;c.stroke();c.shadowBlur=0;c.save();c.clip();
    var width=dc?3.6:2.16;
    c.drawImage(cv,0,0,220,220,-width/2,-width/2,width,width);
    if(dc)tips.forEach(function(v,j){
      c.beginPath();c.moveTo(v[0]*.29,v[1]*.29);
      c.quadraticCurveTo(v[0]*.49+.055*Math.sin(j+t*.4),v[1]*.48,v[0]*.82,v[1]*.82);
      c.strokeStyle='rgba(255,226,177,.43)';c.lineWidth=.014;c.stroke();
    });
    if(k==='neutrophil'){
      var lobes=[[-.34,-.13,.36,.29,.65],[.03,.22,.31,.27,-.4],[.35,-.14,.33,.27,-.9]];
      c.save();c.translate(lagX,lagY);
      var primed=g?g.netEnergy>=70:(1+Math.sin(t*.8))/2>.8;
      c.beginPath();c.moveTo(-.35,-.15);c.bezierCurveTo(-.17,.38,.05,.38,.35,-.12);
      c.strokeStyle=primed?'#ffe2eb':'#ba9bbc';c.lineWidth=.06;c.stroke();
      lobes.forEach(function(v,j){kernel(c,cv,v[0]+lagX*j*.22,v[1]+Math.sin(t*1.4+j)*.018+lagY*j*.18,v[2],v[3],v[4]);});c.restore();
    }else if(k==='eos'||k==='mast'){
      for(i=0;i<55;i++){
        a=i*2.4+t*.045;var radius=.87*Math.sqrt((i+.5)/55);
        xx=Math.cos(a)*radius;yy=Math.sin(a)*radius;
        dot(c,xx,yy,.068+.024*noise(i),k==='mast'?'#9d225c':i%3?'#e94522':'#ff8c35');
        dot(c,xx-.018,yy-.022,.031,k==='mast'?'#ffc6e3':'#ffe3a2');
      }
      if(k==='mast')kernel(c,cv,.03,.04,.38,.41,.5);
      else{
        line(c,-.24,.06,.24,-.04,p.nucleus,.10);
        kernel(c,cv,-.34+lagX,-.04,.27,.44,-.34);kernel(c,cv,.34+lagX,.04,.27,.44,-.34);
      }
    }else if(k==='baso'){
      kernel(c,cv,-.27,-.08,.36,.55,-.48);kernel(c,cv,.28,.08,.38,.51,-.48);
      for(i=0;i<56;i++){
        a=i*2.4+t*.06;var d=.84*Math.sqrt((i+.5)/56);
        dot(c,Math.cos(a)*d,Math.sin(a)*d,.052+.025*noise(i),i%3?'#522579':'#e193ff');
      }
    }else if(nk){
      kernel(c,cv,-.22+lagX,-.05+lagY,.65,.76,-.38);
      if(!recoil){c.save();c.globalAlpha=.36+charge*.62;
        for(i=0;i<7;i++){
          a=(i-3)*.35;var gather=charge*charge;
          xx=.17+.31*Math.cos(a*2+i*1.8);yy=.55*Math.sin(a*1.8+.05*Math.sin(t*3+i));
          dot(c,xx+(.86-xx)*gather,yy*(1-gather)+.13*Math.sin(a)*gather,.031+.012*charge,'#ffe6b8');
        }c.restore();}
    }else kernel(c,cv,-.06+lagX,-.01+lagY,.42,.51,.53);
    c.restore();
    for(i=0;i<5;i++){c.save();var m=.97-.017*i;c.scale(m,m);perimeter(c,points);c.lineWidth=i===0?.018:.006;c.strokeStyle=i%2?'rgba(47,57,78,.30)':'rgba(255,245,228,.38)';c.stroke();c.restore();}
    if(nk&&recoil){
      c.globalAlpha=recoil*.85;c.beginPath();c.ellipse(0,0,1.05,1,0,-.36-(1-recoil)*2.8,.36+(1-recoil)*2.8);
      c.strokeStyle='#dcfff4';c.lineWidth=.065*recoil+.01;c.stroke();c.globalAlpha=1;
    }
    if(nk&&g&&g.beams>0){
      c.save();c.rotate(t*2);c.setLineDash([.27,.21]);c.beginPath();c.arc(0,0,1.19+.04*Math.sin(t*13),0,tau);
      c.strokeStyle='#cea3ff';c.lineWidth=.075;c.stroke();c.restore();
    }
    c.restore();
  }
  function organ(c,g,h){
    var w=360,t=g.time; c.save();
    var tint={tumor:'rgba(196,38,105,.29)',skin:'rgba(204,85,82,.19)',lung:'rgba(117,208,237,.18)',gut:'rgba(183,105,64,.24)',brain:'rgba(89,71,220,.25)'};
    var fade=c.createLinearGradient(0,0,w,h);fade.addColorStop(0,tint[g.map]);fade.addColorStop(.5,'rgba(28,40,63,.04)');fade.addColorStop(1,tint[g.map]);c.fillStyle=fade;c.fillRect(0,0,w,h);
    if(g.map==='skin'){
      for(var j=0;j<6;j++){c.save();c.translate((42+j*97+t*(1+j%2))%(w+76)-38,(.12+j*.155)*h);c.rotate(-.42+j);c.scale(1,.62);
        var disk=c.createRadialGradient(-3,-2,1,0,0,20);disk.addColorStop(0,'rgba(108,48,72,.07)');disk.addColorStop(.68,'rgba(249,118,123,.18)');disk.addColorStop(1,'rgba(230,92,109,0)');dot(c,0,0,20,disk);c.restore();}
      g.fibrinNets.forEach(function(s){for(var j=-1;j<=1;j++)line(c,s.x,s.y+j*3,s.xx,s.yy-j*3,'rgba(255,207,110,.65)',1);});
    }else if(g.map==='lung'){
      for(var i=0;i<13;i++){var r=(4+i%4*3)*(1+.13*Math.sin(t*1.8+i));c.beginPath();c.arc((i*71)%w,(i*97)%h,r,0,tau);c.strokeStyle='rgba(155,232,255,.29)';c.lineWidth=1;c.stroke();}
      for(i=0;i<34;i++){var x=i*11;line(c,x,h,x+Math.sin(t*3+i*.42)*8,h-15-8*Math.cos(i),'#739ca9',1.5);}
      if(g.windUntil>t)for(i=0;i<6;i++){var xx=((t*g.windDir*55+i*83)%450+450)%450-45;line(c,xx,h*(i+.6)/6,xx-35*g.windDir,h*(i+.6)/6+3,'rgba(178,235,255,.45)',1.4);}
    }else if(g.map==='tumor'){
      for(i=0;i<2;i++){
        c.save();if(i){c.translate(w,h);c.rotate(Math.PI);}
        c.beginPath();c.moveTo(0,0);c.bezierCurveTo(98,h*.23,-25,h*.52,56,h);
        c.strokeStyle='rgba(233,83,117,.2)';c.lineWidth=8;c.stroke();
        for(j=0;j<Math.ceil(h/18);j++){
          c.save();c.translate(10+28*Math.sin(j*.49)+12*Math.cos(j*5),j*19);
          contour(c,8,16+3*Math.sin(t*.8+j),.18);c.fillStyle='rgba(225,69,117,.12)';c.fill();
          c.lineWidth=1;c.strokeStyle='rgba(255,120,134,.2)';c.stroke();dot(c,1,1,7,'rgba(94,20,80,.34)');c.restore();
        }
        c.restore();
      }
    }else if(g.map==='gut'){
      for(i=0;i<17;i++){x=i*23;c.beginPath();c.moveTo(x-10,h);c.bezierCurveTo(x-14,h-80-i%3*15,x+10,h-91+i%4*12,x+12,h);c.fillStyle=i%2?'rgba(188,124,83,.34)':'rgba(136,85,151,.43)';c.fill();}
    }else{
      for(i=0;i<Math.ceil(h/22);i++){[2,w-2].forEach(function(x){c.save();c.translate(x,i*24);contour(c,6,15,0);c.strokeStyle='rgba(135,157,253,.43)';c.stroke();c.restore();});}
    }
    if(g.event){c.save();c.scale(w,h);var wash=c.createRadialGradient(.5,.5,.21,.5,.5,.75);
      wash.addColorStop(0,'rgba(25,22,47,0)');wash.addColorStop(1,g.event.id==='coffee'?'#ffac73':'#9460bd');
      c.globalAlpha=.33+.09*Math.sin(t*2);c.fillStyle=wash;c.fillRect(0,0,1,1);c.restore();c.globalAlpha=.36;
      if(g.event.id==='stayup')for(i=0;i<20;i++)dot(c,(i*71+t*3)%w,(i*137)%h,1.1,'#ecc7ff');}
    c.restore();
    if(g.beamAt!=null&&t-g.beamAt<1.2){var x=(t-g.beamAt)/1.2*(w+80)-40,glo=c.createLinearGradient(x-35,0,x+35,0);glo.addColorStop(0,'rgba(132,255,229,0)');glo.addColorStop(.58,'rgba(193,255,242,.65)');glo.addColorStop(1,'rgba(132,255,229,0)');c.fillStyle=glo;c.fillRect(x-35,0,70,h);}
  }
  function eosinNet(c,g){
    var life=g.eetUntil-g.time;
    c.save();c.translate(g.eetX,g.eetY);
    c.globalAlpha=Math.min(1,life*3);
    dot(c,0,0,94,'rgba(255,123,74,.09)');
    c.beginPath();c.arc(0,0,94,0,tau);c.clip();
    for(var j=0;j<3;j++){
      c.rotate(tau/3);
      for(var i=-3;i<=3;i++){
        var y=i*25,wave=8*Math.sin(g.time*2+i*2+j);
        c.beginPath();c.moveTo(-96,y);
        c.bezierCurveTo(-46,y-21+wave,38,y+21+wave,96,y);
        c.strokeStyle=j===0?'rgba(255,231,176,.50)':'rgba(255,151,107,.38)';c.lineWidth=1.15;c.stroke();
        dot(c,0,y+.75*wave,1.6,'#ffb280');
      }
    }
    c.strokeStyle='#ffb892';c.lineWidth=2;c.beginPath();c.arc(0,0,93,-tau/4,tau*(life/4-.25));c.stroke();
    c.restore();
  }
  function extras(c,g,h){
    if(g.eetUntil>g.time)eosinNet(c,g);
    var guard=window.PatrolRules.escort(g);
    if(guard){
      hero(c,guard.kind,guard.x,guard.y,10,g.time);
      if(guard.kind==='baso'&&g.guardUntil>g.time){
        c.beginPath();c.arc(guard.x,guard.y,12,-tau/4,tau*(.75-(g.guardUntil-g.time)/window.ImmuneData.actives.histamine.guardCd));
        c.strokeStyle='#ffdda9';c.lineWidth=1.5;c.stroke();
      }
    }
    function white(v){
      hero(c,'monocyte',v.x,v.y,v===g.scout?11:9,g.time);
      if(v.ready>g.time){
        c.beginPath();c.arc(v.x,v.y,13,-tau/4,tau*(.75-(v.ready-g.time)/(v===g.scout?6:8)));
        c.strokeStyle='#a9f8ff';c.lineWidth=1.2;c.stroke();
      }
    }
    (g.guards||[]).forEach(white);if(g.scout)white(g.scout);
    (g.cellDrops||[]).forEach(function(v){
      c.save();c.translate(v.x,v.y+Math.sin(g.time*4)*2);
      if(v.until-g.time<4)c.globalAlpha=.6+.4*Math.sin(g.time*9);
      contour(c,4,9,0);c.fillStyle='#3099b6';c.fill();c.strokeStyle='#e5ffff';c.lineWidth=1.5;c.stroke();
      line(c,-3,0,3,0,'#fff',2);line(c,0,-3,0,3,'#fff',2);c.restore();
    });
    g.phages.forEach(function(f){c.save();c.translate(f.x,f.y);special(c,'phage',11,g.time);c.restore();});
    g.bifidos.forEach(function(b){c.save();c.translate(b.x,b.y);special(c,'bifido',10,g.time);c.restore();});
    g.hearts.forEach(function(v){gel(c,v.x,v.y,5,'#f1ffd6','#69c677');});
    g.army.forEach(function(f){if(g.heroId==='dc'&&Math.hypot(f.x-g.p.x,f.y-g.p.y)<120)line(c,g.p.x,g.p.y,f.x,f.y,'rgba(255,210,143,.36)',.8);gel(c,f.x,f.y,7,f.kind==='ctl'?'#b1ddff':'#ffeab1',f.kind==='ctl'?'#405197':'#a45e23');
      c.save();c.font='bold 9px sans-serif';c.textAlign='center';c.fillStyle='#142038';c.fillText(f.kind==='ctl'?'T':'B',f.x,f.y+3);c.restore();});
    g.rays.forEach(function(r){if(r.kind==='dash'){c.save();c.globalAlpha=Math.max(0,(r.until-g.time)/.22);
      line(c,r.x,r.y,r.xx,r.yy,'#73d7bb',4);line(c,r.x,r.y,r.xx,r.yy,'#dafff0',1);c.restore();}});
    if(g.netUntil>g.time){
      var nx=g.netX!=null?g.netX:g.p.x,ny=g.netY!=null?g.netY:g.p.y,nr=window.PatrolRules.netRadius||120;
      c.save();c.translate(nx,ny);
      c.fillStyle='rgba(176,244,242,.06)';c.beginPath();c.arc(0,0,nr,0,tau);c.fill();
      c.strokeStyle='rgba(210,247,248,.34)';c.lineWidth=1;
      for(var i=0;i<10;i++){var a=i*tau/10;line(c,0,0,Math.cos(a)*nr,Math.sin(a)*nr,'rgba(213,247,245,.26)',1);}
      for(var rad=30;rad<nr;rad+=30){contour(c,10,rad,.05);c.stroke();}
      c.setLineDash([6,4]);c.strokeStyle='rgba(220,255,248,.68)';c.lineWidth=1.5;c.beginPath();c.arc(0,0,nr,0,tau);c.stroke();
      c.restore();
    }
  }
  function beams(c,g){
    g.rays.forEach(function(r){
      if(r.kind==='dash')return;
      var q=Math.max(0,Math.min(1,(g.time-r.born)/(r.until-r.born))),power=q<.16?.45+q*3.4:Math.pow((1-q)/.84,1.3);
      if(power<=0)return;
      var aim=window.ActiveSkills.aimRay(g,r),salvo=r.kind==='salvo',critical=r.kind==='nk_crit'||r.kind==='synapse';
      var hue=salvo?'#b7a2ff':critical?'#82ffe2':'#ab8cf6',core=critical?'#e4fff4':'#fff3ff';
      c.save();c.translate(aim.x,aim.y);c.rotate(aim.angle);c.lineCap='round';
      var length=aim.length,width=(salvo?8:critical?6.5:5)*power;
      var glow=c.createLinearGradient(0,0,Math.max(1,length),0);
      glow.addColorStop(0,hue);glow.addColorStop(.54,critical?'#63baaf':'#8772bc');glow.addColorStop(1,hue);
      c.globalAlpha=.36*power;c.fillStyle=glow;c.beginPath();c.moveTo(0,-1.5);
      c.bezierCurveTo(length*.12,-width*1.5,length*.63,-width*.7,length,-1);
      c.lineTo(length,1);c.bezierCurveTo(length*.63,width*.7,length*.12,width*1.5,0,1.5);c.closePath();c.fill();
      c.globalAlpha=.82*power;
      var wave=Math.min(salvo?6:4.5,length*.09)*power;
      for(var strand=-1;strand<=1;strand+=2){
        c.beginPath();c.moveTo(0,0);
        for(var i=1;i<=24;i++){var f=i/24;c.lineTo(length*f,strand*wave*Math.sin(f*3*tau-q*8)*Math.sin(f*Math.PI));}
        c.strokeStyle=strand<0?hue:'#f5cafc';c.lineWidth=salvo?1.5:1;c.stroke();
      }
      c.globalAlpha=power;line(c,0,0,length,0,core,(salvo?2.8:1.35)*power);
      for(var packet=(q*123)%55;packet<length;packet+=55){
        f=packet/(length||1);var py=wave*Math.sin(f*3*tau-q*8)*Math.sin(f*Math.PI);
        oval(c,packet,py,(salvo?4.6:3.3)*power,1.45*power,0,critical?'#ffe1a2':core);
      }
      c.beginPath();c.arc(-4,0,5,-1.08,1.08);c.strokeStyle=core;c.lineWidth=1.7;c.stroke();
      dot(c,0,0,2.7*power,core);c.restore();
      if(!aim.impact)return;
      c.save();c.translate(aim.impactX,aim.impactY);c.rotate(aim.angle);c.globalAlpha=power;
      for(var j=0;j<2;j++){
        c.beginPath();c.ellipse(0,0,1+q*(j?5:3),2+q*(j?11:6),0,0,tau);c.strokeStyle=j?hue:core;c.lineWidth=1.3;c.stroke();
      }
      for(j=0;j<5;j++){
        var a=(j-2)*.98,travel=4+q*(13+j%2*6);
        line(c,(travel-2.7)*Math.cos(a),(travel-2.7)*Math.sin(a),travel*Math.cos(a),travel*Math.sin(a),core,1.25*power);
      }
      if(r.finisher){var span=5+q*18;line(c,-span,0,span,0,'#ffe5ab',1.8);line(c,0,-span,0,span,'#ffe5ab',1.8);}
      c.restore();
    });
  }
  function status(c,e){
    if(e.resistant){c.save();c.setLineDash([3,2]);c.strokeStyle='#d79bff';c.lineWidth=1.7;c.beginPath();c.arc(e.x,e.y,e.r+3,0,tau);c.stroke();c.restore();}
    if(e.partner&&!e.partner.dead){line(c,e.x,e.y,e.partner.x,e.partner.y,'rgba(129,245,165,.48)',2);var q=Math.min(1,e.linkTime/2.5);line(c,e.x,e.y,e.x+(e.partner.x-e.x)*q,e.y+(e.partner.y-e.y)*q,'#d2ffa4',2);}
  }
  function charge(cv,fraction,col,marks){
    var w=118,h=13,d=Math.min(window.devicePixelRatio||1,2);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';}
    var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
    for(var i=0;i<marks;i++){var span=w/marks;line(c,i*span+2,7,(i+1)*span-2,7,i<Math.ceil(marks*fraction)?col:'#496578',4);}
  }
  function relicRing(c,r,ink,width){
    c.beginPath();c.arc(0,0,r,0,tau);c.strokeStyle=ink;c.lineWidth=width;c.stroke();
  }
  function relicGem(c,id,r,t){
    var relic=window.ImmuneData.relics[id];
    c.save();c.scale(r,r);
    var fill=c.createLinearGradient(-.7,-1,.8,1);
    fill.addColorStop(0,relic.color);fill.addColorStop(.32,'#20374d');fill.addColorStop(1,'#13192c');
    c.rotate(Math.PI/8);contour(c,8,1,0);c.fillStyle=fill;c.fill();
    c.strokeStyle=relic.accent;c.lineWidth=.055;c.stroke();c.rotate(-Math.PI/8);
    c.shadowColor=relic.color;c.shadowBlur=r*.35;
    if(id==='plasmid_crown'){
      c.beginPath();c.ellipse(0,0,.54,.25,t*.8,tau*.12,tau*1.02);
      c.lineWidth=.11;c.strokeStyle=relic.color;c.stroke();
      dot(c,.5*Math.cos(t*.8),.5*Math.sin(t*.8),.13,relic.accent);
    }else if(id==='spore_carapace'){
      oval(c,0,0,.46,.25,-.58,relic.color);oval(c,-.08,-.05,.23,.09,-.58,relic.accent);
    }else if(id==='chain_beads'){
      for(var j=-1;j<=1;j++)gel(c,j*.38,-j*.25,.21,relic.accent,relic.color);
    }else if(id==='capsule_prism'){
      c.rotate(Math.PI/2);contour(c,3,.57,0);c.strokeStyle=relic.color;c.lineWidth=.07;c.stroke();
      dot(c,0,0,.14,relic.accent);
    }else{
      for(var i=0;i<3;i++){
        c.save();c.rotate(i*tau/3+t*.28);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.28,-.26,.52,0);
        c.strokeStyle=relic.color;c.lineWidth=.09;c.stroke();dot(c,.52,0,.1,relic.accent);c.restore();
      }
    }
    c.restore();
  }
  function relicWearables(c,x,y,r,t,relics,state){
    (relics||[]).forEach(function(row,index){
      var relic=row&&window.ImmuneData.relics[row.id];
      if(!relic)return;
      var ready=!state||!(state[row.id]>t),reach=1.16+index*.15;
      c.save();c.translate(x,y);c.scale(r,r);
      if(row.id==='plasmid_crown'){
        c.globalAlpha=ready?.2+.12*Math.sin(t*4):.06;
        relicRing(c,reach+.08,relic.accent,.09);
        c.globalAlpha=.85;relicRing(c,reach,relic.color,.026);
        for(var i=0;i<6;i++){
          var a=t*.9+i*tau/6,xx=Math.cos(a)*reach,yy=Math.sin(a)*reach;
          dot(c,xx,yy,.07,i%2?relic.color:relic.accent);dot(c,xx-.02,yy-.023,.023,'#fff6ec');
        }
      }else if(row.id==='spore_carapace'){
        c.globalAlpha=ready?.97:.43;
        for(var j=0;j<3;j++){
          var q=-t*.75+j*tau/3;
          c.save();c.rotate(q);c.translate(reach,0);c.rotate(Math.PI/2);
          oval(c,0,0,.20,.105,0,'#875b33');oval(c,0,-.025,.17,.076,0,relic.color);
          oval(c,-.047,-.045,.073,.032,0,relic.accent);c.restore();
        }
      }else if(row.id==='chain_beads'){
        c.globalAlpha=ready?1:.65;
        for(var bead=0;bead<5;bead++){
          var turn=t*1.3-bead*.19;
          gel(c,Math.cos(turn)*reach,Math.sin(turn)*reach,.15-bead*.014,relic.accent,'#dc4f60');
        }
      }else if(row.id==='capsule_prism'){
        c.rotate(-t*.43);contour(c,7,reach+.08,0);
        c.globalAlpha=ready?.8:.35;
        var iridescence=c.createLinearGradient(-1.2,1.2,1.2,-1.2);
        iridescence.addColorStop(0,relic.color);iridescence.addColorStop(.5,'#a49fed');iridescence.addColorStop(1,relic.accent);
        c.strokeStyle=iridescence;c.lineWidth=.042;c.stroke();
        c.translate(reach+.08,0);contour(c,4,.109,0);c.fillStyle=relic.accent;c.fill();
      }else{
        for(var k=0;k<4;k++){
          var wave=Math.sin(t*3+k*1.6)*.19;
          c.save();c.rotate(k*tau/4+.48+t*.22);
          c.beginPath();c.moveTo(1,0);c.bezierCurveTo(1.09,wave*.4,reach+.15,wave-.19,reach+.25,wave);
          c.lineWidth=.058;c.lineCap='round';c.strokeStyle=relic.color;c.globalAlpha=.86;c.stroke();
          dot(c,reach+.25,wave,.088,'#327c68');dot(c,reach+.239,wave-.02,.056,relic.accent);c.restore();
        }
      }
      c.restore();
    });
  }
  function relicDrop(c,drop,t){
    var relic=window.ImmuneData.relics[drop.id];
    if(!relic)return;
    var glow=.5+.5*Math.sin(t*4.5),lift=16+Math.sin(t*3.2)*3;
    c.save();c.translate(drop.x,drop.y);c.globalAlpha=Math.min(1,drop.life/2);
    var alpha=c.globalAlpha;
    var beam=c.createLinearGradient(0,-48,0,5);
    beam.addColorStop(0,'rgba(255,226,136,0)');beam.addColorStop(1,'rgba(255,226,136,.42)');
    c.beginPath();c.moveTo(-5,-50);c.lineTo(5,-50);c.lineTo(13,2);c.lineTo(-13,2);c.closePath();
    c.fillStyle=beam;c.fill();
    c.beginPath();c.ellipse(0,0,17+glow*5,7+glow*2,0,0,tau);
    c.globalAlpha=alpha*(.5+glow*.46);c.strokeStyle=relic.accent;c.lineWidth=1.35;c.stroke();
    c.globalAlpha=alpha;c.translate(0,-lift);relicGem(c,drop.id,13,t);c.restore();
  }
  function relicIcon(cv,id,size,t){
    var d=Math.min(window.devicePixelRatio||1,2),side=Math.ceil(size*d);
    if(cv.width!==side||cv.height!==side){cv.width=side;cv.height=side;}
    var c=cv.getContext('2d');
    c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,size,size);
    c.save();c.translate(size/2,size/2);relicGem(c,id,size*.43,t);c.restore();
  }
  function relicBadge(c,x,y,id,level,cooldown){
    c.save();c.translate(x,y);
    c.beginPath();c.moveTo(-10,-9);c.lineTo(0,-12);c.lineTo(10,-9);c.lineTo(8,4);
    c.quadraticCurveTo(6,8,0,10);c.quadraticCurveTo(-6,8,-8,4);c.closePath();
    c.fillStyle='#17293b';c.fill();c.strokeStyle=cooldown?'#91795b':'#ffe082';c.lineWidth=1;c.stroke();
    c.save();c.translate(0,-2);relicGem(c,id,6,0);c.restore();
    if(cooldown){
      c.beginPath();c.arc(0,-2,7,-Math.PI/2,-Math.PI/2+tau*(1-cooldown));
      c.strokeStyle='#ffe3a8';c.lineWidth=.85;c.stroke();
    }
    for(var i=0;i<level;i++)dot(c,(i-(level-1)/2)*4,6,1.12,'#ffdb79');
    c.restore();
  }
  window.PatrolArt={relicWearables:relicWearables,relicDrop:relicDrop,relicIcon:relicIcon,relicBadge:relicBadge,hero:hero,special:special,microbes:microbes,organ:organ,extras:extras,beams:beams,status:status,charge:charge};
}());

;
(function () {
  'use strict';
  var Art=window.PatrolArt,Q=window.PatrolRules,D = window.ImmuneData, TAU = Math.PI * 2, W = 360;
  var reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  function drawRoundRect(c,x,y,w,h,r) {
    c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
  }
  function dot(c,x,y,r,fill) {
    c.fillStyle=fill; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill();
  }
  function ring(c,x,y,r,col,width,start,end) {
    c.strokeStyle=col; c.lineWidth=width; c.beginPath(); c.arc(x,y,r,start || 0,end == null ? TAU : end); c.stroke();
  }
  function line(c,x,y,xx,yy,col,width) {
    c.strokeStyle=col; c.lineWidth=width; c.beginPath(); c.moveTo(x,y); c.lineTo(xx,yy); c.stroke();
  }
  function glow(c,x,y,r,colors) {
    var g=c.createRadialGradient(x-r*.17,y-r*.22,r*.01,x,y,r);
    colors.forEach(function(color,i){g.addColorStop(i/(colors.length-1),color);}); return g;
  }
  function grain(i) { var v=Math.sin(i*123.43+34.51)*13487.71; return v-Math.floor(v); }
  function blob(c,points) {
    var p=points[points.length-1]; c.beginPath(); c.moveTo((p.x+points[0].x)/2,(p.y+points[0].y)/2);
    points.forEach(function(a,i){var b=points[(i+1)%points.length];c.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);}); c.closePath();
  }
  function surface(size) {
    var cv=document.createElement('canvas');cv.width=cv.height=size;return cv;
  }
  function gradient(c,x,y,xx,yy,colors) {
    var g=c.createLinearGradient(x,y,xx,yy);
    colors.forEach(function(col,i){g.addColorStop(i/(colors.length-1),col);});return g;
  }
  function stroke(c,color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  function ellipse(c,x,y,rx,ry,a,fill){
    c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=fill;c.fill();
  }
  var cellLayers={};
  function tissueTexture() {
    // A small baked optical-density map gives the cytoplasm depth at cover magnification.
    var cv=surface(288),c=cv.getContext('2d'),im=c.createImageData(cv.width,cv.height);
    var noise=new Float32Array(64*64);
    for(var i=0;i<noise.length;i++)noise[i]=grain(i+2302);
    function field(x,y) {
      var ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy;
      u=u*u*(3-2*u);v=v*v*(3-2*v);
      var a=noise[(iy&63)*64+(ix&63)],b=noise[(iy&63)*64+((ix+1)&63)];
      var d=noise[((iy+1)&63)*64+(ix&63)],e=noise[((iy+1)&63)*64+((ix+1)&63)];
      return (a+(b-a)*u)*(1-v)+(d+(e-d)*u)*v;
    }
    for(var y=0;y<cv.height;y++)for(var x=0;x<cv.width;x++){
      var warp=field(x*.026,y*.026),fine=field(x*.18+warp*5,y*.1-warp*5);
      var n=field(x*.053+warp*3,y*.047-warp*3)*.53+fine*.32+field(x*.72,y*.72)*.15;
      var at=(y*cv.width+x)*4,bright=n>.52;
      im.data[at]=bright?164:14;im.data[at+1]=bright?245:49;im.data[at+2]=bright?223:90;
      im.data[at+3]=Math.min(112,Math.abs(n-.52)*290);
    }
    c.putImageData(im,0,0);return cv;
  }
  function cytoplasm() {
    if(cellLayers.plasma)return cellLayers.plasma;
    var cv=surface(480),c=cv.getContext('2d');c.translate(240,240);c.scale(185,185);
    c.drawImage(tissueTexture(),-1.30,-1.30,2.60,2.60);
    // Tiny directed fibrils, vesicles and folded cisternae share a high-resolution texture.
    for(var i=0;i<2600;i++){
      var x=grain(i+72)*2.6-1.3,y=grain(i+3190)*2.6-1.3;
      var f=2*Math.sin(5*x+3*y)+1.2*Math.cos(7*y-4*x),len=.004+.038*grain(i+6172);
      line(c,x,y,x+Math.cos(f)*len,y+Math.sin(f)*len,i%4?'rgba(136,248,226,.26)':'rgba(8,27,67,.56)',.003+grain(i+111)*.005);
    }
    for(i=0;i<25;i++){
      var a=i*2.4,dist=.52+.42*grain(46+i),ox=Math.cos(a)*dist,oy=Math.sin(a)*dist*.88;
      c.save();c.translate(ox,oy);c.rotate(a+.8);var rr=.026+.069*grain(25+i);
      c.scale(1,.72);dot(c,0,0,rr,glow(c,0,0,rr,['#b9fff0','#398d93','#154856','#70eacd']));
      ring(c,0,0,rr*.78,'rgba(204,255,240,.63)',.006,3.2,5.1);
      if(i%4===0){dot(c,0,0,rr*.43,'#636298');dot(c,-rr*.18,-rr*.12,rr*.16,'#f8bcaf');}c.restore();
    }
    for(i=0;i<8;i++){
      var ma=i*2.37+.48,md=.51+grain(i+37)*.4;
      c.save();c.translate(Math.cos(ma)*md,Math.sin(ma)*md*.91);c.rotate(ma+.65);
      c.beginPath();c.moveTo(-.105,.008);c.bezierCurveTo(-.12,-.076,.007,-.12,.09,-.064);
      c.bezierCurveTo(.144,-.014,.087,.073,-.018,.044);c.bezierCurveTo(-.064,.028,-.086,.066,-.105,.008);
      c.fillStyle=gradient(c,0,-.08,0,.05,['#f6cb9c','#cd8c87','#855b76']);c.fill();stroke(c,'#e9d4a9',.009);c.clip();
      for(var z=0;z<5;z++){var mx=z*.038-.080;c.beginPath();c.moveTo(mx,-.081);c.bezierCurveTo(mx-.03,-.03,mx+.033,.01,mx-.006,.04);stroke(c,'#815278',.012);}
      c.restore();
    }
    for(i=0;i<14;i++){
      c.save();c.rotate(i<8?-.45:2.74);var k=i%8;
      c.beginPath();c.moveTo(-.41,.19+k*.032);
      c.bezierCurveTo(-.18,.16+k*.041,-.13,.58+k*.029,.14,.51+k*.029);
      c.bezierCurveTo(.31,.48+k*.035,.39,.33+k*.031,.57,.4+k*.019);
      stroke(c,k%2?'rgba(158,255,235,.57)':'rgba(29,81,118,.75)',.009);c.restore();
    }
    for(i=0;i<440;i++){
      x=(grain(i+615)-.5)*2.5;y=(grain(i+1382)-.5)*2.5;
      dot(c,x,y,.004+.009*grain(i+361),i%5?'rgba(201,255,225,.69)':'#ffdf9c');
    }
    cellLayers.plasma=cv;return cv;
  }
  function nucleus(){
    if(cellLayers.nucleus)return cellLayers.nucleus;
    var cv=surface(240),c=cv.getContext('2d');c.translate(120,120);c.scale(106,106);
    c.beginPath();c.moveTo(-.83,-.19);c.bezierCurveTo(-.96,-.77,-.28,-1,.16,-.74);
    c.bezierCurveTo(.52,-.55,.17,-.24,.48,-.05);c.bezierCurveTo(1.12,.19,.87,.79,.33,.82);
    c.bezierCurveTo(-.28,.93,-.75,.42,-.83,-.19);c.closePath();
    c.fillStyle=gradient(c,-.8,-.7,.65,.8,['#9a92ff','#4a4f9f','#2d2a65','#705fc2']);c.fill();
    c.shadowColor='#c09dff';c.shadowBlur=6;stroke(c,'#c6bdff',.036);c.shadowBlur=0;c.clip();
    for(var i=0;i<185;i++){
      var x=grain(31+i)*2-1,y=grain(351+i)*2-1,r=.013+.069*grain(571+i);
      dot(c,x,y,r,glow(c,x,y,r,['#c0a1eb','#7668a9','rgba(47,38,108,.33)']));
    }
    for(i=0;i<8;i++){
      x=grain(i+89)*1.5-.74;y=grain(i+391)*1.5-.74;
      dot(c,x,y,.10,glow(c,x,y,.10,['#eaa3ec','#a16bc2','#4d397e']));
    }
    cellLayers.nucleus=cv;return cv;
  }
  function cell(c,x,y,r,t,angle,speed,full,cargo,detail,motion) {
    c.save();c.translate(x,y);
    var elapsed=motion?t-motion.biteTime:1;
    var impulse=elapsed<.25? .15*Math.cos(elapsed*35)*Math.pow(1-elapsed/.25,2):0;
    c.rotate(angle);c.scale(r*(1+impulse),r*(1+impulse*.7));c.rotate(-angle);
    var pts=[],breath=1+.021*Math.sin(t*1.9);
    for(var i=0;i<20;i++){
      var a=i*TAU/20,tip=Math.pow((1+Math.cos(a-angle))/2,9)*speed*.29;
      var d=breath+.16*Math.sin(a*5+.42*t)+.12*Math.cos(a*3-.29*t)+.083*Math.sin(a*8-.2*t)+tip;
      pts.push({x:Math.cos(a)*d*1.05,y:Math.sin(a)*d*.90});
    }
    dot(c,0,0,1.48,glow(c,0,0,1.48,[full?'rgba(251,101,125,0.412)':'rgba(50,255,216,0.310)','rgba(50,184,196,0.173)','rgba(13,80,109,0)']));
    blob(c,pts);c.fillStyle=gradient(c,-.85,-.8,.84,.87,full?['#ffc0b0','#d75b76','#652f56','#f09177']:['#b3fff0','#50c8b2','#177b85','#194562','#78d7cf']);c.fill();
    c.shadowColor=full?'#ff808c':'#50ffe0';c.shadowBlur=detail?11:4;
    stroke(c,full?'#ffd8b7':'#b5ffe5',.019);c.shadowBlur=0;c.save();c.clip();
    c.drawImage(cytoplasm(),-240/185,-240/185,480/185,480/185);
    c.save();c.translate(-.10+(motion?motion.nucleusX:Math.sin(t*.63)*.034),-.07+(motion?motion.nucleusY:Math.cos(t*.51)*.025));
    c.rotate(-.47+.06*Math.sin(t));c.drawImage(nucleus(),-.59,-.56,1.18,1.12);c.restore();
    if(detail){
      // Broken cortical highlights reveal local membrane curvature without a uniform neon outline.
      for(i=0;i<20;i++){
        var v=pts[i],next=pts[(i+1)%20],prev=pts[(i+19)%20];
        for(var j=0;j<9;j++){
          var u=j/9,m=1-u;
          var bx=m*m*(prev.x+v.x)/2+2*m*u*v.x+u*u*(v.x+next.x)/2;
          var by=m*m*(prev.y+v.y)/2+2*m*u*v.y+u*u*(v.y+next.y)/2;
          var f=.91+.075*grain(i*9+j+611);dot(c,bx*f,by*f,.005+.004*grain(i*9+j),'rgba(216,255,232,.74)');
        }
      }
    }
    // Nested rim strokes follow the same twenty membrane points as the pseudopods.
    for(i=0;i<5;i++){
      c.save();var scale=.975-i*.018;c.scale(scale,scale);blob(c,pts);
      stroke(c,i%2?'rgba(14,92,108,.39)':'rgba(194,255,218,.51)',i===0 ? .015 : .007);c.restore();
    }
    c.restore();
    if(elapsed>=0 && elapsed<.25){
      c.save();var ripple=.68+elapsed*1.6;c.scale(ripple,ripple);blob(c,pts);
      stroke(c,'rgba(232,255,219,'+(1-elapsed/.25)+')',.04);c.restore();
    }
    cargo.forEach(function(v,j){
      var a=j*2.4+t*.18,d=.46+.20*Math.sin(j*3),px=Math.cos(a)*d,py=Math.sin(a)*d*.85;
      var rr=cargo.length>9 ? .12 : .18;
      dot(c,px,py,rr,glow(c,px,py,rr,['#4c928b','#193c56','#7cd7c0']));
      c.save();c.translate(px,py);c.rotate(a);var edge=rr*.83;c.drawImage(bodyTexture(v.kind,false),-edge,-edge,edge*2,edge*2);c.restore();
      ring(c,px,py,rr,'#96dedc',.014);
      ring(c,px,py,rr+.014,'#fff5a7',.033,-Math.PI/2,-Math.PI/2+TAU*v.progress);
    });
    c.restore();
  }
  function antibody(c,x,y,r,angle,color) {
    c.save(); c.translate(x,y); c.rotate(angle); c.beginPath();c.moveTo(-r,0);c.lineTo(0,0);c.lineTo(r*.72,-r*.7);c.moveTo(0,0);c.lineTo(r*.72,r*.7);c.strokeStyle=color;c.lineWidth=Math.max(1.2,r*.36);c.lineCap='round';c.stroke();c.restore();
  }
  function paintEnemy(c,e) {
    var k=e.kind,r=e.r;
    c.save();c.translate(e.x,e.y);c.rotate(e.angle||0);c.scale(r,r);
    var i,a,x,y;
    if(Art.microbes.indexOf(k)>=0){Art.special(c,k,1,0,false);}
    else if(k==='staph'||k==='boss'){
      dot(c,0,0,1.33,glow(c,0,0,1.33,[k==='boss'?'#9d459e':'#d67c00','rgba(165,110,35,0.169)','rgba(83,43,12,0)']));
      if(k==='boss'){
        ring(c,0,0,.99,'#eaba77',.07);
        for(i=0;i<12;i++){a=i*TAU/12;dot(c,Math.cos(a),Math.sin(a),.086,i%2?'#bca1ff':'#ffd55d');}
      }
      var beads=[[-.63,-.27,.32],[-.42,.32,.39],[-.26,-.56,.37],[.18,-.62,.39],[.57,-.22,.36],[.57,.22,.33],[.04,.59,.39],[-.16,.04,.44],[.24,-.10,.34]];
      beads.forEach(function(b,i){
        var colors=k==='boss'&&i%2===0?['#f9cfff','#b86ad8','#6b3c9d','#462c73']:['#ffeeb7','#ffcb57','#ffb703','#b45704'];
        dot(c,b[0],b[1],b[2],glow(c,b[0],b[1],b[2],colors));
        ring(c,b[0],b[1],b[2],'rgba(255,222,159,0.651)',.024);ellipse(c,b[0]-b[2]*.29,b[1]-b[2]*.40,b[2]*.28,b[2]*.15,-.60,'#fff8d7');
        for(var j=0;j<7;j++)dot(c,b[0]+(grain(j+142)-.5)*b[2],b[1]+(grain(j+72)-.5)*b[2],.023,'rgba(255,234,176,0.439)');
      });
    }else if(k==='pneumo'){
      c.scale(1.07,.81);drawRoundRect(c,-1.08,-.85,2.16,1.7,.83);
      c.fillStyle=gradient(c,-.8,-.85,.8,.84,['rgba(181,249,255,0.612)','rgba(102,223,255,0.176)','rgba(35,118,185,0.369)','rgba(145,221,249,0.580)']);c.fill();
      stroke(c,e.mark?'rgba(174,234,251,0.569)':'#baf7ff',.068);
      [-.38,.38].forEach(function(pos){
        c.save();c.translate(pos,0);c.rotate(-.24);c.scale(.87,1.09);
        dot(c,0,0,.48,glow(c,0,0,.48,['#ffb8cb','#ff4d6d','#d72872','#8c275e']));
        ring(c,0,0,.48,'#ffb8e0',.036);ellipse(c,-.13,-.20,.13,.063,-.6,'#fff0ef');c.restore();
      });
      c.beginPath();c.moveTo(-.90,-.30);c.quadraticCurveTo(-.75,-.76,-.18,-.74);stroke(c,'#edffff',.075);
      c.beginPath();c.moveTo(.28,.70);c.quadraticCurveTo(.83,.69,.93,.24);stroke(c,'#9ee9ff',.045);
    }else if(k==='rod'){
      drawRoundRect(c,-.95,-.46,1.95,.92,.45);c.fillStyle=gradient(c,0,-.46,0,.46,['#d5ff7c','#70e000','#38b000','#267b23']);c.fill();stroke(c,'#b8fc63',.055);
      drawRoundRect(c,-.82,-.32,1.67,.64,.30);stroke(c,'rgba(240,255,156,0.667)',.046);
      c.beginPath();for(i=0;i<=22;i++){x=-.66+i*.061;y=Math.sin(i*.58)*.15;i?c.lineTo(x,y):c.moveTo(x,y);}stroke(c,'#276731',.075);
      for(i=0;i<8;i++)dot(c,grain(i+71)*1.4-.7,(grain(i+29)-.5)*.5,.037,'#eeffb4');
    }else if(k==='cancer'){
      // Lobulated membrane, oversized nucleus and two bright nucleoli.
      c.beginPath();
      for(i=0;i<=64;i++){
        a=TAU*i/64;var rim=.94+.12*Math.sin(5*a)+.08*Math.sin(3*a+1)+.04*Math.cos(9*a);
        x=rim*Math.cos(a);y=rim*Math.sin(a);if(i)c.lineTo(x,y);else c.moveTo(x,y);
      }
      c.closePath();c.fillStyle=glow(c,0,0,1.1,['#ffb688','#eb4565','#741339']);c.fill();stroke(c,'#ffb898',.065);
      for(i=0;i<18;i++){a=i*2.4;dot(c,.73*Math.cos(a),.73*Math.sin(a),.025+.042*grain(i+23),'#ffb995');}
      ellipse(c,-.09,.01,.68,.53,-.64,glow(c,0,0,.7,['#56205a','#921346','#fc5977']));
      dot(c,-.28,.12,.16,'#ff929c');dot(c,.06,-.19,.1,'#ffe0ad');
    }else if(k==='latent'){
      for(i=0;i<14;i++){
        a=i*TAU/14;var d=.98+.11*grain(i+33);
        line(c,.7*Math.cos(a),.7*Math.sin(a),d*Math.cos(a),d*Math.sin(a),'#bf68ca',.081);
        ellipse(c,d*Math.cos(a),d*Math.sin(a),.11,.058,a+Math.PI/2,'#ed94cd');
      }
      dot(c,0,0,.84,glow(c,0,0,.84,['#b8499d','#7209b7','#612266','#372346']));
      ring(c,0,0,.84,'#f198d9',.045);
      for(i=0;i<30;i++){a=grain(i+58)*TAU;d=grain(i+191)*.71;dot(c,Math.cos(a)*d,Math.sin(a)*d,.025+.04*grain(i),i%3?'rgba(239,127,186,0.631)':'#5c1767');}
    }else{
      for(i=0;i<8;i++){a=i*TAU/8;line(c,0,0,Math.cos(a),Math.sin(a),'#ff9daa',.14);}
      dot(c,0,0,.65,glow(c,0,0,.65,['#ffe3cf','#ff707b','#bf3866']));
    }c.restore();
  }
  var sprites=Object.create(null);
  function bodyTexture(k,marked) {
    var key=k+(marked?'Marked':''),cv=sprites[key];
    if(!cv){
      cv=surface(D.bossKinds.indexOf(k)>=0?170:128);var half=cv.width/2;
      paintEnemy(cv.getContext('2d'),{kind:k,x:half,y:half,r:half/1.38,mark:marked});sprites[key]=cv;
    }
    return cv;
  }
  function enemy(c,e,t) {
    var k=e.kind,r=e.r,cv=bodyTexture(k,e.mark);
    c.save();c.translate(e.x,e.y);var hurt=(e.hurt||0)/.09;
    if(hurt){c.rotate(e.impact||0);c.scale(1-.16*hurt,1+.16*hurt);c.rotate(-(e.impact||0));}
    c.rotate(e.angle||0);var edge=r*1.38;
    if(k==='rod'){
      for(var n=0;n<2;n++){
        c.beginPath();for(var i=0;i<19;i++){
          var xx=(-.78-i*.091)*r,yy=(Math.sin(i*.52-t*14+n*1.8)*i*.021+(n-.5)*.13)*r;
          i?c.lineTo(xx,yy):c.moveTo(xx,yy);
        }stroke(c,n?'rgba(139,255,156,0.612)':'rgba(183,255,103,0.788)',Math.max(.7,r*.062));
      }
    }
    if(k==='boss_biofilm'){
      for(var limb=0;limb<4;limb++){
        c.save();c.rotate(limb*TAU/4);c.beginPath();c.moveTo(r*.58,0);
        c.bezierCurveTo(r*.96,r*.23,r*1.22,Math.sin(t*4+limb)*r*.26,r*1.42,Math.sin(t*5+limb)*r*.27);
        stroke(c,'#83dab0',Math.max(.7,r*.045));c.restore();
      }
    }
    if(e.mirrorFor)c.globalAlpha=.45;
    if(e.coreFor){dot(c,0,0,r,glow(c,0,0,r,['#fff8cd','#f6d580','#845f46']));}
    else if(k==='candida'&&e.hypha)Art.special(c,k,r,t,true);else c.drawImage(cv,-edge,-edge,2*edge,2*edge);
    if(hurt){
      var maskKey='hit:'+k,mask=sprites[maskKey];
      if(!mask){mask=surface(cv.width);var mc=mask.getContext('2d');mc.drawImage(cv,0,0);mc.globalCompositeOperation='source-in';mc.fillStyle='#fff';mc.fillRect(0,0,mask.width,mask.height);sprites[maskKey]=mask;}
      c.save();c.globalAlpha=.65*hurt;c.drawImage(mask,-edge,-edge,edge*2,edge*2);c.restore();
    }
    if(k==='malassezia'&&!e.cloned&&!e.budded){
      var growth=typeof e.age==='number'?Math.min(1,e.age/6):.85;
      var budR=r*(.21+.28*growth),budX=.44*r+budR*.8,budY=-r*.38;
      dot(c,budX,budY,budR,glow(c,budX,budY,budR,['#fff7d4','#ffba5b','#ae5c47']));
      ring(c,budX,budY,budR,'#ffe5a8',.8);
      dot(c,budX-.25*budR,budY-.3*budR,.2*budR,'#ffffdd');
      if(e.age>0)ring(c,0,0,r+2,'#ffb472',1.3,-Math.PI/2,-Math.PI/2+TAU*growth);
    }
    if(k==='moraxella'&&e.age%3.6>=2.25){
      var warning=e.age%3.6<2.8;
      if(warning){
        line(c,r,0,r+46,0,'rgba(145,228,255,.62)',1);
        for(var m=0;m<2;m++){
          var tip=r+38+8*m;
          line(c,tip-4,-4,tip,0,'#bcf7ff',1.2);line(c,tip-4,4,tip,0,'#bcf7ff',1.2);
        }
      }else line(c,-r*2.1,0,-r*.65,0,'rgba(110,197,255,.56)',2.6);
      ring(c,0,0,r+1,'rgba(151,235,255,.8)',1.2);
    }
    if(k==='latent'){
      c.globalAlpha=.60+.36*Math.sin(t*9);
      for(var j=0;j<3;j++){var cx=Math.cos(j*2.1)*r*.29,cy=Math.sin(j*2.1)*r*.27;
        dot(c,cx,cy,r*.19,glow(c,cx,cy,r*.19,['#fff2c5','#ff4b58','#e52751']));}
    }
    if(e.mark && D.capsule(k)){
      c.globalAlpha=.65+.32*Math.sin(t*6);c.beginPath();c.moveTo(-r*.28,-r*.57);c.lineTo(-r*.09,-r*.21);c.lineTo(-r*.21,0);c.lineTo(r*.13,r*.43);stroke(c,'#fff4ac',1.2);
    }
    c.restore();

    if(e.elite||e.variant>0){
      c.save();c.translate(e.x,e.y);c.rotate(t*.6);
      var count=e.elite?3:e.variant===1?4:6,ink=e.elite?'#ffde8d':e.variant===1?'#ff8679':'#9dfbdc';
      for(var j=0;j<count;j++){var a=j*TAU/count;ring(c,0,0,r+4,ink,2,a,a+.45);dot(c,Math.cos(a)*(r+4),Math.sin(a)*(r+4),1.7,ink);}c.restore();
    }
    if(k==='boss_crypto'&&!e.mirrorFor){
      if(e.capsuleHP>0)ring(c,e.x,e.y,r+3,'#c2e8eb',1.3);
      if(e.phase===3)dot(c,e.x,e.y,r*(.13+.025*Math.sin(t*8)),'#ffe796');
      if(e.tideUntil>t)for(var wave=0;wave<3;wave++)ring(c,e.x,e.y,8+(t*42+wave*56)%169,'rgba(192,161,230,.45)',1,t+wave,t+wave+4);
    }
    if(e.coreFor||e.coreUntil>t){
      ring(c,e.x,e.y,r+3,'#f7dd8d',1.5);
      if(e.coreUntil>t)ring(c,e.x,e.y,r+7,'#ffd983',2.2,-Math.PI/2,-Math.PI/2+TAU*(e.coreUntil-t)/8);
    }
    if(e.phase===3&&e.shell>0){ring(c,e.x,e.y,r+6,'#f3c775',2.3);ring(c,e.x,e.y,r+10,'#b993fb',1.4);}
    if(e.max>24&&e.hp<e.max&&!e.dead){line(c,e.x-r,e.y-r-7,e.x+r,e.y-r-7,'#3f455c',2);line(c,e.x-r,e.y-r-7,e.x-r+2*r*e.hp/e.max,e.y-r-7,'#ffbe9d',2);}
    if(e.guardUntil>t){c.save();c.translate(e.x,e.y);c.beginPath();for(var z=0;z<6;z++)c.lineTo(Math.cos(z*TAU/6)*(r+4),Math.sin(z*TAU/6)*(r+4));c.closePath();stroke(c,'#cf9eff',1.5);c.restore();}
    if(e.frenzied){
      c.save();c.globalAlpha=.25+.15*Math.sin(t*3+e.age);
      ring(c,e.x,e.y,r+1,'#f95f77',1.6,.2,3.8);c.restore();
    }
    if(e.captain){
      var intact=Q.armoredCaptain(e),orbit=r+(intact?5:7);
      var hue=intact?'#ffbe68':'#8fffd6',y=e.y-r-11;
      line(c,e.x-13,y,e.x+13,y,'#122438',4);
      line(c,e.x-13,y,e.x-13+26*e.hp/e.max,y,hue,2.5);
      line(c,e.x,y-2,e.x,y+2,'white',1);
      if(!intact){line(c,e.x-4,y-6,e.x,y-3,hue,2);line(c,e.x,y-3,e.x+4,y-6,hue,2);}
      c.save();c.translate(e.x,e.y);c.rotate(t*(intact?.65:1.1));
      for(var plate=0;plate<3;plate++){
        var turn=plate*TAU/3;
        ring(c,0,0,orbit,intact?'#8b602e':'#89e8ce',intact?4:2,turn,turn+(intact?1.1:.28));
        ring(c,0,0,orbit+1.2,intact?'#f0bf72':'#c9ffeb',1,turn,turn+.26);
      }
      c.restore();
    }
    Art.status(c,e);
    if(k==='cancer'&&!e.divided&&e.age>=7)ring(c,e.x,e.y,r+4,'#ffb798',2,-Math.PI/2,-Math.PI/2+TAU*(e.age-7)/2);
    if(e.vulnerableUntil>t){
      var arc=t*2;ring(c,e.x,e.y,r+3,'#9ffbce',1.6,arc,arc+.9);
      ring(c,e.x,e.y,r+3,'#9ffbce',1.6,arc+Math.PI,arc+Math.PI+.9);
    }
    if(e.mark)antibody(c,e.x,e.y-r-4,5,-Math.PI/2,'#ffd65e');
    if(e.armor>0)ring(c,e.x,e.y,r+3,'#e3b6ff',1.4);
    if(D.infected(k) && !e.elite && typeof e.fuse==='number'){
      ring(c,e.x,e.y,r+4,'#61445e',1.8);ring(c,e.x,e.y,r+4,'#ff9cbc',2,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,e.fuse/(k==='cmv'?11:9)));if(k==='cmv')ring(c,e.x,e.y,r+7,'#a5a1dd',1);
    }
  }
  function icon(canvas,kind,size,time,elite) {
    var ratio=Math.min(window.devicePixelRatio||1,2),side=Math.ceil(size*ratio);
    if(canvas.width!==side||canvas.height!==side)canvas.width=canvas.height=side;
    var c=canvas.getContext('2d'),t=time||0;
    c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,size,size);
    var body=size*(elite?.3:.355);
    enemy(c,{kind:kind,x:size*.5,y:size*(.5+.012*Math.sin(t*1.6)),r:body,angle:-.42+.10*Math.sin(t*.8),elite:!!elite},t);
  }
  var moteSeeds=[];
  for(var mi=0;mi<66;mi++)moteSeeds.push([grain(mi+948),grain(mi+137),grain(mi+468),grain(mi+238)]);
  function ground(h) {
    var base=document.createElement('canvas');base.width=W;base.height=Math.ceil(h);
    var c=base.getContext('2d');
    c.fillStyle=glow(c,W*.47,h*.46,h*.69,['#103245','#0d2233','#0c1b33','#07131e']);c.fillRect(0,0,W,h);
    // Render blurred tissue once; the slightly oversized layer can slide behind the field.
    var far=document.createElement('canvas');far.width=W+40;far.height=base.height+40;
    var f=far.getContext('2d');
    for(var i=0;i<7;i++){
      var cx=(grain(128+i)*1.2-.08)*W,cy=(i+.25)*h/7,r=35+grain(698+i)*46;
      f.save();f.translate(cx,cy);f.rotate(grain(811+i)*2-.9);f.scale(1,.43+grain(i+417)*.25);f.globalAlpha=.06;
      var disk=f.createRadialGradient(-r*.15,-r*.2,0,0,0,r);
      disk.addColorStop(0,'#3b2546');disk.addColorStop(.38,'#5f416b');disk.addColorStop(.67,'#f8889e');disk.addColorStop(.83,'#ffb2ac');disk.addColorStop(1,'rgba(224,97,129,0)');
      dot(f,0,0,r,disk);f.restore();
    }
    for(i=0;i<4;i++){
      // Locally curved bundles enter the field at different angles and depths.
      f.save();f.translate([14,390,92,290][i],[.28,.54,.87,.12][i]*h);
      f.rotate([-.99,1.18,-.48,-.49][i]);
      for(var j=0;j<6;j++){
        var by=j*1.85,twist=3*Math.sin(j*.74);
        f.beginPath();f.moveTo(-175,-28+by);f.bezierCurveTo(-97,-46+by,2,18+twist,49,7+by*.7);
        f.bezierCurveTo(130,-11+by*1.2,164,22+twist,238,51+by*.8);
        stroke(f,j%3?'rgba(135,165,192,.052)':'rgba(134,105,179,.085)',j%3 ? .7 : 2.3);
      }f.restore();
    }
    // Small out-of-focus scatter and vessel striations keep the dark field optically textured.
    for(i=0;i<270;i++){
      var x=grain(900+i)*W,y=grain(1460+i)*h;
      r=.35+grain(i+358)*1.35;dot(c,x,y,r,i%9?'rgba(134,199,223,0.129)':'rgba(235,197,156,0.278)');
      if(i%17===0){r=3+grain(8+i)*7;dot(c,x,y,r,glow(c,x,y,r,['rgba(73,181,183,0.122)','rgba(135,219,216,0.055)','rgba(52,89,111,0)']));}
    }
    var vignette=document.createElement('canvas');vignette.width=W;vignette.height=base.height;
    var v=vignette.getContext('2d');v.scale(W,h);var lens=v.createRadialGradient(.5,.48,.23,.5,.48,.74);
    lens.addColorStop(0,'rgba(2,7,21,0)');lens.addColorStop(.68,'rgba(4,7,29,.20)');lens.addColorStop(1,'rgba(2,5,15,.79)');v.fillStyle=lens;v.fillRect(0,0,1,1);
    return {base:base,far:far,vignette:vignette};
  }
  function fieldDepth(c,bg,h,t,px,py) {
    c.drawImage(bg.base,0,0);
    var ux=(px/W-.5),uy=(py/h-.5);
    c.drawImage(bg.far,-20-ux*19+Math.sin(t*.14)*2,-20-uy*19+Math.cos(t*.16)*2);
    moteSeeds.forEach(function(s,i){
      var a=s[0]*TAU+t*(.038+s[2]*.04),phase=(s[1]+t*.009*(.5+s[2]))%1,rad=1-phase;
      var x=W*.5+Math.cos(a)*W*.75*rad+Math.sin(t*1.9+i)*1.6-ux*7;
      var y=h*.5+Math.sin(a)*h*.71*rad+Math.cos(t*1.6+i*.7)*1.8-uy*7;
      c.globalAlpha=Math.min(1,phase*12,rad*9)*(.27+s[3]*.50);
      ellipse(c,x,y,.6+s[3]*1.1,.36+s[3]*.59,a,i%7?'#a0dfde':'#ffd6a2');
    });c.globalAlpha=1;c.drawImage(bg.vignette,0,0);
  }
  function cover(c,h,t,bg,preview,slide) {
    fieldDepth(c,bg,h,t,W*(.5+.27*Math.sin(t*.22)),h*(.5+.23*Math.cos(t*.21)));
    if(!slide)return;
    // The specimen has its own transparent slide. The surrounding controls reserve its space.
    var width=360,height=225,x=width*.5+Math.sin(t*.31)*2.4,y=height*.49+Math.cos(t*.35)*2;
    var iris=90;
    c=slide;c.clearRect(0,0,width,height);
    c.save();c.translate(width*.5,height*.49);ring(c,0,0,iris,'rgba(136,218,208,.24)',.8);
    for(var mark=0;mark<64;mark++){
      var phase=mark*TAU/64,span=mark%8===0?6:mark%2===0?3:1.5;
      line(c,Math.cos(phase)*(iris+2),Math.sin(phase)*(iris+2),Math.cos(phase)*(iris+2+span),Math.sin(phase)*(iris+2+span),'rgba(157,220,207,.40)',.8);
    }
    c.restore();
    var specimens=[['staph',.14,.2,16],['pneumo',.86,.21,15],['rod',.16,.83,13],['latent',.84,.80,13]];
    specimens.forEach(function(v,i){
      var xx=width*v[1]+Math.cos(t*.41+i)*4,yy=height*v[2]+Math.sin(t*.47+i)*4;
      enemy(c,{kind:v[0],x:xx,y:yy,r:v[3],angle:i*.69-.68+.09*Math.sin(t+i)},t);
    });
    var r=preview==='macrophage'?67:preview==='dc'?48:64;
    if(preview==='macrophage')cell(c,x,y,r,t*.55,.04,.42,false,[],true);
    else Art.hero(c,preview,x,y,r,t);
    var profile=window.PatrolProfile&&window.PatrolProfile.data;
    for(var i=0;profile&&i<profile.equippedCells;i++){
      var angle=t*.55+TAU*i/profile.equippedCells;
      Art.hero(c,'monocyte',x+113*Math.cos(angle),y+83*Math.sin(angle),13,t);
    }
    if(profile)Art.relicWearables(c,x,y,r,t,profile.equippedRelics.map(function(id){return {id:id,level:1};}));
  }
  function net(c,v) {
    c.save();c.translate(v.x,v.y);c.strokeStyle='rgba(231,242,225,.47)';c.lineWidth=.8;
    for(var n=1;n<4;n++){
      c.beginPath();for(var i=0;i<8;i++){var a=i*TAU/8,r=v.r*n/3*(.8+.16*Math.sin(i*4));var x=Math.cos(a)*r,y=Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.stroke();
      if(n===3){for(var j=0;j<8;j++){var b=j*TAU/8,end=v.r*(.8+.16*Math.sin(j*4));line(c,0,0,Math.cos(b)*end,Math.sin(b)*end,'rgba(231,242,225,.4)',.8);}}
    }c.restore();
  }
  function friendly(c,f) {
    dot(c,f.x,f.y,11,glow(c,f.x,f.y,11,['#faefdd','#dfe6d2','#89a394']));
    for(var i=0;i<3;i++)dot(c,f.x+Math.cos(i*TAU/3)*3.2,f.y+Math.sin(i*TAU/3)*3.2,3.3,'#787b92');
  }
  function ctl(c,pos) {dot(c,pos.x,pos.y,8,glow(c,pos.x,pos.y,8,['#dae7ff','#75a7db','#425c9f']));dot(c,pos.x-1,pos.y,3.7,'#586ba6');}
  function physiology(c,g,h) {
    if(g.time<60)return;
    c.save();c.scale(W,h);
    var flush=c.createRadialGradient(.5,.50,.24,.5,.5,.71);
    flush.addColorStop(0,'rgba(243,82,100,0)');flush.addColorStop(.72,'rgba(249,83,96,.14)');flush.addColorStop(1,'#ff717e');
    c.globalAlpha=.26+.13*Math.sin(g.time*1.46);c.fillStyle=flush;c.fillRect(0,0,1,1);
    if(g.hot){
      var t=g.time-90,warm=c.createRadialGradient(.52,.45,.01,.52,.45,.9);
      warm.addColorStop(0,'rgba(255,181,85,0.251)');warm.addColorStop(.35,'rgba(234,161,77,0.110)');warm.addColorStop(.86,'rgba(245,143,65,0.478)');
      c.globalAlpha=.38+.19*Math.sin(t*2.15);c.fillStyle=warm;c.fillRect(0,0,1,1);
    }c.restore();
    if(g.hot)for(var i=0;i<9;i++){
      var q=(g.time*.63+grain(193+i))%1;
      var x=g.p.x+Math.sin(i*4.8+q*3)*(g.radius+9),y=g.p.y-g.radius*.25-q*30;
      c.save();c.globalAlpha=Math.sin(q*Math.PI)*.86;ring(c,x,y,.6+q*1.25,'#ffd278',.8);c.restore();
    }
  }
  function floaters(c,g) {
    var still=reducedMotion&&reducedMotion.matches;
    g.floaters.forEach(function(v){
      var q=(g.time-v.born)/.9,font=v.text==='+EXP'?'bold 10px Arial, sans-serif':'600 10px sans-serif';
      c.save();c.font=font;c.textAlign='center';var w=c.measureText(v.text).width+8;
      var travel=still?0:q*17,x=Math.max(w/2+2,Math.min(W-w/2-2,v.x));
      var y=v.below?v.below+travel*.65:Math.max(16,v.y-9-travel);
      var critical=v.text.indexOf('暴击')>=0,immune=v.text.indexOf('免疫')>=0;
      c.globalAlpha=Math.min(1,(1-q)*3);
      if(v.key){
        drawRoundRect(c,x-w/2,y-9,w,13,6);
        c.fillStyle=critical?'rgba(72,42,21,.40)':immune?'rgba(62,27,64,.40)':'rgba(12,32,45,.35)';c.fill();
      }
      c.lineJoin='round';c.lineWidth=2;c.strokeStyle='rgba(8,18,29,.86)';c.strokeText(v.text,x,y+1);
      c.fillStyle=critical?'#ffeb90':immune?'#f4c9ff':v.color;c.fillText(v.text,x,y+1);
      if(!still&&v.text.indexOf('滑开')===0&&q<.50)ring(c,v.x,v.y+10,4+q*48,'rgba(245,255,255,'+(.65*(1-q*2))+')',1.4);
      c.restore();
    });
  }
  function antigen(c,o,p){
    var dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy);
    if(d<80 && d>1 && o.age>.24){
      var len=Math.min(19,7+(80-d)*.17),tx=-dx/d*len,ty=-dy/d*len;
      c.beginPath();c.moveTo(o.x+tx+ty*.3,o.y+ty-tx*.3);
      c.bezierCurveTo(o.x+tx*.77+ty*.42,o.y+ty*.77-tx*.42,o.x+tx*.48,o.y+ty*.48,o.x,o.y);
      stroke(c,gradient(c,o.x+tx,o.y+ty,o.x,o.y,['rgba(107,255,219,0.000)','rgba(121,238,220,0.580)','#ffdf8d']),1.8);
    }
    if(o.value>=2.5){
      if(o.memory){c.save();c.translate(o.x,o.y);c.rotate(o.age*1.8);ring(c,0,0,7,'#ffe5a4',1.15);
        for(var i=0;i<4;i++){var a=i*TAU/4;line(c,3*Math.cos(a),3*Math.sin(a),8*Math.cos(a),8*Math.sin(a),'#fff3c8',1.3);}c.restore();}
      var high=o.value>=15,sz=high?6:o.value>=5?5:3.7;
      dot(c,o.x,o.y,sz+2,high?'rgba(173,130,252,.45)':'rgba(255,193,90,.35)');c.save();c.translate(o.x,o.y);c.rotate(.78);c.fillStyle=high?'#d7aeff':'#ffd48c';c.fillRect(-sz*.64,-sz*.64,sz*1.28,sz*1.28);c.restore();return;
    }
    dot(c,o.x,o.y,6,glow(c,o.x,o.y,6,['#ffefa9','rgba(117,255,218,0.541)','rgba(57,198,207,0.000)']));
    dot(c,o.x,o.y,2.45,glow(c,o.x,o.y,2.45,['#fffdda','#ffe08d','#6ae3cd']));
  }
  function slots(cv,capacity,cargo){
    var cols=Math.min(11,capacity),rows=Math.ceil(capacity/cols),width=cols*15,height=rows*15,ratio=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(width*ratio)||cv.height!==Math.round(height*ratio)){
      cv.width=Math.round(width*ratio);cv.height=Math.round(height*ratio);cv.style.width=width+'px';cv.style.height=height+'px';
    }
    var c=cv.getContext('2d');c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,width,height);
    var contents=[];cargo.forEach(function(v){contents.push(v);if(D.cargoSlots(v.kind)>1)contents.push(v);});
    for(var i=0;i<capacity;i++){
      var v=contents[i],x=(i%cols)*15+7.5,y=Math.floor(i/cols)*15+7.5;
      dot(c,x,y,5.7,'rgba(66,117,122,0.369)');ring(c,x,y,5.7,'rgba(151,232,225,0.478)',.85);
      if(v){var col=D.species[v.kind].color;dot(c,x,y,4,glow(c,x,y,4,['#fff1bb',col,'rgba(36,91,105,.45)']));ring(c,x,y,6.4,'#e8ffe9',1.4,-Math.PI/2,-Math.PI/2+v.progress*TAU);}
      if(v&&D.cargoSlots(v.kind)>1){line(c,x-2,y+2,x+2,y-2,v.dormantUntil?'#fff1bd':'#ffadbf',1.8);}
      dot(c,x-2,y-2.7,.9,'rgba(229,255,237,0.690)');
    }
  }
  var readyIcons={};
  function upgradeIcon(cv,k){
    cv.width=cv.height=80;var c=cv.getContext('2d');c.scale(2,2);var x=20,y=20;
    if(k==='bind'||k==='mend'||k==='peptide'||k==='iron'||k==='bloom'){
      var col=D.actives[k]?D.actives[k].ink:k==='iron'?'#79cdff':'#ffabd5';
      if(k==='mend'){ring(c,x,y,13,col,1.5);line(c,12,y,28,y,col,4);line(c,x,12,x,28,col,4);return;}
      c.translate(x,y);
      var n=k==='iron'?2:k==='peptide'?3:k==='bind'?4:6;
      for(var j=0;j<n;j++){
        c.rotate(TAU/n);ring(c,7,0,6,col,1.6);dot(c,10,0,1.7,'#fff5dd');
      }return;
    }
    if(k==='mist'||k==='pulse'||k==='veil'){
      if(k==='mist'){for(var m=0;m<5;m++)line(c,8,28,22+m*2,6+m*2,'#bff394',1.7);}
      if(k==='pulse'){ring(c,x,y,12,'#ffb57d',1.5);ring(c,x,y,8,'#ffda82',2);dot(c,x,y,4,'#fff1bb');}
      if(k==='veil'){c.beginPath();c.moveTo(20,7);c.lineTo(31,12);c.quadraticCurveTo(30,26,20,33);c.quadraticCurveTo(10,26,9,12);c.closePath();stroke(c,'#91ecf1',2);line(c,15,20,25,20,'#dcfff2',2);line(c,20,15,20,25,'#dcfff2',2);}return;
    }
    if(k==='monocyte'){Art.hero(c,k,20,20,15,1);return;}
    if(k==='rally'){Art.hero(c,'dc',20,20,9,1);return;}
    if(k==='eet'||k==='mast'){Art.hero(c,k==='eet'?'eos':'mast',20,20,15,1);return;}
    if(k==='basic'){
      ring(c,x,y,12,'#ff926f',1.6);ring(c,x,y,6,'#ffe0a6',2);dot(c,x,y,2,'#fff2dd');
      line(c,x,y,33,7,'#ffbd67',2.5);line(c,26,7,33,7,'#ffbd67',2);line(c,33,7,33,14,'#ffbd67',2);return;
    }
    if(k==='haste'){
      ring(c,x,y,12,'#72e0dc',2,-1.6,4.15);line(c,x,y,x,11,'#dcfff5',2);line(c,x,y,27,23,'#dcfff5',2);
      line(c,14,10,10,9,'#72e0dc',2);line(c,14,10,13,15,'#72e0dc',2);return;
    }
    if(k==='histamine'){Art.hero(c,'baso',20,20,14,1);return;}
    if(k==='turret'){
      dot(c,x,y,10,glow(c,x,y,10,['#fff4cb','#f6c671','#a45e23']));
      dot(c,x-1,y+1,6,'#905036');ring(c,x,y,10,'#ffeab1',.9);
      for(var i=0;i<5;i++){
        var angle=i*TAU/5-TAU/4;
        antibody(c,x+13*Math.cos(angle),y+13*Math.sin(angle),3.5,angle,'#ffe195');
      }
      return;
    }
    if(k==='ifn'||k==='matrix'){
      ring(c,x,y,10,k==='matrix'?'#f3d385':'#abf1d6',1.5,-1.1,3.9);
      for(var j=0;j<3;j++){var a=j*TAU/3-.5;
        if(k==='matrix')antibody(c,x+8*Math.cos(a),y+8*Math.sin(a),4,a,'#ffe398');
        else dot(c,x+8*Math.cos(a),y+8*Math.sin(a),2.8,'#ace8d7');
      }dot(c,x,y,2.8,'#fff3be');return;
    }
    if(k==='mhc'){c.beginPath();c.moveTo(9,13);c.quadraticCurveTo(15,32,21,22);c.quadraticCurveTo(28,30,32,13);stroke(c,'#88d9fc',2.5);
      line(c,14,14,27,14,'#ffce81',2.5);line(c,20,24,20,32,'#a0f7e0',2);return;}
    if(k==='igg'){c.shadowColor='#ffbe4e';c.shadowBlur=5;antibody(c,x,y,12,-Math.PI/2,'#ffe194');return;}
    if(k==='acid'||k==='heal'||k==='collect'){
      dot(c,x,y,12,glow(c,x,y,12,['#173e69','#16857e','#a0ffcf']));ring(c,x,y,12,'#c8ffe8',1);
      if(k==='heal'){line(c,14,20,26,20,'#edffe3',2);line(c,20,14,20,26,'#edffe3',2);}
      else for(var i=0;i<4;i++){var a=i*2.4;dot(c,x+Math.cos(a)*6,y+Math.sin(a)*5,2.5,k==='acid'?'#b7f9a2':'#ffdf9b');}
    }else if(k==='ctl'){ctl(c,{x:x,y:y});ring(c,x,y,13,'#86bcfc',1,0,4.8);dot(c,32,16,2,'#c7f2ff');}
    else if(k==='c3'){for(var j=0;j<3;j++){var b=j*TAU/3-1.57,xx=x+Math.cos(b)*10,yy=y+Math.sin(b)*10;line(c,x,y,xx,yy,'#96fff0',1.5);dot(c,xx,yy,4,glow(c,xx,yy,4,['#dafff2','#5bdbcf','#397d9c']));}dot(c,x,y,3,'#c4fff4');}
    else if(k==='actin'){for(var f=0;f<3;f++){c.beginPath();c.moveTo(8,26+f*2);c.bezierCurveTo(15,25,21,5+f*3,32,12+f*3);stroke(c,f%2?'#86e6ff':'#c4a6ff',2);}}
    else{for(var z=0;z<10;z++){var a2=z*TAU/10;line(c,x+Math.cos(a2)*6,y+Math.sin(a2)*6,x+Math.cos(a2)*13,y+Math.sin(a2)*13,'#ffc16a',1.4);}dot(c,x,y,7,glow(c,x,y,7,['#fff7af','#ffa53e','#e66a5c']));}
  }
  function edgePointers(c,g,h){
    var centerY=h*.5,edgeTop=h*.21,edgeBottom=h*.79;
    function point(target,col){
      if(target.x>=16&&target.x<=W-16&&target.y>=edgeTop&&target.y<=edgeBottom)return;
      var dx=target.x-W/2,dy=target.y-centerY;
      var t=Math.min((W/2-16)/(Math.abs(dx)||1),(dy<0?centerY-edgeTop:edgeBottom-centerY)/(Math.abs(dy)||1),1);
      c.save();c.translate(W/2+dx*t,centerY+dy*t);c.rotate(Math.atan2(dy,dx));
      c.globalAlpha=.78+.14*Math.sin(g.time*4);c.beginPath();c.moveTo(6,0);c.lineTo(-5,-4.5);c.lineTo(-3,0);c.lineTo(-5,4.5);c.closePath();
      c.fillStyle=col;c.fill();stroke(c,'#132636',1.4);c.restore();
    }
    if(g.boss&&!g.bossDead)g.enemies.forEach(function(e){if(e.bossSerial&&!e.dead)point(e,'#ff96ce');});
    g.phages.forEach(function(f){if(f.phase==='idle')point(f,'#84f7d4');});
    (g.cellDrops||[]).forEach(function(v){point(v,'#aff8ff');});
    (g.relicDrops||[]).forEach(function(drop){point(drop,'#ffe082');});
  }
  function castWave(c,g){
    var a=D.actives[g.castKey],t=(g.time-g.castAt)/.76;
    if(!a||!(t>=0&&t<1))return;
    var r=a.range,arc=a.arc||Math.PI,ink=a.ink,still=reducedMotion&&reducedMotion.matches;
    var f=still?1:1-Math.pow(1-t,4);
    c.save();c.translate(g.castX,g.castY);c.rotate(g.castAngle||0);
    c.beginPath();if(a.arc)c.moveTo(0,0);
    c.arc(0,0,r,-arc,arc);c.closePath();
    var wash=c.createRadialGradient(0,0,0,0,0,r);
    wash.addColorStop(0,ink+'08');wash.addColorStop(.78,ink+'33');wash.addColorStop(1,ink+'88');
    c.globalAlpha=1-t*t;c.fillStyle=wash;c.fill();stroke(c,ink,1.6);
    c.clip();ring(c,0,0,r*f,ink,4-3*t,-arc,arc);
    if(!a.arc)ring(c,0,0,r*f*.78,'#fff8d1',2,-arc,arc);
    for(var i=0;i<32;i++){
      var theta=arc*(2*grain(i+1)-1),d=r*(.24+.72*grain(i+47))*f;
      c.save();c.rotate(theta);
      if(a.arc)ring(c,d,0,1+grain(i+8)*4,'#edffd6',1.3);
      else if(g.castKey==='mend'){line(c,d-3,0,d+3,0,ink,2);line(c,d,-3,d,3,ink,2);}
      else line(c,d,0,d+12,0,i%3?ink:'#fff4cf',1.6);
      c.restore();
    }
    c.restore();
  }
  function lifeBar(c,g){
    var p=g.p,ratio=Math.max(0,Math.min(1,p.hp/g.hero.hp));
    var x=Math.round(Math.max(3,Math.min(W-41,p.x-19))),offset=Math.ceil(g.radius*1.35)+12;
    var y=Math.round(p.y-offset);
    if(y<58)y=Math.round(p.y+offset-6);
    c.save();drawRoundRect(c,x,y,38,7,3.5);c.fillStyle='#071623';c.fill();
    stroke(c,'rgba(230,255,255,.5)',.8);
    if(ratio){
      drawRoundRect(c,x+1.5,y+1.5,Math.max(1,35*ratio),4,Math.min(2,17.5*ratio));
      c.fillStyle=ratio<=.25?'#ff625f':ratio<=.5?'#ffc44f':'#5bffae';c.fill();
    }
    if(g.shieldHP>0&&g.shieldUntil>g.time){
      c.fillStyle='#75dcff';c.fillRect(x+2,y-3,34*Math.min(1,g.shieldHP/(15+15*g.levels.veil)),2);
    }
    c.restore();
  }
  function frame(c,g,h,bg,ending) {
    var p=g.p;c.save();var shock=g.time-g.shakeAt;if(shock<.22){var mag=4*Math.exp(-shock*18);c.translate(mag*Math.sin(91*shock),mag*Math.cos(103*shock));}fieldDepth(c,bg,h,g.time,p.x,p.y);Art.organ(c,g,h);physiology(c,g,h);
    g.films.forEach(function(v){
      c.save();c.globalAlpha=Math.min(1,v.life);
      if(v.kind){
        var ink=v.kind==='toxin'?'#ebbc6b':v.kind==='haze'?'#a6aff6':'#67dba9';
        if(v.warm>0)c.setLineDash([3,4]);
        else{c.globalAlpha*=.18;dot(c,v.x,v.y,v.r,ink);c.globalAlpha=Math.min(.75,v.life);}
        ring(c,v.x,v.y,v.r,ink,1);ring(c,v.x,v.y,v.r*.67,ink,.65,.5,3.8);
      }else{
        dot(c,v.x,v.y,v.r,glow(c,v.x,v.y,v.r,['rgba(163,255,90,0.369)','rgba(72,230,106,0.200)','rgba(91,250,99,0.078)']));
        ring(c,v.x,v.y,v.r*.85,'rgba(156,242,111,0.282)',.7,.45,4.7);
      }
      c.restore();});
    g.nets.forEach(function(v){net(c,v);});
    g.orbs.forEach(function(o){antigen(c,o,p);});
    (g.relicDrops||[]).forEach(function(drop){Art.relicDrop(c,drop,g.time);});
    (g.relicLinks||[]).forEach(function(link){
      var phase=Math.max(0,1-(link.until-g.time)/.28);
      if(link.fromX!=null){
        line(c,link.fromX,link.fromY,link.x,link.y,'#ff8879',4*(1-phase));
        dot(c,link.fromX+(link.x-link.fromX)*phase,link.fromY+(link.y-link.fromY)*phase,3,'#ffe2ae');return;
      }
      var mx=(p.x+link.x)/2,my=(p.y+link.y)/2-12;
      c.save();c.globalAlpha=1-phase;
      c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(mx,my,link.x,link.y);
      stroke(c,'rgba(85,235,176,.38)',4);stroke(c,'#abffe0',1.05);
      var x=link.x+(p.x-link.x)*phase,y=link.y+(p.y-link.y)*phase-24*phase*(1-phase);
      dot(c,x,y,2.6,'#daffeb');c.restore();
    });
    g.enemies.forEach(function(e){
      if(e.kind==='pylori'&&!e.dead)dot(c,e.x,e.y,38,'rgba(186,107,224,.13)');
      if(e.volley){
        c.save();c.translate(e.x,e.y);c.rotate(e.chargeAngle);c.setLineDash([6,4]);
        for(var j=1-e.phase;j<e.phase;j++){
          var length=Math.hypot(W,h);
          line(c,0,0,Math.cos(j*.37)*length,Math.sin(j*.37)*length,'#ff8581',1.8);
        }
        c.restore();
      }else if(e.chargeLeft>0){
        var len=Math.hypot(W,h),dx=Math.cos(e.chargeAngle),dy=Math.sin(e.chargeAngle);
        c.save();c.translate(e.x,e.y);c.rotate(e.chargeAngle);
        c.fillStyle='rgba(247,79,98,'+(.11+.09*Math.sin(g.time*20))+')';c.fillRect(0,-e.r*.72,len,e.r*1.44);
        c.setLineDash([7,5]);line(c,0,-e.r*.72,len,-e.r*.72,'#ff929a',1);line(c,0,e.r*.72,len,e.r*.72,'#ff929a',1);c.restore();
        line(c,e.x,e.y,e.x+dx*len,e.y+dy*len,'rgba(255,192,153,.4)',1);
      }else if(e.supplyFor){
        var boss=g.enemies.find(function(v){return !v.dead&&v.bossSerial===e.supplyFor;});
        if(boss){line(c,e.x,e.y,boss.x,boss.y,'rgba(115,246,165,.52)',3);var f=(g.time*1.1)%1;dot(c,e.x+(boss.x-e.x)*f,e.y+(boss.y-e.y)*f,2.2,'#edffb8');}
      }
    });
    g.enemies.forEach(function(e){if(!e.dead)enemy(c,e,g.time);});Art.extras(c,g,h);
    g.allies.forEach(function(f){friendly(c,f);});
    g.shots.forEach(function(v){
      if(v.kind==='matrix'){line(c,v.x,v.y,v.x-9*Math.cos(v.a),v.y-9*Math.sin(v.a),'#b0e7d3',1.5);
        antibody(c,v.x,v.y,5.5,v.a,'#fff0ad');}
      else if(v.kind==='ige'){
        dot(c,v.x,v.y,8,'rgba(252,96,182,.3)');antibody(c,v.x,v.y,7,v.a,'#ffafd9');
      }
      else if(v.kind==='eosin'){
        for(var n=0;n<3;n++){
          var x=v.x-n*5*Math.cos(v.a),y=v.y-n*5*Math.sin(v.a);
          dot(c,x,y,4-n,'#ff7842');dot(c,x-.6,y-.7,2-n*.6,'#ffedac');
        }
      }
      else if(v.kind==='granule'){
        line(c,v.x,v.y,v.x-9*Math.cos(v.a),v.y-9*Math.sin(v.a),'rgba(204,133,255,.7)',3);
        dot(c,v.x,v.y,3.5,'#bb76ed');dot(c,v.x,v.y,1.8,'#fff2ff');
      }
      else if(v.kind==='sporebolt'){dot(c,v.x,v.y,3.2,v.from==='boss_chain'?'#ff7764':v.from==='boss_biofilm'?'#80e6bb':'#eed6fb');ring(c,v.x,v.y,4.4,'#efd8ad',.75);}
      else if(v.kind==='prism'){
        c.save();c.translate(v.x,v.y);c.rotate(v.a);
        line(c,-14,0,0,0,'rgba(255,217,123,.45)',2.6);
        c.beginPath();c.moveTo(9,0);c.lineTo(-5,-2.1);c.lineTo(-2,0);c.lineTo(-5,2.1);c.closePath();
        c.fillStyle='#ffe39a';c.fill();line(c,-4,0,7,0,'#fff5cf',.8);c.restore();
      }
      else if(v.kind==='igg')antibody(c,v.x,v.y,4.5,v.a,'#ffe3a0');
      else if(v.kind==='plasmid')ring(c,v.x,v.y,4,'#e4b0f5',1.4);
      else {dot(c,v.x,v.y,v.kind==='c3'?3.2:2.5,v.kind==='c3'?'#8df6eb':'#9ac9ff');}
    });
    c.save();if(p.inv>.08 && Math.floor(p.inv*12)%2)c.globalAlpha=.55;
    if(ending&&ending.kind==='loss'&&!ending.reduced){
      var collapse=Math.min(1,ending.elapsed/1.4);
      c.translate(p.x,p.y);c.scale(1-.62*collapse,1-.8*collapse);c.translate(-p.x,-p.y);c.globalAlpha=1-.85*collapse;
    }
    if(g.hero.mode==='cargo'){
      var full=Q.occupancy(p)>=g.capacity;
      if(full)ring(c,p.x,p.y,g.radius*(1.21+.09*Math.sin(g.time*9)),'#ff9291',1.3);
      if(!full){var edible=g.enemies.find(function(e){return !e.dead&&!e.bossSerial&&!e.mirrorFor&&!Q.armoredCaptain(e)&&e.kind!=='cancer'&&e.kind!=='virus'&&!D.infected(e.kind)&&!e.hypha&&(!D.capsule(e.kind)||e.mark)&&g.capacity-Q.occupancy(p)>=D.cargoSlots(e.kind)&&Math.hypot(p.x-e.x,p.y-e.y)<g.radius+e.r+6;});
        if(edible){var a=Math.atan2(edible.y-p.y,edible.x-p.x);ellipse(c,p.x+Math.cos(a)*g.radius*.84,p.y+Math.sin(a)*g.radius*.84,g.radius*.55,g.radius*.25,a,'#7fdbc4');}}
      cell(c,p.x,p.y,g.radius*(full?1.13:1),g.time,p.angle,p.motion,full,p.cargo,false,p);
      if(full){
        var soon=0,remaining=Infinity;
        p.cargo.forEach(function(v){
          var delay=v.dormantUntil?Math.max(0,v.dormantUntil-g.time):(1-v.progress)*Q.cargoDuration(g,v);
          if(delay<remaining){remaining=delay;soon=v.dormantUntil?1-delay/3:v.progress;}
        });
        ring(c,p.x,p.y,g.radius*1.11,'#ffdc81',1.8,-Math.PI/2,-Math.PI/2+TAU*Math.max(0,Math.min(1,soon)));
      }
    }else Art.hero(c,g.heroId,p.x,p.y,g.hitRadius||g.radius,g.time,g);
    if(g.strikeUntil-g.time>.56){
      var length=g.strikeRange*Math.sin((g.strikeUntil-g.time-.56)/.24*Math.PI);
      c.save();c.translate(p.x,p.y);c.rotate(g.strikeAngle);
      if(g.hero.mode==='cargo')ellipse(c,length/2,0,Math.max(1,length/2),5,0,'#87efd9');
      else for(var j=-2;j<=2;j++)dot(c,length,j*length*.13,2.4,'#ffdb93');
      c.restore();
    }
    var danger=p.hp<g.hero.hp*.25||g.hero.mode==='cargo'&&Q.occupancy(p)>=g.capacity;
    if(danger||g.netEnergy>=100)ring(c,p.x,p.y,g.radius+6+2*Math.sin(7*g.time),danger?'#ff736e':'#71ffae',2);
    if(g.readyFlash>g.time){
      var badge=readyIcons[g.readyKey];
      if(!badge){badge=readyIcons[g.readyKey]=document.createElement('canvas');upgradeIcon(badge,g.readyKey);}
      c.drawImage(badge,p.x+17,p.y-17,21,21);
    }
    Art.relicWearables(c,p.x,p.y,g.radius,g.time,g.relics,g.relicState);
    if(g.hero.mode==='summon'){
      var close=g.orbs.filter(function(o){return Math.hypot(o.x-p.x,o.y-p.y)<150;}).slice(0,4);
      close.forEach(function(o,i){c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo((p.x+o.x)/2+9*Math.sin(g.time+i),(p.y+o.y)/2-8,o.x,o.y);stroke(c,'rgba(255,206,165,.61)',1.2);});
    }c.restore();
    Art.beams(c,g);castWave(c,g);
    g.effects.forEach(function(v){
      var q=Math.min(1,v.age/v.duration);c.save();c.globalAlpha=(1-q)*.87;
      if(v.kind==='bloom'){
        c.translate(v.x,v.y);
        for(var i=0;i<8;i++){c.rotate(TAU/8);ring(c,v.r*q*.5,0,v.r*q*.5,v.color,1.6);}
      }else if(v.kind==='spark')dot(c,v.x+v.dx*(2*q-q*q),v.y+v.dy*(2*q-q*q),2.3*(1-q)+.2,v.color);
      else if(v.kind==='hole'){dot(c,v.x,v.y,v.r*(.35+.65*q),'#061611');ring(c,v.x,v.y,v.r*(.35+.65*q),v.color,2.7);}
      else ring(c,v.x,v.y,Math.max(.2,v.r*q),v.color,2.5-q);c.restore();
    });
    if(g.time-g.pickupAt<.12)ring(c,p.x,p.y,g.radius*(1+(g.time-g.pickupAt)*3),'#ffedaa',1.2);
    if(g.rallyUntil>g.time){c.save();c.setLineDash([6,5]);ring(c,p.x,p.y,95,'#ebc06c',1.3);c.restore();}
    if(g.shieldHP>0&&g.shieldUntil>g.time){ring(c,p.x,p.y,g.radius+5,'#a9fbdc',2);ring(c,p.x,p.y,g.radius+8,'rgba(159,225,255,.48)',1);}
    floaters(c,g);if(!ending&&window.ImmuneRender.bars)lifeBar(c,g);c.restore();if(!ending)edgePointers(c,g,h);
    if(g.stick&&!g.stick.fixed){
      var s=g.stick,thumbX=s.x+s.dx*28,thumbY=s.y+s.dy*28;
      dot(c,s.x,s.y,27,'rgba(10,33,45,.06)');ring(c,s.x,s.y,27,'rgba(177,231,223,.62)',1);
      dot(c,thumbX,thumbY,8,'rgba(150,226,216,.17)');ring(c,thumbX,thumbY,8,'rgba(214,248,236,.83)',1);
    }
  }
  function outro(c,summary,progress,h){
    var t=summary.reduced?0.32:progress,x=summary.x,y=summary.y*h,r=Math.max(14,summary.radius);
    var win=summary.won,ink=win?'#adffe1':summary.kind==='timeout'?'#ffdc96':'#ffac9d';
    var spread=1-Math.pow(1-t,3);
    c.save();
    var shade=c.createRadialGradient(x,y,r,x,y,Math.max(h,W)*.86);
    shade.addColorStop(0,'rgba(3,15,24,.12)');shade.addColorStop(.57,'rgba(4,17,28,.56)');shade.addColorStop(1,'rgba(2,10,20,.86)');
    c.fillStyle=shade;c.fillRect(0,0,W,h);
    c.translate(x,y);
    if(summary.bossKind&&!summary.reduced&&t<.72){
      var piece=t/.72,edge=r*1.38,texture=bodyTexture(summary.bossKind,false);
      // Clip the actual specimen sprite into sectors so the final hit is recognizable.
      for(var k=0;k<7;k++){
        var start=k*TAU/7,mid=start+TAU/14,drift=(12+grain(k)*27)*piece;
        c.save();c.globalAlpha=1-piece;c.translate(Math.cos(mid)*drift,Math.sin(mid)*drift+8*piece*piece);
        c.rotate((grain(k+7)-.5)*piece*.9);
        c.beginPath();c.moveTo(0,0);c.arc(0,0,edge*1.45,start,start+TAU/7+.002);c.closePath();c.clip();
        c.drawImage(texture,-edge,-edge,2*edge,2*edge);c.restore();
      }
    }
    c.lineCap='round';c.shadowColor=ink;c.shadowBlur=5;
    c.globalAlpha=.86*(1-.72*t);
    if(summary.kind==='timeout'){
      var dial=r+17;
      ring(c,0,0,dial,ink,1.8);
      for(var i=0;i<12;i++){var a=i*TAU/12;line(c,Math.cos(a)*(dial-4),Math.sin(a)*(dial-4),Math.cos(a)*dial,Math.sin(a)*dial,ink,i%3?1:2);}
      line(c,0,0,0,-dial*.7,ink,2);line(c,0,0,dial*.47,0,ink,2);
      ring(c,0,0,dial+7+spread*18,ink,1,-Math.PI/2,-Math.PI/2+TAU*(1-.88*t));
    }else{
      ring(c,0,0,r+8+spread*(win?103:40),ink,2.2-t*1.3);
      if(win)ring(c,0,0,r+2+spread*69,'#ffeab5',1);
      var count=summary.kind==='barrier'?8:win?26:14;
      for(var j=0;j<count;j++){
        var theta=TAU*(j+grain(j)*.6)/count,gap=grain(j+24);
        var reach=r+9+spread*(18+gap*(win?87:46));
        var px=Math.cos(theta)*reach,py=Math.sin(theta)*reach;
        if(summary.kind==='barrier'||summary.bossBreak||!win){
          var width=(summary.kind==='barrier'?0.72:.44)*TAU/count;
          ring(c,px,py,3+gap*(r*.58),j%3?ink:'#ffeecc',1.3+gap,theta-width,theta+width);
        }else dot(c,px,py,1.2+gap*1.7,j%4?ink:'#ffe9a8');
      }
    }
    c.restore();
  }
  function report(record) {
    var cv=document.createElement('canvas');cv.width=750;cv.height=1100;var c=cv.getContext('2d');
    var navy='#132d40',paper='#f3f4e8',mint='#abf4d6',purple='#524583';
    var meta=record.report,hero=D.heroes[record.hero],map=D.maps[record.map],endless=!record.stage;
    var rank=window.Campaign.rank(record.time),won=meta&&meta.won,stain=meta&&meta.stain;
    if(stain==='giemsa'){paper='#f5e7ed';navy='#472b49';mint='#f4badd';purple='#773e66';}
    if(stain==='aurora'){paper='#e0f7ff';navy='#163657';mint='#8ce3ed';purple='#2c6a96';}
    if(stain==='sunset'){paper='#ffeac8';navy='#582b21';mint='#ffc583';purple='#a14625';}
    if(stain==='orchid'){paper='#f2e8ff';navy='#31204a';mint='#d5affd';purple='#633c9c';}
    if(stain==='phase'){paper='#f6edcf';navy='#163d43';mint='#dfcd83';purple='#35666a';}
    function label(s,x,y,size,color,bold,max){
      c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px "PingFang SC","Microsoft YaHei",Arial,sans-serif';
      if(max)c.fillText(s,x,y,max);else c.fillText(s,x,y);
    }
    function box(x,y,w,h,r,color){drawRoundRect(c,x,y,w,h,r);c.fillStyle=color;c.fill();}
    function paragraph(s,x,y,width,size){
      var buf='';c.font=size+'px "PingFang SC",Arial,sans-serif';c.fillStyle=navy;
      Array.from(s).forEach(function(ch){if(c.measureText(buf+ch).width>width){c.fillText(buf,x,y);buf='';y+=size*1.5;}buf+=ch;});c.fillText(buf,x,y);
    }
    c.fillStyle=paper;c.fillRect(0,0,750,1100);
    for(var i=0;i<1700;i++){dot(c,grain(i+31)*750,grain(i+1800)*1100,.6+grain(i)*.8,'rgba(46,77,90,.085)');}
    for(i=0;i<3;i++){c.fillStyle=[navy,'#77c7b7','#bdabe6'][i];c.fillRect(i*250,0,250,10);}
    box(42,39,34,34,10,navy);line(c,49,56,69,56,mint,3);line(c,59,46,59,66,mint,3);
    label('免疫观测站',88,66,23,navy,true);var station=endless?'无尽深渊 · '+rank.title:'第 '+record.stage+' 关 · '+window.Campaign.stages[record.stage-1].name;
    c.save();c.textAlign='right';label(station,706,65,22,'#436559',true,408);c.restore();
    line(c,42,89,708,89,'#93aaa9',1.3);
    var fc=window.FieldCollection;label(fc.warning,43,118,17,navy,true);
    var accent=won?'#17694f':endless?'#524583':'#a33b34';
    label('免疫防线 · 巡逻战报',43,175,31,navy,true);
    label(endless?'无尽巡逻结束':won?'关卡完成':'关卡失败',38,264,endless?58:77,accent,true,451);
    c.save();c.translate(576,211);c.rotate(-.13);
    // A scalloped die-cut specimen sticker sits over the print halftone.
    for(var row=-6;row<=6;row++){for(var col=-7;col<=7;col++){
      if(col*col+row*row<54)dot(c,col*12,row*12,2.8,'#9faaa9');
    }}
    c.save();c.shadowColor='rgba(41,75,85,0.333)';c.shadowBlur=6;c.shadowOffsetY=4;
    var pts=[];for(i=0;i<36;i++){var a=i*TAU/36,r=i%2?70:77;pts.push({x:Math.cos(a)*r,y:Math.sin(a)*r});}
    blob(c,pts);c.fillStyle='#b9abe6';c.fill();stroke(c,'#fffef2',8);c.restore();
    var stickerRadius=hero.mode==='cargo'?51:record.hero==='dc'?32:41;
    if(hero.mode==='cargo')cell(c,0,0,stickerRadius,2.8,-.4,.4,false,[],true);
    else Art.hero(c,record.hero,0,0,stickerRadius,1);
    if(meta&&Array.isArray(meta.relics))Art.relicWearables(c,0,0,stickerRadius,1,meta.relics);
    box(-78,51,156,31,14,navy);c.textAlign='center';label(won?'CLEARED':endless?'ENDLESS':'FAILED',0,73,18,mint,true);c.restore();
    label(meta?meta.reason:map.name+' · '+hero.name,43,315,24,accent,true,660);
    box(40,341,670,147,23,navy);
    line(c,365,363,365,463,'#577383',1.2);
    label('存活时长',64,386,22,'#b4e7df');label(record.map==='tumor'?'清除目标总数':'清除菌落总数',396,386,22,'#b4e7df');
    label(D.clock(record.time),61,455,60,'#f5fff4',true);label(String(record.kills),393,455,60,'#f5fff4',true);
    label(meta?'战斗风格':'巡逻称号',46,542,24,navy,true);
    c.save();c.translate(375,609);c.rotate(-.027);
    box(-326,-43,652,86,16,'#dfd7ef');drawRoundRect(c,-326,-43,652,86,16);stroke(c,purple,3);
    c.setLineDash([8,5]);drawRoundRect(c,-318,-35,636,70,11);stroke(c,'#8073a8',1.7);c.setLineDash([]);
    c.textAlign='center';label(meta?meta.persona:rank.title,0,15,40,purple,true,593);c.restore();
    label(meta?'本局超武':'巡逻进度',46,710,23,navy,true);
    label(map.short+'巡逻 · '+hero.name+(meta?' · +'+meta.atp+' ATP':''),225,710,20,navy,false,475);
    var badges=meta?meta.supers.filter(function(k){return D.supers[k];}).map(function(k){var ev=meta.evolution;
      return ev?({storm:'风暴',mac:'MAC',synapse:'突触',matrix:'矩阵',bloom:'莲华'})[k]+' '+Number(ev.levels[k]):D.supers[k].name;}):
      ['等级 Lv.'+record.level,'纪元 '+record.epoch];
    (badges.length?badges:['本局未解锁']).forEach(function(s,j){
      var width=Math.min(301,Math.floor((669-13*(badges.length-1))/(badges.length||1))),x=46+j*(width+13);box(x,729,width,48,22,badges.length?'#ffdf8f':'#dce5dc');
      label(badges.length?'✦':'○',x+15,762,24,navy,true);label(s,x+43,760,21,navy,true,width-52);
    });
    label(meta&&meta.evolution?'进化配装 · 追猎 '+meta.evolution.hunt+' · 记忆 '+meta.evolution.memory:'本局进化配装',45,810,21,navy,true);
    for(var slot=0;slot<6;slot++){var xx=49+slot*66;box(xx,825,54,52,10,'#d8e6dd');var skill=record.skills[slot];if(skill&&D.upgrades[skill.key]){
      var iconCanvas=surface(80);upgradeIcon(iconCanvas,skill.key);c.drawImage(iconCanvas,xx+8,826,38,38);label('Lv.'+skill.level,xx+11,873,14,navy,true);}}
    var k=meta&&meta.specimen;
    if(k&&D.species[k]){enemy(c,{kind:k,r:18,x:480,y:850,angle:-.35},1);label(D.species[k].danger+' · '+D.species[k].name,509,856,16,navy,true,185);}
    var stamps=meta?meta.stamps:[];
    if(stamps.length){
      var space=560/stamps.length,r=Math.min(23,space*.45);
      label('成就印章',47,911,17,navy,true);
      stamps.forEach(function(k,j){fc.stamp(c,k,152+j*Math.min(space,55),903,r,true);});
    }
    var tipY=stamps.length?934:891;
    box(40,tipY,670,58,13,'#d7ebe6');paragraph(meta?meta.tip:map.info,54,tipY+23,639,16);
    line(c,42,1003,705,1003,'#839a9a',1.2);
    label(fc.warning,45,1027,18,navy,true,660);paragraph(fc.statement,45,1053,658,15);
    return cv.toDataURL('image/png');
  }
  window.ImmuneRender={bars:true,enemy:enemy,cell:cell,ground:ground,cover:cover,frame:frame,outro:outro,report:report,icon:icon,slots:slots,upgradeIcon:upgradeIcon};
}());

;
(function(){
  'use strict';
  var D=window.ImmuneData,R=window.ImmuneRender,Art=window.PatrolArt;
  var statement='免责与科普声明：本作系基于免疫学灵感创作的艺术化策略游戏，为保障游玩趣味对噬菌体宿主范围、抗体分泌及细胞吞噬机制进行了戏剧化改编，不代表完全严谨的生物学或医学事实。';
  var warning='虚拟游戏战报 · 免疫防线创意模拟（非真实医学检验，娱乐设定请勿当真）';
  // All seal motifs use the same 32-unit engraving grid.
  var dies=[
    'M4 19Q2 12 10 8L19 4Q25 2 28 9M28 15Q29 21 22 25L14 29Q6 31 4 24M19 8L14 15L19 16L12 24M2 6L6 10M25 26L29 29',
    'M4 14C4 6 15 5 15 13S4 23 4 14ZM17 12C17 5 28 3 28 11S17 20 17 12ZM4 24L15 21M9 29L25 23',
    'M16 2L27 6V16Q26 24 16 29Q6 24 5 16V7ZM8 17L24 13M14 8L18 22',
    'M16 2L23 6V14L16 18L9 14V6ZM16 18V24M11 24H21M12 20L6 23L3 29M20 20L26 23L29 29M13 23L10 29M19 23L22 29',
    'M5 26Q3 24 6 21L13 15L12 6Q13 2 16 4L18 13L24 7Q28 5 28 9L20 18L9 28Q7 29 5 26Z',
    'M16 2L28 9V23L16 30L4 23V9ZM9 16L14 21L23 11',
    'M5 11H23L21 25Q14 30 8 24ZM23 13Q32 12 27 20L23 21M3 29H26M9 8Q5 5 10 2M15 8Q11 5 16 2M21 8Q17 5 22 2',
    'M15 3Q3 8 8 19Q11 25 18 24Q6 32 3 18Q1 7 15 3ZM22 7L17 16H22L19 24L28 13H23L27 7Z',
    'M6 20A4 4 0 1 0 11 25A4 4 0 0 0 6 20ZM19 23A4 4 0 1 0 24 27A4 4 0 0 0 19 23ZM11 21L25 4M20 22L8 5M2 12L7 13M26 16L31 16',
    'M16 1L19 11L28 6L22 14L31 17L21 20L26 28L18 23L15 31L12 22L3 26L9 18L1 14L11 12L7 4L14 10Z',
    'M3 12Q5 1 15 8Q25 0 29 12Q31 18 16 30Q5 23 3 17M1 16H10L13 10L16 21L19 14L22 16H31',
    'M16 3L19 12L29 15L20 19L17 29L13 20L3 17L12 13ZM4 5L7 7M25 6L28 3M4 27L7 24M26 25L28 28',
    'M6 11L4 4L11 8L16 2L21 8L28 4L26 11ZM16 22C9 9 0 16 4 23C8 30 13 26 16 22C22 10 33 18 28 24C24 30 19 26 16 22Z',
    'M4 20L9 7L15 12L20 4L28 16L23 27L15 23L7 28ZM9 7L12 18L6 23M20 4L17 16L23 21',
    'M2 16Q15 -2 30 16Q16 33 2 16ZM12 16A4 4 0 1 0 20 16A4 4 0 1 0 12 16Z',
    'M4 11L9 16L13 6L17 15L23 5L24 16L29 10L25 25H8ZM9 29H24',
    'M16 3V29M3 16H29M6 16A10 10 0 1 1 26 16A10 10 0 1 1 6 16',
    'M10 3L13 11L21 14L13 17L10 25L7 17L2 14L7 11ZM23 16L29 23L23 30L17 23Z',
    'M16 28Q2 25 3 9Q16 10 16 28Q30 25 29 9Q16 10 16 28M10 11L16 2L22 11',
    'M3 3H13V13H3ZM19 3H29V13H19ZM3 19H13V29H3ZM19 19H29V29H19Z',
    'M2 21H30M6 26H26M8 21A8 8 0 0 1 24 21M16 2V9M3 8L8 12M29 8L24 12',
    'M6 5H26L9 27H23ZM3 3H29M4 29H28M12 10H20'
  ];
  var inks=['#b0474a','#21816d','#996723'];
  function stamp(c,key,x,y,r,earned,paper){
    var i=Object.keys(D.achievements).indexOf(key),ink=earned?inks[[0,0,1,1,1,2,1,2,1,2,0,2,2,2,1,0,0,2,1,1,2,0][i]]:'#70808a';
    c.save();c.translate(x,y);c.scale(r/24,r/24);c.rotate(earned?((i%5)-2)*.065:0);
    c.lineWidth=1.3;c.strokeStyle=ink;c.fillStyle=paper||(earned?'#ede7cb':'#263744');
    c.beginPath();c.arc(0,0,23,0,Math.PI*2);c.fill();
    if(!earned)c.setLineDash([2,3]);c.stroke();c.setLineDash([]);
    c.beginPath();c.arc(0,0,20,0,Math.PI*2);c.lineWidth=.8;c.stroke();
    c.translate(-14,-14);c.scale(.875,.875);c.lineWidth=2;c.lineCap='round';c.lineJoin='round';
    c.stroke(new Path2D(dies[i]||dies[0]));c.restore();
  }
  function sealCanvas(cv,key,earned){
    cv.width=cv.height=112;stamp(cv.getContext('2d'),key,56,56,54,earned);
  }
  var encounterStage={malassezia:3,moraxella:4,campy:6,staph:1,pneumo:2,rod:2,latent:3,phage:3,tb:4,ecoli:4,pylori:5,candida:5,boss:5,bifido:6,strepto:2,salmonella:6,meningo:7,clostrid:6,cmv:7,acineto:7,boss_cdiff:6,boss_crypto:7,boss_biofilm:8,boss_chain:9};
  function habitat(k){
    if(k==='cancer')return '无尽 · 肿瘤战场';
    var stage=encounterStage[k];return '第 '+stage+' 关 · '+D.maps[window.Campaign.stages[stage-1].map].short;
  }
  function known(k){
    var p=window.PatrolProfile.data;
    return p.introduced.indexOf('species/'+k)>=0||(p.atlas[k]&&p.atlas[k].kills>0);
  }
  function specimen(cv,k,size,t){
    R.icon(cv,k,size,t);
    if(known(k))return;
    var c=cv.getContext('2d');c.save();c.globalCompositeOperation='source-in';c.fillStyle='#28616a';c.fillRect(0,0,size,size);
    c.globalCompositeOperation='source-over';c.textAlign='center';c.fillStyle='#b4d9d6';c.font='bold '+Math.round(size*.44)+'px sans-serif';
    c.shadowColor='#82e7dd';c.shadowBlur=3;c.fillText('?',size/2,size*.66);c.restore();
  }
  function landscape(cv,map,t,locked){
    if(cv.width!==216||cv.height!==132){cv.width=216;cv.height=132;}
    var c=cv.getContext('2d'),h=220;c.save();c.scale(.6,.6);c.fillStyle={skin:'#3b2839',lung:'#204859',gut:'#4e3a36',brain:'#272540',tumor:'#422139'}[map];c.fillRect(0,0,360,h);
    Art.organ(c,{map:map,time:t,windUntil:t+1,windDir:1,fibrinNets:[{x:2,y:50,xx:250,yy:157},{x:50,y:204,xx:331,yy:51},{x:72,y:194,xx:340,yy:82}]},h);
    if(map==='gut'){for(var i=0;i<3;i++){c.save();c.translate(72+i*92+Math.cos(t*.7+i)*13,62+i*20);c.rotate(i-.5);Art.special(c,'bifido',15,t);c.restore();}}
    if(map==='tumor')for(var j=0;j<3;j++)R.enemy(c,{kind:'cancer',x:105+74*j,y:102+30*Math.cos(j*4+t*.6),r:j===1?42:29,angle:t*.24+j},t);
    if(map==='brain'){c.beginPath();for(i=0;i<11;i++)c.lineTo(24+i*31,102+15*Math.sin(i*2.8+t));c.strokeStyle='#b0a4ef';c.lineWidth=2;c.stroke();}
    if(locked){c.fillStyle='rgba(11,24,39,.58)';c.fillRect(0,0,360,h);c.strokeStyle='#d7e9e8';c.lineWidth=5;
      c.strokeRect(164,106,34,24);c.beginPath();c.arc(181,106,12,Math.PI,Math.PI*2);c.stroke();}
    c.restore();
  }
  window.FieldCollection={statement:statement,warning:warning,known:known,habitat:habitat,stamp:stamp,sealCanvas:sealCanvas,specimen:specimen,landscape:landscape};
}());

;
(function () {
  'use strict';

  window.ImmuneScience = {
    tabs: [
      { id: 'lines', label: '三道防线' },
      { id: 'cells', label: '白细胞图谱' },
      { id: 'microbes', label: '体内病原体' },
      { id: 'truth', label: '游戏vs科学' }
    ],

    lines: [
      {
        speciesIcon: 'bifido',
        badge: '第一道防线 · 物理化学与共生屏障',
        title: '皮肤黏膜与正常菌群的天然城墙',
        body: '皮肤角质层和细胞间的紧密连接挡住许多微生物。呼吸道黏液黏住异物，纤毛摆动将它们送往咽部，这叫黏液纤毛清除。泪液和唾液的溶菌酶能破坏部分细菌的细胞壁，胃酸也能杀灭许多随食物进入的微生物。双歧杆菌等肠道共生菌占据空间、争夺营养，也能产生短链脂肪酸，帮助维持屏障。'
      },
      {
        heroIcon: 'neutrophil',
        badge: '第二道防线 · 先天性（固有）免疫',
        title: '数分钟至数小时内启动的快速反应部队',
        body: '组织里的巨噬细胞会通过模式识别受体感知细菌脂多糖、真菌 β-葡聚糖等分子，吞入异物并发出信号。中性粒细胞随即赶来，NK 细胞巡查异常的宿主细胞。嗜碱性粒细胞也参与先天免疫，能释放组胺等信号分子。补体也会加入：C3b 给微生物做标记，让吞噬更容易；C5b 至 C9 组成的攻膜复合物可以在部分细菌膜上打孔。'
      },
      {
        heroIcon: 'dc',
        badge: '第三道防线 · 适应性（获得性）免疫',
        title: '识别特定抗原，保留免疫记忆',
        body: '前两道防线仍在工作时，树突状细胞就能把抗原带到淋巴结，启动能识别它的初始 T 细胞。B 细胞用自己的受体识别抗原，常在辅助性 T 细胞帮助下增殖，分化出的浆细胞分泌 IgG、IgA 或 IgM 等抗体。CD8⁺ T 细胞则清除受感染的宿主细胞。留下的记忆 T、B 细胞让再次应答加快，这是疫苗发挥作用的重要原理。'
      }
    ],

    cells: [
      {
        heroIcon: 'monocyte',
        name: '单核细胞（Monocyte）',
        meta: '白细胞护卫 · 肾形核',
        body: '浅蓝色细胞里有一个弯弯的细胞核。血液中的单核细胞能吞噬微生物，也会向周围的免疫细胞传递信号。进入组织后，有些会分化为巨噬细胞。'
      },
      {
        heroIcon: 'eos',
        name: '嗜酸性粒细胞（Eosinophil）',
        meta: '双叶核 · 橙红色颗粒',
        body: '中间像一副眼镜的两团紫色结构，是一个细胞核的两叶。周围的橙红色颗粒储存着多种蛋白。释放到细胞外后，这些蛋白可以损伤寄生虫，也可能伤及附近组织。嗜酸性粒细胞还参与过敏性炎症。'
      },
      {
        skillIcon: 'mast',
        name: '肥大细胞（Mast cell）',
        meta: '驻留组织 · 颗粒中储存组胺',
        body: '在皮肤、呼吸道和消化道等处，肥大细胞能快速释放组胺。它和血液中的嗜碱性粒细胞都能通过表面的高亲和力受体结合 IgE，却是两类不同的细胞。'
      },
      {
        heroIcon: 'baso',
        name: '嗜碱性粒细胞（Basophil）',
        meta: '深紫色颗粒 · 组胺与过敏反应',
        body: '看图里密密麻麻的紫色小点。它们是染色后能看到的颗粒，里面储存着组胺。嗜碱性粒细胞在血液中很少见。过敏原把细胞表面的多个 IgE 抗体连在一起时，细胞就可能释放颗粒里的物质，这个过程叫脱颗粒。'
      },
      {
        heroIcon: 'neutrophil',
        name: '中性粒细胞（Neutrophil）',
        meta: '分叶核 · 快速抵达炎症现场',
        body: '它通常是成人血液中数量最多的白细胞，细胞核常分成 2–5 叶。它能吞噬细菌、释放抗微生物颗粒，也能将含 DNA 的染色质及颗粒蛋白释放到胞外，形成黏住微生物的诱捕网（NETs）。脓液中常有大量中性粒细胞及组织碎屑。'
      },
      {
        heroIcon: 'macrophage',
        name: '巨噬细胞（Macrophage）',
        meta: '组织驻留 · 吞噬与清除',
        body: '有些组织巨噬细胞在胚胎期就已定居，脑内的小胶质细胞就是例子；另一些由血液单核细胞补充。吞入的颗粒被包在吞噬体中，随后与溶酶体融合。酸性环境有利于水解酶工作，NADPH 氧化酶在呼吸爆发中促进活性氧生成，帮助清除微生物。它们还回收凋亡的自身细胞。'
      },
      {
        heroIcon: 'nk',
        name: '自然杀伤细胞（NK Cell）',
        meta: '固有淋巴细胞 · 识别细胞异常',
        body: 'NK 细胞综合判断靶细胞表面的激活和抑制信号。健康有核细胞表面的 MHC-I 通常提供抑制信号。MHC-I 减少或出现应激信号时，NK 更容易启动攻击。NK 细胞与靶细胞紧密接触，形成免疫突触，再向接触面释放穿孔素和颗粒酶，诱导靶细胞凋亡。'
      },
      {
        heroIcon: 'dc',
        name: '树突状细胞（Dendritic Cell）',
        meta: '树枝状突起 · 专职抗原呈递',
        body: '它在皮肤、黏膜等组织采集抗原。感知危险后，许多树突状细胞会成熟并迁往引流淋巴结，把抗原肽展示在 MHC 分子上：MHC-II 面向 CD4⁺ T 细胞，MHC-I 面向 CD8⁺ T 细胞。它尤其善于启动初始 T 细胞，把组织中的发现传给适应性免疫系统。'
      },
      {
        skillIcon: 'ctl',
        name: 'T 淋巴细胞（T Cell）',
        meta: '胸腺成熟 · 识别细胞展示的抗原',
        body: 'T 细胞能识别其他细胞通过 MHC 分子展示的抗原肽。CD4⁺ 辅助性 T 细胞能帮助 B 细胞产生抗体。游戏中蓝色的 T 代表细胞毒性 T 细胞（CTL），它们通常带有 CD8，能识别并清除受感染的细胞和部分癌细胞。'
      },
      {
        skillIcon: 'turret',
        name: 'B 淋巴细胞（B Cell）',
        meta: '骨髓成熟 · 抗体与免疫记忆',
        body: '图中金色的 Y 代表抗体。B 细胞用表面的受体直接识别抗原。活化后，一部分分化为浆细胞，大量分泌抗体。另一部分成为记忆 B 细胞，再次遇到同一种抗原时，能更快地作出应答。'
      }
    ],

    microbes: [
      {speciesIcon:'malassezia',name:'糠秕马拉色菌',meta:'Malassezia furfur · 皮肤上的酵母',body:'马拉色菌是真菌，也是正常皮肤菌群的一员。看橙色细胞边上那颗小球，图里画的是正在出芽的酵母。游戏用橙环为出芽倒计时。'},
      {speciesIcon:'moraxella',name:'卡他莫拉菌',meta:'Moraxella catarrhalis · 成对的球菌',body:'两颗蓝色小球挨在一起，表现的是双球菌形态。卡他莫拉菌可定居在人的上呼吸道。游戏里它会在肺泡关卡登场，亮起蓝光后连冲两次。'},
      {speciesIcon:'campy',name:'空肠弯曲菌',meta:'Campylobacter jejuni · 弯曲杆菌',body:'空肠弯曲菌的菌体细长弯曲，显微镜下能看到逗号形、S 形或海鸥展翅般的轮廓。图中选用海鸥形，方便在肠道关卡一眼认出它。'},
      {speciesIcon:'strepto',name:'珠链与双球',meta:'化脓性链球菌 · 脑膜炎奈瑟菌',body:'化脓性链球菌常排成链。脑膜炎奈瑟菌常见凹面相对的成对球菌。游戏把这两种形态分别画成珊瑚色珠链与咖啡豆形双球。'},
      {speciesIcon:'boss_cdiff',name:'芽孢与荚膜',meta:'艰难梭菌 · 新型隐球菌',body:'芽孢是部分细菌的休眠形态，艰难梭菌能形成芽孢。新型隐球菌属于真菌，其酵母样细胞外有多糖荚膜。巨兽身边的三颗倒计时子核与母体的镜像是关卡里的战斗机关。'},
      {
        speciesIcon: 'staph',
        name: '金黄色葡萄球菌与耐药株 MRSA',
        meta: '革兰氏阳性球菌 · 皮肤软组织感染常见菌',
        body: '它可以定居在皮肤或鼻腔，也可能引起感染。MRSA 是耐甲氧西林金黄色葡萄球菌的简称。它对包括甲氧西林在内的多种 β-内酰胺类抗生素具有耐药性；游戏里紫金色的菌王是这一特性的视觉改编。'
      },
      {
        speciesIcon: 'pneumo',
        name: '肺炎链球菌与多糖荚膜',
        meta: '革兰氏阳性双球菌 · 调理吞噬经典模型',
        body: '显微镜下常见一对菌体相连。许多菌株外有多糖荚膜，会妨碍吞噬细胞识别和吞入。细菌表面的 IgG 抗体会露出 Fc 段，补体 C3b 也可沉积在菌体表面。吞噬细胞用相应受体抓住这些“把手”，就更容易吞入菌体。免疫学把这种帮助识别与吞噬的作用叫作调理作用。'
      },
      {
        speciesIcon: 'tb',
        name: '结核分枝杆菌（Mycobacterium tuberculosis）',
        meta: '抗酸杆菌 · 分枝菌酸蜡质壁 · 胞内潜伏高手',
        body: '它的细胞壁富含分枝菌酸等脂质，常被形容为蜡质外衣。它生长缓慢，被吞入后仍可能在巨噬细胞内存活。辅助性 T 细胞发出的干扰素 γ 等信号有助于激活巨噬细胞，控制感染。游戏里的双槽占用是对清除难度的简化。'
      },
      {
        speciesIcon: 'pylori',
        name: '幽门螺杆菌与铜绿假单胞菌',
        meta: '革兰氏阴性菌 · 微环境改造与生物被膜',
        body: '幽门螺杆菌呈弯曲或螺旋形，能生活在胃黏液层，其尿素酶有助于缓冲局部酸性。铜绿假单胞菌又称绿脓杆菌，可以形成生物被膜：微生物被多糖、蛋白质和胞外 DNA 等组成的基质包围。游戏中的紫色氨云和绿色黏液分别借用了这两种现象。'
      },
      {
        speciesIcon: 'candida',
        name: '白色念珠菌、病毒与细菌质粒接合',
        meta: '真菌双相形态 · 胞内病毒 · 耐药基因水平转移',
        body: '白色念珠菌是真菌，可呈酵母样或菌丝形态。病毒没有细胞结构和自己的核糖体，依赖宿主细胞增殖，针对细菌的抗生素无法治疗病毒感染。细菌之间还可能通过接合传递质粒；有些质粒携带耐药性状，这与病毒感染是两种不同过程。'
      }
    ],

    truth: [
      {
        title:'补体会追着队长打吗？',
        heroIcon:'macrophage',
        myth:'补体追猎锁定重装队长。击败领主或进入新纪元后，可继续强化技能。',
        fact:'补体 C3b 可以标记微生物，帮助吞噬细胞识别。记忆 B、T 细胞能在再次遇到相应抗原时更快应答。自动锁敌、按生命比例扣血和无限升级都是游戏设定。'
      },
      {
        title:'乳铁蛋白能把敌人锁住吗？',
        heroIcon:'neutrophil',
        myth:'防御素和乳铁蛋白各升到 3 级，合成锁铁莲华。纤维束缚定身，修复波回血消弹。',
        fact:'乳铁蛋白能结合铁，使一些微生物更难获取铁。部分防御素能破坏细菌的膜。减速、定身和修复波都是游戏里的技能效果。'
      },
      {
        title: '巨噬细胞真的会挥拳吗？',
        heroIcon: 'macrophage',
        myth: '靠近首领会自动使出伪足重击或颗粒攻击。中性粒细胞每触杀四个非病毒敌人可触发颗粒酸波。',
        fact: '巨噬细胞伸出伪足包围并吞入颗粒。中性粒细胞可释放颗粒内容物。挥击、酸波、固定次数和超武配方都是游戏设计。'
      },
      {
        title: '白细胞吞菌会掉碎片吗？',
        heroIcon: 'monocyte',
        myth: '血脑屏障里，护卫吞菌掉碎片，10 片换一名护卫。中性粒细胞开局 60 秒不自然掉血。',
        fact: '白细胞是许多种免疫细胞的统称。游戏里的护卫取材于单核细胞。它会把吞入的细菌包在囊泡里处理。碎片、装备位和耗血倒计时都是游戏规则。'
      },
      {
        title: '赤链女王的珠弹从哪儿来？',
        speciesIcon: 'boss_chain',
        myth: '女王锁定方向，沿着红线发射珠弹。回响珠能在敌人之间传递伤害。',
        fact: '显微镜下，化脓性链球菌常像一串珠子。珠弹和遗物的设计借用了这种排列。'
      },
      {
        title: '看到出芽和双球就要躲开吗？',
        speciesIcon: 'malassezia',
        myth: '酵母六秒出芽，双球连续冲刺，弯杆左右摆动追击。',
        fact: '出芽是酵母的一种繁殖方式。双球和弯杆描述的是外形。固定的倒计时、冲刺和追击路线都是游戏设计。皮肤和呼吸道也住着许多与人共处的微生物。'
      },
      {
        title: '嗜酸性粒细胞撒出的网是什么？',
        heroIcon: 'eos',
        myth: '嗜酸性颗粒命中后溅射。主动技能在目标脚下织网，敌人减速并持续受伤。',
        fact: '研究观察到，部分活的嗜酸性粒细胞能释放线粒体 DNA（mtDNA），和颗粒蛋白一起形成胞外诱捕网。另一些网来自细胞裂解释放的核 DNA。这里的网丝用的是 DNA，mRNA 的主要作用是传递蛋白质合成信息。'
      },
      {
        title: 'IgE 一碰到细胞就会释放组胺吗？',
        skillIcon: 'mast',
        myth: 'B 细胞发出的 IgE 碰到肥大细胞会引发小范围组胺释放，碰到嗜碱性粒细胞会把本轮剩余冷却减半一次。',
        fact: 'B 细胞可分化为分泌 IgE 的浆细胞。IgE 先结合肥大细胞或嗜碱性粒细胞表面的受体。典型过敏反应中，还要有过敏原把多个结合了 IgE 的受体连起来，才会触发脱颗粒。游戏省略了交联这一步。'
      },
      {
        title: '首领遗物和升级会改变免疫速度吗？',
        skillIcon: 'haste',
        myth: '可同时预装三件遗物，升级普攻、缩短主动冷却，还能给整场战斗加速。',
        fact: '免疫细胞会随周围信号改变活动。遗物槽、固定增伤和冷却比例都是游戏规则，倍速只改变这局游戏的时间流速。'
      },
      {
        title: '组胺能把敌人推开吗？',
        heroIcon: 'baso',
        myth: '释放组胺可清除普通 B 级敌人，让普通 A 级敌人生命减半、退到场边。',
        fact: '组胺是信号分子。它能让局部小血管扩张，也能让更多液体从血管进入组织，所以皮肤可能发红、肿起。游戏把这些变化画成一圈冲击波，现实中的组胺没有击退效果。'
      },
      {
        title: '癌细胞也会成为免疫靶标吗？',
        speciesIcon: 'cancer',
        myth: '肿瘤战场的癌细胞只能分裂一次，受到 NK 光束和细胞毒性 T 细胞的双倍伤害。',
        fact: '癌细胞源自自身细胞。NK 细胞能识别部分异常细胞，细胞毒性 T 细胞可以识别靶细胞展示的特定抗原。分裂时限、双倍伤害和击杀回血都是游戏规则。'
      },
      {
        title: 'NK 细胞能同时发射三束光吗？',
        heroIcon: 'nk',
        myth: 'NK 平时最多打三个目标，无尽四分钟后近身可多打一束，射速提高 25%，还能闪避碰撞。',
        fact: '光束让你看清 NK 选中了谁。真实的 NK 细胞与靶细胞接触后，会把颗粒中的穿孔素和颗粒酶释放到接触面。光束和闪避是游戏设定。'
      },
      {
        title: 'B 和 T 细胞真的会绕圈吗？',
        skillIcon: 'ctl',
        myth: '蓝色 T 细胞守内圈，金色 B 细胞守第二圈。两队反向环绕，每升一级多一名伙伴。',
        fact: '免疫细胞会在血液、淋巴和组织之间巡逻，接收周围的化学信号来改变方向。双环让你一眼看清两队的位置和人数，人体内没有固定的巡逻轨道。'
      },
      {
        title: '噬菌体能击败所有菌王吗？',
        speciesIcon: 'phage',
        myth: '触碰 T4 噬菌体，就能锁定并攻击耐药菌王。',
        fact: '噬菌体有宿主范围。经典 T4 噬菌体识别特定大肠杆菌的受体，不能感染人体细胞或游戏里的金葡菌王。'
      },
      {
        title: '抗体从哪儿来？',
        heroIcon: 'dc',
        myth: '树突状细胞开局自带两名 B 细胞伙伴，沿途发射 Y 形抗体。无尽两分钟后，军团优先清理近身小怪。',
        fact: '树突状细胞向 T 细胞呈递抗原。大量分泌抗体的是由 B 细胞分化而来的浆细胞；抗体随后进入血液、组织液等部位发挥作用。'
      },
      {
        title: '吞噬一次要多久？',
        heroIcon: 'macrophage',
        myth: '把细菌吞进槽位，一两秒后就能消化并回血。',
        fact: '吞入颗粒只是开始，还要经历吞噬体成熟、酸化和酶解，常以数十分钟到数小时计，具体时间取决于细胞与被吞入的物质。难清除的微生物还可能伤害吞噬细胞。'
      },
      {
        title: '活性氧会损伤屏障吗？',
        skillIcon: 'ros',
        myth: '在脑图引爆活性氧，会立刻扣除固定比例的屏障完整度。',
        fact: '过量活性氧和炎症信号可能损伤脑血管内皮及其紧密连接，改变血脑屏障通透性。损伤程度随位置、强度和持续时间而变，现实中没有固定扣分。'
      },
      {
        title: '耐药菌为何会增多？',
        speciesIcon: 'staph',
        myth: '抗生素空投会清除七成普通菌，五秒后刷新耐药潮。',
        fact: '抗生素影响敏感菌，也可能扰动共生菌群。在药物选择压力下，原先就能耐受药物的细菌更容易存活、增殖，群体中的耐药比例随之上升。'
      }
    ]
  };
  window.ImmuneScience.drawIcon=function(cv,item,t){
    var render=window.ImmuneRender;
    if(item.speciesIcon){render.icon(cv,item.speciesIcon,48,t);return;}
    var ratio=Math.min(window.devicePixelRatio||1,2),side=Math.ceil(48*ratio);
    if(cv.width!==side||cv.height!==side)cv.width=cv.height=side;
    var ctx=cv.getContext('2d');ctx.setTransform(side/48,0,0,side/48,0,0);ctx.clearRect(0,0,48,48);
    if(item.heroIcon==='macrophage')render.cell(ctx,24,24,16,t,-.2,.12,false,[],true);
    else window.PatrolArt.hero(ctx,item.heroIcon,24,24,16,t);
  };
}());

;
(function(){
  'use strict';
  var D=window.ImmuneData;
  // Keep all counters on the run or in super, both serialized with the checkpoint.
  var hunts=[[1,8,5],[1,10,4],[2,10,4],[2,12,3.5],[3,12.5,3]];
  var stormDamage=[78,110,150,210,300],stormRadius=[155,170,185,200,220];
  var memory={
    power:['杀伤','全体固定伤害 +15%','basic'],
    focus:['精准','对队长和首领的固定伤害 +25%','ctl'],
    guard:['防御','减轻所受伤害，最高减免 60%','veil'],
    metabolism:['代谢','增加经验与每 5 秒回血量','mend'],
    amplify:['超武','全部超武固定伤害 +25%','bloom']
  };
  function xp(level){return level<=20?D.nextXP(level):Math.min(2000,716+40*(level-20));}
  function init(g){
    if(g.mode!=='endless')return;
    var next=xp(g.level);
    if(g.next>next)g.xp*=next/g.next;
    g.next=next;
    Object.keys(g.super).forEach(function(k){g.super[k]=Number(g.super[k]);});
    // A legacy run keeps its progress and receives one current choice, never a backlog.
    if(g.memoryEpoch==null)g.memoryEpoch=Math.max(9,Math.floor(g.time/120)-1);
    if(g.time>=480&&!g.hunt)g.hunt=1;
    g.freePicks=g.freePicks||0;
    // Old checkpoints can contain dozens of captains. Revert excess promotions
    // without deleting enemies, changing the remaining HP fraction or granting XP.
    var left=window.Campaign.captainLimit(g.time);
    g.enemies.forEach(function(e){
      if(e.captain&&!e.dead&&--left<0){
        e.captain=false;e.r/=1.35;e.max/=2;e.hp/=2;
      }
    });
  }
  function tick(g,ops){
    if(g.time>=480&&!g.hunt){g.hunt=1;ops.notice('补体追猎 · 自动锁定重装队长',5);}
    var era=Math.floor(g.time/120);
    if(era>=10&&era>g.memoryEpoch){
      g.memoryEpoch=era;g.freePicks++;
      if(era===10)ops.notice('免疫记忆开启 · 每两分钟进化一次',5);
    }
    if(g.metabolism&&g.time>=g.healAt){
      g.healAt=g.time+5;g.p.hp=Math.min(g.hero.hp,g.p.hp+8*g.metabolism/(8+g.metabolism));
    }
  }
  function antigen(g,e,digested){
    var base=D.antigenValue(e,digested);
    if(g.mode!=='endless')return base;
    var mult=1+Math.min(4,Math.max(0,(g.time-1200)/1200));
    return (e.bossSerial?150:e.captain?30:base*mult)*(1+(g.metabolism||0)/(10+(g.metabolism||0)));
  }
  function level(g,k){return Number(g.super[k]||0);}
  function title(n){return 'Lv.'+Math.min(5,n)+(n>5?' +'+(n-5):'');}
  function detail(k,n){
    if(n>5)return '强化 '+(n-5)+' · 该超武固定伤害共 +'+12*(n-5)+'%';
    if(k==='hunt'){
      var h=hunts[n-1];
      return '每 '+h[2]+' 秒锁定 '+h[0]+' 个目标 · 队长 −'+h[1]+'% · 首领 −'+(.25+.25*n)+'%';
    }
    if(k==='storm')return (n===5?'每三格 · 双重冲击':'每四格')+' · 范围 '+stormRadius[n-1]+' · '+stormDamage[n-1]+' 伤害 · 队长 −'+(1+n)+'%';
    if(k==='mac')return '优先破甲 · 队长 −'+(23+2*n)+'%'+(n===5?' · 双锁定并追击首领':' · 首领 −'+(.5+.5*n)+'%');
    if(k==='synapse')return '狙击 '+Math.ceil(n/2)+' 个目标 · 单发 '+(32+24*n)+' · 优先供能与重装';
    if(k==='matrix')return (n+2)+' 枚追踪弹 · 每发 '+(8+4*n)+(n===5?' · 连续命中增伤':' · 集火易伤目标');
    return '范围 '+(105+15*n)+' · 额外伤害 '+24*n+(n===5?' · 持续侵蚀':' · 减速');
  }
  function cards(g){
    var keys=Object.keys(D.supers).filter(function(k){return g.super[k];});
    if(g.hunt&&g.hunt<5)keys.unshift('hunt');
    if(g.time>=1200)keys=keys.concat(Object.keys(memory));
    return keys;
  }
  function apply(g,k){
    if(k==='hunt')g.hunt=Math.min(5,(g.hunt||0)+1);
    else if(memory[k]){
      g[k]=(g[k]||0)+1;g.memoryCount=(g.memoryCount||0)+1;
      if(k==='metabolism'&&!g.healAt)g.healAt=g.time+5;
    }else g.super[k]=level(g,k)+1;
  }
  function automatic(g){
    if(g.time<1200||!g.autoEvolution)return;
    if(g.autoEvolution==='weapons'){
      if((g.hunt||0)<5)return 'hunt';
      var owned=Object.keys(D.supers).filter(function(k){return g.super[k];});
      return owned.sort(function(a,b){return g.super[a]-g.super[b];})[0]||'power';
    }
    return memory[g.autoEvolution]?g.autoEvolution:null;
  }
  function fixed(g,e,k){
    var boost=.15*(g.power||0);
    if(e.captain||e.bossSerial)boost+=.25*(g.focus||0);
    if(k&&D.supers[k])boost+=.25*(g.amplify||0)+.12*Math.max(0,level(g,k)-5);
    return 1+boost;
  }
  // Ratios are a separate damage component. Crit, vulnerability and infinite
  // upgrades scale only the flat part. Shields and boss phases still apply.
  function targets(g,priority,range){
    var p=g.p;
    return g.enemies.filter(function(e){return !e.dead;}).map(function(e){
      return {e:e,d:Math.hypot(p.x-e.x,p.y-e.y),priority:priority(e)};
    }).filter(function(r){return r.priority>=0&&(!range||r.d<=range);})
      .sort(function(a,b){return a.priority-b.priority||a.d-b.d;}).map(function(r){return r.e;});
  }
  function priority(e){
    return e.captain?(e.hp>e.max*.5?0:1):e.supplyFor||e.coreFor?2:e.bossSerial?3:4;
  }
  function hunt(g,ops){
    if(!g.hunt||g.huntAt>g.time)return;
    var h=hunts[g.hunt-1],list=targets(g,priority);
    g.huntAt=g.time+(list.length?h[2]:.25);
    list.slice(0,h[0]).forEach(function(e){
      window.ActiveSkills.fireRay(g,'synapse',e,Math.atan2(e.y-g.p.y,e.x-g.p.x));
      ops.damage(e,18+6*g.hunt,true,null,null,'hunt',null,e.captain?h[1]/100:e.bossSerial?.0025*(1+g.hunt):.25);
      ops.fx('hole',e.x,e.y,e.r,'#6efae0',.45);
    });
  }
  function mac(g,ops){
    var n=Math.min(5,level(g,'mac'));
    var list=targets(g,priority);
    if(!list.length){g.macIn=.2;return;}
    var hits=[list[0]];
    if(n===5){
      var other=list.find(function(e){return e.captain&&e!==hits[0];});
      if(other)hits.push(other);
      var boss=list.find(function(e){return e.bossSerial;});
      if(boss&&boss!==hits[0])hits.push(boss);
    }
    g.macIn=3.2;
    var before=g.kills;
    hits.forEach(function(e){
      if(e.dead)return;
      ops.damage(e,12*n,true,null,null,'mac',null,e.bossSerial?.005*(1+n):e.captain?.23+.02*n:.25);
      ops.fx('hole',e.x,e.y,e.r*.87,'#fff8b4',.6);
      ops.area(e,75,24*n,'#9df8e4',false,false,e,null,'mac');
    });
    if(g.kills-before>=12)g.swept=true;
    ops.sound('super');
  }
  function synapse(g,ops){
    var n=Math.min(5,level(g,'synapse'));
    var list=targets(g,function(e){
      return e.supplyFor||e.coreFor?0:e.captain?1:D.infected(e.kind)?2:e.bossSerial?3:4;
    },320);
    g.synapseIn=list.length?2.8:.2;
    list.slice(0,Math.ceil(n/2)).forEach(function(e){
      window.ActiveSkills.fireRay(g,'synapse',e,Math.atan2(e.y-g.p.y,e.x-g.p.x));
      ops.damage(e,32+24*n,true,null,null,'synapse',null,e.captain?.02*n:e.bossSerial?.002*n:0);
      ops.float('突触暴击',e.x,e.y-18,'#ffda86');
    });
  }
  function pulse(g,ops,k,echo){
    var n=Math.min(5,level(g,k)),storm=k==='storm';
    var r=storm?stormRadius[n-1]:105+15*n;
    var damage=storm?stormDamage[n-1]:6+6*g.levels.peptide+24*n;
    var portion=storm?(n===5?(echo?.3:.7):1):(echo?.25:1);
    ops.area(g.p,r,damage*portion,storm?'#d2f8ff':'#ffa2d7',false,storm,null,null,k,
      (storm?.01*(n+1):.008*n)*portion);
    if(n===5&&!echo){
      if(storm){
        if(!g.stormEcho)g.stormEcho=g.time+.22;
        g.stormRepeats=(g.stormRepeats||0)+1;
      }
      else{g.bloomUntil=g.time+2;g.bloomTick=g.time+.5;}
    }
  }
  function echoes(g,ops){
    if(g.stormEcho&&g.stormEcho<=g.time){
      g.stormEcho=0;
      var count=g.stormRepeats||1;g.stormRepeats=0;
      for(var i=0;i<count;i++)pulse(g,ops,'storm',true);
    }
    if(g.bloomUntil>g.time&&g.time>=g.bloomTick){g.bloomTick+=.5;pulse(g,ops,'bloom',true);}
  }
  window.EndlessEvolution={init:init,tick:tick,xp:xp,antigen:antigen,level:level,title:title,detail:detail,memory:memory,
    cards:cards,apply:apply,automatic:automatic,fixed:fixed,hunt:hunt,mac:mac,synapse:synapse,pulse:pulse,echoes:echoes};
}());

;
(function () {
  'use strict';
  var D=window.ImmuneData, R=window.ImmuneRender, A=window.ImmuneAudio, B=window.XhsBridge;
  var P=window.PatrolProfile,Q=window.PatrolRules,Art=window.PatrolArt;
  var E=window.EndlessEvolution,C=window.Campaign, CP=window.PatrolCheckpoint, Tiers=window.DisplayTier;
  var mode='campaign',stage=1,loaded=false,discovery=null;
  var W=360,H=640,TAU=Math.PI*2;
  function el(id){return document.getElementById(id);}
  function clamp(v,low,high){return Math.max(low,Math.min(v,high));}
  function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
  function angle(a,b){return Math.atan2(b.y-a.y,b.x-a.x);}
  function sample(items){return items[Math.floor(Math.random()*items.length)];}
  var scope=el('scope'),field=el('field'),ctx=field.getContext('2d'),ground;
  var heroView=el('hero-view'),heroContext=heroView.getContext('2d');
  var state='home',g,previous=0,coverTime=0,keys={},pointer=null,muted=false,best=0;
  var ops={stats:stats,kill:killed,damage:damage,spawn:spawn,notice:notice,fx:fx,float:floatLabel,sound:A.play,
    swallow:swallow,area:area,storm:stormPulse,orb:orb,height:function(){return H;},nearest:nearest,shot:shot,c3:emitC3,evolve:evolve,
    // Commit newly discovered relics together with their updated run checkpoint.
    unlockRelic:function(id){return P.unlockRelic(id,true);}};
  var resultId=0,resultRow,resultRank,ending=null,lastSlots='',lastHud=0;
  var layoutRead=0,musicOff=false,mirror=false,fixedStick=false,quick=false,prefTouched={},skillPaint=[];
  var stickBase=el('fixed-stick');
  var activeNames={macrophage:'猛扑',neutrophil:'诱捕网',nk:'过载',dc:'集结',baso:'组胺',eos:'DNA 网',mist:'酸雾',pulse:'聚爆',veil:'护膜',bind:'束缚',mend:'修复'};
  function safeLayout(){
    var ticket=++layoutRead;
    scope.classList.toggle('native-layout',!!window.xhs);
    B.layout().then(function(info){
      if(ticket!==layoutRead)return;
      scope.classList.toggle('native-layout',!!window.xhs);
      var style=scope.style;
      if(!info||!(info.windowWidth>0)||!(info.windowHeight>0)){
        ['--host-top','--host-bottom','--host-left','--host-right','--safe-top','--safe-bottom'].forEach(function(key){style.removeProperty(key);});
        return;
      }
      var rect=scope.getBoundingClientRect(),safe=info.safeArea||{};
      var sx=window.innerWidth/info.windowWidth,sy=window.innerHeight/info.windowHeight;
      var top=(safe.top||0)*sy,hasMenu=false;
      var buttons=info.menuButtons||{};
      Object.keys(buttons).forEach(function(key){
        var b=buttons[key];
        if(b&&b.left*sx<rect.right&&b.right*sx>rect.left&&b.bottom*sy>rect.top&&b.top*sy<rect.bottom){
          hasMenu=true;top=Math.max(top,b.bottom*sy+4);
        }
      });
      function inset(key,value,minimum){
        var pixels=Math.max(minimum||0,Math.ceil(value));
        style.setProperty(key,pixels+'px');
        return pixels;
      }
      if(window.xhs&&!hasMenu)top=Math.max(top+44,Math.min(88,window.innerHeight*.12));
      var t=inset('--host-top',top-rect.top);
      inset('--host-right',rect.right-(safe.right||info.windowWidth)*sx);
      var b=inset('--host-bottom',rect.bottom-(safe.bottom||info.windowHeight)*sy);
      if(window.miniRelease)document.documentElement.style.setProperty('--host-bottom',b+'px');
      inset('--host-left',(safe.left||0)*sx-rect.left);
      inset('--safe-top',t,8);inset('--safe-bottom',b,14);
    });
  }
  function resize(){
    var ww=window.innerWidth,hh=window.innerHeight,compact=ww<=750||hh<=550;
    // Hidden preview frames can report 0 x 0. Keep the previous world and canvas intact.
    if(ww<=0||hh<=0)return;
    var sh=compact?hh:Math.min(890,hh-132),sw=Math.min(ww,sh*9/16);
    if(compact && ww/hh<.78){sw=ww;sh=hh;}
    var oldH=H; H=W*sh/sw;
    scope.style.width=sw+'px';scope.style.height=sh+'px';scope.style.setProperty('--heading',Math.round(Math.min(sw*.137,sh*.093))+'px');
    var cw=scope.clientWidth,ch=scope.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
    heroView.width=Math.round(360*dpr);heroView.height=Math.round(225*dpr);
    heroContext.setTransform(heroView.width/360,0,0,heroView.height/225,0,0);
    field.width=Math.round(cw*dpr);field.height=Math.round(ch*dpr);
    ctx.setTransform(field.width/W,0,0,field.height/H,0,0);
    ground=R.ground(H);safeLayout();
    if(g && oldH!==H){
      [g.enemies,g.shots,g.orbs,g.films,g.effects,g.allies,g.nets,g.phages,g.bifidos,g.hearts,g.army,g.floaters,g.relicDrops,g.relicLinks,g.guards,g.cellDrops,g.scout?[g.scout]:[],[g.p,g.ctl]].forEach(function(arr){arr.forEach(function(v){v.y*=H/oldH;});});
      g.relicLinks.forEach(function(v){if(v.fromY!=null)v.fromY*=H/oldH;});
      g.floaters.forEach(function(v){if(v.below)v.below*=H/oldH;});
      g.fibrinNets.forEach(function(v){v.y*=H/oldH;v.yy*=H/oldH;});
      g.rays.forEach(function(r){if(r.kind==='dash'){r.y*=H/oldH;r.yy*=H/oldH;}else r.ty*=H/oldH;});
      if(typeof g.eetY==='number')g.eetY*=H/oldH;
      if(typeof g.netY==='number')g.netY*=H/oldH;
    }
    clearInput();
  }
  function clearInput(){keys={};endStick(pointer);}
  function button(label,cls,fn){
    var b=document.createElement('button');b.textContent=label;b.className=cls;b.addEventListener('click',fn);return b;
  }
  function backButton(label,fn){return button(label,'text-btn back-nav',fn);}
  function paragraph(text){var p=document.createElement('p');p.textContent=text;return p;}
  function setScreen(next){
    if(g&&g.coaching&&state!==next){g.coaching=false;mechanic=null;clearDemoOrb();el('coach').hidden=true;}
    el('home-toast').hidden=true;
    state=next;A.scene(next,g);scope.setAttribute('data-screen',next);clearInput();el('home').hidden=next!=='home';el('hud').hidden=['playing','upgrade','paused','brief','relic-pick'].indexOf(next)<0;
    el('sheet').hidden=['playing','ending','result','home'].indexOf(next)>=0;
    el('result').hidden=next!=='result';el('outro').hidden=next!=='ending';

  }
  function sheet(next,kicker,title){
    setScreen(next);el('sheet-kicker').textContent=kicker;el('sheet-title').textContent=title;
    el('sheet').classList.remove('focused-discovery');
    var box=el('sheet-body');box.textContent='';el('sheet').classList.remove('has-menu-footer');
    box.parentNode.scrollTop=0;return box;
  }
  function menuPage(next,kicker,title,label,back){
    var box=sheet(next,kicker,title),list=fragment('div','menu-scroll');
    el('sheet').classList.add('has-menu-footer');box.appendChild(list);box.appendChild(backButton(label,back));
    return list;
  }
  function fragment(tag,cls,txt){var n=document.createElement(tag);n.className=cls;if(txt)n.textContent=txt;return n;}
  var FC=window.FieldCollection,firstWinPending=false,sideSignature='';
  function animateSheet(node,draw){
    var last=-100;
    function frame(now){
      if(!el('sheet-body').contains(node)||el('sheet').hidden)return;
      if(!document.hidden&&now-last>=125){draw(now/1000);last=now;}
      requestAnimationFrame(frame);
    }
    draw(0);requestAnimationFrame(frame);
  }
  function specimen(kind,back){
    if(!FC.known(kind))return;
    P.markSeen(kind);refreshLoadout();
    var s=D.species[kind],count=(P.data.atlas[kind]||{}).kills||0;
    var box=menuPage('specimen','MICROSCOPIC ATLAS',s.name,'返回',back),flip=button('','atlas-flip',function(){
      A.play('flip');var on=flip.classList.toggle('turned');flip.setAttribute('aria-pressed',String(on));
      front.setAttribute('aria-hidden',String(on));rear.setAttribute('aria-hidden',String(!on));
    });flip.setAttribute('aria-label','翻转图鉴，查看特征与破解法');flip.setAttribute('aria-pressed','false');
    var inner=fragment('span','flip-inner'),front=fragment('span','atlas-face front'),rear=fragment('span','atlas-face rear');
    var cv=fragment('canvas','large-spec');R.icon(cv,kind,100);
    front.appendChild(fragment('b','atlas-rank',kind==='phage'||kind==='bifido'?'友方生态':'威胁 · '+s.danger));
    front.appendChild(cv);front.appendChild(fragment('strong','latin',s.latin));front.appendChild(fragment('small','flip-hint','轻点翻面 ↻'));
    rear.setAttribute('aria-hidden','true');rear.appendChild(fragment('b','atlas-tags',s.tags.join('　')));
    rear.appendChild(fragment('strong','roast',s.roast));rear.appendChild(fragment('span','counterplay',s.info));
    inner.appendChild(front);inner.appendChild(rear);flip.appendChild(inner);box.appendChild(flip);
    var stars=s.milestones.filter(function(n){return count>=n;}).length,goal=s.milestones[stars]||200;
    var prog=fragment('div','atlas-progress'),bar=fragment('div','atlas-track'),fill=fragment('i','');
    fill.style.width=Math.min(100,count/goal*100)+'%';bar.appendChild(fill);
    prog.appendChild(fragment('span','',(['未评级','铜星','银星','镀金星'][stars])+'　'+(kind==='phage'?'协助':kind==='bifido'?'误吞':'累计清除')+' '+count+' / '+goal));prog.appendChild(bar);
    box.appendChild(prog);animateSheet(cv,function(t){if(!flip.classList.contains('turned'))R.icon(cv,kind,100,t);});
  }
  var preview='macrophage',heroKeys=Object.keys(D.heroes);
  function home(){
    setScreen('home');refreshLoadout();
    if(firstWinPending&&P.data.cleared>0){
      firstWinPending=false;scope.classList.add('first-win');A.play('gate');
      setTimeout(function(){scope.classList.remove('first-win');},1900);
    }
  }
  function records(panel,hero,map){
    panel.textContent='';
    [['个人最长存活',best],['本角色 · '+D.heroes[hero].name,P.data.heroBest[hero]],['本地图 · '+D.maps[map].short,P.data.mapBest[map]]].forEach(function(pair,i){
      var row=fragment('div','',pair[0]),time=fragment('b','',D.clock(pair[1]));
      if(panel.id==='records')time.id=['best','hero-best','map-best'][i];
      row.appendChild(time);panel.appendChild(row);
    });
  }
  function selectedMap(){return mode==='campaign'?C.stages[stage-1].map:P.data.selectedMap;}
  function refreshLoadout(){
    var pr=P.data,hero=D.heroes[preview],own=pr.unlocks.heroes.indexOf(preview)>=0;
    el('wallet').textContent=pr.atp+' ATP';
    el('wallet-pill').setAttribute('aria-label','细胞培养室，余额 '+pr.atp+' ATP');
    scope.setAttribute('data-stain',pr.stain);
    scope.classList.toggle('rookie',pr.survival===0&&pr.cleared===0&&!CP.get());
    var saved=CP.get(),route=C.stages[stage-1];
    records(el('records'),preview,selectedMap());
    if(state==='home')timeline({mode:mode,stage:stage,epoch:0,time:-1});
    el('mode-campaign').setAttribute('aria-pressed',String(mode==='campaign'));
    el('mode-endless').setAttribute('aria-pressed',String(mode==='endless'));
    el('mode-endless').setAttribute('aria-disabled',String(pr.cleared<5));
    el('mode-endless').setAttribute('aria-label',pr.cleared>=5?'无尽深渊':'无尽深渊，第五关通关解锁');
    el('rank-label').textContent=C.rank(pr.board.all.length?pr.board.all[0].time:0).title;
    el('route-label').textContent=mode==='campaign'?'第 '+stage+' 关 · '+route.name:D.maps[pr.selectedMap].name;
    el('route-open').setAttribute('aria-label',(mode==='campaign'?'选择关卡，':'选择战场，')+el('route-label').textContent);
    el('start-label').textContent=saved?'继续巡逻':!own?'解锁'+hero.name:mode==='campaign'?'开始第 '+stage+' 关':'进入无尽深渊';
    el('start-meta').textContent=saved?D.clock(saved.time)+' · Lv.'+saved.level:!own?hero.cost+' ATP':mode==='endless'?'∞':stage===1?'60 秒实训':D.clock(route.duration);
    el('start').classList.toggle('unlock',!saved&&!own);
    var shortfall=!saved&&!own&&pr.atp<hero.cost;
    el('start').disabled=!loaded;el('start').setAttribute('aria-disabled',String(!!shortfall));
    if(shortfall)el('start-meta').textContent='还差 '+(hero.cost-pr.atp)+' ATP';
    el('new-run').hidden=!saved;
    var relic=D.relics[pr.equippedRelic],entry=el('relic-open');
    entry.textContent='遗物匣 '+pr.relics.length+'/'+Object.keys(D.relics).length;
    entry.appendChild(fragment('small','','白细胞 '+P.cellCount()+'/'+D.teamSlots));
    entry.setAttribute('aria-label',entry.textContent+(relic?' · 已预装 '+pr.equippedRelics.map(function(id){return D.relics[id].name;}).join('、'):''));
    entry.classList.toggle('relic-equipped',!!relic||!!pr.equippedCells);
    el('hero-name').textContent=hero.name;el('hero-trait').textContent=hero.trait;
    var active=window.ActiveSkills.primary[hero.mode];
    el('hero-active').textContent='主动 · '+D.actives[active].name;
    el('hero-hp').textContent=hero.hp+P.culture.membrane.values[pr.culture.membrane];el('hero-speed').textContent=Tiers.speedTier(hero.speed)+'档';
    var got=Object.keys(pr.atlas).filter(FC.known);refreshSide(got);
    el('atlas-count').textContent=got.length+'/'+Object.keys(D.species).length;
    el('atlas-open').classList.toggle('unread',got.some(function(k){return pr.seen.indexOf(k)<0;}));
  }
  function relicHeading(id,detail){
    var relic=D.relics[id],row=fragment('div','relic-heading'),cv=fragment('canvas','relic-icon');
    cv.setAttribute('aria-hidden','true');row.appendChild(cv);
    var label=fragment('div','');
    label.appendChild(fragment('b','',relic.name));label.appendChild(fragment('small','',detail));
    row.appendChild(label);animateSheet(row,function(t){Art.relicIcon(cv,id,44,t);});
    return row;
  }
  function relicsMenu(){
    var list=menuPage('relics','免疫观测站','首领遗物与白细胞','返回观测站',function(){returnHomeTo('relic-open');});
    list.classList.add('relic-list');
    var rack=fragment('section','relic-loadout'),slots=fragment('div','relic-slots');
    var summary=fragment('div','relic-summary'),controls=[],pending=null;
    list.parentNode.insertBefore(rack,list);
    summary.setAttribute('role','status');rack.appendChild(summary);rack.appendChild(slots);
    rack.appendChild(fragment('div','relic-rule','共用 4 格，遗物最多 3 件。同款逐级升至 Lv.3。'));
    var cellRow=fragment('div','cell-row'),cellInfo=fragment('div',''),progress=fragment('small','');
    var recruit=button('装备','relic-action',function(){
      if(P.equipCell(false)){pending=null;A.play('equip');refresh();}
    });
    recruit.id='equip-cell';recruit.setAttribute('aria-label','装备一名白细胞');
    cellInfo.appendChild(fragment('b','','白细胞护卫'));cellInfo.appendChild(progress);
    cellRow.appendChild(cellIcon());cellRow.appendChild(cellInfo);cellRow.appendChild(recruit);rack.appendChild(cellRow);
    function cellIcon(){
      var cv=fragment('canvas','');cv.width=cv.height=64;
      Art.hero(cv.getContext('2d'),'monocyte',32,32,28,0);return cv;
    }
    function change(id,remove,index){
      if(P.equipRelic(id,remove,index)){pending=null;A.play('equip');refresh();}
    }
    function refresh(){
      var ids=P.data.equippedRelics,cells=P.data.equippedCells,used=ids.length+cells;
      var full=ids.length>=D.relicSlotCap||used>=D.teamSlots,count=P.cellCount();
      recruit.disabled=cells>=count||used>=D.teamSlots;
      recruit.textContent=cells>=count?(count?'已出战':'未解锁'):used>=D.teamSlots?'已满':'装备';
      progress.textContent='已解锁 '+count+'/'+D.teamSlots+(count===D.teamSlots?' · 已集齐':' · 碎片 '+P.data.cellFragments%D.cellCost+'/'+D.cellCost);
      summary.textContent='';
      summary.appendChild(fragment('b','','开局装备  '+used+'/'+D.teamSlots));
      summary.appendChild(fragment('span','',pending?'选一格换上'+D.relics[pending].short:CP.get()?'下次新开局生效':used?'点装备位可卸下':'点遗物名称查看详情'));
      slots.textContent='';slots.classList.toggle('swapping',!!pending);
      for(var i=0;i<D.teamSlots;i++){
        if(i>=ids.length&&i<used)addCell(ids.length);
        else addSlot(ids[i],i);
      }
      controls.forEach(function(row){
        var on=ids.indexOf(row.id)>=0;
        row.card.classList.toggle('relic-equipped',on);
        row.card.classList.toggle('relic-selected',row.id===pending);
        if(!row.btn)return;
        row.btn.textContent=on?'卸下':row.id===pending?'取消':full?'替换':'装备';
        row.btn.setAttribute('aria-label',row.btn.textContent+' '+D.relics[row.id].name);
      });
    }
    function addCell(index){
      var slot=button('','relic-slot cell-slot',function(){
        if(pending)change(pending,false,index);
        else if(P.equipCell(true))refresh();
      });
      slot.disabled=!!pending&&index>=D.relicSlotCap;
      slot.setAttribute('aria-label',pending?'替换白细胞':'卸下一名白细胞');
      slot.appendChild(cellIcon());slot.appendChild(fragment('small','','白细胞'));slots.appendChild(slot);
    }
    function addSlot(id,index){
      if(!id){
        var empty=fragment('div','relic-slot vacant');
        empty.appendChild(fragment('span','','◇'));empty.appendChild(fragment('small','',index===D.relicSlotCap&&!P.data.equippedCells?'白细胞':'空位'));
        slots.appendChild(empty);return;
      }
      var relic=D.relics[id],cv=fragment('canvas',''),slot=button('','relic-slot',function(){
        if(pending)change(pending,false,index);else change(id,true);
      });
      slot.setAttribute('aria-label',(pending?'替换':'卸下')+relic.name);
      slot.style.setProperty('--gem',relic.color);Art.relicIcon(cv,id,32,0);
      slot.appendChild(cv);slot.appendChild(fragment('small','',relic.short));slots.appendChild(slot);
    }
    function toggle(row){
      var open=row.detail.hidden;
      controls.forEach(function(other){
        var show=other===row&&open;
        other.detail.hidden=!show;
        other.toggle.setAttribute('aria-expanded',String(show));
      });
      if(open){
        list.scrollTop=row.card.offsetTop;
        if(list.scrollHeight<=list.clientHeight)row.card.scrollIntoView({block:'nearest'});
      }
    }
    list.appendChild(fragment('div','cell-guide','在血脑屏障，白细胞每吞一只普通细菌就掉 1 片。靠近拾取，每 10 片解锁一名，可带到所有地图。'));
    Object.keys(D.relics).forEach(function(id){
      var relic=D.relics[id],owned=P.data.relics.indexOf(id)>=0;
      var card=fragment('article','relic-card'),head=fragment('div','relic-row');
      var detail=fragment('div','relic-detail'),row={card:card,id:id,detail:detail};
      var disclosure=button('','relic-toggle',function(){toggle(row);});
      detail.hidden=true;detail.id='details-'+id;
      disclosure.setAttribute('aria-expanded','false');disclosure.setAttribute('aria-controls',detail.id);
      disclosure.appendChild(relicHeading(id,relic.tag));row.toggle=disclosure;
      head.appendChild(disclosure);card.appendChild(head);list.appendChild(card);
      if(owned){
        row.btn=button('','relic-action',function(){
          var ids=P.data.equippedRelics;
          if(ids.indexOf(id)<0&&(ids.length===D.relicSlotCap||ids.length+P.data.equippedCells===D.teamSlots)){
            pending=pending===id?null:id;refresh();return;
          }
          change(id,ids.indexOf(id)>=0);
        });
        head.appendChild(row.btn);
      }else{
        card.classList.add('locked');
        var lock=button('第 '+relic.stage+' 关','relic-lock',function(){toggle(row);});
        lock.setAttribute('aria-label','查看'+relic.name+'解锁条件');head.appendChild(lock);
      }
      controls.push(row);
      detail.appendChild(fragment('p','relic-source',owned?'来源 · '+D.species[relic.bossKind].name:relic.unlockHint));
      detail.appendChild(fragment('p','relic-science',relic.science));
      var levels=fragment('ol','relic-levels');
      relic.levels.forEach(function(tier,i){
        var line=fragment('li','');
        line.appendChild(fragment('b','','Lv.'+(i+1)));line.appendChild(fragment('span','',tier.desc));levels.appendChild(line);
      });
      detail.appendChild(levels);
      detail.appendChild(fragment('p','relic-source','满级再捡同款，回复 20 生命，掉落 15 经验，结算加 15 ATP。'));
      card.appendChild(detail);
    });
    refresh();
  }
  function offerRelic(){
    var drop=g.pendingRelicDrop;
    if(!drop)return;
    var id=drop.id,relic=D.relics[id],box=sheet('relic-pick','首领遗物',g.relics.length===D.relicSlotCap?'遗物槽已满':'出战位置已满');
    var card=fragment('div','relic-card');
    box.appendChild(card);card.appendChild(relicHeading(id,'Lv.1 · '+relic.tag));
    card.appendChild(fragment('p','',relic.levels[0].desc));
    card.appendChild(fragment('p','relic-science',relic.science));
    var actions=fragment('div','relic-actions');
    function done(){
      resume(false);hud();CP.save(g,H);
      if(g.pendingPick)offer(false,true);
    }
    g.relics.forEach(function(slot,index){
      actions.appendChild(button('替换 '+D.relics[slot.id].name,'relic-action',function(){
        if(Q.replaceRelic(g,index,id,ops))done();
      }));
    });
    if(g.guards.length&&g.relics.length<D.relicSlotCap){
      actions.appendChild(button('替换一名白细胞（本局）','relic-action',function(){
        if(Q.replaceRelic(g,g.relics.length,id,ops))done();
      }));
    }
    actions.appendChild(button('分解回收 · 回血 25 + 经验 15 + 10 ATP','relic-action',function(){
      if(Q.salvageRelic(g,id,ops))done();
    }));
    box.appendChild(actions);actions.firstElementChild.focus();
  }
  function browseHero(delta){
    if(!loaded)return;
    el('home-toast').hidden=true;
    preview=heroKeys[(heroKeys.indexOf(preview)+delta+heroKeys.length)%heroKeys.length];
    if(P.data.unlocks.heroes.indexOf(preview)>=0)P.select('hero',preview);refreshLoadout();
  }
  function routes(){
    var box=menuPage('routes','CAMPAIGN','防线战役','返回观测站',home),grid=fragment('div','stage-grid');
    C.stages.forEach(function(s){
      var locked=s.id>Math.min(C.stages.length,P.data.cleared+1);
      var b=button('','stage-pick'+(s.id>=9?' crisis':''),function(){
        if(locked){deny(b,'通过第 '+(s.id-1)+' 关后开放「'+s.name+'」。');return;}
        stage=s.id;mode='campaign';home();
      });b.setAttribute('aria-disabled',String(locked));b.setAttribute('aria-pressed',String(s.id===stage));
      var icons=fragment('div','stage-icons'),mission=C.briefing('campaign',s.id,s.map);
      (s.lords||[mission.icon]).concat(s.reinforce?[s.reinforce.kind]:[]).forEach(function(k){
        var cv=fragment('canvas','');R.icon(cv,k,40,0,mission.elite);icons.appendChild(cv);
      });
      icons.setAttribute('aria-label',mission.target);b.appendChild(icons);
      b.appendChild(fragment('small','',String(s.id).padStart(2,'0')+' · '+D.maps[s.map].short));
      b.appendChild(fragment('b','',s.name));
      b.appendChild(fragment('span','',D.clock(s.duration)+(s.id<=P.data.cleared?' 已通关':locked?' 未开放':' 可挑战')));
      b.setAttribute('aria-label','第 '+s.id+' 关 '+s.name+' · '+mission.target+' · '+b.lastChild.textContent);
      grid.appendChild(b);
    });box.appendChild(grid);
    var selected=grid.children[stage-1];
    if(selected)box.scrollTop=Math.max(0,selected.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom+9);
  }
  function routeMenu(){if(mode==='endless')mapsMenu();else routes();}
  el('route-open').addEventListener('click',routeMenu);
  el('mode-campaign').addEventListener('click',function(){mode='campaign';refreshLoadout();});
  el('mode-endless').addEventListener('click',function(){
    if(P.data.cleared<5){var box=sheet('locked','ENDLESS','第五关后开启无尽深渊');
      box.appendChild(paragraph('击败第五关菌王后，五处战场都能参加无尽挑战。每两分钟会有新的变异首领加入战斗。'));
      box.appendChild(button('查看战役进度','primary',routes));box.appendChild(backButton('返回观测站',home));return;}
    mode='endless';refreshLoadout();
  });
  var rankBoards=['all','skin','lung','gut','brain'];
  var rankPeriods={all:'历史最佳',month:'本月',week:'本周',day:'今日'};
  function medal(n){
    var icon=fragment('span','rank-number',String(n));
    if(n<=3){icon.classList.add('medal','medal-'+n);icon.setAttribute('aria-label','第 '+n+' 名');}
    return icon;
  }
  function heroRecords(box,filters,change){
    var board=fragment('section','hero-records'),bar=fragment('div','hero-record-head');
    var reset=button('全部角色','',function(){choose('all');});
    bar.appendChild(fragment('span','','我的无尽最佳 · 本机历史'));bar.appendChild(reset);
    var grid=fragment('div','hero-grid'),buttons={all:reset};
    function choose(k){
      filters.hero=k;paint();change();
    }
    function paint(){
      Object.keys(buttons).forEach(function(k){buttons[k].setAttribute('aria-pressed',String(k===filters.hero));});
    }
    Object.keys(D.heroes).forEach(function(k){
      var row=C.standings(P.data.board,'all',k)[0],name=D.heroes[k].name;
      var b=button('','',function(){choose(filters.hero===k?'all':k);});
      b.value=k;buttons[k]=b;
      var cv=fragment('canvas',''),copy=fragment('span','');
      window.ImmuneScience.drawIcon(cv,{heroIcon:k},0);b.appendChild(cv);
      copy.appendChild(fragment('small','',({macrophage:'巨噬',neutrophil:'中性粒',nk:'NK',dc:'树突',baso:'嗜碱粒',eos:'嗜酸粒'})[k]));
      copy.appendChild(fragment('strong','',row?D.clock(row.time):'—'));b.appendChild(copy);
      b.setAttribute('aria-label',name+' · '+(row?D.clock(row.time):'暂无无尽纪录'));grid.appendChild(b);
    });
    paint();board.appendChild(bar);board.appendChild(grid);box.appendChild(board);
  }
  function rankFilters(box,filters,onChange){
    var bar=fragment('div','rank-filters'),panel=fragment('div','rank-options'),open;
    function close(){
      if(open){document.removeEventListener('pointerdown',outside);open.setAttribute('aria-expanded','false');panel.remove();open=null;}
    }
    function add(key,title,items,keys){
      function paint(b,id){
        b.textContent='';
        if(id!=='all'){
          var cv=fragment('canvas','');
          FC.landscape(cv,id,0);
          b.appendChild(cv);
        }
        b.appendChild(fragment('span','',id==='all'?title:items[id].short||items[id].name));
      }
      var menu=button('','filter-'+key,function(){
        var same=open===menu;close();if(same)return;
        document.addEventListener('pointerdown',outside);open=menu;menu.setAttribute('aria-expanded','true');panel.textContent='';
        ['all'].concat(keys).forEach(function(id){
          var choice=button('','',function(){
            close();menu.focus();if(filters[key]===id)return;
            filters[key]=id;paint(menu,id);onChange();
          });
          choice.value=id;paint(choice,id);choice.setAttribute('aria-pressed',String(id===filters[key]));panel.appendChild(choice);
        });
        bar.appendChild(panel);panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      });
      paint(menu,filters[key]);menu.setAttribute('aria-expanded','false');bar.appendChild(menu);
    }
    bar.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&open){e.stopPropagation();open.focus();close();}
    });
    function outside(e){if(!bar.contains(e.target))close();}
    bar.addEventListener('focusout',function(e){if(e.relatedTarget&&!bar.contains(e.relatedTarget))close();});
    add('map','全部地图',D.maps,Object.keys(D.maps));
    box.appendChild(bar);
  }
  function rankSources(box,platform,change){
    if(!B.ranks.available())return;
    var tabs=fragment('div','rank-tabs rank-source');
    tabs.id='rank-sources';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','排行来源');
    ['本机战绩','平台榜'].forEach(function(label,i){
      var active=!!i===platform,b=button(label,'',function(){if(!active)change();});
      b.setAttribute('aria-pressed',String(active));tabs.appendChild(b);
    });
    box.appendChild(tabs);
  }
  function leaderboard(tab,restore,message){
    var filters=typeof tab==='object'?tab:{map:tab,hero:'all'};
    var box=sheet('rank','','荣耀排行');
    rankSources(box,false,function(){platformLeaderboard(filters);});
    heroRecords(box,filters,render);
    rankFilters(box,filters,render);
    if(message)box.appendChild(fragment('p','rank-message',message));
    var scroll=fragment('div','rank-scroll'),list=fragment('ol','rank-list'),empty=fragment('p','rank-empty','暂无符合条件的无尽战绩');
    list.id='board-records';list.setAttribute('aria-label','无尽战绩');
    scroll.appendChild(list);scroll.appendChild(empty);
    box.appendChild(scroll);box.appendChild(backButton('返回观测站',home));
    function render(){
      var rows=C.standings(P.data.board,filters.map,filters.hero);
      list.textContent='';empty.hidden=!!rows.length;
      rows.forEach(function(r,i){
        var item=fragment('li',''),b=button('','rank-row',function(){
          var saved={index:i,offset:scroll.scrollTop};
          recordCard(r,function(){leaderboard(filters,saved);});
        });
        var both=filters.hero!=='all'&&filters.map!=='all';
        var result=fragment('span','rank-run',both?'清除 '+r.kills:filters.hero==='all'?D.heroes[r.hero].name:D.maps[r.map].short);
        if(filters.hero==='all'&&filters.map==='all')result.appendChild(fragment('small','',D.maps[r.map].short));
        b.appendChild(medal(i+1));b.appendChild(result);b.appendChild(fragment('strong','',D.clock(r.time)));
        var arrow=fragment('i','rank-arrow');arrow.setAttribute('aria-hidden','true');b.appendChild(arrow);
        item.appendChild(b);list.appendChild(item);
      });
      scroll.scrollTop=0;
    }
    render();
    if(restore){
      var selected=list.children[restore.index];
      if(selected)selected.firstChild.focus();
      scroll.scrollTop=restore.offset;
    }
  }
  function platformFilter(keys,label,name,selected,change,cls){
    var tabs=fragment('div','rank-tabs board-tabs '+cls);
    tabs.setAttribute('role','group');tabs.setAttribute('aria-label',label);
    keys.forEach(function(key){
      var b=button(name(key),'',function(){
        Array.prototype.forEach.call(tabs.children,function(item){item.setAttribute('aria-pressed',String(item===b));});
        change(key);
      });
      b.setAttribute('aria-pressed',String(key===selected));tabs.appendChild(b);
    });
    return tabs;
  }
  function platformLeaderboard(local){
    var filters={map:'all',hero:local.hero||'all'};
    var box=sheet('platform-rank','','荣耀排行'),period='all',revision=0,rows=[],shown=0;
    rankSources(box,true,function(){leaderboard(filters);});
    heroRecords(box,filters,read);
    box.appendChild(platformFilter(Object.keys(rankPeriods),'榜单周期',function(key){return rankPeriods[key];},
      period,function(key){period=key;read();},'platform-periods'));
    var best=fragment('div','rank-best'),personal=fragment('div','rank-personal'),standing=fragment('div','rank-standing');
    var time=fragment('strong','','—'),place=fragment('b','','—');
    var mineTitle=fragment('small','','我的平台总榜');personal.appendChild(mineTitle);personal.appendChild(time);
    var population=fragment('small',''),gap=fragment('small','');
    standing.appendChild(place);standing.appendChild(population);personal.appendChild(gap);
    best.appendChild(personal);best.appendChild(standing);box.appendChild(best);
    var scroll=fragment('div','rank-scroll'),list=fragment('ol','rank-list'),status=fragment('p','rank-empty');
    var more=button('显示更多名次','text-btn',renderPage),retry=button('重新读取','text-btn',read);
    list.setAttribute('aria-label','平台榜排名');status.setAttribute('role','status');
    scroll.appendChild(status);scroll.appendChild(list);scroll.appendChild(more);scroll.appendChild(retry);
    box.appendChild(scroll);box.appendChild(backButton('返回观测站',home));
    var myRank;
    function renderPage(){
      rows.slice(shown,shown+20).forEach(function(row){
        var item=fragment('li','platform-rank-row');
        item.appendChild(medal(row.rank));
        if(!row.source&&row.rank===myRank)item.classList.add('mine');
        var name=fragment('span','platform-nickname',row.nickname||'小红薯');
        var info=[];
        if(row.source)info.push(row.source);
        else if(row.hero){
          if(filters.hero!=='all')info.push('总榜');
          info.push(D.heroes[row.hero].name,D.maps[row.map].short);
        }
        if(row.score>=1200)info.unshift(C.rank(row.score).title);
        if(info.length)name.appendChild(fragment('small','',info.join(' · ')));
        item.appendChild(name);
        item.appendChild(fragment('strong','',D.clock(row.score)));
        list.appendChild(item);shown++;
      });
      more.hidden=shown>=rows.length;
    }
    async function read(){
      var ticket=++revision;
      function active(){return ticket===revision&&status.isConnected&&state==='platform-rank';}
      list.textContent='';shown=0;scroll.scrollTop=0;more.hidden=true;retry.hidden=true;
      mineTitle.textContent='我的平台总榜';gap.textContent=population.textContent='';best.hidden=false;time.textContent=place.textContent='—';status.hidden=false;status.textContent='正在读取平台榜…';
      try{
        var result=await B.ranks.read(1,period);
        if(!B.ranks.available())throw new Error('平台榜不可用');
        if(!active())return;
        var mine=result.mine;
        time.textContent=mine.status==='EXACT'?D.clock(mine.score):'—';
        place.textContent={EXACT:'第 '+mine.rank+' 名',OVER_LIMIT:'500+',NO_SCORE:'本期暂无成绩',NOT_PARTICIPATING:'尚未提交成绩'}[mine.status];
        if(mine.hero)mineTitle.textContent='我的总榜 · '+D.heroes[mine.hero].name;
        if(result.total!=null)population.textContent=result.total+' 人参榜';
        var line=result.rows.find(function(r){return r.rank===100;});
        if(line){
          var delta=line.score-mine.score;
          gap.textContent=mine.status==='EXACT'&&mine.rank>100&&delta>=0?'进前百还差 '+D.clock(delta+1):'第 100 名 '+D.clock(line.score);
        }
        myRank=mine.status==='EXACT'?mine.rank:0;
        var hero=filters.hero,filtered=hero!=='all';
        status.classList.toggle('filtered',filtered);
        if(!filtered){
          rows=result.rows;status.hidden=!!rows.length;
          status.textContent='本期暂无上榜成绩';renderPage();return;
        }
        status.hidden=false;
        if(!B.ranks.notes){
          rows=C.standings(P.data.board,'all',hero).map(function(r,i){
            return {rank:i+1,score:r.time,nickname:D.heroes[hero].name,source:'本机 · '+D.maps[r.map].short};
          });
          status.textContent='平台仅提供总成绩 · 下方为本机该角色历史'+(rows.length?'前十':'，尚无纪录');
          renderPage();return;
        }
        function matches(r){return r.hero===hero;}
        rows=result.rows.filter(matches);
        status.textContent='正在补充各地图榜的角色成绩…';renderPage();
        var others=await Promise.all(rankBoards.slice(1).map(function(map,i){
          return B.ranks.read(i+2,period).then(function(r){
            return r.rows.filter(matches).map(function(row){
              return Object.assign({},row,{source:D.maps[map].short+'榜'});
            });
          }).catch(function(){return null;});
        }));
        if(!active())return;
        var extra=[];
        others.forEach(function(list){if(list)extra=extra.concat(list);});
        // SDK rows have no stable user identifier. Keep the original board and rank.
        rows=rows.concat(extra).sort(function(a,b){return b.score-a.score;});
        list.textContent='';shown=0;
        status.textContent=(rows.length?'各榜前百 · 保留原榜名次，玩家可重复':'各榜前百暂无该角色标记，试试本周或今日')+
          (others.some(function(v){return !v;})?' · 部分地图读取失败':'');
        retry.hidden=others.every(function(v){return !!v;});
        renderPage();
      }catch(err){
        if(!B.ranks.available()&&state==='rank'&&el('rank-sources'))el('rank-sources').hidden=true;
        if(!active())return;
        if(!B.ranks.available()){leaderboard(local,null,'平台榜暂未开放，仍可查看本机战绩。');return;}
        status.textContent=err&&err.errCode===2002?'榜单正在更新，请稍后重试。':'平台榜暂时读取失败，请重试。';
        retry.hidden=false;
      }
    }
    read();
  }
  function postBattleReport(url,row){
    var endless=row.stage==null,hero=D.heroes[row.hero].name,map=D.maps[row.map].short;
    var title=endless?'我的巨噬幸存者无尽战报':'我的巨噬幸存者战役战报';
    var mode=endless?'无尽深渊':'防线战役第 '+row.stage+' 关';
    var content='我用'+hero+'在'+map+'打了'+mode+'，存活 '+D.clock(row.time)+'，清除 '+row.kills+(row.map==='tumor'?' 个目标。':' 个菌落。');
    return B.postReport(url,{title:title,content:content+'\n\n#巨噬幸存者'+(endless?' #巨噬幸存者无尽榜':'')});
  }
  function bindReportAction(b,operation,img,note){
    b.addEventListener('click',function(){
      var id=resultId,page=state;b.disabled=true;
      operation(img.src).then(function(msg){
        b.disabled=false;if(page===state&&id===resultId&&b.isConnected)note.textContent=msg;
      });
    });
  }
  function recordCard(row,back){
    var box=sheet('record','ENDLESS RECORD','无尽巡逻战绩'),img=fragment('img','record-poster');
    img.src=R.report(row);img.alt=D.maps[row.map].short+' · '+D.heroes[row.hero].name+'战报，存活 '+D.clock(row.time)+'，清除 '+row.kills;
    var actions=fragment('div','record-actions'),note=fragment('small','record-status');
    var save=fragment('button','primary','保存战报图片'),post=fragment('button','',B.reportActionLabel());
    img.id='record-poster';note.setAttribute('role','status');actions.appendChild(save);actions.appendChild(post);
    bindReportAction(save,B.exportReport,img,note);bindReportAction(post,function(url){return postBattleReport(url,row);},img,note);
    box.appendChild(img);box.appendChild(actions);box.appendChild(note);box.appendChild(backButton('返回榜单',back));
  }
  el('rank-open').addEventListener('click',function(){leaderboard('all');});
  function atlasMenu(initial,offsets,returnTo){
    var box=sheet('atlas','MICROSCOPIC ATLAS','显微图鉴'),tabs=fragment('div','rank-tabs atlas-tabs'),grid=fragment('div','atlas-grid');
    var kinds=Object.keys(D.species),labels={all:'全部 '+kinds.length,S:'S 级',A:'A 级',B:'B 级',ally:'友方生态'};
    var buttons={},cards={},icons=[],active=null;
    offsets=offsets||{};grid.id='atlas-results';
    tabs.setAttribute('role','group');tabs.setAttribute('aria-label','按威胁等级或阵营筛选');
    function select(group){
      if(active===group)return;
      if(active)offsets[active]=grid.scrollTop;
      active=group;
      Object.keys(buttons).forEach(function(key){buttons[key].setAttribute('aria-pressed',String(key===group));});
      kinds.forEach(function(k){cards[k].hidden=group!=='all'&&cards[k].dataset.group!==group;});
      grid.scrollTop=offsets[group]||0;
    }
    Object.keys(labels).forEach(function(group){
      var b=button(labels[group],'',function(){select(group);});
      b.setAttribute('aria-controls',grid.id);buttons[group]=b;tabs.appendChild(b);
    });
    var unread=kinds.filter(function(k){return FC.known(k)&&P.data.seen.indexOf(k)<0;});
    box.appendChild(tabs);
    if(unread.length){
      var clear=button('新标本 '+unread.length+'　全部已读','atlas-clear',function(){
        P.readAll(unread);refreshLoadout();offsets[active]=grid.scrollTop;atlasMenu(active,offsets);
      });box.appendChild(clear);
    }
    box.appendChild(grid);
    kinds.forEach(function(k){
      var spec=D.species[k],friend=k==='phage'||k==='bifido',known=FC.known(k);
      var item=button('','sample atlas-tile',function(){
        offsets[active]=grid.scrollTop;specimen(k,function(){atlasMenu(active,offsets,k);});
      });
      cards[k]=item;item.dataset.group=friend?'ally':spec.danger;
      var cv=fragment('canvas',''),count=P.data.atlas[k].kills;
      if(unread.indexOf(k)>=0){
        item.classList.add('unread');buttons[item.dataset.group].classList.add('unread');
        item.setAttribute('aria-label','新标本 '+spec.name);
      }
      item.disabled=!known;item.appendChild(cv);FC.specimen(cv,k,54,0);
      item.appendChild(fragment('b','',known?spec.name:'未知标本'));
      item.appendChild(fragment('small','',known?(friend?'友方':'威胁 '+spec.danger)+' · '+count+' 次':'首次出没于 '+FC.habitat(k)));
      if(known){icons.push([cv,k]);var n=spec.milestones.filter(function(min){return count>=min;}).length;
        item.appendChild(fragment('span','atlas-stars','★★★'.slice(0,n)+'☆☆☆'.slice(n)));}
      grid.appendChild(item);
    });
    box.appendChild(backButton('返回观测站',function(){returnHomeTo('atlas-open');}));
    select(initial||'all');
    (cards[returnTo]||buttons[active]).focus({preventScroll:true});
    if(returnTo)grid.scrollTop=offsets[active]||0;
    animateSheet(grid,function(t){icons.forEach(function(v){if(!cards[v[1]].hidden)FC.specimen(v[0],v[1],54,t);});});
  }
  function stampsMenu(){
    var box=menuPage('stamps','FIELD COLLECTION　/　'+P.data.stamps.length+' / '+Object.keys(D.achievements).length,'成就印章墙','返回观测站',function(){returnHomeTo('stamps-open');});
    var next=P.stampReward(P.data.stamps.length);
    var grid=fragment('div','seal-grid'),readout=fragment('p','skill-readout',P.data.stamps.length===Object.keys(D.achievements).length?'印章已集齐！':'下一枚 +'+next+' ATP · 此后每枚多 25 ATP');
    Object.keys(D.achievements).forEach(function(k){
      var won=P.data.stamps.indexOf(k)>=0,b=button('','stamp-entry'+(won?' earned':''),function(){
        readout.textContent=D.achievements[k]+' · '+D.stampHints[k]+(won?'　已收藏':'　下一枚 +'+next+' ATP');if(won)A.play('stamp');
      }),cv=fragment('canvas','');FC.sealCanvas(cv,k,won);b.appendChild(cv);
      b.appendChild(fragment('b','',D.achievements[k]));b.appendChild(fragment('small','',won?'已盖章':D.stampHints[k]));grid.appendChild(b);
    });box.appendChild(readout);box.appendChild(grid);
  }
  var shortSkill={basic:'普攻强化',haste:'主动冷却',actin:'肌动蛋白',acid:'溶酶体',igg:'IgG',ros:'呼吸爆发',ctl:'CTL',c3:'C3b',turret:'B 细胞',ifn:'γ-干扰素',mhc:'抗原呈递',mac:'MAC',storm:'因子风暴',synapse:'突触猎杀',matrix:'制导矩阵',peptide:'防御素',iron:'乳铁蛋白',bloom:'锁铁莲华'};
  function skillName(k){
    return k==='acid'&&g&&g.hero.mode==='nets'?'颗粒酸波':D.upgrades[k].name;
  }
  function groupName(group){return group.map(function(k){return k==='acid'&&g&&g.hero.mode==='nets'?'颗粒酸波':shortSkill[k];}).join(' 或 ');}
  function routeText(key,choice){
    var recipe=D.supers[key],missing=0;
    var parts=C.recipeGroups(recipe).map(function(group){
      var lv=Math.min(3,Math.max.apply(null,group.map(function(k){return (g.levels[k]||0)+Number(k===choice);})));
      missing+=3-lv;
      return groupName(group)+' '+lv+'/3';
    });
    var locked=!C.recipeAllowed(g,key);
    var tag=locked?'第 '+(key==='synapse'?4:3)+' 关开放':g.super[key]?'已合成':missing?'差 '+missing+' 级':'立即合成';
    return {ready:!missing&&!locked&&!g.super[key],text:parts.join(' + ')+' → '+shortSkill[key]+' · '+tag};
  }
  function recipeMate(recipe,key){
    var groups=C.recipeGroups(recipe);
    if(groups[0].indexOf(key)>=0)return groups[1];
    if(groups[1].indexOf(key)>=0)return groups[0];
    return null;
  }
  function treeMenu(){
    var box=sheet('tree','IMMUNE PATHWAYS','全局技能树'),range=P.data.cleared+1;
    var detail=fragment('div','skill-readout tree-readout'),scroll=fragment('div','tree-scroll');
    detail.id='tree-detail';detail.setAttribute('role','region');detail.setAttribute('aria-label','所选技能详情');
    detail.setAttribute('aria-live','polite');detail.tabIndex=0;scroll.tabIndex=-1;
    box.appendChild(detail);box.appendChild(scroll);
    function node(key,shape){
      var a=D.actives[key],superweapon=D.supers[key],obj=a||superweapon||D.upgrades[key];
      var allowed=[],threshold=C.stages.length+1,spec={mode:'campaign',stage:1,levels:{}};
      Object.keys(D.heroes).forEach(function(h){
        spec.hero=D.heroes[h];
        for(var lv=1;lv<=C.stages.length;lv++){
          spec.stage=lv;
          var ok=superweapon?C.recipeAllowed(spec,key):a&&a.hero?lv>=3&&a.hero===h:C.skillAllowed(spec,key);
          if(ok){threshold=Math.min(lv,threshold);allowed.push(h);break;}
        }
      });
      var available=range>=threshold&&allowed.some(function(k){return P.data.unlocks.heroes.indexOf(k)>=0;});
      var rule=range<threshold?'通过第 '+(threshold-1)+' 关开启':'解锁'+D.heroes[allowed[0]].name+'开启';
      var name=shortSkill[key]||obj.name;
      var b=button('','skill-chip '+shape+(available?'':' locked'),function(){
        Array.prototype.forEach.call(scroll.querySelectorAll('.skill-chip'),function(n){n.setAttribute('aria-pressed',String(n.dataset.skill===key));});
        detail.textContent='';detail.scrollTop=0;
        var heading=fragment('div','tree-detail-heading');heading.appendChild(fragment('b','',obj.name));
        heading.appendChild(fragment('small','',available?'已开放':rule));detail.appendChild(heading);
        var hero=allowed.indexOf(P.data.selectedHero)>=0?P.data.selectedHero:allowed[0];
        var audience=allowed.length===Object.keys(D.heroes).length?'全部出战细胞':allowed.map(function(h){return D.heroes[h].name;}).join(' / ');
        detail.appendChild(fragment('small','','适配 '+audience));
        if(superweapon){detail.appendChild(paragraph(C.recipeGroups(superweapon).map(function(group){return groupName(group)+' Lv.3';}).join(' ＋ ')+' · '+superweapon.effect+'。'));}
        else if(a&&a.hero)detail.appendChild(paragraph(a.effect+' '+Tiers.tierDesc(key,1,hero)+'。'+({dash:'抢收落单菌与黏液带内目标。',net:'阻断精英冲撞与冲锋菌潮。',salvo:'针对感染细胞和念珠菌菌丝。',eet:'瞄准最近目标，在敌群中织网。',histamine:'被包围时释放，趁空隙脱身。',rally:'收拢抗原，对付密集来敌。'})[key]));
        else{[1,2,3].forEach(function(n){detail.appendChild(fragment('small','','Lv.'+n+'　'+Tiers.tierDesc(key,n,hero)));});
          detail.appendChild(paragraph(counters[key]||obj.effect+' '+(({mist:'克制荚膜菌。',pulse:'扫除绿脓杆菌黏液。',veil:'抵挡菌王冲撞。'})[key]||'')));}
      });
      b.dataset.skill=key;b.setAttribute('aria-pressed','false');b.setAttribute('aria-controls',detail.id);
      b.setAttribute('aria-label',obj.name+'，'+(available?'已开放':rule));
      var icon=fragment('i','');
      var cv=fragment('canvas','');cv.setAttribute('aria-hidden','true');
      R.upgradeIcon(cv,({mac:'c3',storm:'ros',synapse:'actin',dash:'actin',net:'c3',salvo:'ctl'})[key]||key);
      icon.appendChild(cv);b.appendChild(icon);b.appendChild(fragment('b','',name));return b;
    }
    scroll.appendChild(fragment('h3','tree-heading','超武合成'));
    var recipes=fragment('div','recipe-tree');scroll.appendChild(recipes);
    Object.keys(D.supers).forEach(function(k){var branch=fragment('div','branch'),pair=fragment('div','parents');
      var recipe=D.supers[k];pair.appendChild(node(recipe.needs[0],'round'));pair.appendChild(fragment('span','recipe-sign','+'));
      if(recipe.alternate){
        var alternatives=fragment('div','recipe-options');alternatives.appendChild(node(recipe.needs[1],'round'));
        alternatives.appendChild(fragment('span','recipe-sign','或'));alternatives.appendChild(node(recipe.alternate,'round'));pair.appendChild(alternatives);
      }else pair.appendChild(node(recipe.needs[1],'round'));
      branch.appendChild(pair);branch.appendChild(fragment('span','recipe-arrow','→'));branch.appendChild(node(k,'hex'));recipes.appendChild(branch);
    });
    function skillGroup(title,keys,shape){
      scroll.appendChild(fragment('h3','tree-heading',title));var grid=fragment('div','active-tree');
      keys.forEach(function(k){grid.appendChild(node(k,shape));});scroll.appendChild(grid);
    }
    skillGroup('其他常驻技能',['basic','haste','turret','mhc'],'round');skillGroup('主动技能',Object.keys(D.actives),'diamond');
    var initial=scroll.querySelector('.hex:not(.locked)')||scroll.querySelector('.skill-chip:not(.locked)')||scroll.querySelector('.skill-chip');
    scroll.addEventListener('keydown',function(e){
      if(!/^Arrow(Left|Right|Up|Down)$/.test(e.key)||!e.target.classList.contains('skill-chip'))return;
      var box=e.target.getBoundingClientRect(),horizontal=e.key==='ArrowLeft'||e.key==='ArrowRight';
      var direction=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1,nearest=null,best=Infinity;
      Array.prototype.forEach.call(scroll.querySelectorAll('.skill-chip'),function(candidate){
        var rect=candidate.getBoundingClientRect(),dx=(rect.left+rect.right-box.left-box.right)/2,dy=(rect.top+rect.bottom-box.top-box.bottom)/2;
        var along=(horizontal?dx:dy)*direction,side=Math.abs(horizontal?dy:dx),score=along+2*side;
        if(along>8&&side<along&&score<best){best=score;nearest=candidate;}
      });
      e.preventDefault();if(nearest){nearest.focus();nearest.click();}
    });
    initial.click();initial.focus();box.appendChild(backButton('返回观测站',home));
  }
  function returnHomeTo(id){home();el(id).focus();}
  var readingBack;
  function science(from,viaManual,selected){
    var library=window.ImmuneScience,box=sheet('science','IMMUNOLOGY ENCYCLOPEDIA','人体免疫科普馆');
    var tabs=fragment('div','ency-tabs'),list=fragment('div','ency-list'),actions=fragment('div','ency-actions');
    var active=selected||'lines',controls=[];
    readingBack=viaManual?function(){manual(from,null,true);}:from;
    tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','科普主题');
    list.id='science-entries';list.setAttribute('role','tabpanel');list.tabIndex=0;
    library.tabs.forEach(function(item,i){
      var tab=button(item.label,'ency-tab',function(){select(item.id);});
      tab.id='science-tab-'+item.id;tab.setAttribute('role','tab');tab.setAttribute('aria-controls',list.id);
      tab.addEventListener('keydown',function(e){
        var n=controls.length,index=i;
        if(e.key==='ArrowRight')index=(i+1)%n;else if(e.key==='ArrowLeft')index=(i+n-1)%n;
        else if(e.key==='Home')index=0;else if(e.key==='End')index=n-1;else return;
        e.preventDefault();controls[index].focus();select(library.tabs[index].id);
      });
      tabs.appendChild(tab);controls.push(tab);
    });
    function select(key){
      active=key;list.textContent='';list.setAttribute('aria-labelledby','science-tab-'+key);
      controls.forEach(function(tab,i){var on=library.tabs[i].id===key;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;});
      var page=fragment('div','ency-page'),pictures=[];list.appendChild(page);
      library[key].forEach(function(item){
        var card=fragment('article','ency-entry'),cv=fragment('canvas','ency-icon'),head=fragment('div','ency-head');
        cv.setAttribute('aria-hidden','true');card.appendChild(cv);card.appendChild(head);
        if(item.badge)head.appendChild(fragment('small','ency-badge',item.badge));
        head.appendChild(fragment('h3','',item.name||item.title));
        if(item.meta)head.appendChild(fragment('small','ency-meta',item.meta));
        if(item.myth){
          [['游戏设定',item.myth],['科学事实',item.fact]].forEach(function(pair){
            var note=fragment('p','ency-note');note.appendChild(fragment('b','',pair[0]));note.appendChild(document.createTextNode(pair[1]));card.appendChild(note);
          });
        }else card.appendChild(paragraph(item.body));
        page.appendChild(card);
        if(item.skillIcon)R.upgradeIcon(cv,item.skillIcon);else pictures.push([cv,item]);
      });
      list.scrollTop=0;
      function draw(t){pictures.forEach(function(p){library.drawIcon(p[0],p[1],t);});}
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)draw(0);else animateSheet(page,draw);
    }
    box.appendChild(tabs);box.appendChild(list);box.appendChild(actions);
    if(!viaManual){var hand=button('生存手册','',function(){manual(from,active);});hand.id='science-manual';actions.appendChild(hand);}
    var back=backButton(viaManual?'返回生存手册':'返回观测站',readingBack);back.id='science-back';actions.appendChild(back);
    select(active);controls[library.tabs.map(function(tab){return tab.id;}).indexOf(active)].focus();
  }
  el('science-open').addEventListener('click',function(){science(function(){returnHomeTo('science-open');},false);});
  el('statement-open').addEventListener('click',function(){
    var box=sheet('statement','FIELD NOTES','免责与科普声明');
    box.appendChild(paragraph(FC.statement));var done=backButton('返回观测站',function(){returnHomeTo('statement-open');});
    box.appendChild(done);done.focus();
  });
  el('rank-dock').addEventListener('click',function(){leaderboard('all');});el('tree-open').addEventListener('click',treeMenu);
  el('atlas-open').addEventListener('click',function(){atlasMenu();});el('stamps-open').addEventListener('click',stampsMenu);
  el('prev-hero').addEventListener('click',function(){browseHero(-1);});el('next-hero').addEventListener('click',function(){browseHero(1);});
  var swipeX=null;
  el('stage').addEventListener('touchstart',function(e){swipeX=e.touches[0].clientX;},{passive:true});
  el('stage').addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-swipeX;if(swipeX!=null&&Math.abs(dx)>30)browseHero(dx<0?1:-1);swipeX=null;});
  function mapsMenu(){
    var box=menuPage('maps','ORGAN LANDSCAPES','器官战场','返回观测站',home),views=[];
    Object.keys(D.maps).forEach(function(k){
      if(k==='tumor'&&mode!=='endless')return;
      var m=D.maps[k],owned=P.data.unlocks.maps.indexOf(k)>=0,cv=fragment('canvas','landscape');
      var b=button('','map-pick landscape-card',function(){
        if(!owned){deny(b,m.unlock);return;}
        if(mode==='endless'){if(P.select('map',k))home();return;}
        var routesHere=C.stages.filter(function(s){return s.map===k&&s.id<=P.data.cleared+1;});
        if(routesHere.length){stage=routesHere[routesHere.length-1].id;home();}
        else deny(b,'通过第 6 关后可挑战脑屏障战役。');
      });b.setAttribute('aria-disabled',String(!owned));
      var meta=fragment('span','map-meta');meta.appendChild(fragment('b','',m.name));
      meta.appendChild(fragment('small','',({skin:'纤维网减速',lung:'周期横风',gut:'友军共生',tumor:'NK / CTL 双倍伤害',brain:'范围技禁区'})[k]+' · 最佳 '+D.clock(P.data.mapBest[k]||0)));
      meta.appendChild(fragment('small','',owned?m.info:m.unlock));b.appendChild(cv);b.appendChild(meta);views.push([cv,k,!owned]);box.appendChild(b);
    });
    animateSheet(views[0][0],function(t){views.forEach(function(v){FC.landscape(v[0],v[1],t,v[2]);});});
  }
  el('choose-map').addEventListener('click',mapsMenu);
  var toastTimer;
  function showToast(message){
    var toast=el('home-toast');
    toast.textContent=message;toast.hidden=false;
    toast.style.top=state==='home'?(el('start').getBoundingClientRect().top-scope.getBoundingClientRect().top-6)+'px':'';
    clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.hidden=true;},2400);
  }
  function deny(control,message,cost){
    var wallet=el('wallet-pill');
    if(cost!=null)message='还差 '+Math.max(0,cost-P.data.atp)+' ATP。完成巡逻或首次获得成就印章可赚取 ATP。';
    control.classList.remove('denied');wallet.classList.remove('wallet-alert');
    void control.offsetWidth;
    control.classList.add('denied');if(cost!=null)wallet.classList.add('wallet-alert');
    showToast(message);A.play('deny');B.vibrate('light');
  }
  function cultureMenu(focusKey){
    var previousList=el('sheet-body').querySelector('.menu-scroll'),scroll=focusKey&&previousList?previousList.scrollTop:0;
    var box=menuPage('culture','IMMUNITY OBSERVATORY','细胞培养室','返回观测站',function(){returnHomeTo('wallet-pill');});
    box.appendChild(fragment('p','culture-balance','余额 '+P.data.atp+' ATP · 强化从下一局生效'));
    function row(key,title,detail,label,isStain){
      var cost=P.cultureCost(key),b=button('','culture-row',function(event){
        if(event.detail>1)return;
        if(cost>P.data.atp){deny(b,'',cost);return;}
        if(P.cultivate(key)){A.play('equip');refreshLoadout();cultureMenu(key);}
      });
      b.id='culture-'+key;
      b.disabled=cost==null||key===P.data.stain;b.setAttribute('aria-disabled',String(b.disabled||cost>P.data.atp));
      if(isStain)b.setAttribute('aria-pressed',String(key===P.data.stain));
      var left=fragment('span','culture-copy');left.appendChild(fragment('b','',title));
      if(detail)left.appendChild(fragment('small','',detail));b.appendChild(left);b.appendChild(fragment('span','culture-price',label));box.appendChild(b);
    }
    Object.keys(P.culture).forEach(function(k){
      var spec=P.culture[k],lv=P.data.culture[k],cost=P.cultureCost(k),max=spec.values.length-1,target=spec.values[Math.min(max,lv+1)];
      row(k,spec.name+' · Lv.'+lv,(lv<max?'下一级 · ':'')+spec.unit+target+(spec.suffix||''),lv===max?'已满级':cost+' ATP');
    });
    box.appendChild(fragment('h3','culture-title','显微染色'));
    Object.keys(P.stains).forEach(function(k){row(k,P.stains[k],'',P.data.stain===k?'使用中':P.cultureCost(k)?P.cultureCost(k)+' ATP':'切换',true);});
    box.appendChild(paragraph('战役中免费换牌用尽后，可用 300 ATP 再换一次，每局限一次。'));
    var next=focusKey&&el('culture-'+focusKey);
    (next&&!next.disabled?next:box.querySelector('button:not(:disabled)')).focus();
    box.scrollTop=scroll;
  }
  el('wallet-pill').addEventListener('click',function(){cultureMenu();});
  function manual(from,museumTab,restoreFocus){
    readingBack=museumTab?function(){science(from,false,museumTab);}:from;
    var box=menuPage('manual','FIELD MANUAL','生存手册','返回',readingBack);
    var link=button('人体免疫科普馆','ency-manual-link',function(){science(from,!museumTab,museumTab);});
    link.id='manual-science';box.appendChild(link);if(restoreFocus)link.focus();
    var note=fragment('p','science-card'),badge=fragment('canvas','');badge.width=badge.height=64;
    var nib=badge.getContext('2d');nib.scale(2,2);nib.strokeStyle='#ffd59a';nib.lineWidth=1.6;
    nib.stroke(new Path2D('M2 3C18 7 0 21 16 29M12 1C-2 10 22 20 6 29M5 9L10 8M5 15L12 14M8 20L13 19M16 21L26 6Q30 2 29 8L20 23ZM15 22Q10 25 13 30Q22 29 19 23Z'));
    note.appendChild(badge);note.appendChild(document.createTextNode(FC.statement));box.appendChild(note);
    var entries=[
      ['basic','迎战菌王','巨噬细胞和中性粒细胞靠近首领时每 0.8 秒自动攻击，普攻强化与肌动蛋白都能增伤。留一点距离，撞上去会受伤。'],
      ['haste','战斗倍速与升级','点右上角倍速或按 V 切换 1×、1.5×、2×。普攻强化每级增伤 20%，主动冷却每级缩短 10%，两项各升三级。'],
      ['eet','嗜酸性粒细胞','颗粒命中后溅射。主动技能在最近目标脚下留下 4 秒的线粒体 DNA 网，带着追兵穿过网区。'],
      ['mast','IgE 与组胺','嗜碱性粒细胞自带肥大细胞。B 细胞偶尔发射粉色 IgE，优先把本轮组胺剩余冷却减半一次，其余触发肥大细胞局部释放。其他角色的 B 细胞升至二级后，环绕的嗜碱护卫每 18 秒可局部释放，也能接收 IgE 减半冷却。'],
      ['monocyte','白细胞护卫','在血脑屏障拾取白细胞吞菌掉落的菱形碎片。每 10 片解锁 1 名。点遗物匣装备，护卫会追击身边的普通细菌。每件遗物少带 1 名，最多带 4 名。中性粒细胞在此地图开局 60 秒不自然掉血。'],
      ['basic','首领遗物','在首页遗物匣选择最多三件开局装备。击败首领还会额外掉落一件已解锁的其他遗物。每局 Lv.1 起，捡同款升一级，最高 Lv.3。满级再捡可回血 20、获得 15 经验和 15 ATP。'],
      ['actin','操控与消化槽','默认在战场任意处拖动。切到固定摇杆后，从圆盘拖动。电脑可用 WASD 或方向键。巨噬细胞碰触吞噬，满舱时拉开，消化后拾取抗原。'],
      ['ros','主动技能与超武公式','第三关起，点按双圆钮释放技能。键盘按 J（或空格）释放职业技能，按 K（或 E）释放战术技能。升级或暂停时查看合成路线。γ-干扰素搭配 IgG 或 CTL，两项均到 Lv.3 就能发射三联制导抗体。'],
      ['acid','四大器官法则','皮肤避开金丝，肺泡留意横风。肠道别误吞队友。血脑屏障从 100% 开始，每次手动释放活性氧聚爆会消耗 8 个百分点，降到 0% 即失败。'],
      ['basic','无尽近身防御','第 2 至 4 分钟，身边小怪逐渐受到额外伤害。NK 副光束最多削去 55% 生命，树突状军团 40%，嗜酸性颗粒 45%。三者职业击杀每 3 秒最多回 2 点。满 4 分钟后 NK 射速提高 25%，每 6 秒可闪避一次碰撞。'],
      ['ctl','肿瘤战场','红色大核的癌细胞 9 秒后分裂一次。不能整颗吞下或直接触杀，NK 光束和 CTL 对它造成双倍伤害。'],
      ['ctl','无尽纪元规则','第五关后解锁。队长半血后可吞噬或触杀。8 分钟自动追猎，升级时可选追猎和已合成超武。20 分钟起每两分钟额外进化，击败领主也能进化。暂停可开自动分配。60 分钟起最多三王同场。']
    ];entries.forEach(function(e){var row=fragment('div','guide-row'),cv=fragment('canvas',''),copy=fragment('div','');R.upgradeIcon(cv,e[0]);row.appendChild(cv);
      copy.appendChild(fragment('b','',e[1]));copy.appendChild(paragraph(e[2]));row.appendChild(copy);box.appendChild(row);});
  }
  function refreshSide(got){
    var sig=got.join('|')+'!';if(sig===sideSignature)return;sideSignature=sig;var list=el('index-list');list.textContent='';
    Object.keys(D.species).forEach(function(k){
      var known=FC.known(k),spec=D.species[k],b=button('','sample',function(){
        if(['playing','paused','home'].indexOf(state)<0||g&&g.upgradeLead)return;
        specimen(k,g?pause:home);
      }),cv=fragment('canvas',''),copy=fragment('span','');
      b.disabled=!known;FC.specimen(cv,k,36,1);copy.appendChild(fragment('b','',known?spec.name:'未知标本'));
      copy.appendChild(fragment('small','',known?spec.tag:FC.habitat(k)));b.appendChild(cv);b.appendChild(copy);list.appendChild(b);
    });
  }
  function syncSound(){A.enable(!muted);A.music(!musicOff);}
  function syncPreferenceRows(){
    [['musicOff',!musicOff],['muted',!muted],['leftHand',mirror],['fixedStick',fixedStick],['quick',quick],['bars',R.bars]].forEach(function(item){
      var b=el('pref-'+item[0]);if(!b)return;
      b.setAttribute('aria-pressed',String(item[1]));
      if(item[0]==='leftHand')b.lastChild.textContent=mirror?'左手':'右手';
      else if(item[0]==='fixedStick')b.lastChild.textContent=fixedStick?'固定':'跟随';
      else b.lastChild.textContent=item[1]?'开':'关';
    });
  }
  function syncControls(){
    el('active-pad').classList.toggle('left',mirror);
    stickBase.classList.toggle('right',mirror);stickBase.hidden=!fixedStick;
    field.setAttribute('aria-label',fixedStick?'显微战场，拖动'+(mirror?'右':'左')+'下角摇杆或用方向键移动':'显微战场，拖动或用方向键移动');
  }
  function versionLabel(){
    var meta=document.querySelector('meta[name="application-version"]');
    return meta?'V'+meta.content:'';
  }
  function releaseNotice(back,manualOpen,thanks){
    var note=D.releaseNote;if(!note){back();return;}
    var box=sheet('changelog','UPDATE NOTES　/　V'+note.version,note.title),scroll=fragment('div','menu-scroll changelog-list');
    el('sheet').classList.add('has-menu-footer');
    var tabs=fragment('div','rank-tabs rank-source');
    tabs.setAttribute('role','group');tabs.setAttribute('aria-label','公告板');
    ['更新公告','粉丝致谢'].forEach(function(label,i){
      var tab=button(label,'',function(){show(i);});
      tab.id=i?'notice-thanks':'notice-news';tabs.appendChild(tab);
    });
    function show(i){
      el('sheet-title').textContent=i?'感谢你们的建议':note.title;
      el('sheet-kicker').textContent=(i?'粉丝致谢':'更新公告')+'　/　V'+note.version;
      tabs.children[0].setAttribute('aria-pressed',String(!i));
      tabs.children[1].setAttribute('aria-pressed',String(!!i));
      scroll.textContent='';
      if(i){
        scroll.appendChild(paragraph('从血脑屏障的第一分钟，到每个角色的最长存活，这些改动来自你们的反馈。'));
        D.contributors.forEach(function(name){
          var row=fragment('div','credit-row');
          row.appendChild(fragment('b','',name));
          row.appendChild(fragment('small','','提供优化建议'));scroll.appendChild(row);
        });
      }else note.items.forEach(function(item){
        var card=fragment('article','changelog-item');
        card.appendChild(fragment('b','',item[0]));
        card.appendChild(paragraph(item[1]));
        scroll.appendChild(card);
      });
      scroll.scrollTop=0;
    }
    box.appendChild(tabs);show(thanks?1:0);
    box.appendChild(scroll);
    var done=button(manualOpen?'返回设置':'知道了，进入观测站','primary changelog-close',function(){
      P.introduce('release/'+note.version);back();
    });
    done.id='changelog-close';box.appendChild(done);done.focus();
  }
  function openSettings(){
    var box=menuPage('settings','PREFERENCES','设置','返回观测站',function(){returnHomeTo('settings-open');});preferenceRows(box,true);
    el('pref-musicOff').focus();
  }
  function preferenceRows(box,withNotice){
    var group=fragment('div','pref-grid');box.appendChild(group);
    [['背景音乐','musicOff'],['游戏音效','muted'],['主动键位置','leftHand'],['移动摇杆','fixedStick'],['头顶血条与护盾条','bars'],['畅玩模式 · 新发现仅提示','quick']].forEach(function(item){
      var key=item[1],b=button('','pref-row',function(){
        A.unlock();prefTouched[key]=true;
        if(key==='musicOff')musicOff=!musicOff;
        if(key==='muted')muted=!muted;
        if(key==='leftHand')mirror=!mirror;
        if(key==='fixedStick')fixedStick=!fixedStick;
        if(key==='quick')quick=!quick;
        if(key==='bars')R.bars=!R.bars;
        var values={bars:R.bars,quick:quick,musicOff:musicOff,muted:muted,leftHand:mirror,fixedStick:fixedStick};
        B.storage.set('immune.'+key,values[key]);syncControls();
        syncPreferenceRows();syncSound();if(key==='muted'&&!muted)A.play('ready');
      });
      b.id='pref-'+key;b.appendChild(document.createTextNode(item[0]));b.appendChild(fragment('span',''));
      group.appendChild(b);
    });
    if(withNotice&&D.releaseNote){
      ['更新公告','粉丝致谢'].forEach(function(label,i){
        var entry=button(label,'pref-row',function(){releaseNotice(openSettings,true,!!i);});
        entry.id=i?'pref-thanks':'pref-changelog';group.appendChild(entry);
      });
    }
    box.appendChild(fragment('p','settings-version','游戏版本 '+versionLabel()));
    syncPreferenceRows();
  }
  el('settings-open').addEventListener('click',openSettings);
  // A touch starts before some mobile WebViews grant audio playback. Keep the
  // unlock listeners until the context is actually running.
  var wakeEvents=['pointerdown','touchend','keydown','click'];
  function awaken(){
    if(A.unlock())wakeEvents.forEach(function(type){document.removeEventListener(type,awaken,true);});
  }
  A.music(false);A.enable(false);
  wakeEvents.forEach(function(type){document.addEventListener(type,awaken,true);});
  document.querySelector('.manual').addEventListener('click',function(){manual(function(){setScreen('home');});});
  function loadProgress(first){
    var account=first?CP.ready:P.load().then(CP.load);
    return account.then(function(){
      // Settings may be unavailable even when the patrol itself is readable.
      return Promise.all(['best','muted','musicOff','leftHand','fixedStick','quick','bars'].map(function(key){
        return B.storage.get('immune.'+key).catch(function(){return null;});
      }));
    }).then(function(v){
      best=Object.keys(P.data.mapBest).reduce(function(n,k){return Math.max(n,P.data.mapBest[k]);},Number(v[0])||0);
      if(!prefTouched.muted)muted=v[1]===true;
      if(!prefTouched.musicOff)musicOff=v[2]==null?muted:v[2]===true;
      if(!prefTouched.leftHand)mirror=v[3]===true;
      if(!prefTouched.bars)R.bars=v[6]!==false;
      if(!prefTouched.quick)quick=v[5]===true;
      if(!prefTouched.fixedStick)fixedStick=v[4]===true;
      syncControls();syncSound();syncPreferenceRows();
      loaded=true;preview=P.data.selectedHero;
      var saved=CP.get();stage=saved?saved.stage:Math.min(C.stages.length,P.data.cleared+1);mode=saved?saved.mode:'campaign';
      firstWinPending=P.data.cleared===0;home();el('choose-map').disabled=false;el('home').disabled=false;el('boot-status').hidden=true;
      el('storage-note').textContent=B.storage.status();
      function enterHome(){
        if(state!=='home')home();
        if(window.mountCreator){
          window.mountCreator(document.querySelector('.cover-bottom'),{
            version:B.ready,rewardEnabled:window.miniRelease.rewardEnabled
          });
        }
      }
      if(D.releaseNote&&P.data.introduced.indexOf('release/'+D.releaseNote.version)<0)releaseNotice(enterHome,false);
      else enterHome();
    },function(err){
      var detail=err&&err.storageItem?' / '+err.storageItem:'';
      if(err&&Number.isInteger(err.storageCode))detail+=' ('+err.storageCode+')';
      var box=sheet('storage-error','PATROL RECORD / '+versionLabel()+detail,'暂时无法读取存档');
      box.appendChild(paragraph('可重试读取上次的巡逻。也可以临时玩一局，退出后试玩进度会消失，原存档会保留。'));
      var retry=button('重试读取','primary',function(){again(false);});
      var trial=button('临时试玩','pause-secondary',function(){again(true);});
      function again(temporary){
        retry.disabled=trial.disabled=true;
        if(temporary)B.storage.beginGuest();
        loadProgress(false);
      }
      box.appendChild(retry);box.appendChild(trial);retry.focus();
    });
  }
  loadProgress(true);
  function pauseVitals(){
    var T=window.DisplayTier,mode=g.hero.mode,coffee=g.event&&g.event.id==='coffee'?D.events.coffee:null;
    var grid=fragment('div','pause-vitals-grid');
    function metric(label,value,current,max,base,suffix){
      var row=fragment('div','pause-vital'),copy=fragment('div','pause-metric');
      var boost=base!=null&&current>base,lit=Math.ceil(5*current/max);
      copy.appendChild(fragment('span','',label));copy.appendChild(fragment('b','',value));
      if(boost)copy.appendChild(fragment('small','pause-boost','+'+(current-base)));
      row.appendChild(copy);
      var meter=fragment('span','pause-segments');meter.setAttribute('aria-hidden','true');
      for(var i=0;i<5;i++){
        var boosted=boost&&i>=Math.min(lit-1,Math.ceil(5*base/max));
        meter.appendChild(fragment('i',i>=lit?'':boosted?'bonus':'lit'));
      }
      row.appendChild(meter);if(suffix)row.appendChild(fragment('small','pause-barrier',suffix));grid.appendChild(row);
    }
    function rank(label,tier,limit,base){metric(label,tier+'档',tier,limit,base);}
    rank('移速',T.speedTier(g.speed),8,T.speedTier(coffee?g.speed/coffee.speedMult:g.speed));
    var reach=mode==='cargo'?g.radius:g.reachRadius;
    rank(mode==='cargo'?'吞噬范围':mode==='nets'?'拾取范围':'射程',T.reachTier(reach),5,T.reachTier(coffee?reach/coffee.radiusMult:reach));
    if(mode==='cargo'){
      rank('消化速度',T.digestTier(g.digest/(g.hot?1.5:1)),5,T.digestTier(coffee?g.digest/coffee.digestMult:g.digest));
    }else{
      var charge=mode==='nets'?g.netEnergy/100:1-g.laserIn/.6;
      if(mode==='summon'){
        var total=0;
        g.army.forEach(function(f){var interval=Q.armyInterval(f.kind);total+=clamp(1-f.cool/interval,0,1);});
        charge=g.army.length?total/g.army.length:0;
      }
      rank(mode==='nets'?'诱捕网充能':mode==='granule'||mode==='eosin'?'颗粒充能':mode==='laser'?'光束充能':'军团充能',Math.ceil(5*clamp(charge,0,1)),5);
    }
    var integrity=g.map==='brain'?'屏障完整度 '+Math.round(g.barrier)+'%':'';
    if(mode==='cargo'){var used=Q.occupancy(g.p);metric('容量',used+'/'+g.capacity+' 槽',used,g.capacity,null,integrity);}
    else if(mode==='summon')metric('在场军团',g.army.length+' 名',g.army.length,Math.max(1,g.armyCap),null,integrity);
    else if(integrity)metric('屏障完整度',Math.round(g.barrier)+'%',g.barrier,100);
    else{
      var guard=g.shieldUntil>g.time?Math.ceil(g.shieldHP||0):0;
      metric('护盾',guard+' 点',guard,Math.max(1,D.actives.veil.power+D.actives.veil.gain*((g.levels.veil||1)-1)));
    }
    return grid;
  }
  function pauseRecipes(parent){
    var recipes=fragment('div','pause-recipes');
    Object.keys(D.supers).forEach(function(k){
      var recipe=D.supers[k],made=g.super[k];if(!made&&!C.recipeAllowed({mode:'endless',hero:g.hero,levels:g.levels},k))return;
      var groups=C.recipeGroups(recipe),progress=groups.some(function(group){return group.some(function(key){return g.levels[key]>0;});});
      var row=fragment('div','pause-route '+(made?'made':progress?'partial':'dormant'));
      groups.forEach(function(group,i){
        if(i)row.appendChild(fragment('span','pause-plus','＋'));
        var level=Math.min(3,Math.max.apply(null,group.map(function(key){return g.levels[key]||0;})));
        row.appendChild(fragment('span',level?'component present':'component',groupName(group)+' '+level+'/3'));
      });
      row.appendChild(fragment('span','pause-arrow','→'));
      row.appendChild(fragment('b','',recipe.name+(made&&g.mode==='endless'?' '+E.title(Number(made)):'')));
      if(!C.recipeAllowed(g,k))row.appendChild(fragment('span','',' · 第 '+(k==='synapse'?4:3)+' 关开放'));
      row.setAttribute('aria-label',(made?'已合成':progress?'合成中':'未获得组件')+' '+row.textContent);
      recipes.appendChild(row);
    });
    parent.appendChild(recipes);
  }
  function pauseTools(){
    var box=menuPage('pause-tools','FIELD MANUAL','手册 / 音效','返回暂停',pause);
    box.appendChild(button('查看生存手册','map-pick',function(){manual(pauseTools);}));
    preferenceRows(box);
  }
  function pause(){
    if(!g||g.coaching)return;
    var T=window.DisplayTier,box=sheet('paused','TACTICAL PAUSE　/　'+D.clock(g.time),'防御已暂停');
    var scroll=fragment('div','pause-scroll');
    scroll.appendChild(fragment('b','pause-location',g.mode==='campaign'?'第 '+g.stage+' 关 · '+C.stages[g.stage-1].name:'无尽深渊 · '+D.maps[g.map].short));
    if(g.mode==='endless'){
      var risk=C.virulence(g);
      scroll.appendChild(fragment('p','abyss-readout',g.hunt?'补体追猎 Lv.'+g.hunt+' · '+E.detail('hunt',g.hunt):'8 分钟自动获得补体追猎'));
      if(g.time>=1200){
        var mem=Object.keys(E.memory).filter(function(k){return g[k];}).map(function(k){return E.memory[k][0]+' '+g[k];});
        scroll.appendChild(fragment('h3','','免疫记忆 · '+(g.memoryCount||0)+' 次　下次 '+D.clock((g.memoryEpoch+1)*120)));
        if(mem.length)scroll.appendChild(fragment('p','abyss-readout',mem.join(' · ')));
        evolutionMode(scroll);
      }else scroll.appendChild(fragment('p','abyss-readout','20 分钟开启免疫记忆与自动进化'));

      scroll.appendChild(fragment('p','abyss-readout',C.rank(g.time).title+' · '+risk.name+' · 毒力 Lv.'+risk.level+' · 新生敌人生命 '+Math.round(C.hpScale(g)*100)+'% · 接触伤害 '+Math.round(C.contactScale(g)*100)+'%'));
    }else if(g.mode==='campaign'&&g.stage>=9){
      var stageSpec=C.stages[g.stage-1];
      scroll.appendChild(fragment('p','abyss-readout','高阶防线 · 敌方生命 '+Math.round((stageSpec.enemyHp||1)*100)+'% · 接触伤害 '+Math.round(C.contactScale(g)*100)+'% · 重装队长出没'));
    }
    if(g.guards.length||g.map==='brain'){
      scroll.appendChild(fragment('p','abyss-readout','随行白细胞 '+g.guards.length+' 名 · 本局碎片 +'+g.cellPickups+' · 累计 '+P.data.cellFragments+' 片'));
    }
    scroll.appendChild(pauseVitals());
    var personal=fragment('section','record');records(personal,g.heroId,g.map);scroll.appendChild(personal);
    var owned=fragment('section','pause-owned-section'),cards=fragment('div','pause-owned-grid'),strip=fragment('div','pause-unowned-strip');
    var hint=fragment('div','pause-hint');hint.hidden=true;hint.setAttribute('role','status');
    function explain(text){hint.textContent=text;hint.hidden=false;}
    function skill(key,level,isSuper){
      var obj=D.upgrades[key]||D.actives[key]||D.supers[key],fixed=isSuper||obj.hero,cap=C.skillCap(g,key);
      if(key==='acid')obj=Object.assign({},obj,{name:skillName(key)});
      var effect=isSuper?(g.mode==='endless'?E.detail(key,Math.min(5,level))+(level>5?' · 伤害 +'+12*(level-5)+'%':''):obj.effect):T.tierDesc(key,level||1,g.hero);
      var b=button('',level?'pause-owned-card':'pause-unowned-icon',function(){
        var detail=effect;
        if(level&&!fixed&&level<cap)detail=T.upgradeDelta(key,level,level+1,g.hero);
        else if(!level&&!C.skillAllowed(g,key))detail+=' · 当前构筑未开放';
        else if(level&&!fixed)detail+=' · 已满级';
        explain(obj.name+' · '+detail);
      });
      var cv=fragment('canvas','');cv.setAttribute('aria-hidden','true');
      R.upgradeIcon(cv,({mac:'c3',storm:'ros',synapse:'actin',dash:'actin',net:'c3',salvo:'ctl'})[key]||key);
      b.appendChild(cv);b.setAttribute('aria-label',obj.name+' · '+(level?effect:'未获取，预览'));
      if(!level){strip.appendChild(b);return;}
      var copy=fragment('span','pause-skill-copy');copy.appendChild(fragment('b','',obj.name));
      var stars=isSuper?(g.mode==='endless'?'✦ '+E.title(level):'✦ 已合成'):obj.hero?'★ 职业主动':'★'.repeat(Math.min(3,level))+'☆'.repeat(Math.max(0,3-level))+' Lv.'+level;
      copy.appendChild(fragment('small','pause-stars',stars));
      b.appendChild(copy);b.appendChild(fragment('small','pause-effect',effect));cards.appendChild(b);
    }
    if(g.relics.length){
      scroll.appendChild(fragment('h3','','已装备首领遗物'));
      var relicCards=fragment('div','pause-owned-grid');
      scroll.appendChild(relicCards);
      g.relics.forEach(function(slot){
        var relic=D.relics[slot.id],effect=relic.levels[slot.level-1].desc;
        var card=button('','pause-owned-card pause-relic',function(){
          var next=relic.levels[slot.level];
          explain(relic.name+' · '+(next?'Lv.'+(slot.level+1)+' '+next.desc:'已满级 · '+effect));
        });
        var cv=fragment('canvas','');cv.setAttribute('aria-hidden','true');Art.relicIcon(cv,slot.id,23,g.time);
        card.appendChild(cv);card.appendChild(fragment('b','',relic.short+' Lv.'+slot.level));
        card.appendChild(fragment('small','pause-effect',effect));relicCards.appendChild(card);
      });
    }
    Object.keys(D.upgrades).forEach(function(key){

      var lv=g.levels[key]||0;if((lv&&!D.actives[key])||(!lv&&C.skillAllowed(g,key)))skill(key,lv,false);
    });
    Object.keys(D.supers).forEach(function(k){if(g.super[k])skill(k,E.level(g,k),true);});
    [1,2].forEach(function(slot){var info=window.ActiveSkills.status(g,slot);if(!info.locked)skill(info.key,g.levels[info.key]||1,false);});
    owned.appendChild(fragment('h3','','本局已激活技能'));
    owned.appendChild(cards.children.length?cards:fragment('div','pause-empty','收集抗原升级后，已选技能将在此高亮陈列'));scroll.appendChild(owned);
    if(strip.children.length){scroll.appendChild(fragment('h3','','未获取技能'));scroll.appendChild(strip);}
    scroll.appendChild(fragment('h3','','超武合成路线'));pauseRecipes(scroll);
    box.appendChild(scroll);box.appendChild(hint);
    var actions=fragment('div','pause-actions');actions.appendChild(button('继续防御','primary',function(){resume();}));
    var save=button('暂存并返回观测站','pause-secondary',function(){
      var run=g;save.disabled=true;
      function failed(){if(state==='paused'&&g===run){save.disabled=false;explain('存档尚未写入，请重试。');}}
      CP.save(run,H).then(function(ok){
        if(state!=='paused'||g!==run)return;
        if(!ok&&B.storage.available()){failed();return;}
        g=null;home();
      },failed);
    });
    actions.appendChild(save);actions.appendChild(button('手册 / 音效','pause-secondary',pauseTools));box.appendChild(actions);
  }
  function resume(ramp){setScreen('playing');previous=0;g.resumeAge=ramp===false?1:0;A.unlock();}
  function stats(){
    var l=g.levels,coffee=g.event&&g.event.id==='coffee'?D.events.coffee:null;g.capacity=(5+l.acid*2)*(g.super.storm?2:1);g.hitRadius=12;g.reachRadius=13*(1+.18*l.actin);
    g.radius=g.hero.mode==='cargo'?g.reachRadius:13;
    g.speed=g.hero.speed*(1+.10*l.actin)*Q.relicSpeed(g);g.digest=Math.max(.42,1.8*(1-.2*l.acid));
    if(coffee){g.speed*=coffee.speedMult;g.reachRadius*=coffee.radiusMult;if(g.hero.mode==='cargo')g.radius=g.reachRadius;g.digest*=coffee.digestMult;}
  }
  function missionBrief(){
    g=null;
    var mission=C.briefing(mode,stage,P.data.selectedMap);
    var box=sheet('mission',mission.location,mission.title);
    var target=fragment('div','mission-target'),cv=fragment('canvas',''),details=fragment('div','');
    R.icon(cv,mission.icon,84,0,!!mission.elite);cv.setAttribute('aria-hidden','true');
    animateSheet(cv,function(t){if(state==='mission')R.icon(cv,mission.icon,84,t,!!mission.elite);});
    details.appendChild(fragment('small','','任务目标'));
    var goal=fragment('strong','');goal.id='mission-goal';
    if(mission.goalName){
      goal.appendChild(document.createTextNode(mission.goalLead));
      goal.appendChild(fragment('b','mission-name',mission.goalName));
      goal.appendChild(document.createTextNode(mission.goalTail));
    }else goal.textContent=mission.goal;
    details.appendChild(goal);
    target.appendChild(cv);target.appendChild(details);box.appendChild(target);
    var clocks=fragment('div','mission-clocks');
    [[mission.clockLabel,mission.clock],[mission.arrivalLabel,mission.arrival]].forEach(function(pair,i){
      var card=fragment('div',''),value=fragment('b','',pair[1]);
      if(i===0)value.id='mission-time';
      card.appendChild(fragment('small','',pair[0]));card.appendChild(value);clocks.appendChild(card);
    });
    if(selectedMap()==='brain'){
      mission.note=(P.data.selectedHero==='neutrophil'?'前 60 秒不自然耗血，受击仍会受伤。':'')+'跟随白细胞，拾取它吞菌后掉落的蓝色菱形碎片。'+mission.note;
    }
    box.appendChild(clocks);
    if(mode!=='campaign'||P.data.cleared<stage)box.appendChild(fragment('p','mission-note',mission.note));
    var launch=button('开始行动','primary',function(){if(state==='mission')newGame();});
    var back=backButton('返回观测站',function(){returnHomeTo('start');});
    launch.id='mission-start';back.id='mission-back';box.appendChild(launch);box.appendChild(back);launch.focus();
  }
  function newGame(snapshot){
    resultId++;A.unlock();var levels={};Object.keys(D.upgrades).forEach(function(k){levels[k]=0;});
    g={time:0,kills:0,level:1,xp:0,next:D.nextXP(1),resumeAge:1,upgradeLead:0,hitStop:0,levels:levels,super:{mac:false,storm:false},p:{x:W*.5,y:H*.53,hp:100,cargo:[],angle:0,motion:0,inv:0,nucleusX:0,nucleusY:0,biteTime:-1},
      floaters:[],enemies:[],shots:[],orbs:[],films:[],effects:[],allies:[],nets:[],stick:null,ctl:{x:W*.5,y:H*.53},
      spawnIn:1,iggIn:1,ctlIn:1,macIn:2.5,waveIn:60,boss:null,bossSpawned:false,bossDead:false,hot:false,marked:0,
      bounces:0,lastHit:'clear',notice:'',noticeUntil:0};
    Q.config(g,P.data);C.configure(g,snapshot?snapshot.mode:mode,snapshot?snapshot.stage:stage,snapshot?snapshot.map:P.data.selectedMap);
    if(!snapshot)P.prepareRun(g);
    skillPaint=[];discovery=null;if(snapshot&&!CP.restore(g,snapshot,H)){CP.clear();g=null;home();return;}
    E.init(g);records(el('records'),g.heroId,g.map);
    scope.classList.remove('level-flash');lastSlots='';lastHud=0;el('export-status').textContent='';stats();setScreen('playing');previous=0;
    if(snapshot){
      resume();hud();
      if(g.pendingPick&&g.hero.mode!=='cargo'&&g.lastChoices&&g.lastChoices.indexOf('mist')>=0){
        g.lastChoices[g.lastChoices.indexOf('mist')]=['pulse','veil','clear','collect','heal'].find(function(k){return g.lastChoices.indexOf(k)<0&&(!D.actives[k]||C.skillAllowed(g,k));});
      }
      if(g.pendingRelicDrop)offerRelic();
      else if(g.pendingPick)offer(false,true);
      return;
    }
    [[-27,32],[61,-51],[-90,-43],[94,94],[-62,112],[33,16],[-41,-20]].forEach(function(o){spawn('staph',g.p.x+o[0],g.p.y+o[1]);});
    if(g.mode==='campaign'&&g.stage===1){spawn('staph',g.p.x+20,g.p.y-46);spawn('staph',g.p.x-42,g.p.y+40);}
    hud();
    if(!quick&&g.mode==='campaign'&&g.stage===1&&P.data.cleared<1&&P.data.introduced.indexOf('guide/hud')<0){
      g.notice='';g.noticeUntil=-1;g.coaching=true;hud();showCoach(0);
    }else{
      notice(g.hero.name+' · '+g.hero.trait+'。'+D.maps[g.map].info,4);hud();CP.save(g,H);
    }
  }
  var coachIndex=0,mechanic=null;
  var coachSteps=[
    {focus:'self',text:'你在操控这颗细胞。滑动屏幕，它就会跟着走。'},
    {focus:'level',text:'等级升高后，可以挑选一项免疫技能。'},
    {focus:'hp',text:'这是生命。被病菌撞到会下降。'},
    {focus:'time',text:'这是本关倒计时。时间走完前要打倒目标。'},
    {focus:'kills',text:'这里是已经清除的菌落数量。'},
    {focus:'cargo',text:'靠近病菌就会吞噬。消化需要时间，消化舱满了就先躲开。'},
    {focus:'enemy',text:'这些金色圆团是金黄色葡萄球菌。靠近才能吞下。'},
    {focus:'xp',text:'清除之后会掉落抗原。捡起来就能升级。'}
  ];
  function clearDemoOrb(){
    if(!g||!g.demoOrb)return;
    var i=g.orbs.indexOf(g.demoOrb);
    if(i>=0)g.orbs.splice(i,1);
    g.demoOrb=null;
  }
  function ensureDemoOrb(){
    if(g.demoOrb&&g.orbs.indexOf(g.demoOrb)>=0)return;
    var x=g.p.x+58,y=g.p.y+8;
    if(x>W-28)x=g.p.x-58;
    g.demoOrb={x:x,y:y,dx:0,dy:0,age:1,value:1.5,memory:false,demo:true};
    g.orbs.push(g.demoOrb);
  }
  function coachBox(node,pad,round){
    var scopeRect=scope.getBoundingClientRect();
    if(!node)return {left:scopeRect.width*.5-28,top:scopeRect.height*.45-28,width:56,height:56,round:true};
    var area=node.getBoundingClientRect();
    return {left:area.left-scopeRect.left-pad,top:area.top-scopeRect.top-pad,width:Math.max(44,area.width+pad*2),height:Math.max(36,area.height+pad*2),round:!!round};
  }
  function worldHole(x,y,r){
    var fieldRect=field.getBoundingClientRect(),scopeRect=scope.getBoundingClientRect();
    var sx=fieldRect.left+x*fieldRect.width/W,sy=fieldRect.top+y*fieldRect.height/H,sr=Math.max(22,r*fieldRect.width/W);
    return {left:sx-sr-scopeRect.left,top:sy-sr-scopeRect.top,width:sr*2,height:sr*2,round:true};
  }
  function coachHole(){
    if(mechanic){
      if(mechanic.at)return worldHole(mechanic.at.x,mechanic.at.y,(mechanic.at.r||10)+6);
      var hole=coachBox(mechanic.node,4);
      if(mechanic.icon!=null){hole.left+=27*mechanic.icon;hole.width=35;}
      return hole;
    }
    var step=coachSteps[coachIndex]||coachSteps[0];
    if(step.focus==='self')return worldHole(g.p.x,g.p.y,Math.max(30,g.radius+18));
    if(step.focus==='enemy'){
      var enemy=g.enemies.filter(function(v){return !v.dead&&v.kind==='staph';})[0];
      return enemy?worldHole(enemy.x,enemy.y,enemy.r+16):worldHole(g.p.x+20,g.p.y-46,28);
    }
    if(step.focus==='xp'){ensureDemoOrb();return worldHole(g.demoOrb.x,g.demoOrb.y,20);}
    clearDemoOrb();
    var nodes={level:scope.querySelector('.avatar'),hp:scope.querySelector('.meter.life'),time:scope.querySelector('.telemetry'),kills:scope.querySelector('.combat-tally'),cargo:el('cargo')};
    return coachBox(nodes[step.focus],step.focus==='cargo'?6:8,false);
  }
  function placeCoach(){
    if(!g||!g.coaching)return;
    var box=coachHole(),ring=el('coach-ring'),card=el('coach-card');
    ring.style.left=box.left+'px';ring.style.top=box.top+'px';ring.style.width=box.width+'px';ring.style.height=box.height+'px';
    ring.style.borderRadius=box.round?'50%':'16px';
    var scopeH=scope.getBoundingClientRect().height,cardH=card.offsetHeight||132;
    var padding=getComputedStyle(el('coach')),top=parseFloat(padding.paddingTop)||12;
    var bottom=scopeH-(parseFloat(padding.paddingBottom)||14),below=box.top+box.height+8,above=box.top-cardH-8;
    card.style.top=clamp(below+cardH<=bottom?below:above,top,Math.max(top,bottom-cardH))+'px';
  }
  function endCoach(){
    if(!g||!g.coaching)return;
    clearDemoOrb();g.coaching=false;el('coach').hidden=true;
    if(mechanic&&mechanic.key==='guide/reroll')el('sheet-body').querySelector('.upgrade-scroll').scrollTop=0;
    P.introduce(mechanic?mechanic.key:'guide/hud');mechanic=null;
    previous=0;hud();CP.save(g,H);
    if(state==='upgrade')teachUpgrade();
  }
  function showCoach(index){
    if(!g)return;
    if(mechanic||index>=coachSteps.length){endCoach();return;}
    coachIndex=index;
    if(coachSteps[index].focus==='xp')ensureDemoOrb();else clearDemoOrb();
    el('coach').hidden=false;
    el('coach-text').textContent=coachSteps[index].focus==='cargo'&&g.hero.mode!=='cargo'?g.hero.trait+'。这里显示职业资源。':coachSteps[index].focus==='enemy'&&g.hero.mode!=='cargo'?'金色菌团会不断分裂。利用你的职业攻击清除它们。':coachSteps[index].text;
    el('coach-next').textContent=index===coachSteps.length-1?'知道了，开始':'下一步';
    placeCoach();
  }
  function focusMechanic(key,text,node,at,icon){
    key='guide/'+key;
    if(quick||g.coaching||P.data.introduced.indexOf(key)>=0||(!at&&(!node||!node.offsetWidth)))return false;
    mechanic={key:key,node:node,at:at,icon:icon};clearInput();g.coaching=true;
    el('coach').hidden=false;el('coach-text').textContent=text;el('coach-next').textContent='知道了';
    el('coach-next').focus();placeCoach();return true;
  }
  function teachMechanics(){
    if(quick||state!=='playing'||g.coaching||g.upgradeLead)return;
    var active=window.ActiveSkills;
    if(C.tier(g)>=3){
      for(var slot=1;slot<=2;slot++){
        var s=active.status(g,slot);
        if(!s.locked&&focusMechanic(s.key,'点这里释放「'+s.name+'」。'+D.actives[s.key].effect,el('active-'+slot)))return;
      }
    }
    if(g.hero.mode!=='cargo'&&focusMechanic('hero/'+g.heroId,g.hero.name+' · '+g.hero.trait+'。这里显示职业资源。',el('cargo')))return;
    if(g.map==='brain'&&focusMechanic('barrier',D.maps.brain.info+' 耗尽即失败。',el('barrier-readout')))return;
    if(g.event&&focusMechanic(g.event.id,D.events[g.event.id].info,el('status-rings')))return;
    var effects=[
      [g.vaccineUntil>g.time,'vaccine',D.events.vaccine.info],
      [g.antibioticWaveAt>g.time,'antibiotic',D.events.antibiotic.info],
      [g.windUntil>g.time,'wind',D.maps.lung.info],
      [g.hot,'fever','高烧让消化加快 50%，敌人也会加速。']
    ];
    for(var i=0;i<effects.length;i++){
      var v=effects[i];if(v[0]&&focusMechanic(v[1],v[2],el('status-rings')))return;
    }
    if(g.mode==='endless'&&focusMechanic('epoch','每两分钟出现新领主，留意毒力和敌群强度。',el('virulence')))return;
    var bosses=g.enemies.filter(function(e){return e.bossSerial&&!e.dead;});
    for(var b=0;b<bosses.length;b++){
      var boss=bosses[b],row=el('bossbar').children[Math.min(b,Math.max(0,el('bossbar').children.length-1))];
      if(focusMechanic('boss/'+boss.kind+'/'+boss.phase,(boss.label||'首领')+' · '+C.bossTip(boss.kind,boss.phase),row))return;
    }
    var net=g.fibrinNets[0];
    if(net&&focusMechanic('fibrin',D.maps.skin.info,null,{x:(net.x+net.xx)/2,y:(net.y+net.yy)/2,r:22}))return;
    var ally=g.allies.find(function(a){return a.x>15&&a.x<W-15;});
    if(ally&&focusMechanic('reinforce','援军沿路撒网。把敌人引进网里，可以定身三秒。',null,ally))return;
    var icons=visibleCore();
    for(var j=0;j<icons.length;j++){
      var k=icons[j],meta=D.supers[k]||D.upgrades[k];
      var detail=meta.effect;
      if(g.hero.mode==='nets'&&(k==='acid'||k==='ros'))detail='每触杀四个非病毒敌人释放一次'+(k==='acid'?'酸波，可标记荚膜。':'范围 ROS。');
      if(k==='ctl')detail='每级增加一名 CTL，优先攻击感染细胞和成熟菌丝。';
      if(focusMechanic(k,(D.upgrades[k]?skillName(k):meta.name)+' · '+detail,el('core-dock'),null,j))return;
    }
    var film=g.films.find(function(f){return f.x>12&&f.x<W-12&&f.y>28&&f.y<H-28;});
    if(film&&focusMechanic('film/'+(film.kind||'slime'),'绕开这片地面。'+(film.kind==='toxin'?'毒滩会减速并持续扣血。':film.kind==='colony'?'菌膜会给敌军加速。':'经过时移动速度会降低。'),null,film))return;
    var captain=g.enemies.find(function(e){return e.captain&&!e.dead&&e.x>12&&e.x<W-12&&e.y>28&&e.y<H-28;});
    if(captain&&focusMechanic('captain','重装队长剩余生命降到 50% 后，才可以吞噬或触杀。',null,captain))return;
    if(Q.occupancy(g.p)>=g.capacity&&focusMechanic('full','消化舱已满。现在碰到小怪会掉血，拉开距离等空槽。',el('cargo')))return;
  }
  function notice(s,duration){
    if(s.indexOf('首领遗物掉落 · ')===0||s.indexOf('解锁第 ')===0){
      g.relicNotice=s;g.relicNoticeUntil=g.time+(duration||3);return;
    }
    var labels=[['疫苗','疫苗记忆唤醒'],['冰美式','冰美式 · 消化加速'],['熬夜','熬夜 · 经验加成'],['广谱','抗生素空投'],['高烧','高烧 · 免疫加速'],['局部炎症','炎症援军抵达'],['菌王入侵','菌王入侵'],['耐药菌潮','耐药菌潮抵达']];
    var found=labels.filter(function(pair){return s.indexOf(pair[0])===0;})[0];
    g.notice=found?found[1]:s.split(' · ')[0].slice(0,10);g.noticeUntil=g.time+1.6;
  }
  function spawn(kind,x,y,force){
    if(!force && g.enemies.length>=C.spawnLimit(g) && kind!=='boss')return;
    var s=D.species[kind]||{hp:3,r:4,speed:118};
    var pair=kind==='salmonella'&&x==null;
    if(x==null){var edge=Math.floor(Math.random()*4);x=edge<2?(edge?W+15:-15):Math.random()*W;y=edge>=2?(edge===2?-15:H+15):Math.random()*H;}
    var e={kind:kind,x:x,y:y,r:s.r,hp:s.hp,max:s.hp,speed:s.speed,angle:Math.random()*TAU,age:0,split:5,armor:0,root:0,
      mark:false,turn:0,trail:0,fuse:9,plasmid:3,dead:false};
    if(kind==='acineto'){e.resistant=true;e.armor=3;}if(kind==='cmv')e.fuse=11;
    C.scaleEnemy(g,e);g.enemies.push(e);Q.trackEnemy(g,e,g.enemies.length-1);
    if(pair)spawn(kind,x+14,y+12);
    return e;
  }
  function chooseSpawn(){return C.spawnKind(g);}
  function fx(kind,x,y,r,col,duration){
    if(g.effects.length<230)g.effects.push({kind:kind,x:x,y:y,r:r,color:col,age:0,duration:duration||.4,dx:(Math.random()-.5)*32,dy:(Math.random()-.5)*32});
  }
  function sparks(x,y,col,count){for(var i=0;i<(count||6);i++)fx('spark',x,y,1,col,.4);}
  function orb(x,y,val,memory,relicReward){
    if(!relicReward){
      if(g.mode==='campaign'&&g.stage<=4)val*=1.55-.05*g.stage;
      if(g.event&&g.event.id==='stayup')val*=D.events.stayup.xpMult;
    }
    if(g.orbs.length>=35&&!memory&&!relicReward){
      var merged=g.orbs.filter(function(o){return !o.demo&&!o.memory&&o.value<15&&Math.hypot(o.x-x,o.y-y)<28;})[0];
      if(merged){merged.value+=val;return;}
    }
    if(g.orbs.length>=160&&!relicReward){g.orbs[0].value+=val;if(memory)g.orbs[0].memory=true;return;}
    var a=Math.random()*TAU;g.orbs.push({x:x,y:y,dx:Math.cos(a)*40,dy:Math.sin(a)*40,age:0,value:val,memory:!!memory});
  }
  function nearest(from,prefer,range,exclude){
    var bestE=null,bestDistance=Infinity,preferred=false;
    Q.nearby(g,from,range).forEach(function(e){
      if(e.dead||e===exclude)return;
      var dx=e.x-from.x,dy=e.y-from.y,d=dx*dx+dy*dy;
      if(d>range*range)return;
      var matches=!!(prefer&&prefer(e));
      if((matches&&!preferred)||(matches===preferred&&d<bestDistance)){bestDistance=d;bestE=e;preferred=matches;}
    });return bestE;
  }
  function shot(kind,from,target,damage,hops,exclude,attack){
    if(!target || g.shots.length>=240)return;
    g.shots.push({kind:kind,attack:attack,x:from.x,y:from.y,target:target,a:angle(from,target),damage:damage,hops:hops||0,
      life:2.4,exclude:exclude,speed:kind==='ctl'?250:kind==='igg'?175:200});
  }
  function complement(from){
    if(!g.levels.c3||g.time<(g.c3ReadyAt||0))return;
    g.c3ReadyAt=g.time+.55;
    if(g.event&&g.event.id==='stayup'){
      // Complement is kill-triggered. Stretch the spacing of its queued volleys during fatigue.
      var fatigue=D.events.stayup,elapsed=g.time-(g.event.until-fatigue.duration);
      g.delayedC3.push({x:from.x,y:from.y,at:g.time+elapsed*(fatigue.cooldownMult-1)});return;
    }
    emitC3(from);
  }
  function emitC3(from){
    var targets=Q.nearby(g,from,220).filter(function(e){return !e.dead && dist(from,e)<220;});
    targets.sort(function(a,b){return dist(from,a)-dist(from,b);});
    for(var i=0;i<2&&targets.length;i++)shot('c3',from,targets[i%targets.length],6+3*g.levels.c3,1);
  }
  function killed(e,source){
    if(e.dead)return;breakLinks(e);e.dead=true;Q.onRemoval(g,e,ops,source==='monocyte');if(!e.mirrorFor&&!e.coreFor)Q.countClear(g,e.kind,e,ops);sparks(e.x,e.y,(D.species[e.kind]||D.species.latent).color,9);
    if(e.bossSerial){
      if(g.mode==='endless')g.freePicks++;
      C.bossGone(g);
      if(g.mode==='campaign'&&g.bossDead){
        g.lastBossKind=e.kind;g.lastBossX=e.x;g.lastBossY=e.y/H;g.lastBossRadius=e.r;g.lastBossTime=g.time;
      }
      notice(g.mode==='endless'?'领主已清除':g.boss?'尚有领主在场':(C.stages[g.stage-1].reinforce&&!g.reinforceSpawned)?'先遣首领已清除 · 警惕增援':'关底目标已清除');
      Q.spawnRelicDrop(g,e,ops);
    }
    A.play('burst');if(e.bossSerial)g.hitStop=.03;fx('ring',e.x,e.y,e.r+8,'#b8ffe9');orb(e.x,e.y,E.antigen(g,e,false));if(source!=='c3')complement(e);
  }
  function damage(e,n,pierce,direction,cap,source,attack,ratio){
    if(e.dead)return;e.hurt=.09;e.impact=typeof direction==='number'?direction:angle(g.p,e);
    A.play(e.resistant||e.armor>0?'shield':'impact');
    if(e.resistant||e.armor>0)e.guardUntil=g.time+.14;
    if(g.map==='tumor'&&e.kind==='cancer'&&(source==='ctl'||attack==='nk'||attack==='side'))n*=2;
    if(g.vaccineUntil>g.time&&e.kind===g.counterKind)n*=1.35;
    var sensitizer=g.levels.ifn||0;
    if(e.vulnerableUntil>g.time)n*=1+D.vulnerability(sensitizer)/100;
    if(source&&source!=='mist'&&sensitizer){n*=1+.05*sensitizer;e.vulnerableUntil=g.time+3;}
    n*=1+(g.attackBonus||0)/100;
    var armored=e.captain&&Q.armoredCaptain(e);
    if(g.mode==='endless'){
      n*=E.fixed(g,e,source);
      if(e.captain&&!armored&&g.hunt>=5&&g.hero.mode!=='cargo'&&g.hero.mode!=='nets')n*=2;
      if(ratio)n+=e.max*ratio;
    }
    if(cap!=null)n=Math.min(n,cap);
    if(e.shell>0){
      var powered=g.enemies.some(function(v){return !v.dead&&v.supplyFor===e.bossSerial;});
      if(powered){
        e.shell=Math.max(0,e.shell-n*(pierce?1:.45));e.guardUntil=g.time+.2;
        if(!e.shell)Q.phaseImpact(g,e,ops);
        floatLabel(e.shell?'耐药壳':'护盾破裂',e.x,e.y-e.r,'#ffd486');return;
      }
      e.shell=0;Q.phaseImpact(g,e,ops);
    }
    n=Q.bossDefense(g,e,n,pierce,source,ops);
    e.hp-=n*(e.armor > 0 && !pierce ? .38 : 1)*(e.resistant&&!pierce ? .5 : 1)+(attack?Q.closeBonus(g,e,attack):0);
    if(g.mode==='endless'&&armored&&e.hp>0&&!Q.armoredCaptain(e)){
      floatLabel('破甲',e.x,e.y-e.r-12,'#8fffd6');fx('ring',e.x,e.y,e.r+12,'#8fffd6',.38);
    }
    if(e.hp<=0){killed(e,source);if(attack)Q.recover(g,attack,ops);}
  }
  function area(at,r,n,color,acid,ros,exclude,attack,source,ratio){
    fx('ring',at.x,at.y,r,color,.42);Q.nearby(g,at,r,true).forEach(function(e){
      if(e!==exclude && !e.dead && dist(at,e)<=r+e.r){if((acid||ros)&&Q.alkali(g,e)){e.guardUntil=g.time+.18;floatLabel('氨云免疫',e.x,e.y-e.r,'#e0b3ff');A.play('shield');return;}if(acid && D.capsule(e.kind))e.mark=true;damage(e,n,false,null,null,source,attack,ratio?(e.captain?ratio:e.bossSerial?ratio/10:0):0);}
    });
  }
  function floatLabel(text,x,y,color){
    // Cosmetic feedback has its own budget and never consumes gameplay random numbers.
    if(g.floaters.some(function(f){return f.text===text && g.time-f.born<.32;}))return;
    var key=text!=='消化完成!'&&text!=='+5 HP'&&text!=='+EXP';
    var channel=g.floaters.filter(function(f){return f.key===key;});
    if(channel.length>=(key?4:3)){
      if(!key)return;
      g.floaters.splice(g.floaters.indexOf(channel[0]),1);
    }
    var below=0;
    if(y<H*.4){
      var fieldRect=field.getBoundingClientRect(),px=fieldRect.left+x*fieldRect.width/W;
      var halfWidth=(text.length*5+4)*fieldRect.width/W;
      var bottom=Math.max(el('pause').parentNode.getBoundingClientRect().bottom,el('xp').parentNode.getBoundingClientRect().bottom);
      [el('core-dock'),el('bossbar')].forEach(function(node){
        if(node.hidden)return;
        var box=node.getBoundingClientRect();
        if(box.width>2&&px+halfWidth>=box.left&&px-halfWidth<=box.right)bottom=Math.max(bottom,box.bottom);
      });
      bottom=(bottom-fieldRect.top)*H/fieldRect.height;
      if(y-35<bottom)below=Math.max(y+36,bottom+12);
    }
    g.floaters.push({text:text,x:x,y:y,below:below,born:g.time,color:color,key:key});
  }
  function stormPulse(units){
    if(!g.super.storm)return;
    g.stormLoad+=units;
    var cost=g.mode==='endless'&&g.super.storm>=5?3:4;
    if(g.stormLoad<cost)return;
    g.stormLoad-=cost;A.play('super');var before=g.kills;
    if(g.mode==='endless')E.pulse(g,ops,'storm',false);
    else area(g.p,155,78,'#d2f8ff',false,true);
    if(g.kills-before>=12)g.swept=true;
  }
  function finishCargo(v){
    var p=g.p;Q.countClear(g,v.kind,p,ops);p.hp=Math.min(g.hero.hp,p.hp+1.4);A.play('digest');sparks(p.x,p.y,'#ffda6e');floatLabel('消化完成!',p.x,p.y-g.radius,'#ffedac');
    var a=Math.random()*TAU;
    orb(p.x+Math.cos(a)*17,p.y+Math.sin(a)*17,E.antigen(g,v,true));
    if(g.levels.acid)area(p,28+g.levels.acid*5,2+g.levels.acid,'#a9da7b',true);
    if(g.levels.ros){area(p,46+g.levels.ros*14,7+g.levels.ros*6,'#f8c463',false,true);}
    stormPulse(D.cargoSlots(v.kind));
    complement(p);
  }
  function dodgeReady(){
    return g.heroId==='nk'&&g.mode==='endless'&&g.time>=240&&!(g.evadeAt>g.time);
  }
  function hit(e,amount,contactHit){
    var p=g.p;if(p.inv>0)return;
    if(contactHit&&dodgeReady()){
      g.evadeAt=g.time+6;p.inv=.65;
      floatLabel('闪避',p.x,p.y-24,'#a2f8ff');A.play('shield');return;
    }
    amount*=C.contactScale(g);
    if(g.mode==='endless'&&g.guard)amount*=1-.6*g.guard/(10+g.guard);
    if(g.shieldUntil>g.time&&g.shieldHP>0){var blocked=Math.min(amount,g.shieldHP);g.shieldHP-=blocked;amount-=blocked;if(!amount){p.inv=.65;A.play('shield');return;}}
    amount=Q.relicDefense(g,amount,ops);
    if(amount<=0){p.inv=.65;A.play('shield');return;}
    p.hp=Math.max(0,p.hp-amount*(1-(g.guardBonus||0)/100));p.inv=.65;Q.relicAfterHit(g,ops);
    if(g.lowSince<0&&p.hp>0&&p.hp<g.hero.hp*.12)g.lowSince=g.time;
    g.shakeAt=g.time;g.lastHit=e.kind;A.play('hit');B.vibrate('heavy');fx('ring',p.x,p.y,27,'#fc8876',.3);
  }
  function movePlayer(dt){
    var p=g.p,dx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
    var dy=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);
    if(g.stick && !dx && !dy){dx=g.stick.dx;dy=g.stick.dy;}
    var len=Math.hypot(dx,dy);p.motion=Math.min(1,len);if(len>1){dx/=len;dy/=len;}
    var speed=g.speed*(Q.occupancy(p)>=g.capacity ? .7 : 1)*Q.relicGroundSpeed(g,Q.fibrin(g,{x:p.x,y:p.y,r:g.radius},true));
    var film=g.films.find(function(v){return !(v.warm>0)&&dist(p,v)<v.r&&v.kind==='toxin';});
    if(film&&!(film.tickAt>g.time)){hit({kind:'boss_cdiff'},Q.relicToxinDamage(g,3));film.tickAt=g.time+1;}
    if(g.shieldUntil>g.time)speed=g.speed;
    else if(film||g.films.some(function(v){return !(v.warm>0)&&dist(p,v)<v.r;}))speed*=Q.relicGroundSpeed(g,.56);
    var follow=1-Math.exp(-dt*6);
    p.nucleusX+=(-dx*.15-p.nucleusX)*follow;p.nucleusY+=(-dy*.15-p.nucleusY)*follow;
    if(len)p.angle=Math.atan2(dy,dx);p.x=clamp(p.x+dx*speed*dt,g.hitRadius,W-g.hitRadius);p.y=clamp(p.y+dy*speed*dt,g.hitRadius,H-g.hitRadius);
    p.inv=Math.max(0,p.inv-dt);
    for(var i=p.cargo.length-1;i>=0;i--){
      var v=p.cargo[i],result=Q.cargoStep(g,v,dt,ops);
      if(result){p.cargo.splice(i,1);if(result==='digest')finishCargo(v);if(p.hp<=0)break;}
    }
  }
  function strikeCaptain(e){
    if(e.struckAt!=null&&g.time-e.struckAt<.65)return;
    e.struckAt=g.time;
    var a=angle(g.p,e);
    damage(e,D.basicPower(g,14+g.levels.actin*3));
    e.x+=Math.cos(a)*13;e.y+=Math.sin(a)*13;
    floatLabel(Q.armoredCaptain(e)?'重装 · 先削血':'破甲 · 可处决',e.x,e.y-e.r,'#ffcf81');
    Q.trackEnemy(g,e,g.enemies.indexOf(e));
  }
  function contact(e){
    var p=g.p,space=g.capacity-Q.occupancy(p),shield=D.capsule(e.kind)&&!e.mark;
    var edible=e.kind!=='cancer'&&g.hero.mode==='cargo'&&!e.bossSerial&&!e.mirrorFor&&!shield&&!e.hypha&&e.kind!=='virus'&&!D.infected(e.kind)&&space>=D.cargoSlots(e.kind);
    if(dist(p,e)>(edible?g.reachRadius:g.hitRadius)+e.r*.85)return;
    if(e.kind==='cancer'&&(g.hero.mode==='cargo'||g.hero.mode==='nets')){
      if(e.struckAt==null||g.time-e.struckAt>=.65){
        e.struckAt=g.time;damage(e,D.basicPower(g,14+3*g.levels.actin));if(e.dead)return;
      }
      hit(e,10);var away=angle(p,e);e.x+=Math.cos(away)*14;e.y+=Math.sin(away)*14;return;
    }
    if(Q.armoredCaptain(e)&&(g.hero.mode==='cargo'||g.hero.mode==='nets')){
      strikeCaptain(e);if(!e.dead)hit(e,7);return;
    }
    if(g.hero.mode==='nets'&&!e.bossSerial&&!e.mirrorFor&&!e.hypha){Q.neutroKill(g,e,ops);return;}
    if(e.elite&&(g.hero.mode==='cargo'||g.hero.mode==='nets')&&!shield&&(e.struckAt==null||g.time-e.struckAt>=.8)){
      e.struckAt=g.time;damage(e,D.basicPower(g,14+g.levels.actin*3));if(e.dead)return;
    }
    if(e.kind==='virus'){hit(e,8,true);if(!p.hp&&g.hero.mode==='cargo'&&space===0)g.fullDeath=true;e.dead=true;return;}

    var tooBig=g.hero.mode==='cargo' && space<D.cargoSlots(e.kind);
    if(shield||e.bossSerial||D.infected(e.kind)||e.mirrorFor||tooBig||e.hypha||g.hero.mode!=='cargo'){
      var contactHit=p.inv<=0;
      if(contactHit&&(tooBig||shield))A.play('shield');
      if(contactHit&&e.bossSerial&&!dodgeReady())floatLabel(shield?'先破荚膜':e.elite?'精英接触':'首领碰撞',p.x,p.y-18,'#ffbc99');
      if(contactHit && tooBig){g.fullBounces+=space===0?1:0;if(D.cargoSlots(e.kind)>1)floatLabel('槽位不足！',p.x,p.y-16,'#ffcdab');}
      if(contactHit && !shield)g.pneumoStreak=0;
      if(shield && p.inv<=0){
        g.bounces++;g.pneumoStreak++;g.bestPneumoStreak=Math.max(g.bestPneumoStreak,g.pneumoStreak);floatLabel('滑开了! 需抗体',(p.x+e.x)/2,(p.y+e.y)/2-10,'#f1fdff');
      }
      hit(e,e.elite?4:e.captain?7:shield?5:e.hypha?11:e.bossSerial?18:10,true);
      if(p.hp<=0&&space===0&&g.hero.mode==='cargo')g.fullDeath=true;
      var a=angle(e,p);p.x=clamp(p.x+Math.cos(a)*7,g.hitRadius,W-g.hitRadius);p.y=clamp(p.y+Math.sin(a)*7,g.hitRadius,H-g.hitRadius);
      if(!e.bossSerial&&!e.mirrorFor){e.x-=Math.cos(a)*7;e.y-=Math.sin(a)*7;}
      return;
    }
    swallow(e);
  }
  function breakLinks(e){
    g.enemies.forEach(function(b){if((b===e||b.partner===e)&&b.partner&&b.linkTime>0&&b.linkTime<2.5){
      g.cutLinks++;b.partner=null;b.linkTime=0;
    }});
  }
  function swallow(e){
    var p=g.p;
    if(!e.dead&&g.hero.mode==='cargo'&&Q.armoredCaptain(e)){strikeCaptain(e);return false;}
    if(e.dead||e.kind==='cancer'||g.hero.mode!=='cargo'||e.bossSerial||e.mirrorFor||e.hypha||e.kind==='virus'||D.infected(e.kind)||(D.capsule(e.kind)&&!e.mark)||g.capacity-Q.occupancy(p)<D.cargoSlots(e.kind))return false;
    breakLinks(e);Q.onRemoval(g,e,ops,true);g.pneumoStreak=0;p.biteTime=g.time;p.cargo.push({kind:e.kind,captain:e.captain,progress:0,wave:e.wave,ejected:e.ejected,cloned:e.cloned,resistant:e.resistant});e.dead=true;if(g.levels.basic)area(e,42,4*g.levels.basic,'#ffc682');A.play('eat');B.vibrate('light');sparks(e.x,e.y,D.species[e.kind].color);return true;
  }
  function enemyStep(e,dt){
    if(e.dead)return;e.hurt=Math.max(0,(e.hurt||0)-dt);e.age+=dt;e.armor=Math.max(0,e.armor-dt);e.root=Math.max(0,e.root-dt);
    Q.enemyTraits(g,e,dt,ops);
    if(e.kind==='cancer'&&!e.divided&&e.age>=9){
      e.divided=true;
      var daughter=spawn('cancer',e.x+18*Math.cos(e.angle),e.y+18*Math.sin(e.angle));
      if(daughter){daughter.divided=true;daughter.cloned=true;daughter.hp=daughter.max=Math.ceil(e.max*.6);daughter.r=13;}
      fx('ring',e.x,e.y,28,'#ff91ad');
    }
    if(e.kind==='staph' && !e.elite && e.age>=e.split){
      e.split=e.age+5;if(g.enemies.length<Math.min(85,C.spawnLimit(g))){var child=spawn('staph',e.x+(Math.random()-.5)*20,e.y+(Math.random()-.5)*20);child.cloned=true;}
    }
    if(D.infected(e.kind)&&!e.elite){
      e.fuse-=dt;if(e.fuse<=0){e.dead=true;fx('ring',e.x,e.y,36,'#ed98b3');
        var cmv=e.kind==='cmv',count=cmv?12:8;
        for(var i=0;i<count;i++){var vir=spawn('virus',e.x,e.y);if(vir){vir.angle=e.angle+TAU*i/count;if(cmv&&i%2)vir.speed*=.56;}}return;}
    }
    if(e.bossSerial&&!e.elite&&Q.bossAction(g,e,dt,ops)){contact(e);return;}
    var gait=e.speed*(g.hot?1.15:1);
    if(g.mode==='endless'&&!e.bossSerial&&D.species[e.kind])gait=Math.min(gait,C.speedCap(g)*D.species[e.kind].speed);
    var vel=gait*(e.slowUntil>g.time?.6:1)*Q.fibrin(g,e,false);
    if(g.colonyFilmUntil>g.time&&!e.bossSerial&&e.kind!=='virus'&&g.films.some(function(v){return v.kind==='colony'&&dist(v,e)<v.r;}))vel*=1.4;
    if(e.crossUntil>g.time){vel*=2.4;}
    else if(e.kind==='moraxella'||e.kind==='campy')vel*=Q.pursuit(g,e);
    else if(e.kind==='rod'||e.kind==='salmonella'){
      e.turn-=dt;if(e.turn<=0){e.angle=angle(e,g.p)+(Math.random()-.5)*1.45;e.turn=(e.kind==='rod'?.8:.62)+Math.random()*.26;}
      vel*=e.turn>.52?1.85:.66;
      e.trail-=dt;if(e.kind==='rod'&&e.trail<=0 && !e.root){e.trail=.32;g.films.push({x:e.x,y:e.y,r:12,life:3.5});}
    }else if(e.kind!=='virus')e.angle=angle(e,g.p);
    if(!e.root){e.x+=Math.cos(e.angle)*vel*dt;e.y+=Math.sin(e.angle)*vel*dt;}
    if(e.kind==='virus' && (e.age>4||e.x< -20||e.x>W+20||e.y< -20||e.y>H+20)){e.dead=true;return;}
    contact(e);
  }
  function allyWave(){
    for(var i=0;i<2;i++){
      var x=i?W+8:-8,y=H*(.13+Math.random()*.74),start={x:x,y:y};
      var target=nearest(start,null,1000)||g.p, a=Math.atan2(clamp(target.y-y,-H*.4,H*.4),i?-W:W);
      g.allies.push({x:x,y:y,a:a,netIn:.4,hit:[],life:4});
    }
  }
  function allies(dt){
    g.allies.forEach(function(f){
      f.x+=Math.cos(f.a)*150*dt;f.y+=Math.sin(f.a)*150*dt;f.netIn-=dt;f.life-=dt;
      if(f.netIn<=0){g.nets.push({x:f.x,y:f.y,r:38,life:3,caught:[]});f.netIn=.95;}
      Q.nearby(g,f,11,true).forEach(function(e){
        if(!e.dead && dist(e,f)<e.r+11 && f.hit.indexOf(e)<0){damage(e,22);f.hit.push(e);}
      });
    });
    g.allies=g.allies.filter(function(f){return f.life>0 && f.x> -24 && f.x<W+24;});
  }
  function weapons(dt){
    var p=g.p,l=g.levels,endless=g.mode==='endless';
    if(endless){E.hunt(g,ops);E.echoes(g,ops);}
    if((g.hero.mode==='cargo'||g.hero.mode==='nets')&&!(g.strikeUntil>g.time)){
      var target=null,reach=38+3*l.actin;
      g.enemies.forEach(function(e){
        if(e.dead||!e.bossSerial||e.elite)return;
        var gap=dist(p,e)-e.r;
        if(gap<reach){target=e;reach=gap;}
      });
      if(target){
        g.strikeUntil=g.time+.8;g.strikeAngle=angle(p,target);g.strikeRange=Math.max(15,reach+5);
        damage(target,D.basicPower(g,16+3*l.actin),false,g.strikeAngle);
      }
    }
    var fatigue=g.event&&g.event.id==='stayup'?D.events.stayup.cooldownMult:1;
    var weaponTime=dt/D.cooldownScale(l);
    g.iggIn-=weaponTime/fatigue;g.ctlIn-=weaponTime/fatigue;g.macIn-=weaponTime;
    if(l.igg && g.iggIn<=0){
      var t=nearest(p,function(e){return D.capsule(e.kind)&&!e.mark;},330);
      if(t){shot('igg',p,t,5+l.igg*3);A.play('shot');g.iggIn=Math.max(.28,1.24-.22*l.igg);}
    }
    if(l.peptide||l.iron){
      g.peptideIn=(g.peptideIn||0)-weaponTime;
      var bloom=g.super.bloom,reachPulse=bloom?105+15*Math.min(5,Number(bloom)):78;
      if(g.peptideIn<=0&&nearest(p,null,reachPulse+10)){
        g.peptideIn=bloom?2:3;
        var cleared=g.kills;
        if(l.iron){
          g.enemies.forEach(function(e){
            if(!e.dead&&dist(p,e)<=reachPulse+e.r)e.slowUntil=Math.max(e.slowUntil||0,g.time+.6+.4*l.iron);
          });
          fx('ring',p.x,p.y,reachPulse,'#79cdff',.72);
        }
        if(bloom&&endless)E.pulse(g,ops,'bloom',false);
        else if(l.peptide)area(p,reachPulse,6+6*l.peptide+(bloom?24:0),'#ffa2d7');
        if(bloom){
          fx('bloom',p.x,p.y,reachPulse,'#ffc5ec',.75);
          if(g.kills-cleared>=12)g.swept=true;
        }
      }
    }
    if(g.super.synapse){
      g.synapseIn-=weaponTime;
      if(endless&&g.synapseIn<=0)E.synapse(g,ops);
      else if(g.synapseIn<=0){
        var prey=nearest(p,function(e){return e.supplyFor||D.infected(e.kind)||e.bossSerial;},320);
        if(prey){g.synapseIn=2.8;window.ActiveSkills.fireRay(g,'synapse',prey,angle(p,prey));
          damage(prey,56,true,null,null,'beam');floatLabel('突触暴击',prey.x,prey.y-18,'#ffda86');}
      }
    }
    if(g.super.matrix){
      g.matrixIn=(g.matrixIn||0)-weaponTime;
      if(g.matrixIn<=0){
        var lock=nearest(p,function(e){return e.vulnerableUntil>g.time;},360);
        var rank=Math.min(5,Number(g.super.matrix));
        if(lock){g.matrixIn=2.6;for(var i=0;i<2+rank;i++){
          var a=g.time+i*TAU/(2+rank);shot('matrix',{x:p.x+20*Math.cos(a),y:p.y+20*Math.sin(a)},lock,8+4*rank);
        }}
      }
    }
    if(g.super.mac && g.macIn<=0){
      if(endless){E.mac(g,ops);return;}
      var top=null;g.enemies.forEach(function(e){if(!e.dead && (!top||top.hp<e.hp))top=e;});
      if(top){var before=g.kills;g.macIn=3.2;damage(top,top.max*.25+12,true,null,top.bossSerial?Math.min(90,top.max*.045):null);fx('hole',top.x,top.y,top.r*.87,'#fff8b4',.6);area(top,75,24,'#9df8e4',false,false,top);if(g.kills-before>=12)g.swept=true;A.play('super');}
    }
  }
  function projectile(s,dt){
    if(s.life<=0)return;s.life-=dt;
    if(s.kind==='ige'){Q.moveIgE(g,s,dt,ops);return;}
    if(s.kind==='sporebolt'){
      s.a+=(s.curve||0)*dt;s.x+=Math.cos(s.a)*s.speed*dt;s.y+=Math.sin(s.a)*s.speed*dt;
      if(dist(s,g.p)<g.hitRadius+3){hit({kind:s.from},7);s.life=0;}return;
    }
    if(s.kind==='plasmid'){
      s.x+=Math.cos(s.a)*s.speed*dt;s.y+=Math.sin(s.a)*s.speed*dt;
      var e=nearest(s,function(v){return !v.bossSerial&&!v.mirrorFor&&v.kind!=='virus';},36);
      if(e && !e.bossSerial&&!e.mirrorFor&&e.kind!=='virus'&&dist(e,s)<e.r+4){e.armor=6;s.life=0;}return;
    }
    if(s.kind==='prism'){
      var hits=s.hit||(s.hit=[]);
      if(!s.target||s.target.dead)s.target=Q.prismTarget(g,s,235,hits);
      var target=s.target,travel=s.speed*dt;
      if(target){
        var turn=angle(s,target)-s.a;
        turn=Math.atan2(Math.sin(turn),Math.cos(turn));
        s.a+=clamp(turn,-14*dt,14*dt);
        if(dist(s,target)<=travel+target.r){
          Q.prismHit(g,s,target,ops);
          sparks(target.x,target.y,'#ffe39a',3);s.target=null;
        }
      }
      s.x+=Math.cos(s.a)*travel;s.y+=Math.sin(s.a)*travel;return;
    }
    if(!s.target||s.target.dead)s.target=nearest(s,null,235,s.exclude);
    var t=s.target;if(!t){s.life=0;return;}s.a=angle(s,t);
    if(dist(s,t)<=s.speed*dt+t.r){
      if((s.kind==='igg'||s.kind==='matrix')&&D.capsule(t.kind)&&!t.mark){t.mark=true;g.marked++;}
      var scale=1,ratio=0;
      if(g.mode==='endless'&&s.kind==='matrix'){
        var rank=Math.min(5,g.super.matrix);
        if(rank===5){
          t.matrixHits=g.time<t.matrixUntil?Math.min(6,t.matrixHits+1):0;
          t.matrixUntil=g.time+1;scale+=.15*t.matrixHits;
        }
        ratio=(t.captain?.004:t.bossSerial?.0004:0)*rank;
      }
      damage(t,s.damage*scale,false,s.a,null,s.kind,s.kind==='eosin'?'eosin':s.attack,ratio);s.life=0;sparks(t.x,t.y,s.kind==='ctl'?'#9dbfff':'#c1e4a1');
      if(s.kind==='eosin')area(t,46,s.damage*.65,'#ff996e',false,false,t,'eosin');
      if(s.hops>0)shot('c3',t,nearest(t,null,150,t),s.damage*.65,s.hops-1,t);
    }else{s.x+=Math.cos(s.a)*s.speed*dt;s.y+=Math.sin(s.a)*s.speed*dt;}
  }
  function pickups(dt){
    g.orbs=g.orbs.filter(function(o){
      if(o.demo)return true;
      o.age+=dt;o.x+=o.dx*dt;o.y+=o.dy*dt;o.dx*=Math.exp(-4*dt);o.dy*=Math.exp(-4*dt);
      var d=dist(o,g.p);
      var reach=(g.hero.mode==='summon'?150:80)+(g.hero.mode==='cargo'?0:18*g.levels.actin)+(o.value>=2.5?62:0);
      reach*=(1+(g.magnetBonus||0)/100)*Q.relicMagnet(g);
      if(o.age>.24 && (d<reach||g.rallyUntil>g.time)){var step=Math.min(d,dt*(g.rallyUntil>g.time?430:155));o.x+=(g.p.x-o.x)*step/(d||1);o.y+=(g.p.y-o.y)*step/(d||1);}
      if(o.age>.24 && dist(o,g.p)<g.radius+4){g.xp+=o.value;g.pickupAt=g.time;A.play('pickup');return false;}return true;
    });
  }
  var bonuses={heal:{name:'组织修复',effect:'立即恢复 30 点生命。',science:'组织修复伴随炎症消退。'},
    clear:{name:'清道夫脉冲',effect:'清除附近威胁，造成 60 点范围伤害。',science:'吞噬细胞参与清除受损组织碎片。'},
    collect:{name:'抗原回收',effect:'立即回收全场抗原，并恢复 8 点生命。',science:'抗原加工为后续呈递提供素材。'}};
  function evolve(){
    Object.keys(D.supers).forEach(function(key){var s=D.supers[key];if(!g.super[key]&&C.recipeReady(g,key)){
      g.super[key]=g.mode==='endless'?1:true;notice('超武合成 · '+s.name,5);A.play('super');}});
  }
  function tierRows(key,compact){
    var list=fragment('div',compact?'pick-tier-list':'skill-intro-tiers');
    var count=compact?C.skillCap(g,key):3;
    for(var lv=1;lv<=count;lv++){
      var row=fragment('div','skill-tier-item'),badge=fragment('span','lv-badge','Lv.'+lv);
      badge.setAttribute('data-level',String(lv));row.appendChild(badge);
      var desc=Tiers.tierDesc(key,lv,g.hero),line=fragment('span','tier-line');
      if(compact){desc.split(' · ').forEach(function(part){line.appendChild(fragment('span','pick-metric',part));});}
      else line.textContent=desc;
      row.appendChild(line);
      if(!compact){
        var steps=fragment('span','tier-steps');steps.setAttribute('aria-hidden','true');
        for(var i=0;i<4;i++)steps.appendChild(fragment('i',i<=lv?'lit':''));
        row.appendChild(steps);
      }
      list.appendChild(row);
    }
    return list;
  }
  function deltaLine(key,lv){
    var line=fragment('small','pick-delta'),delta=Tiers.upgradeDelta(key,lv,lv+1,g.hero);
    delta.split(' · ').forEach(function(part){
      var at=part.indexOf('▸'),metric=fragment('span','pick-metric');
      if(at<0)metric.appendChild(fragment('span',!lv?'tier-gain':'',part));
      else{
        metric.appendChild(document.createTextNode(part.slice(0,at+1)));
        metric.appendChild(fragment('span','tier-gain',part.slice(at+1)));
      }
      line.appendChild(metric);
    });
    return line;
  }
  var counters={peptide:D.upgrades.peptide.effect,iron:D.upgrades.iron.effect,basic:D.upgrades.basic.effect,haste:D.upgrades.haste.effect,acid:'荚膜破盾，缩短结核消化。',actin:'更容易追上冲刺杆菌。',ros:'贴近密集菌群释放，避开氨云。',igg:'优先追踪完整荚膜。',c3:'清除成团目标触发弹射。',ctl:'优先点杀感染细胞与菌丝。',turret:D.upgrades.turret.effect,ifn:'用光束或弹幕标记目标，接下来 3 秒集火收益更高。',mhc:'每清除 12 个敌人，额外凝聚一颗金色记忆抗原。'};
  var tactics={
    cancer:'用 T 细胞抢在分裂前清除。',malassezia:'先吞橙环快合拢的母体。',moraxella:'看准蓝色预警，横移避开连续两冲。',campy:'等它靠近走直线时侧移。',
    boss_chain:'红线锁定后横向移动，躲开珠弹。',boss_cdiff:'拆掉三颗芽孢核，再打虚弱的巨兽。',boss_crypto:'从弹幕缺口横移，瞄准金色核仁。',boss_biofilm:'击破青色连线末端的护卫。',
    staph:'空槽时贴近吞噬；满载就拉开。',pneumo:'IgG 标记　/　溶酶体酸蚀破盾',rod:'横向避开冲刺，绕过绿色黏液。',latent:'CTL 远程点杀　/　NK 穿孔素',
    tb:'酸化加速消化，至少预留两格。',ecoli:'优先打断绿线相连的菌体。',pylori:'进入云中，单体清除中心菌。',candida:'趁孢子阶段吞噬，菌丝交给远程火力。',
    boss:'躲开红带，击破连线供能体。',phage:'主动触碰，引导它附着高血量目标。',bifido:'保留友军，收集它放出的回血球。'
  };
  function brief(key,skill,target,done){
    A.play('discover');var id=(skill?'skill/':'species/')+key,meta=(skill?D.upgrades:D.species)[key];
    var box=sheet('brief',skill?'新免疫技能入列':'首次观测 · '+meta.danger+' 级',skill?skillName(key):meta.name);
    var body=fragment('div','briefing'),cv=fragment('canvas','');
    cv.style.width=cv.style.height='80px';body.appendChild(cv);
    if(skill){
      R.upgradeIcon(cv,key);
      body.appendChild(tierRows(key,false));
      Object.keys(D.supers).forEach(function(k){var recipe=D.supers[k];
        var partner=recipeMate(recipe,key);
        if(partner&&C.recipeAllowed(g,k)){
          var hint=fragment('div','synergy-callout','搭配 '+groupName(partner)+'，双 Lv.3　→　');
          hint.appendChild(fragment('strong','',recipe.name));body.appendChild(hint);
        }
      });
      if(['turret','basic','haste','peptide','iron'].indexOf(key)>=0||key==='mend'||key==='bind')body.appendChild(paragraph(meta.effect));
      if(g.hero.mode==='nets'&&(key==='acid'||key==='ros'))body.appendChild(paragraph('每触杀 4 个非病毒敌人，向周围释放一次。'));
    }else{
      R.icon(cv,key,80,0);
      body.appendChild(fragment('p','brief-threat',meta.info));var hint=fragment('div','brief-counter');
      var tools=({cancer:['ctl'],pneumo:['igg','acid'],latent:['ctl'],tb:['acid'],candida:['ctl'],staph:['actin']})[key]||[];
      tools.forEach(function(k){var icon=fragment('canvas','');R.upgradeIcon(icon,k);icon.style.cssText='display:inline-block;width:24px;height:24px;margin:0 4px 0 0;vertical-align:middle;';hint.appendChild(icon);});
      hint.appendChild(document.createTextNode(tactics[key]||meta.roast));body.appendChild(hint);
    }
    discovery={cv:cv,key:key,skill:skill,target:target,last:0};box.appendChild(body);
    box.appendChild(button(skill?'进入技能选择':'记入图鉴，继续巡逻','primary',function(){
      P.introduce(id);discovery=null;done();
    }));
    if(!skill)positionDiscovery(target);
  }
  function positionDiscovery(target){
    if(!target)return;
    var overlay=el('sheet'),panel=overlay.firstElementChild,box=worldHole(target.x,target.y,(target.r||10)+8);
    var css=getComputedStyle(overlay),top=parseFloat(css.paddingTop),bottom=scope.clientHeight-parseFloat(css.paddingBottom);
    var above=box.top-8-top,below=bottom-box.top-box.height-8;
    overlay.classList.add('focused-discovery');
    overlay.style.setProperty('--discovery-height',(bottom-top)+'px');
    var height=panel.offsetHeight,y;
    if(Math.max(above,below)>=height){
      y=below>=above?box.top+box.height+8:box.top-8-height;
    }else{
      y=top+(bottom-top-height)/2;
    }
    overlay.style.setProperty('--discovery-y',clamp(y,top,bottom-height)+'px');
  }
  function encounter(){
    if(g.time<(g.scanAfter||0))return false;
    g.scanAfter=g.time+.12;
    var lists=[g.enemies,g.phages,g.bifidos];
    for(var j=0;j<lists.length;j++)for(var i=0;i<lists[j].length;i++){
      var e=lists[j][i],k=j===1?'phage':j===2?'bifido':e.kind;
      if(e.dead||e.elite||e.coreFor||e.mirrorFor||!D.species[k]||e.x<28||e.x>W-28||e.y<28||e.y>H-28||P.data.introduced.indexOf('species/'+k)>=0)continue;
      if(quick){P.introduce('species/'+k);notice('图鉴收录 · '+D.species[k].name,2);return false;}
      brief(k,false,e,resume);return true;
    }return false;
  }
  function evolutionMode(parent){
    var group=fragment('div','evo-mode');
    var label=fragment('label','','自动分配后续升级与奖励');
    var select=fragment('select','');
    var names={'':'手动选择',weapons:'追猎 → 超武 → 杀伤',power:'杀伤记忆',focus:'精准记忆',guard:'防御记忆',metabolism:'代谢记忆',amplify:'超武记忆'};
    Object.keys(names).forEach(function(k){
      var opt=fragment('option','',names[k]);opt.value=k;opt.selected=k===(g.autoEvolution||'');select.appendChild(opt);
    });
    select.onchange=function(){g.autoEvolution=select.value;CP.save(g,H);};
    label.appendChild(select);group.appendChild(label);parent.appendChild(group);
  }
  function evolutionCards(parent,keys){
    if(g.time>=1200)evolutionMode(parent);
    keys.forEach(function(k){
      var memory=E.memory[k],hunt=k==='hunt',name=memory?memory[0]+'记忆':hunt?'补体追猎':D.supers[k].name;
      var n=memory?(g[k]||0)+1:hunt?g.hunt+1:E.level(g,k)+1;
      var card=button('','pick-main evo-card',function(){
        if(state!=='upgrade'||!g.pendingPick||g.coaching||performance.now()<g.pickAfter)return;
        g.pendingPick=false;E.apply(g,k);A.play('equip');stats();resume();hud();CP.save(g,H);
      });
      card.dataset.evolution=k;
      var cv=fragment('canvas',''),copy=fragment('span','pick-copy');
      R.upgradeIcon(cv,memory?memory[2]:({hunt:'c3',storm:'ros',mac:'igg',synapse:'ctl',matrix:'ifn'})[k]||k);
      card.appendChild(cv);card.appendChild(copy);
      copy.appendChild(fragment('b','',name+'　'+(memory?'×'+n:E.title(n))));
      copy.appendChild(fragment('small','',memory?memory[1]:E.detail(k,n)));
      parent.appendChild(card);
    });
  }
  function offer(reroll,restore){
    if(!restore){
      if(!reroll){
        g.bonusPick=g.freePicks>0;
        if(g.bonusPick)g.freePicks--;
        else{g.xp-=g.next;g.level++;Q.levelUp(g);g.next=g.mode==='endless'?E.xp(g.level):D.nextXP(g.level);}
        var auto=g.mode==='endless'&&E.automatic(g);
        if(auto){
          E.apply(g,auto);stats();CP.save(g,H);
          notice('进化 '+(E.memory[auto]?E.memory[auto][0]+' ×'+g[auto]:auto==='hunt'?'追猎 '+g.hunt:shortSkill[auto]+' '+g.super[auto]),2);
          return;
        }
        A.play('up');
      }
      var draw=C.drawSkills(g,reroll);
      // Small early pools may already fit on one screen. Offer a new consumable on refresh.
      if(reroll&&draw.length===3&&draw.every(function(k){return g.lastChoices.indexOf(k)>=0;}))draw.pop();
      var extras=Object.keys(bonuses);
      if(reroll)extras.sort(function(a,b){return Number(g.lastChoices.indexOf(a)>=0)-Number(g.lastChoices.indexOf(b)>=0);});
      extras.forEach(function(k){if(draw.length<3)draw.push(k);});g.lastChoices=draw;
    }
    g.pendingPick=true;if(!restore)CP.save(g,H);
    var choices=g.lastChoices;
    var unseen=choices.filter(function(k){return D.upgrades[k]&&P.data.introduced.indexOf('skill/'+k)<0;});
    if(quick&&unseen.length){unseen.forEach(function(k){P.introduce('skill/'+k);});notice('新技能 · '+unseen.map(skillName).join(' / '),3);}
    else if(unseen.length){brief(unseen[0],true,null,function(){offer(false,true);});return;}
    g.pickAfter=performance.now()+300;
    var advanced=g.mode==='endless'?E.cards(g):[];
    var box=sheet('upgrade','IMMUNE ADAPTATION   /   LV.'+g.level,g.bonusPick?'额外进化 · 任选一项':'选择免疫升级');
    var tabs,advancedList;
    if(advanced.length){
      var preferAdvanced=g.bonusPick||!choices.some(function(k){return D.upgrades[k];});
      advancedList=fragment('div','upgrade-scroll');
      tabs=platformFilter(['normal','advanced'],'升级路线',function(k){return k==='normal'?'基础技能':g.time>=1200?'追猎 · 超武 · 记忆':'追猎与超武';},
        preferAdvanced?'advanced':'normal',function(k){scroll.hidden=k!=='normal';advancedList.hidden=!scroll.hidden;},'evo-tabs');
      box.appendChild(tabs);evolutionCards(advancedList,advanced);
    }
    var scroll=fragment('div','upgrade-scroll'),build=fragment('div','build-summary');scroll.appendChild(build);
    Object.keys(g.levels).forEach(function(k){if(g.levels[k]){var cv=fragment('canvas','');R.upgradeIcon(cv,k);var item=fragment('span','');item.title=skillName(k);item.appendChild(cv);item.appendChild(document.createTextNode('·'+g.levels[k]));build.appendChild(item);}});
    var routes=fragment('details','pick-routes');
    routes.appendChild(fragment('summary','','合成路线 · 双 Lv.3 自动进化'));
    pauseRecipes(routes);scroll.appendChild(routes);
    choices.forEach(function(k){
      var data=D.upgrades[k]||bonuses[k],lv=g.levels[k]||0,isSkill=!!D.upgrades[k];
      var card=fragment('div','pick-card'),b=button('','pick-main',function(){
        if(state!=='upgrade'||g.coaching||performance.now()<g.pickAfter)return;
        g.pendingPick=false;if(isSkill){
          var prevScale=D.activeScale(g.levels);g.levels[k]++;
          if(k==='haste')[1,2].forEach(function(slot){
            var key='actUntil'+slot;
            if(g[key]>g.time)g[key]=g.time+(g[key]-g.time)*D.activeScale(g.levels)/prevScale;
          });
          A.play('equip');}else if(k==='clear')area(g.p,140,60,'#eff9ba');
        else if(k==='heal')g.p.hp=Math.min(g.hero.hp,g.p.hp+30);
        else{g.orbs.forEach(function(o){if(!o.demo)g.xp+=o.value;});g.orbs=g.orbs.filter(function(o){return o.demo;});g.p.hp=Math.min(g.hero.hp,g.p.hp+8);}
        evolve();stats();resume();hud();CP.save(g,H);
      });
      var cv=fragment('canvas',''),copy=fragment('span','pick-copy');R.upgradeIcon(cv,k);b.appendChild(cv);
      copy.appendChild(fragment('b','',isSkill?skillName(k):data.name));if(isSkill)copy.appendChild(fragment('em','',(lv>=3?'基因过载':'●●●'.slice(0,lv+1)+'○○○'.slice(lv+1))+'  Lv.'+(lv+1)));
      copy.appendChild(isSkill?deltaLine(k,lv):fragment('small','',data.effect));
      Object.keys(D.supers).forEach(function(id){var s=D.supers[id],mates=recipeMate(s,k);
        if(!mates||g.super[id]||lv>=3||!C.recipeAllowed({mode:'endless',hero:g.hero,levels:g.levels},id))return;
        if(s.alternate&&k!==s.needs[0]&&g.levels[k===s.alternate?s.needs[1]:s.alternate]>=3)return;
        var route=routeText(id,k);
        if(route.ready){card.classList.add('evolving');route.text+=' · '+s.effect;}
        copy.appendChild(fragment('small',route.ready?'pair':'route',route.text));
      });
      if(D.actives[k]&&!lv)copy.appendChild(fragment('small','pair','占用唯一战术槽，本局不可换技'));
      if(g.hero.mode==='nets'&&(k==='acid'||k==='ros'))copy.appendChild(fragment('small','','每触杀 4 个非病毒敌人释放一次'));
      b.appendChild(copy);card.appendChild(b);
      var detail=fragment('div','pick-detail');detail.id='pick-detail-'+k;detail.hidden=true;
      var info=button('ⓘ','pick-info',function(e){e.stopPropagation();var open=detail.hidden;
        Array.prototype.forEach.call(box.querySelectorAll('.pick-detail'),function(d){d.hidden=true;d.previousElementSibling.setAttribute('aria-expanded','false');});
        detail.hidden=!open;info.setAttribute('aria-expanded',String(open));});
      info.setAttribute('aria-controls',detail.id);info.setAttribute('aria-label',data.name+'详情');info.setAttribute('aria-expanded','false');card.appendChild(info);
      if(isSkill){detail.appendChild(tierRows(k,true));if(counters[k]&&!(g.hero.mode==='nets'&&(k==='acid'||k==='ros')))detail.appendChild(paragraph(counters[k]));else if(D.actives[k])detail.appendChild(paragraph(data.effect));}
      detail.appendChild(paragraph(g.hero.mode==='nets'&&k==='acid'?'颗粒释放被改编为可标记荚膜的酸波。':data.science));card.appendChild(detail);scroll.appendChild(card);
    });
    if(g.rerollLimit){
      var left=Math.max(0,g.rerollLimit-g.rerollsUsed);
      var refresh=button(left?'重新抗原呈递 · 换一批（余 '+left+' 次）':'本局已刷新','reroll-btn',function(){
        if(state==='upgrade'&&!g.coaching&&g.rerollsUsed<g.rerollLimit&&performance.now()>=g.pickAfter){g.rerollsUsed++;offer(true);}
      });
      if(!left&&g.mode==='campaign'&&!g.paidDraw){
        var confirmDraw=false;
        refresh=button('额外换牌 · 300 ATP（本局一次）','reroll-btn',function(){
          if(state!=='upgrade'||g.coaching||g.paidDraw||performance.now()<g.pickAfter)return;
          if(P.data.atp<300){deny(refresh,'',300);return;}
          if(!confirmDraw){confirmDraw=true;refresh.textContent='确认花费 300 ATP · 余额 '+P.data.atp;return;}
          P.data.atp-=300;g.paidDraw=true;offer(true);
        });
      }else refresh.disabled=!left;
      scroll.appendChild(refresh);
    }
    box.appendChild(scroll);
    if(advancedList){
      box.appendChild(advancedList);scroll.hidden=!!preferAdvanced;advancedList.hidden=!scroll.hidden;
    }
    hud();if(!scroll.hidden)teachUpgrade();
  }
  function teachUpgrade(){
    if(quick)return;
    var box=el('sheet-body');
    if(focusMechanic('pick','点一张卡立即获得升级，点卡片右边的详情可以先比较。',box.querySelector('.pick-card')))return;
    var refresh=box.querySelector('.reroll-btn');
    if(refresh&&!refresh.disabled&&P.data.introduced.indexOf('guide/reroll')<0){
      refresh.scrollIntoView({block:'nearest'});focusMechanic('reroll','点这里重抽本次升级卡，会消耗一次本局换牌机会。',refresh);
    }
  }
  function retryTip(){
    var boss=g.boss,mode=g.hero.mode,l=g.levels;
    if(g.lastHit==='timeout'&&g.stage===1)return mode==='cargo'||mode==='nets'?'靠近精英，打一下就拉开。':'追着金色精英移动，保持射程。';
    if(g.lastHit==='barrier')return '屏障耗尽前改用远程攻击，少用活性氧聚爆。';
    if(g.lastHit==='bleed')return '触杀小怪回血，开网期间暂停耗血。';
    if(mode==='cargo'&&(g.fullDeath||g.fullBounces>=5))return '满舱时先拉开，升级酸化可以加快消化。';
    if(boss&&boss.shell>0)return '沿连线清掉剩余供能菌，耐药壳就会瓦解。';
    if(boss&&g.lastHit==='timeout'&&!l.igg&&!l.ctl&&g.stage>=2)return '下局先选 IgG'+(g.stage>=3?' 或 CTL':'')+'，边走位边输出。';
    if(boss&&boss.kind==='boss'&&boss.phase===2)return C.bossTip('boss',2);
    if(boss&&!boss.elite&&(mode==='nets'||mode==='cargo'))return '绕着首领近身自动攻击，留出空隙避免撞伤。';
    if(boss&&boss.elite&&mode!=='cargo'&&mode!=='nets')return '与精英保持距离，绕开小怪持续输出。';
    if(boss)return C.bossTip(boss.kind,boss.phase||1);
    if(mode!=='cargo'&&['staph','tb','candida','pneumo','malassezia'].indexOf(g.lastHit)>=0)return mode==='nets'?'用触杀补血，及时开网控制周围敌人。':'保持距离绕圈，优先升级普攻和伙伴。';
    return tactics[g.lastHit]||'先收集附近抗原升级，给自己留一条退路。';
  }
  function outcome(won){
    var campaign=g.mode==='campaign',defense=campaign&&g.stage>5;
    var title=campaign?(won?'关卡完成':'关卡失败'):'无尽巡逻结束';
    var kind='loss',caption='细胞失活',reason,x=g.p.x,y=g.p.y/H,radius=g.radius,bossBreak=false,bossKind=null;
    if(won){
      var mission=C.briefing(g.mode,g.stage,g.map);
      kind='win';caption=defense?'防线守住了':'首领已击败';
      reason=(defense?(g.time<g.duration?'提前守住防线，':'守满 '+g.duration+' 秒，'):'')+(g.actualTarget||mission.target)+'已击败';
      if(g.time-g.lastBossTime<1){x=g.lastBossX;y=g.lastBossY;radius=g.lastBossRadius;bossBreak=true;bossKind=g.lastBossKind||mission.icon;}
    }else if(g.lastHit==='timeout'){
      kind='timeout';caption='倒计时结束';
      var remaining=g.enemies.filter(function(e){return e.bossSerial&&!e.dead;}).length;
      reason=g.duration+' 秒已到，'+(remaining?'仍有 '+remaining+' 个关底目标':'关底目标未清除');
    }else if(g.lastHit==='barrier'||g.map==='brain'&&g.barrier===0){
      kind='barrier';caption='屏障破裂';reason='血脑屏障完整度降至 0%';
    }else if(g.lastHit==='bleed'){
      reason='中性粒细胞持续消耗生命，活性耗尽';
    }else{
      var source=g.lastHit==='virus'?'病毒颗粒':D.species[g.lastHit]&&D.species[g.lastHit].name;
      reason=source?'受到'+source+'攻击，生命耗尽':'出战细胞的生命已耗尽';
    }
    var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {won:won,kind:kind,title:title,caption:caption,reason:reason,x:x,y:y,radius:radius,bossBreak:bossBreak,bossKind:bossKind,
      duration:reduced ? 0.7 : 2.4,reduced:reduced,elapsed:0,lastFrame:null};
  }
  function finish(won){
    if(g.settled)return;Q.waveCleared(g);g.stamps=Q.stamps(g,won);
    ending=outcome(won);
    var persona=g.super.storm?'细胞因子暴走狂魔':g.super.mac?'膜上开孔专家':g.marked>=4?'优雅的抗体调理大师':
      g.lastHit==='pneumo'?'被多糖荚膜滑倒的实习白细胞':won?'守住防线的巨噬老兵':g.kills>=40?'溶酶体值班主任':'巡游中的见习巨噬细胞';
    if(g.hero.mode!=='cargo'&&!g.super.mac)persona={nets:'织网的白色先锋',laser:'精准穿孔的夜巡者',summon:'免疫军团指挥官',granule:'紫色风暴的领航者',eosin:'橙红颗粒的织网者'}[g.hero.mode];
    g.reportMeta={won:won,reason:ending.reason,persona:persona,tip:won?sample(D.tips.clear):retryTip(),stain:P.data.stain};
    P.settle(g,won);
    scope.setAttribute('data-outcome',ending.kind);scope.classList.remove('level-flash');
    el('outro').classList.toggle('upper',ending.y>0.58);
    el('outro-title').textContent=ending.caption;el('outro-reason').textContent=ending.reason;
    setScreen('ending');A.play(won?'victory':'defeat');
    best=Math.max(best,P.data.mapBest[g.map]);records(el('records'),g.heroId,g.map);
  }
  function showResult(){
    var summary=ending;ending=null;
    var hint=el('retry-tip'),boss=g.boss;hint.hidden=summary.won;
    hint.textContent=summary.won?'':(boss&&!boss.dead?'目标剩余 '+Math.ceil(boss.hp/boss.max*100)+'% · ':'')+g.reportMeta.tip;
    el('result-title').textContent=summary.title;el('result-reason').textContent=summary.reason;
    el('atp-earned').textContent='+'+g.earnedAtp+' ATP'+(g.newStamps&&g.newStamps.length?'（含新章奖励 '+g.stampAtp+'）':'')+(g.newMaps.length?'　新战场 · '+g.newMaps.join(' / '):'');
    if(g.cellPickups)el('atp-earned').textContent+='　白细胞碎片 +'+g.cellPickups;
    if(g.newRelics.length){
      el('atp-earned').textContent+='　新遗物 · '+g.newRelics.map(function(id){return D.relics[id].name;}).join(' / ');
      A.play('discover');
    }
    refreshLoadout();if(g.newStamps&&g.newStamps.length)A.play('stamp');
    resultRow=C.reportRow(g);
    el('report-img').src=R.report(resultRow);
    resultRank=g.mode==='endless'&&B.ranks.available()&&resultRow.time<=1000000?
      [1,rankBoards.indexOf(resultRow.map)+1].filter(Boolean).map(function(board){return {board:board,status:'ready'};}):null;
    var submit=el('rank-submit');
    submit.hidden=true;submit.disabled=false;submit.textContent='重试提交';
    el('rank-status').textContent='';
    var onward=summary.won&&g.mode==='campaign'&&g.stage<C.stages.length,next=el('next-stage'),again=el('restart');
    next.hidden=!onward;next.classList.toggle('primary',onward);again.classList.toggle('primary',!onward);
    setScreen('result');el('result-title').focus();
    if(resultRank)submitResultRank(true);
  }
  async function submitResultRank(auto){
    var submit=el('rank-submit'),notice=el('rank-status'),rank=resultRank;
    if(!rank||submit.disabled)return;
    submit.disabled=true;notice.textContent=auto?'正在自动上传成绩至平台榜…':'正在重试提交成绩…';
    var pending=rank.filter(function(entry){return entry.status==='ready'||entry.status==='retry';});
    var score=resultRow.time;
    await Promise.all(pending.map(async function(entry){
      try{entry.status=await B.ranks.submit(entry.board,score,'v1/'+resultRow.hero+'/'+resultRow.map);}
      catch(err){
        var canRetry=err&&[2001,2008,2009,2999].indexOf(err.errCode)>=0;
        entry.status=entry.status==='ready'&&canRetry?'retry':'failed';
      }
    }));
    if(state!=='result'||resultRank!==rank)return;
    var confirmed=rank.filter(function(entry){return entry.status==='confirmed';}).length;
    var parts=confirmed===2?[auto?'成绩已自动录入平台总榜和器官榜。':'成绩已录入平台总榜和器官榜。']:confirmed===1?[rank.length===1?'成绩已录入平台总榜。':'成绩已录入 1 个榜单。']:[];
    var retry=rank.some(function(entry){return entry.status==='retry';});
    if(rank.some(function(entry){return entry.status==='unknown';}))parts.push('部分成绩待确认，可在平台榜查看。');
    if(!B.ranks.available())parts.push('平台榜暂未开放，可在荣耀排行查看本机战绩。');
    else if(retry)parts.push('部分成绩暂未提交，可重试。');
    else if(rank.some(function(entry){return entry.status==='failed';}))parts.push('平台榜暂时无法提交其余成绩。');
    submit.hidden=!retry||!B.ranks.available();submit.disabled=submit.hidden;submit.textContent='重试提交';
    notice.textContent=parts.join('');
  }
  function castActive(slot){
    if(state!=='playing'||!window.ActiveSkills.cast(g,slot,ops))return false;
    if(g.p.hp<=0)finish(false);else if(g.mode==='campaign'&&g.stage<=5&&g.bossDead)finish(true);else hud();return true;
  }
  function step(dt){
    var teaching=g.mode==='campaign'&&g.stage<=5;
    if(teaching&&g.bossSpawned&&g.bossDead){finish(true);return;}
    if(encounter())return;
    var stageSpec=g.mode==='campaign'?C.stages[g.stage-1]:null;
    var old=g.time,fast=teaching&&!g.bossSpawned&&g.enemies.filter(function(e){return !e.dead&&e.x>=0&&e.x<=W&&e.y>=0&&e.y<=H;}).length<=1?2:1;
    if(teaching&&!g.bossSpawned&&g.waveClock<g.bossAt)g.waveClock=Math.min(g.bossAt,g.waveClock+dt*fast);
    else g.waveClock+=dt;
    g.time+=dt;g.floaters=g.floaters.filter(function(f){return g.time-f.born<.90;});g.spawnIn-=dt*fast*(g.event&&g.event.id==='stayup'?D.events.stayup.spawnMult:1);
    if(g.spawnIn<=0){
      var entry=spawn(chooseSpawn());
      if(entry&&fast===2){entry.x=clamp(entry.x,0,W);entry.y=clamp(entry.y,0,H);}
      if(entry&&((g.mode==='endless'&&g.time>=120&&Math.random()<.18)||(stageSpec&&stageSpec.resistant&&Math.random()<stageSpec.resistant)))entry.resistant=true;
      g.spawnIn=C.spawnDelay(g);
    }
    if(g.mode==='endless'&&Math.floor(old/60)<Math.floor(g.time/60)){
      g.mutateAt=g.time;
      if(Math.floor(g.time/60)%2)A.play('epoch');
    }
    if(old<60&&g.time>=60)notice(g.map==='brain'&&g.hero.mode==='nets'?'开局保护结束':'炎症援军抵达',5);
    if(g.time>=g.waveIn){allyWave();g.waveIn+=12;}
    if(!g.hot && g.time>=90){g.hot=true;notice('高烧 39.5°C · 消化加快 50%，敌人移速提升 15%。',5);}
    C.tick(g,ops);
    if(g.mode==='endless')E.tick(g,ops);
    if(!teaching&&g.duration&&old<g.duration&&g.time>=g.duration&&!g.bossDead)notice('进入追击 · 敌群减少，30 秒后首领加速',5);
    Q.clocks(g,ops);Q.environmental(g,dt,ops);Q.rebuildGrid(g,H);Q.heroTick(g,dt,ops);
    if(g.p.hp<=0){finish(false);return;}
    if(g.lowSince<0&&g.p.hp<g.hero.hp*.12)g.lowSince=g.time;
    window.ActiveSkills.tick(g,ops);
    movePlayer(dt);if(g.p.hp<=0){finish(false);return;}
    Q.phages(g,dt,ops);allies(dt);Q.patrolCells(g,dt,ops);
    g.films=g.films.filter(function(v){v.life-=dt;if(v.warm>0)v.warm-=dt;return v.life>0;});
    g.nets=g.nets.filter(function(v){v.life-=dt;return v.life>0;});
    g.enemies.forEach(function(e,i){
      if(!e.dead && !e.bossSerial && e.kind!=='virus'){
        g.nets.forEach(function(n){if(n.caught.indexOf(e)<0 && dist(e,n)<n.r){n.caught.push(e);e.root=3;}});
      }
      if(g.p.hp>0){enemyStep(e,dt);if(!e.dead)Q.trackEnemy(g,e,i);}
    });
    if(g.p.hp<=0){finish(false);return;}
    Q.relicTick(g,dt,ops);
    weapons(dt);g.shots.forEach(function(s){projectile(s,dt);});g.shots=g.shots.filter(function(s){return s.life>0;});
    pickups(dt);var cellPickup=Q.collectCells(g,dt,ops),relicPickup=Q.relicDropsTick(g,dt,ops);g.enemies=g.enemies.filter(function(e){return !e.dead;});
    g.effects=g.effects.filter(function(v){v.age+=dt;return v.age<v.duration;});
    if(g.mode==='campaign'){
      var allGone=g.bossDead&&(!stageSpec.reinforce||g.reinforceSpawned);
      if(allGone&&(teaching||g.time>=g.duration-15)){finish(true);return;}
      if(teaching&&g.waveClock>=g.duration){g.lastHit='timeout';finish(false);return;}
    }
    if(relicPickup||cellPickup){
      if(relicPickup==='choose')offerRelic();
      hud();CP.save(g,H);
      if(g.pendingRelicDrop)return;
    }
    if((g.freePicks>0||g.xp>=g.next)&&!g.upgradeLead){g.upgradeLead=.35;scope.classList.add('level-flash');}
  }
  var glyphs={basic:'攻',haste:'冷',acid:'酸',actin:'伪',ros:'氧',igg:'Y',c3:'C3',ctl:'T',turret:'B',ifn:'γ',mhc:'呈',mac:'孔',storm:'暴',synapse:'突',matrix:'阵',peptide:'肽',iron:'铁',bloom:'莲'};
  function hudCanvas(id,w,h){
    var cv=el(id),ratio=Math.min(window.devicePixelRatio||1,2);
    if(cv.width!==Math.ceil(w*ratio)||cv.height!==Math.ceil(h*ratio)){
      cv.width=Math.ceil(w*ratio);cv.height=Math.ceil(h*ratio);cv.style.width=w+'px';cv.style.height=h+'px';
    }
    var c=cv.getContext('2d');c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);c.textAlign='center';return c;
  }
  function aria(id,label){var node=el(id);if(node.getAttribute('aria-label')!==label)node.setAttribute('aria-label',label);}
  function hudLabel(c,label,x,y){
    c.save();c.strokeStyle='rgba(5,18,31,.9)';c.lineWidth=2;c.lineJoin='round';
    c.strokeText(label,x,y);c.fillText(label,x,y);c.restore();
  }
  function paintActives(){
    var active=window.ActiveSkills,pad=el('active-pad');
    pad.hidden=C.tier(g)<3;if(pad.hidden)return;
    [1,2].forEach(function(slot){
      var info=active.status(g,slot),b=el('active-'+slot),last=skillPaint[slot];
      var name=slot===1?activeNames[g.heroId]:activeNames[info.key]||'未装配';
      var pct=Math.max(0,Math.min(1,info.ratio||0)),label=info.locked?'未装配':info.ready?name:info.key==='net'?Math.round((1-pct)*100)+'%':Math.ceil(info.left)+'s';
      var hash=label+'|'+Math.round(pct*80)+'|'+info.key+'|'+info.ready;
      if(last&&last.hash===hash)return;
      if(info.ready&&last&&!last.ready&&state==='playing'){A.play('ready');g.readyFlash=g.time+.6;g.readyKey=({dash:'actin',net:'ros',salvo:'ctl'})[info.key]||info.key;}
      skillPaint[slot]={hash:hash,ready:info.ready};b.classList.toggle('ready',!!info.ready);b.disabled=!!info.locked;
      var cv=b.querySelector('canvas'),size=slot===1?56:46,c=cv.getContext('2d');
      if(cv.width!==size*2){cv.width=cv.height=size*2;}
      c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,size,size);var h=size/2;
      var cooldownEnd=-Math.PI/2+pct*TAU;
      if(pct>0){c.fillStyle='rgba(5,12,26,.20)';c.beginPath();c.moveTo(h,h);c.arc(h,h,h-2,-Math.PI/2,cooldownEnd);c.fill();}
      if(!info.locked&&pct<1){c.strokeStyle=info.ready?'#f3d791':'#8ed4d0';c.lineWidth=1.5;c.beginPath();c.arc(h,h,h-3,cooldownEnd,TAU-Math.PI/2);c.stroke();}
      b.querySelector('b').textContent=info.ready||info.locked?label:name+'\n'+label;aria(b.id,(info.name||name)+'，'+(info.ready?'可释放':label));
    });
  }
  function triggerActive(slot){
    if(state!=='playing'||g.coaching||g.upgradeLead||C.tier(g)<3)return;
    if(castActive(slot)){A.play('cast');hud();}
  }
  [1,2].forEach(function(slot){
    var b=el('active-'+slot);
    function press(e){e.stopPropagation();e.preventDefault();triggerActive(slot);}
    if(window.PointerEvent)b.addEventListener('pointerdown',press);
    else {b.addEventListener('touchstart',press,{passive:false});b.addEventListener('mousedown',press);}
    b.addEventListener('click',function(e){if(e.detail===0)triggerActive(slot);});
  });
  function visibleCore(){
    var core=Object.keys(g.levels).filter(function(k){return g.levels[k]&&!D.actives[k];});
    Object.keys(D.supers).forEach(function(k){if(g.super[k]){
      var recipe=D.supers[k],mate=recipe.alternate&&g.levels[recipe.needs[1]]<3?recipe.alternate:recipe.needs[1];
      core=core.filter(function(v){return v!==recipe.needs[0]&&v!==mate;});core.unshift(k);}});
    return core.slice(0,g.enemies.filter(function(e){return e.bossSerial&&!e.dead;}).length>=3?4:6);
  }
  function statusHud(){
    var core=visibleCore(),c=hudCanvas('core-dock',Math.max(1,core.length*27),28);
    core.forEach(function(k,i){var x=i*27+13,special=!!D.supers[k];
      c.beginPath();if(special){for(var j=0;j<6;j++){var a=j*TAU/6;c.lineTo(x+12*Math.cos(a),13+12*Math.sin(a));}c.closePath();}else c.arc(x,13,11,0,TAU);
      c.fillStyle=special?'rgba(94,70,36,.36)':'rgba(17,46,64,.30)';c.fill();c.strokeStyle=special?'#ffe29a':'#6daea9';c.stroke();
      if(k==='mac'&&g.macIn>0){c.beginPath();c.moveTo(x,13);c.arc(x,13,11,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,g.macIn/3.2));c.fillStyle='rgba(5,13,30,.28)';c.fill();}
      c.fillStyle='#ebfff6';c.font='bold 11px sans-serif';hudLabel(c,glyphs[k],x,15);
      if(special&&g.mode==='endless'){
        c.fillStyle='#ffdf86';c.font='bold 8px sans-serif';hudLabel(c,String(Math.min(g.super[k],5)),x+9,24);
      }
      if(!special)for(var n=0;n<3;n++){c.fillStyle=n<g.levels[k]?'#c7ffac':'#536773';c.fillRect(x-6+n*5,19,3,2);}
    });
    relicHud(core.length);
    var rows=[],good='#7ff4cb',env='#ffc16f',bad='#ff8ab4';
    function row(name,icon,left,total,col,permanent){if(left>0||permanent)rows.push([name,icon,Math.max(0,left),total,col,permanent]);}
    if(g.heroId==='nk'&&g.mode==='endless'&&g.time>=240){
      if(dodgeReady())row('碰撞闪避就绪','闪',1,1,good,true);
      else row('闪避冷却','闪',g.evadeAt-g.time,6,'#a3bbef');
    }
    if(g.hero.mode==='nets'&&g.map==='brain')row('暂停自然耗血','护',60-g.time,60,good);
    if(g.map==='brain'&&P.cellCount()<D.teamSlots){
      var pieces=P.data.cellFragments%D.cellCost;
      row('白细胞碎片 '+pieces+'/'+D.cellCost,'碎片',pieces,D.cellCost,'#95eaff',pieces+'/'+D.cellCost);
    }
    if(g.hunt)row('补体追猎 Lv.'+g.hunt,'猎',Math.max(0,(g.huntAt||0)-g.time),[5,4,4,3.5,3][g.hunt-1],good,true);
    if(g.event)row(g.event.label,g.event.id==='coffee'?'咖':'夜',g.event.until-g.time,15,g.event.id==='coffee'?good:bad);
    row('疫苗克制','苗',(g.vaccineUntil||0)-g.time,15,good);row('胞外诱捕网','网',g.netUntil-g.time,4.5,good);
    row('线粒体 DNA 网','网',g.eetUntil-g.time,4,'#ffa27b');
    if(g.hot)row('高烧','热',1,1,env,true);
    if(g.map==='lung')row('呼吸气浪',g.windDir>0?'→':'←',g.windUntil-g.time,3.5,env);
    var barrier=el('barrier-readout');barrier.hidden=g.map!=='brain';
    if(!barrier.hidden){
      var percent=String(Math.round(g.barrier));
      if(barrier.getAttribute('aria-valuenow')!==percent){
        barrier.setAttribute('aria-valuenow',percent);el('barrier-percent').textContent=percent+'%';
      }
    }
    row('耐药菌潮','潮',g.antibioticWaveAt-g.time,5,bad);
    if(g.films.some(function(v){return dist(g.p,v)<v.r;}))row('菌膜减速','慢',1,1,bad,true);
    c=hudCanvas('status-rings',28,Math.max(1,rows.length*31));
    rows.forEach(function(v,i){var y=i*31+14,urgent=!v[5]&&v[2]<3;
      c.globalAlpha=urgent ? .72+.28*Math.cos(g.time*12) : 1;c.beginPath();c.arc(14,y,12,0,TAU);c.fillStyle='rgba(12,33,49,.32)';c.fill();
      c.beginPath();c.arc(14,y,12,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,v[2]/v[3]));c.strokeStyle=v[4];c.lineWidth=2;c.stroke();
      c.font='bold 10px sans-serif';c.fillStyle='#ffffff';hudLabel(c,v[1],14,y+(v[5]===true?4:0));
      if(v[5]!==true){c.font='8px sans-serif';hudLabel(c,v[5]||Math.ceil(v[2])+'s',14,y+9);}
    });c.globalAlpha=1;aria('status-rings',rows.map(function(v){return v[0];}).join('、')||'无短效状态');
    aria('core-dock',core.map(function(k){return D.supers[k]?D.supers[k].name:D.upgrades[k].name+' '+g.levels[k]+'级';}).join('、')||'尚无核心技能');
    var warn=el('threat'),bossSoon=(!g.bossSpawned||g.mode==='endless')&&(g.waveClock!=null?g.waveClock:g.time)>=g.bossAt-1.5,wave=g.antibioticWaveAt>g.time&&g.antibioticWaveAt-g.time<=1.5;
    warn.hidden=!bossSoon&&!wave;warn.textContent=bossSoon?'▼':wave?'◀　▶':'';
    var dots=el('phase-dots').children;milestones(g).slice(1).forEach(function(t,i){dots[i].classList.toggle('lit',(g.waveClock!=null?g.waveClock:g.time)>=t);});
    el('hud').setAttribute('data-edge',g.time-g.shakeAt<.22?'hit':g.time-g.mutateAt<1.3?'mutate':g.event?g.event.id:g.hot?'hot':'');
    el('xp').parentNode.classList.toggle('near',g.xp/g.next>.85);el('xp').parentNode.classList.toggle('absorb',g.time-g.pickupAt<.15);
  }
  function milestones(run){
    if(run.mode==='endless'){var base=run.epoch*120;return [base,base+30,base+60,base+90,base+120];}
    var s=C.stages[run.stage-1];return [0,Math.floor(s.duration/3),Math.floor(s.duration/2),s.bossAt,s.duration];
  }
  function bossHud(){
    var bar=el('bossbar'),bosses=g.enemies.filter(function(e){return e.bossSerial&&!e.dead;});
    var count=Math.min(3,bosses.length);
    while(bar.children.length>count)bar.removeChild(bar.lastChild);
    bar.hidden=!count;
    bar.classList.toggle('triple',count>=3);
    bar.classList.toggle('double',count===2);
    for(var i=0;i<count;i++){
      var e=bosses[i],row=bar.children[i];
      if(!row){
        row=fragment('div','boss-row');var track=fragment('div','meter');
        row.appendChild(fragment('span',''));row.appendChild(fragment('b',''));track.appendChild(fragment('i',''));row.appendChild(track);
        row.appendChild(fragment('small','boss-hint'));bar.appendChild(row);
      }
      var label=(e.label||'关底精英')+(e.affix&&count<3?' · '+e.affix:'');
      if(row.firstChild.textContent!==label)row.firstChild.textContent=label;
      row.children[1].textContent='P'+(e.phase||1)+(i===count-1&&bosses.length>count?'　+'+(bosses.length-count):'');
      var hint='',shield=0;
      if(e.shell>0||e.kind==='boss_biofilm'&&e.phase===3){
        var n=g.enemies.filter(function(v){return !v.dead&&v.supplyFor===e.bossSerial;}).length;
        if(n)hint=(e.shell?'先清供能菌 ×':'连线护卫 ×')+n;
        if(e.shell>0){hint+=' · 耐药壳 '+Math.ceil(e.shell);shield=e.shell/Math.round(e.max*.14);}
      }else if(e.coreUntil)hint='子核 ×'+g.enemies.filter(function(v){return !v.dead&&v.coreFor===e.bossSerial;}).length+' · '+Math.ceil(e.coreUntil-g.time)+'s';
      else if(e.weakUntil>g.time)hint='虚弱 · 集火';
      else if(e.kind==='boss_crypto')hint=e.phase===3?'瞄准金色真核':e.capsuleHP>0?'荚膜 · 用抗体':'';
      else if(e.kind==='boss_chain'||e.kind==='boss'&&e.phase===2)hint='红线亮起时横移';
      row.lastChild.textContent=(hint?hint+'　':'')+Math.ceil(e.hp/e.max*100)+'%';
      row.classList.toggle('armored',shield>0);row.style.setProperty('--shield',Math.min(1,shield));
      row.children[2].firstChild.style.transform='scaleX('+clamp(e.hp/e.max,0,1)+')';
    }
  }
  function relicHud(coreCount){
    var dock=el('relic-dock');dock.hidden=!g.relics.length;
    if(dock.hidden)return;
    dock.style.left=(4+coreCount*27)+'px';
    var c=hudCanvas('relic-dock',g.relics.length*24,28),labels=[];
    g.relics.forEach(function(row,i){
      var relic=D.relics[row.id],tier=relic.levels[row.level-1];
      var left=Math.max(0,(g.relicState[row.id]||0)-g.time);
      Art.relicBadge(c,i*24+12,13,row.id,row.level,Math.min(1,left/tier.cooldown));
      labels.push(relic.short+' Lv.'+row.level+(left?' 冷却中':' 就绪'));
    });
    aria('relic-dock',labels.join(' · '));
  }
  function speedLabel(){
    var b=el('time-scale'),value=g.timeScale+'×';
    if(b.textContent!==value)b.textContent=value;
    b.classList.toggle('fast',g.timeScale>1);
    aria('time-scale','战斗倍速 '+value+'，点击切换');
  }
  function cycleSpeed(){
    if(state!=='playing'||g.coaching)return;
    g.timeScale=g.timeScale===1?1.5:g.timeScale===1.5?2:1;
    speedLabel();CP.save(g,H);
  }
  el('time-scale').addEventListener('click',cycleSpeed);
  function hud(){
    speedLabel();
    var p=g.p,clock=C.missionClock(g);
    el('clock-label').textContent=clock.label;el('time').textContent=D.clock(clock.seconds);
    aria('time',clock.label+' '+el('time').textContent);paintActives();el('kills').textContent=g.kills;el('level').textContent='Lv.'+g.level;
    el('hp').style.transform='scaleX('+p.hp/g.hero.hp+')';el('hpnum').textContent=Math.ceil(p.hp)+'/'+g.hero.hp;
    el('xp').style.transform='scaleX('+clamp(g.xp/g.next,0,1)+')';
    var mode=g.hero.mode,used=Q.occupancy(p),value='',remaining=0;
    var title={cargo:'消化舱',nets:'诱捕网',laser:'穿孔素',summon:'免疫军团',granule:'组胺',eosin:'嗜酸颗粒'}[mode];
    if(mode==='cargo')value=used+'/'+g.capacity+(used>=g.capacity?' 满舱':'');
    if(mode==='nets'){remaining=g.netUntil-g.time;value=g.netEnergy>=100?'就绪':Math.floor(g.netEnergy)+'%';}
    if(mode==='laser'&&g.beams)value='过载 ×'+g.beams;
    if(mode==='summon'){remaining=g.rallyUntil-g.time;value='CTL ×'+g.levels.ctl+'　B ×'+(2+g.levels.turret);}
    if(mode==='granule'&&C.tier(g)>=3)value=g.actUntil1>g.time?(g.igeUsed?'IgE · ':'')+Math.ceil(g.actUntil1-g.time)+'s':'就绪';
    if(mode==='eosin')remaining=g.eetUntil-g.time;
    if(remaining>0)value=(mode==='summon'?value+' 集结 ':mode==='nets'?'停耗 ':'网域 ')+Math.ceil(remaining)+'s';
    el('cargo-title').textContent=title;
    if(value!==lastSlots){el('cargo-num').textContent=value;lastSlots=value;}
    var cargo=el('cargo'),slots=el('slots');
    cargo.classList.toggle('full',mode==='cargo'&&used>=g.capacity);
    cargo.classList.toggle('near',mode==='cargo'&&used===g.capacity-1);
    el('hud').classList.toggle('danger',p.hp<g.hero.hp*.25);
    slots.hidden=mode==='summon';
    if(mode==='cargo')R.slots(slots,g.capacity,p.cargo);
    else if(!slots.hidden)Art.charge(slots,mode==='nets'?g.netEnergy/100:1-g.laserIn/.6,mode==='laser'?'#d4b4ff':'#98efd9',mode==='nets'?10:6);
    statusHud();
    var badge=el('virulence'),banner=el('banner'),mutating=g.mode==='endless'&&g.time-g.mutateAt<3.2;
    badge.hidden=g.mode!=='endless';
    if(!badge.hidden)badge.textContent='毒力 Lv.'+(1+Math.floor(g.time/60));
    var relicAlert=g.relicNoticeUntil>g.time;
    banner.classList.toggle('relic-alert',relicAlert);
    banner.classList.toggle('mutation',!relicAlert&&mutating);
    banner.classList.toggle('leaving',!mutating&&(relicAlert?g.relicNoticeUntil:g.noticeUntil)-g.time<.28);
    banner.hidden=!relicAlert&&!mutating&&g.time>g.noticeUntil;
    if(relicAlert)banner.textContent=g.relicNotice;
    else if(mutating){var risk=C.virulence(g);banner.textContent=risk.name+' · 毒力 Lv.'+risk.level+'\n'+risk.detail;}
    else banner.textContent=g.notice;
    bossHud();
    timeline(g);
  }
  function timeline(run){
    var marks=document.querySelectorAll('.timeline li');milestones(run).forEach(function(s,i){
      var labels=run.mode==='endless'?['纪元开始','巡逻推进','深入战场','首领将至','变异首领']:['防线启动','巡逻推进','巡逻过半','关底精英','防守目标'];
      marks[i].classList.toggle('active',(run.waveClock!=null?run.waveClock:run.time)>=s);var time=marks[i].firstElementChild,name=marks[i].lastElementChild;
      if(time.textContent!==D.clock(s))time.textContent=D.clock(s);if(name.textContent!==labels[i])name.textContent=labels[i];
    });
  }
  function loop(now){
    if(!ground){
      resize();
      if(!ground){requestAnimationFrame(loop);return;}
    }
    var dt=previous?Math.min(.085,(now-previous)/1000):0;previous=now;
    if(state==='upgrade'&&g.coaching)placeCoach();
    if(state==='playing'){
      if(g.coaching)placeCoach();
      else{
      var freeze=Math.min(g.hitStop,dt);g.hitStop-=freeze;dt-=freeze;
      var scale=.2+.8*Math.min(1,g.resumeAge);g.resumeAge=Math.min(1,g.resumeAge+dt);
      if(g.upgradeLead){scale=.18;g.upgradeLead=Math.max(0,g.upgradeLead-dt);if(!g.upgradeLead){scope.classList.remove('level-flash');offer(false);}}
      if(g.p.hp<g.hero.hp*.25)A.play('heart');
      var remain=dt*scale*g.timeScale;while(remain>.00001 && state==='playing'){var tick=Math.min(1/45,remain);step(tick);remain-=tick;}
      if(state==='playing')CP.periodic(g,H);
      lastHud+=dt;if(lastHud>=.09 && state==='playing'){hud();lastHud=0;teachMechanics();}
      }
    }
    if(g && state!=='home')R.frame(ctx,g,H,ground,ending);
    else{coverTime+=dt;R.cover(ctx,H,coverTime,ground,preview,state==='home'?heroContext:null);}
    if(state==='ending'&&ending&&!document.hidden){
      if(ending.lastFrame!==null)ending.elapsed+=Math.max(0,now-ending.lastFrame)/1000;
      ending.lastFrame=now;
      R.outro(ctx,ending,Math.min(1,ending.elapsed/ending.duration),H);
      if(ending.elapsed>=ending.duration)showResult();
    }
    if(state==='brief'&&discovery&&!discovery.skill){
      positionDiscovery(discovery.target);
      var target=discovery.target;if(target){ctx.save();ctx.beginPath();ctx.arc(target.x,target.y,(target.r||10)+8+2*Math.sin(now/240),0,TAU);
        ctx.strokeStyle='#ffe3a3';ctx.lineWidth=2;ctx.stroke();ctx.restore();}
      if(now-discovery.last>95){R.icon(discovery.cv,discovery.key,80,now/1000);discovery.last=now;}
    }
    A.scene(state,g);requestAnimationFrame(loop);
  }
  function coord(e){var rect=field.getBoundingClientRect();return {x:(e.clientX-rect.left)*W/rect.width,y:(e.clientY-rect.top)*H/rect.height};}
  function startStick(e,id){
    if(state!=='playing'||g.coaching||pointer!==null)return false;
    var p=coord(e),s={x:p.x,y:p.y,lastX:p.x,lastY:p.y,dx:0,dy:0};
    if(fixedStick){
      var base=stickBase.getBoundingClientRect(),cx=base.left+base.width/2,cy=base.top+base.height/2;
      if(Math.hypot(e.clientX-cx,e.clientY-cy)>base.width/2+6)return false;
      var center=coord({clientX:cx,clientY:cy});
      s.fixed=true;s.x=center.x;s.y=center.y;
      s.travel=base.width*.32*W/field.getBoundingClientRect().width;
    }
    g.stick=s;pointer=id;
    if(s.fixed)moveStick(e,id);
    return true;
  }
  function moveStick(e,id){if(pointer!==id||!g.stick)return;var p=coord(e),s=g.stick;
    var x=p.x-s.x,y=p.y-s.y,d=Math.hypot(x,y);
    if(s.fixed){
      var scale=d<2?0:1/Math.max(d,s.travel);
      s.dx=x*scale;s.dy=y*scale;
      stickBase.firstElementChild.style.transform='translate('+s.dx*100+'%,'+s.dy*100+'%)';
      return;
    }
    var dx=p.x-s.lastX,dy=p.y-s.lastY;
    if(d>32){s.x+=x*(d-32)/d;s.y+=y*(d-32)/d;}
    if(dx*s.dx+dy*s.dy<0 && Math.hypot(dx,dy)>=.25){
      s.reverse=(s.reverse||0)+Math.hypot(dx,dy);
      if(s.reverse>=6){s.x=p.x-6*dx/Math.hypot(dx,dy);s.y=p.y-6*dy/Math.hypot(dx,dy);s.reverse=0;}
    }else s.reverse=0;
    s.dx=(p.x-s.x)/32;s.dy=(p.y-s.y)/32;s.lastX=p.x;s.lastY=p.y;}
  function endStick(id){if(pointer===id){pointer=null;if(g)g.stick=null;stickBase.firstElementChild.style.transform='';}}
  if(window.PointerEvent){
    // A touch that began on the field can end after the pause sheet has opened.
    field.addEventListener('touchstart',function(e){e.preventDefault();},{passive:false});
    field.addEventListener('pointerdown',function(e){if(e.button!==0||!startStick(e,e.pointerId))return;try{field.setPointerCapture(e.pointerId);}catch(err){}});
    window.addEventListener('pointermove',function(e){moveStick(e,e.pointerId);});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){window.addEventListener(n,function(e){endStick(e.pointerId);});});
  }else{
    ['touchstart','touchmove','touchend','touchcancel'].forEach(function(n){
      field.addEventListener(n,function(e){e.preventDefault();Array.prototype.forEach.call(e.changedTouches,function(t){
        if(n==='touchstart')startStick(t,t.identifier);else if(n==='touchmove')moveStick(t,t.identifier);else endStick(t.identifier);
      });},{passive:false});
    });
    field.addEventListener('mousedown',function(e){startStick(e,'mouse');});window.addEventListener('mousemove',function(e){moveStick(e,'mouse');});window.addEventListener('mouseup',function(){endStick('mouse');});
  }
  var activeKeys={KeyJ:1,Space:1,KeyK:2,KeyE:2};
  window.addEventListener('keydown',function(e){
    if(g&&g.coaching){
      if(e.code==='Tab'){e.preventDefault();(document.activeElement===el('coach-next')?el('coach-skip'):el('coach-next')).focus();return;}
      if(e.repeat)return;
      if(e.code==='Escape'||(e.code==='Enter'&&document.activeElement===el('coach-skip'))){e.preventDefault();endCoach();}
      else if(e.code==='Enter'||e.code==='Space'){e.preventDefault();showCoach(coachIndex+1);}
      return;
    }
    if(state==='playing'&&e.code==='KeyV'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
      e.preventDefault();if(!e.repeat)cycleSpeed();return;
    }
    var slot=activeKeys[e.code];
    if(state==='playing'&&slot&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
      e.preventDefault();if(!e.repeat)triggerActive(slot);return;
    }
    if(e.code==='Escape'&&!e.repeat){
      if(state==='playing')pause();
      else if(state==='paused')resume();
      else if(!el('sheet').hidden){
        var back=el('sheet-body').querySelector('.back-nav,#changelog-close');if(back)back.click();
      }
      return;
    }
    if(state==='playing' && /^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code)){e.preventDefault();keys[e.code]=true;}
  });
  window.addEventListener('keyup',function(e){delete keys[e.code];});
  function autoPause(){clearInput();if(state==='playing')pause();}
  document.addEventListener('visibilitychange',function(){if(ending)ending.lastFrame=null;});
  function saveOnExit(){if(g&&g.coaching){if(mechanic)CP.save(g,H);return;}if(g&&!g.settled)CP.save(g,H);autoPause();}
  window.addEventListener('pagehide',saveOnExit);window.addEventListener('blur',saveOnExit);
  document.addEventListener('visibilitychange',function(){A.background(document.hidden);if(document.hidden)saveOnExit();else B.storage.retry();});
  el('start').addEventListener('click',function(){
    var saved=CP.get();if(saved){mode=saved.mode;stage=saved.stage;newGame(saved);return;}startSelected();
  });
  function startSelected(){
    if(P.data.unlocks.heroes.indexOf(preview)<0){
      if(P.select('hero',preview)){A.play('equip');home();}else deny(el('start'),'',D.heroes[preview].cost);
      return;
    }
    P.select('hero',preview);missionBrief();
  }
  el('new-run').addEventListener('click',function(){
    var box=sheet('confirm','PATROL RECORD','替换暂存的巡逻？');
    box.appendChild(paragraph('在任务页点击「开始行动」后，将替换上一次断点。已获得的 ATP 和通关纪录会保留。'));
    box.appendChild(button('保留断点','primary',home));
    var own=P.data.unlocks.heroes.indexOf(preview)>=0;
    var begin=button(own?'查看新局任务':'解锁并开始新局','text-btn',function(){
      if(P.select('hero',preview))missionBrief();else deny(begin,'',D.heroes[preview].cost);
    });begin.setAttribute('aria-disabled',String(!own&&P.data.atp<D.heroes[preview].cost));box.appendChild(begin);
  });
  el('restart').addEventListener('click',function(){mode=g.mode;stage=g.stage;missionBrief();});
  el('next-stage').addEventListener('click',function(){if(!g||g.mode!=='campaign'||g.stage>=C.stages.length)return;mode='campaign';stage=g.stage+1;missionBrief();});
  el('pause').addEventListener('click',pause);
  el('relic-open').addEventListener('click',relicsMenu);
  el('coach-next').addEventListener('click',function(){if(g&&g.coaching)showCoach(coachIndex+1);});
  el('coach-skip').addEventListener('click',function(){if(g&&g.coaching)endCoach();});
  el('back-home').addEventListener('click',function(){stage=g.mode==='campaign'?Math.min(P.data.cleared+1,C.stages.length):stage;g=null;home();});
  var shareGame=el('share-game');
  B.ready.then(function(){shareGame.hidden=!B.canShareGame();});
  shareGame.addEventListener('click',async function(){
    shareGame.disabled=true;
    var message=await B.shareGame();shareGame.disabled=false;
    if(message&&state==='home')showToast(message);
  });
  el('rank-submit').addEventListener('click',function(){submitResultRank(false);});
  bindReportAction(el('share-report'),function(url){return postBattleReport(url,resultRow);},el('report-img'),el('export-status'));
  bindReportAction(el('export'),B.exportReport,el('report-img'),el('export-status'));

  window.addEventListener('resize',resize);resize();requestAnimationFrame(loop);
}());

(()=>{
const meta=document.createElement('meta')
meta.name='application-version'
meta.content="0.1.4"
document.head.appendChild(meta)
document.body.innerHTML="\n  <div id=\"app\" data-view=\"strategy\">\n    <!-- Biometric Game Top Bar -->\n    <header id=\"topbar\">\n      <div class=\"brand\">\n        <span class=\"brand-emblem\" aria-hidden=\"true\">\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n            <path d=\"M12 2L4 6v6c0 5.2 3.4 9.7 8 11 4.6-1.3 8-5.8 8-11V6l-8-4z\"/>\n            <circle cx=\"12\" cy=\"11\" r=\"3\"/>\n          </svg>\n        </span>\n        <div class=\"brand-text\">\n          <h1>免疫防线 · 拟真人体</h1>\n          <small id=\"game-version\">v0.1.4</small>\n        </div>\n      </div>\n\n      <div class=\"mode-switch\" role=\"tablist\" aria-label=\"游戏模式\">\n        <button id=\"btn-mode-story\" class=\"seg-btn active\" type=\"button\" role=\"tab\" aria-selected=\"true\">\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"/></svg>\n          <span>剧情模式</span>\n        </button>\n        <button id=\"btn-mode-free\" class=\"seg-btn\" type=\"button\" role=\"tab\" aria-selected=\"false\">\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18\"/></svg>\n          <span>自由模式</span>\n        </button>\n      </div>\n\n      <div class=\"top-stats\">\n        <button id=\"btn-state-pill\" class=\"stat-pill state-pill\" type=\"button\" title=\"点击查看或干预人体生理状态\">\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 12h4l2.5-6 4 12 2.5-6H21\"/></svg>\n          <span class=\"pill-label\">体征</span>\n          <strong id=\"stat-body-state\">正常</strong>\n        </button>\n        <div class=\"stat-pill xp-pill\" title=\"免疫经验点：用于招募、升阶与器官扩容\">\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"12 2 15.5 8.5 22 9.5 17 14.5 18.2 21 12 17.8 5.8 21 7 14.5 2 9.5 8.5 8.5 12 2\"/></svg>\n          <strong id=\"stat-xp\">65 XP</strong>\n        </div>\n        <div class=\"stat-pill\" title=\"随行 + 驻防免疫细胞总兵力\">\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"9\" cy=\"8\" r=\"3.5\"/><circle cx=\"16.5\" cy=\"10\" r=\"2.5\"/><path d=\"M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M14.5 19c0-2 1.6-3.6 3.5-3.6 1.5 0 2.5.8 3 2\"/></svg>\n          <span class=\"pill-label\">兵力</span>\n          <strong id=\"stat-troops\">2</strong>\n        </div>\n        <div id=\"clock-pill\" class=\"stat-pill\" hidden>\n          <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/></svg>\n          <strong id=\"stat-clock\">D1 08:00</strong>\n        </div>\n      </div>\n    </header>\n\n    <!-- Main Landscape Body Observatory + Sleek Icon Command Dock -->\n    <main id=\"strategy-view\">\n      <section class=\"body-stage\">\n        <div class=\"body-canvas-wrap\">\n          <canvas id=\"body-canvas\" width=\"780\" height=\"560\"></canvas>\n\n          <!-- Floating Top-Left Breadcrumb & Zoom Return -->\n          <div class=\"sandbox-overlay-top\">\n            <button id=\"btn-zoom-back\" class=\"zoom-back-btn\" type=\"button\" hidden>\n              <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 12H5M11 6l-6 6 6 6\"/></svg>\n              <span>返回全身</span>\n            </button>\n            <span id=\"stage-mode-badge\" class=\"badge\">常规剧情 · 全身沙盘</span>\n            <span id=\"stage-hint\" class=\"sandbox-tip\">点击人体区块放大器官 · 再次点击观战或进入</span>\n          </div>\n\n          <!-- Tactical Deployment Console pinned over Sandbox -->\n          <div class=\"sandbox-quickbar\">\n            <div class=\"quick-left\">\n              <button id=\"btn-quick-commander\" class=\"quick-avatar-btn\" type=\"button\" title=\"点击切换指挥官职业\">\n                <canvas id=\"quick-cmd-canvas\" width=\"42\" height=\"42\"></canvas>\n              </button>\n              <div class=\"quick-organ-info\">\n                <div class=\"quick-title-row\">\n                  <strong id=\"quick-organ-name\">皮肤表皮与真皮层</strong>\n                  <span id=\"quick-diff-badge\" class=\"diff-badge mid\">中难度</span>\n                  <span id=\"quick-hp-chip\" class=\"mini-stat\" hidden>健康 92%</span>\n                </div>\n                <div class=\"quick-meters\">\n                  <span class=\"mini-meter\">\n                    <span id=\"quick-hp-label\">健康</span>\n                    <span class=\"mini-track\"><span id=\"quick-hp-fill\" class=\"mini-fill\"></span></span>\n                    <b id=\"quick-hp-val\">92%</b>\n                  </span>\n                  <span class=\"mini-meter\">\n                    <span>细胞</span>\n                    <span class=\"mini-track\"><span id=\"quick-tissue-fill\" class=\"mini-fill tissue\"></span></span>\n                    <b id=\"quick-tissue-val\">100%</b>\n                  </span>\n                </div>\n                <div id=\"quick-mission-line\" class=\"quick-sub\">1-1 · 皮肤破口与窄缝跨壁 · +85 XP</div>\n              </div>\n            </div>\n            <div class=\"quick-actions\">\n              <button id=\"btn-spectate-or-roam\" class=\"ghost-btn compact-btn\" type=\"button\">观战防线</button>\n              <button id=\"btn-launch\" class=\"primary-btn compact-btn\" type=\"button\">\n                <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"6 4 20 12 6 20 6 4\"/></svg>\n                <span id=\"launch-main-text\">从血管出击</span>\n              </button>\n            </div>\n          </div>\n        </div>\n\n        <div class=\"body-log-bar\">\n          <span class=\"log-tag\"><span class=\"log-dot\"></span>态势</span>\n          <div id=\"body-log-text\" class=\"log-text\">点击人体【胸部 / 腹部 / 体表与四肢】放大查看详细器官，再点器官即可观战 AI 防线或进入溜达！</div>\n        </div>\n      </section>\n\n      <!-- Sleek Right Game Command Dock -->\n      <nav class=\"action-rail\" aria-label=\"快捷功能栏\">\n        <div class=\"rail-top\">\n          <button id=\"rail-ops\" class=\"rail-btn\" type=\"button\" data-drawer=\"ops\">\n            <span class=\"rail-icon-ring\" aria-hidden=\"true\">\n              <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 12l5-5\"/></svg>\n            </span>\n            <b>病案态势</b>\n            <small id=\"rail-ops-sub\">常规 0/6</small>\n            <span id=\"rail-ops-badge\" class=\"rail-badge\" hidden>0</span>\n          </button>\n          <button id=\"rail-roster\" class=\"rail-btn\" type=\"button\" data-drawer=\"roster\">\n            <span class=\"rail-icon-ring\" aria-hidden=\"true\">\n              <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2v20M5 6c4 0 10 4 14 4M5 18c4 0 10-4 14-4M5 12h14\"/></svg>\n            </span>\n            <b>招募调兵</b>\n            <small id=\"rail-roster-sub\">兵团 / 扩容</small>\n          </button>\n          <button id=\"rail-commander\" class=\"rail-btn\" type=\"button\" data-drawer=\"commander\">\n            <span class=\"rail-icon-ring\" aria-hidden=\"true\">\n              <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v2M12 20v2M2 12h2M20 12h2\"/></svg>\n            </span>\n            <b>指挥官</b>\n            <small id=\"rail-cmd-sub\">巨噬细胞</small>\n          </button>\n          <button id=\"rail-status\" class=\"rail-btn\" type=\"button\" data-drawer=\"status\">\n            <span class=\"rail-icon-ring\" aria-hidden=\"true\">\n              <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 12h4l2.5-6 4 12 2.5-6H21\"/></svg>\n            </span>\n            <b>体征地形</b>\n            <small id=\"rail-state-sub\">正常 · 皮肤</small>\n          </button>\n        </div>\n\n        <div class=\"rail-bottom\">\n          <button id=\"btn-help\" class=\"round-btn\" type=\"button\" title=\"玩法与细胞机制说明\">?</button>\n          <button id=\"btn-audio\" class=\"round-btn\" type=\"button\" title=\"开关音效与配乐\">🔊</button>\n          <button id=\"btn-reset\" class=\"round-btn\" type=\"button\" title=\"重置存档\">↺</button>\n        </div>\n      </nav>\n\n      <!-- Floating Slide-Over Game Drawer -->\n      <aside id=\"side-drawer\" class=\"side-drawer\" hidden>\n        <div class=\"drawer-head\">\n          <h2 id=\"drawer-title\">病案与态势</h2>\n          <button id=\"btn-drawer-close\" class=\"icon-close\" type=\"button\" aria-label=\"关闭面板\">✕</button>\n        </div>\n\n        <!-- Drawer Pane 1: Story Tracks & Free Mode Events -->\n        <div id=\"pane-ops\" class=\"drawer-pane\">\n          <div id=\"story-list-box\" class=\"mini-section\">\n            <div class=\"story-track-bar\">\n              <button id=\"btn-track-normal\" class=\"track-btn active\" type=\"button\">常规剧情</button>\n              <button id=\"btn-track-dark\" class=\"track-btn dark\" type=\"button\">暗黑剧情 · 高危</button>\n            </div>\n            <p id=\"track-subtitle\" class=\"pane-tip\"></p>\n            <div id=\"story-list\" class=\"story-list\"></div>\n          </div>\n\n          <div id=\"free-events-box\" class=\"mini-section\" hidden>\n            <div class=\"section-title\">当前突发事件（低/中/高/超高四档）</div>\n            <div id=\"free-events-list\" class=\"events-list\"></div>\n            <div class=\"section-title\">主动开启高危特殊事件</div>\n            <div id=\"special-events\" class=\"events-list\"></div>\n          </div>\n        </div>\n\n        <!-- Drawer Pane 2: Recruitment, Upgrades, Garrison & Organ Capacity Expansion -->\n        <div id=\"pane-roster\" class=\"drawer-pane\">\n          <div class=\"section-title\">骨髓兵工厂 · 招募 AI 免疫细胞</div>\n          <div class=\"deploy-target-row\">\n            <label for=\"recruit-dest\">部署至：</label>\n            <select id=\"recruit-dest\">\n              <option value=\"squad\">随行出战小队</option>\n              <option value=\"skin\">驻防 · 皮肤表皮</option>\n              <option value=\"muscle\">驻防 · 骨骼肌</option>\n              <option value=\"vessel\">驻防 · 主动脉/淋巴</option>\n              <option value=\"lung\">驻防 · 肺泡</option>\n              <option value=\"trachea\">驻防 · 气管</option>\n              <option value=\"heart\">驻防 · 心脏心肌</option>\n              <option value=\"stomach\">驻防 · 胃部</option>\n              <option value=\"liver\">驻防 · 肝脏</option>\n              <option value=\"kidney\">驻防 · 肾脏</option>\n              <option value=\"gut\">驻防 · 肠道</option>\n            </select>\n          </div>\n          <div id=\"recruit-grid\" class=\"recruit-grid\"></div>\n\n          <div class=\"section-title\" style=\"margin-top:6px\">部位扩容与 B 细胞上限</div>\n          <div id=\"cap-upgrade-row\" class=\"cap-row\"></div>\n          <div id=\"bcell-upgrade-row\" class=\"cap-row\"></div>\n\n          <div class=\"section-title\" style=\"margin-top:6px\">现役随行 & 各部位驻防</div>\n          <div id=\"owned-list\" class=\"owned-list\"></div>\n        </div>\n\n        <!-- Drawer Pane 3: 5 Playable Commanders -->\n        <div id=\"pane-commander\" class=\"drawer-pane\">\n          <div class=\"section-title\">选择直控指挥官（5 大免疫职业）</div>\n          <div id=\"commander-list\" class=\"commander-list\"></div>\n        </div>\n\n        <!-- Drawer Pane 4: Organ Environment Details & Body Physiological State -->\n        <div id=\"pane-status\" class=\"drawer-pane\">\n          <div class=\"organ-card\">\n            <div class=\"organ-card-head\">\n              <div>\n                <small id=\"organ-role\">外伤前线</small>\n                <h3 id=\"organ-name\">皮肤表皮与真皮层</h3>\n              </div>\n              <strong id=\"organ-hp\" style=\"color:var(--mint);font-size:16px\">92%</strong>\n            </div>\n            <div class=\"env-effects\">\n              <div class=\"env-box good\"><b>环境增益</b><p id=\"organ-buff\"></p></div>\n              <div class=\"env-box bad\"><b>环境威胁</b><p id=\"organ-debuff\"></p></div>\n            </div>\n          </div>\n\n          <div class=\"organ-card\">\n            <div class=\"section-title\">人体生理状态与药物干预</div>\n            <h3 id=\"body-state-name\" style=\"margin:6px 0 4px\">体征平稳</h3>\n            <p id=\"body-state-desc\" class=\"pane-tip\"></p>\n            <div class=\"state-actions\">\n              <button class=\"mini-btn\" type=\"button\" data-use-state=\"antibiotic\">抗生素 · 30 XP</button>\n              <button class=\"mini-btn\" type=\"button\" data-use-state=\"adrenaline\">肾上腺素 · 25 XP</button>\n              <button class=\"mini-btn\" type=\"button\" data-use-state=\"normal\">休整平稳 · 15 XP</button>\n            </div>\n          </div>\n\n          <div class=\"organ-card\">\n            <div class=\"section-title\">当前区域作战简报</div>\n            <h3 id=\"mission-title\" style=\"margin:6px 0 4px\"></h3>\n            <p id=\"mission-brief\" class=\"pane-tip\"></p>\n            <div id=\"mission-meta-detail\" class=\"mission-meta\" style=\"margin-top:8px;font-size:11px;color:var(--mint)\"></div>\n          </div>\n        </div>\n      </aside>\n    </main>\n\n    <!-- Landscape Micro-Tissue Battle / Spectator / Free-Roam View -->\n    <section id=\"battle-view\" hidden>\n      <canvas id=\"battle-canvas\"></canvas>\n\n      <!-- Top Game HUD -->\n      <div class=\"battle-hud-top\">\n        <div class=\"hud-cluster\">\n          <div id=\"hp-panel\" class=\"hp-panel\">\n            <div class=\"hud-avatar-ring\">\n              <canvas id=\"hud-cmd-canvas\" width=\"36\" height=\"36\"></canvas>\n            </div>\n            <div class=\"hp-info-col\">\n              <div class=\"hp-label-row\">\n                <span id=\"hud-commander-name\">巨噬指挥官</span>\n                <strong id=\"hud-hp-text\">170 / 170</strong>\n              </div>\n              <div class=\"hp-track\"><div id=\"hud-hp-fill\" class=\"hp-fill\"></div></div>\n              <div id=\"hud-enzyme-pips\" class=\"enzyme-pips\" hidden></div>\n              <div id=\"hud-extra-stat\" class=\"extra-stat\" hidden></div>\n            </div>\n          </div>\n          <div class=\"hud-chip\">\n            <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0L12 2.7z\"/></svg>\n            <div>\n              <small>环境</small>\n              <strong id=\"hud-env\">薄壁血管</strong>\n            </div>\n          </div>\n          <div class=\"hud-chip gold\">\n            <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21v-9M12 12L5 5M12 12l7-7\"/></svg>\n            <div>\n              <small>抗原 / 浆细胞</small>\n              <strong id=\"hud-antigen\">待捕获 · 0</strong>\n            </div>\n          </div>\n          <div class=\"hud-chip violet\">\n            <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"6\"/><circle cx=\"10\" cy=\"12\" r=\"2.2\"/></svg>\n            <div>\n              <small>活体细胞</small>\n              <strong id=\"hud-host\">完好 24/24</strong>\n            </div>\n          </div>\n        </div>\n\n        <div class=\"hud-cluster right\">\n          <div class=\"hud-chip enemy\">\n            <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8\"/></svg>\n            <div>\n              <small>病原</small>\n              <strong id=\"hud-enemies\">0 / 0</strong>\n            </div>\n          </div>\n          <div class=\"hud-chip\">\n            <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2l7 4v6c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-4z\"/></svg>\n            <div>\n              <small>友军</small>\n              <strong id=\"hud-allies\">0 / 0</strong>\n            </div>\n          </div>\n          <div class=\"hud-chip\">\n            <svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>\n            <div>\n              <small>用时</small>\n              <strong id=\"hud-time\">00:00</strong>\n            </div>\n          </div>\n          <button id=\"btn-pause\" class=\"hud-btn\" type=\"button\">暂停</button>\n          <button id=\"btn-retreat\" class=\"hud-btn danger\" type=\"button\">撤回</button>\n        </div>\n      </div>\n\n      <!-- Wound Repair Progress Bar -->\n      <div id=\"wound-bar\" class=\"wound-bar\" hidden>\n        <div class=\"wound-bar-head\">\n          <strong id=\"wound-bar-label\">表皮外伤出血中</strong>\n          <span id=\"wound-bar-pct\">0%</span>\n        </div>\n        <div class=\"wound-track\"><div id=\"wound-bar-fill\" class=\"wound-fill\"></div></div>\n      </div>\n\n      <!-- Boss Bar -->\n      <div id=\"boss-bar\" class=\"boss-bar\" hidden>\n        <div class=\"boss-bar-head\">\n          <strong id=\"boss-name\">MRSA 耐药菌王</strong>\n          <span id=\"boss-hp-text\">520 / 520</span>\n        </div>\n        <div class=\"boss-track\"><div id=\"boss-hp-fill\" class=\"boss-fill\"></div></div>\n      </div>\n\n      <!-- Live Human Body Alerts (Free Mode) -->\n      <div id=\"live-alert-bar\" class=\"live-alert-bar\" hidden>\n        <span class=\"alert-bar-title\">⚡ 全身实时战况</span>\n        <div id=\"live-alert-chips\" class=\"live-alert-chips\"></div>\n      </div>\n\n      <!-- Spectator Mode Bar -->\n      <div id=\"spectator-bar\" class=\"spectator-bar\" hidden>\n        <div>\n          <span class=\"badge\">观战模式</span>\n          <strong id=\"spectator-title\">正在观察器官 AI 防线实时运作</strong>\n        </div>\n        <div class=\"spectator-actions\">\n          <button id=\"btn-spectator-join\" class=\"primary-btn compact-btn\" type=\"button\">进入地图 · 亲自接管</button>\n          <button id=\"btn-spectator-back\" class=\"ghost-btn compact-btn\" type=\"button\">返回沙盘</button>\n        </div>\n      </div>\n\n      <!-- Story Intro Cutscene Caption Overlay -->\n      <div id=\"intro-overlay\" class=\"intro-overlay\" hidden>\n        <div class=\"intro-caption-box\">\n          <small class=\"modal-kicker\">INVASION BRIEFING</small>\n          <p id=\"intro-caption-text\">病原体正在突破屏障……</p>\n        </div>\n        <button id=\"btn-skip-intro\" class=\"hud-btn\" type=\"button\">跳过动画 ⏭</button>\n      </div>\n\n      <!-- Dynamic Event Banner -->\n      <div id=\"battle-banner\" class=\"battle-banner\" hidden></div>\n\n      <!-- Bottom-Right Tactical Orders & Tactile Skill Deck -->\n      <div id=\"battle-controls-right\" class=\"battle-controls-right\">\n        <div class=\"order-group\" role=\"group\" aria-label=\"AI 队友指令\">\n          <button id=\"order-engage\" class=\"order-btn active\" type=\"button\" data-order=\"engage\">1 自由索敌</button>\n          <button id=\"order-follow\" class=\"order-btn\" type=\"button\" data-order=\"follow\">2 跟随集结</button>\n          <button id=\"order-hold\" class=\"order-btn\" type=\"button\" data-order=\"hold\">3 守卫窄缝</button>\n        </div>\n        <div class=\"skill-group\">\n          <button id=\"btn-skill2\" class=\"skill-btn second\" type=\"button\" hidden>\n            <span id=\"btn-skill2-mask\" class=\"skill-cd-mask\"></span>\n            <svg class=\"ico-lg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.2 2.2M16.8 16.8L19 19M19 5l-2.2 2.2M7.2 16.8L5 19\"/></svg>\n            <b id=\"btn-skill2-name\">护卫召援</b>\n            <small id=\"btn-skill2-cd\">Q</small>\n          </button>\n          <button id=\"btn-flare\" class=\"skill-btn flare\" type=\"button\">\n            <span id=\"btn-flare-mask\" class=\"skill-cd-mask\"></span>\n            <svg class=\"ico-lg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2a10 10 0 0 1 10 10M12 6a6 6 0 0 1 6 6M12 22a10 10 0 0 1-10-10M12 18a6 6 0 0 1-6-6\"/></svg>\n            <b>趋化信号</b>\n            <small id=\"btn-flare-cd\">E / K</small>\n          </button>\n          <button id=\"btn-dash\" class=\"skill-btn\" type=\"button\">\n            <span id=\"btn-dash-mask\" class=\"skill-cd-mask\"></span>\n            <svg class=\"ico-lg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg>\n            <b id=\"btn-dash-name\">伪足猛扑</b>\n            <small id=\"btn-dash-cd\">空格 / J</small>\n          </button>\n        </div>\n      </div>\n\n      <!-- Touch Steering Indicator -->\n      <div id=\"touch-pad\" class=\"touch-pad\" aria-hidden=\"true\">\n        <div id=\"touch-knob\" class=\"touch-knob\"></div>\n      </div>\n\n      <!-- Story Tactical Boost Selection Modal -->\n      <div id=\"boost-modal\" class=\"modal-backdrop\" hidden>\n        <div class=\"modal-card boost-card\">\n          <small class=\"modal-kicker\">STORY TACTICAL BOOST</small>\n          <h2>免疫应答进化 · 三选一</h2>\n          <p class=\"result-desc\">选择一项本场持续生效的战术强化：</p>\n          <div id=\"boost-grid\" class=\"boost-grid\"></div>\n          <div class=\"modal-actions\" style=\"margin-top:12px\">\n            <button id=\"btn-boost-exit\" class=\"ghost-btn\" type=\"button\">暂撤返回人体沙盘</button>\n          </div>\n        </div>\n      </div>\n\n      <!-- Pause Overlay -->\n      <div id=\"pause-overlay\" class=\"modal-backdrop\" hidden>\n        <div class=\"modal-card compact\">\n          <small class=\"modal-kicker\">PAUSED</small>\n          <h2>战斗已暂停</h2>\n          <p id=\"pause-tip\">WASD / 拖动摇杆移动 · 空格 / J 职业大招 · Q 树突二技能 · E / K 趋化信号 · 1/2/3 AI 指令。</p>\n          <div class=\"modal-actions\">\n            <button id=\"btn-resume\" class=\"primary-btn\" type=\"button\">继续作战</button>\n            <button id=\"btn-pause-exit\" class=\"ghost-btn\" type=\"button\">返回人体沙盘</button>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- High / Extreme Difficulty Manual Troop Dispatch Modal -->\n    <div id=\"dispatch-modal\" class=\"modal-backdrop\" hidden>\n      <div class=\"modal-card dispatch-card\">\n        <small class=\"modal-kicker\">TACTICAL DEPLOYMENT</small>\n        <h2 id=\"dispatch-title\">高难度手动调兵阵容</h2>\n        <p class=\"result-desc\">开放跨部位手动调兵（上限 <strong id=\"dispatch-cap\">8</strong> 人，B 细胞上限 <strong id=\"dispatch-bcap\">3</strong> 个）。<strong>战后借调 AI 自动返回原器官！</strong></p>\n        <div id=\"dispatch-list\" class=\"dispatch-list\"></div>\n        <div class=\"dispatch-footer\">\n          <span id=\"dispatch-count\">已选 0 / 8 名免疫细胞</span>\n          <div class=\"dispatch-btns\">\n            <button id=\"btn-dispatch-cancel\" class=\"ghost-btn compact-btn\" type=\"button\">取消</button>\n            <button id=\"btn-dispatch-go\" class=\"primary-btn compact-btn\" type=\"button\">确认阵容 · 立即出击</button>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <!-- Help / Guide Modal -->\n    <div id=\"help-modal\" class=\"modal-backdrop\" hidden>\n      <div class=\"modal-card boost-card\">\n        <small class=\"modal-kicker\">IMMUNE FRONTIER GUIDE</small>\n        <h2>拟真人体 <span id=\"help-version\"></span> 战术图鉴</h2>\n        <div class=\"help-grid\">\n          <div class=\"help-item\"><span class=\"help-num\">1</span><div><b>活体障碍与气管缓冲带</b><p>感染细胞每 2 秒 +1，满 6 个等 2 秒爆裂；提前击破使释放体僵直（1–4 个 4s，5–6 个 1.5s）。气管在血管与纤毛间设有可感染细胞缓冲带；靠近窄缝的病原可入血管转移。</p></div></div>\n          <div class=\"help-item\"><span class=\"help-num\">2</span><div><b>健康度与感染区危机</b><p>感染度 50/70/90/100% 按 0.5/1/2/2.5 点/秒掉血。归零沦为【感染区】（超高难度、12 人调兵、基础 4 B 细胞、全免疫 +5%、周边 +0.5 档）；紧急血条归零恶化为【严重感染区】（周边 +1 档，须先清空周边病原）。</p></div></div>\n          <div class=\"help-item\"><span class=\"help-num\">3</span><div><b>淋巴呈递与 B 细胞上限</b><p>巨噬/树突携抗原近绿色「淋」入口，沿淋巴管 +50% 速呈递，约 12 秒分裂（每只最多 3 个浆细胞）。低/中难度固定 1/2 个，高/超高难度基础 3/4 个且可升级上限。</p></div></div>\n          <div class=\"help-item\"><span class=\"help-num\">4</span><div><b>潜伏与慢速拦截抗体</b><p>潜伏体仅受范围伤害。抗体飞行变慢：遇未标记目标被拦截，遇已标记目标直接穿透；普通病原 1 秒生效，感染细胞 2 秒揭露并受伤。</p></div></div>\n          <div class=\"help-item\"><span class=\"help-num\">5</span><div><b>癌细胞与产卵寄生虫</b><p>癌细胞每 4 秒分裂、接触 2 秒转化。寄生虫仅瞄健康细胞（AoE 顺带伤友军），每毁 2 颗产 90% 减伤自修盾卵，15 秒孵 70% 幼体（5 击毁细胞，8 秒按残血盾比成年）。</p></div></div>\n          <div class=\"help-item\"><span class=\"help-num\">6</span><div><b>分区放大与观战接管</b><p>点人体【胸部/腹部/体表四肢】放大器官，再点观战或和平溜达；高/超高难度开放跨区手动调兵！</p></div></div>\n        </div>\n        <div class=\"modal-actions\" style=\"margin-top:12px\">\n          <button id=\"btn-help-close\" class=\"primary-btn\" type=\"button\">开始防卫</button>\n        </div>\n      </div>\n    </div>\n\n    <!-- Battle Result Modal -->\n    <div id=\"result-modal\" class=\"modal-backdrop\" hidden>\n      <div class=\"modal-card\">\n        <div id=\"result-crest\" class=\"result-crest\" aria-hidden=\"true\">\n          <svg class=\"ico-lg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2L4 6v6c0 5.2 3.4 9.7 8 11 4.6-1.3 8-5.8 8-11V6l-8-4z\"/><path d=\"M9 12l2 2 4-4\"/></svg>\n        </div>\n        <small id=\"result-kicker\" class=\"modal-kicker\">MISSION COMPLETE</small>\n        <h2 id=\"result-title\">组织防线已稳固</h2>\n        <p id=\"result-desc\" class=\"result-desc\"></p>\n        <div class=\"result-grid\">\n          <div class=\"result-stat\"><span>获得经验点</span><strong id=\"res-xp\">+85 XP</strong></div>\n          <div class=\"result-stat\"><span>清除病原体</span><strong id=\"res-kills\">18</strong></div>\n          <div class=\"result-stat\"><span>障碍细胞完好</span><strong id=\"res-tissue\">22 / 24</strong></div>\n          <div class=\"result-stat\"><span>存活 AI 队友</span><strong id=\"res-allies\">4</strong></div>\n        </div>\n        <div class=\"modal-actions\">\n          <button id=\"btn-result-back\" class=\"primary-btn\" type=\"button\">返回人体沙盘（借调兵自动归位）</button>\n          <button id=\"btn-result-retry\" class=\"ghost-btn\" type=\"button\">再次挑战</button>\n        </div>\n      </div>\n    </div>\n\n    <div id=\"rotate-hint\" class=\"rotate-hint\">\n      <span>建议横屏游玩以获得完整人体沙盘与大地图视野</span>\n    </div>\n  </div>\n\n  <!-- Reused Procedural Art & Audio Assets -->\n  \n  \n  \n  \n  \n\n  <!-- Immune Frontier Engine -->\n  \n  \n  \n  \n  \n  \n"
})();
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
    ctl:{name:'细胞毒性 T 细胞',effect:'召唤环绕巡逻的 CTL，优先点杀感染细胞。',science:'CTL 通过穿孔素与颗粒酶促使靶细胞凋亡。'},
    ifn:{name:'γ-干扰素增敏',effect:'增强光束与弹幕火力。命中后标记目标 3 秒，队友也能利用易伤。',science:'γ-干扰素是免疫细胞传递活化信号的一种细胞因子。'},
    mhc:{name:'抗原呈递加速',effect:'缩短主动技能与自动武器冷却。每清除 12 个敌人，额外掉落一颗金色记忆抗原。',science:'抗原呈递细胞将抗原肽展示给 T 细胞，帮助启动特异性免疫应答。'}
  };
  var supers = {
    mac:{name:'攻膜复合物 MAC',needs:['igg','c3'],effect:'锁定高生命目标破膜'},
    storm:{name:'细胞因子风暴',needs:['acid','ros'],effect:'积满四格释放范围冲击'},
    synapse:{name:'免疫突触猎杀阵',needs:['actin','ctl'],effect:'优先狙击供能菌与感染细胞'},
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
    nk:{name:'NK 细胞',trait:'自动光束，专攻感染',hp:85,speed:112,mode:'laser',cost:250},
    dc:{name:'树突状细胞',trait:'触手采集，召唤军团',hp:75,speed:92,mode:'summon',cost:350}
  };
  var maps={
    skin:{name:'皮肤毛细血管破口',short:'皮肤',info:'金色纤维蛋白网会减缓大型敌人与玩家。',unlock:'初始开放'},
    lung:{name:'肺泡黏液前线',short:'肺泡',info:'周期性呼吸推动单位，底部纤毛将单位向上推。',unlock:'完成第 3 关开放肺泡战场'},
    gut:{name:'肠道黏膜丛林',short:'肠道',info:'双歧杆菌会撞击敌人并掉落回血球，小心误吞。',unlock:'完成第 5 关开放无尽选图'},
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
  Object.assign(memorySkills,{strepto:'ros',salmonella:'actin',meningo:'igg',clostrid:'acid',cmv:'ctl',acineto:'c3',boss_cdiff:'ros',boss_crypto:'igg',boss_biofilm:'ctl'});
  var bossKinds=['boss','boss_cdiff','boss_crypto','boss_biofilm'];
  function infected(k){return k==='latent'||k==='cmv';}
  function capsule(k){return k==='pneumo'||k==='meningo';}
  function cargoSlots(k){return k==='tb'||k==='clostrid'?2:1;}
  var actives={
    dash:{name:'伪足猛扑',hero:'macrophage',cd:7.5,effect:'向前突进并短暂免伤，沿路吞入最多两只，推进消化 40%。'},
    net:{name:'胞外诱捕网',hero:'neutrophil',cd:0,effect:'蓄满后在当前位置张开 120 半径网域，定身约 4.5 秒并造成 5 段共 60 点绞杀，期间停止耗血且暂停蓄能。高阶防线与无尽 4 分钟后首领约 2.2 秒脱困。'},
    salvo:{name:'穿孔素过载',hero:'nk',cd:10,effect:'连续射出六道穿透光束，末段引发范围爆裂。'},
    rally:{name:'趋化集结令',hero:'dc',cd:11,effect:'召回军团守卫身边光环，四秒内攻速大幅提升并牵引全场抗原。'},
    mist:{name:'高压酸雾排空',cd:12,cdStep:1.5,power:55,gain:20,effect:'排空消化舱并向前喷射酸雾，每排空一格额外增伤并掉落抗原；扇形破荚膜、腐蚀并减速 40%。',science:'游戏将溶酶体的酸性降解改编为定向酸雾。'},
    pulse:{name:'活性氧聚爆',cd:13,cdStep:2,power:60,gain:30,effect:'击退近敌、蒸发黏液；脑图手动引爆消耗 8% 屏障。',science:'游戏将局部活性氧反应放大为战术冲击环。'},
    veil:{name:'白介素护膜',cd:17,cdStep:2,power:30,gain:15,effect:'护盾持续 4.5 秒，立即回血 15 并解除减速。',science:'游戏将细胞因子信号改编为保护膜。'}
  };
  ['mist','pulse','veil'].forEach(function(k){upgrades[k]=actives[k];});
  var entries={
    tb:['结核分枝杆菌','蜡质壳 · 慢消化','#e63946',36,12,15,'占两格，基础消化 6 秒。未酸化时可能休眠后被吐出一次；酸化可将耗时降到 2 秒。'],
    pylori:['幽门螺杆菌','氨云 · 范围庇护','#cc90ff',24,11,24,'紫色云圈保护圈内单位免受酸蚀与 ROS。近身吞噬或用单体武器清除。'],
    ecoli:['大肠杆菌','接合 · 耐药精英','#95dafa',24,11,28,'绿色接合管持续 2.5 秒会强化目标。打断连线可以阻止这轮强化。'],
    candida:['白色念珠菌','孢子 · 菌丝变形','#f9c4df',28,9,20,'孢子 8 秒后伸长为菌丝体，贴身穿刺。尽早吞噬，或交给 CTL、NETs 和 NK。'],
    strepto:['化脓性链球菌','珠链 · 断尾','#ff947c',10,10,24,'移动中的橙色珠链会在被击碎时脱下一颗尾珠，整条吞入能一次清除。'],
    salmonella:['沙门氏菌','双游 · 突袭','#eeb86b',16,10,43,'常有第二只紧跟在旁。观察短鞭毛转向，横移避开两次交错冲刺。'],
    meningo:['脑膜炎奈瑟菌','荚膜 · 微雾','#acb8ff',30,13,23,'用 IgG 或酸雾拆掉双球外的荚膜。击碎后绕开暂时留下的蓝雾。'],
    clostrid:['产气荚膜梭菌','双槽 · 气浪','#bc95ba',34,13,18,'吞入时预留两格消化舱。武器击碎它会将附近单位推开。'],
    cmv:['巨细胞感染母体','宿主细胞 · 双环裂解','#a5a0ff',48,20,11,'双环倒计时结束后散出两圈颗粒。用 NK 或 CTL 优先处理。'],
    acineto:['鲍曼不动杆菌','盾卫 · 天生耐药','#a6c9d7',34,12,14,'钢蓝盾卫出现时有短时护甲，外围紫环持续减伤。穿透或吞噬能绕过护甲。'],
    boss_cdiff:['艰难梭菌 · 芽孢巨兽','首领 · 芽孢再生','#d5bb79',520,31,22,'绕开琥珀色酸滩，准备连续两次侧移。休眠期在八秒内拆掉三颗子核，巨兽会陷入虚弱。'],
    boss_crypto:['新型隐球菌 · 巨荚膜母体','首领 · 潮汐镜像','#d3a4ee',520,32,18,'击穿荚膜，沿着缺口穿过潮汐弹环。末阶段认准发出金光的真身。'],
    boss_biofilm:['超级铜绿 · 生物被膜母巢','首领 · 菌膜共鸣','#75dfbd',520,33,20,'绿色菌膜加速敌军。横移避开四面交叉的援军，切断共鸣线以削弱母巢护甲。'],
    phage:['T4 噬菌体','友军 · 贴附裂解','#91ffda',1,10,22,'触碰即可引导它锁定高血量敌人。游戏把 T4 的宿主范围扩展为彩蛋打击效果。'],
    bifido:['双歧杆菌','益生菌 · 回血','#bbef97',1,9,34,'留它在肠道巡游，它会协助清除敌人。误吞将占用消化舱 3 秒。']
  };
  Object.keys(entries).forEach(function(k){var a=entries[k];species[k]={name:a[0],tag:a[1],color:a[2],hp:a[3],r:a[4],speed:a[5],info:a[6]};});
  var atlasInfo={
    staph:['Staphylococcus aureus','B','抱团出镜','金色一串看着好吃，空槽不够就该松口。'],
    pneumo:['Streptococcus pneumoniae','A','荚膜滑手','它的多糖外衣很滑，调理抗体才是你的防滑手套。'],
    rod:['Pseudomonas aeruginosa','A','鞭毛飙车','旗杆一甩就转弯。穿过它的黏液，追尾的多半是你。'],
    latent:['Virus-infected host cell','A','倒计时警报','裂解环跑完一圈，现场就从一个靶子变成八个。'],
    boss:['Methicillin-resistant S. aureus','S','首领护盾','紫环加成是这局菌王的招牌，清掉小怪再追核心。'],
    tb:['Mycobacterium tuberculosis','S','消化钉子户','一位客人占两张桌，酸化以后才能加快翻台。'],
    pylori:['Helicobacter pylori','A','氨云保护伞','一团紫云撑起小区保护伞，先拆伞心。'],
    ecoli:['Escherichia coli','A','质粒交换生','绿线不是友谊线，读条完毕，邻居就穿上了护甲。'],
    candida:['Candida albicans','A','八秒变身','刚才还是一颗孢子，转眼已经长出了穿刺长矛。'],
    strepto:['Streptococcus pyogenes','B','珠链断尾','击碎前排，留意背后脱落的短链。'],
    salmonella:['Salmonella enterica','B','成对突袭','躲过第一只，再看第二只从哪边来。'],
    meningo:['Neisseria meningitidis','A','双球微雾','蓝色微雾散去后再回头拾取抗原。'],
    clostrid:['Clostridium perfringens','A','气浪鼓手','预留两格，或者借一阵气浪挪开菌群。'],
    cmv:['CMV-infected host cell','S','双层倒计时','盯住猫头鹰眼，在两个光环合拢前动手。'],
    acineto:['Acinetobacter baumannii','A','天生盾卫','紫环后面，往往还藏着更脆弱的靶子。'],
    boss_cdiff:['Clostridioides difficile','S','三核倒计时','八秒之内打碎三颗琥珀核，迎接破壳窗口。'],
    boss_crypto:['Cryptococcus neoformans','S','潮汐镜像','锁定闪金核，别让半透明的影子带走火力。'],
    boss_biofilm:['Pseudomonas aeruginosa','S','共鸣网络','追着青色连线找护卫，拆光它们再打母巢。'],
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
  upgrades.turret={name:'B 细胞抗体炮台',effect:'部署自动发射抗体的友军，升级增加召唤数量。',science:'B 细胞可分化为分泌抗体的浆细胞。'};
  var thresholds=[8,12,16,18,25,34,45,58,73,92,108,136,172,194];
  function nextXP(level){return level<=thresholds.length?thresholds[level-1]:194+(level-14)*45+7*Math.pow(level-14,2);}
  function antigenValue(e,digested){
    if(bossKinds.indexOf(e.kind)>=0)return 9;
    if(e.cloned)return .5;
    if(['tb','pylori','ecoli','candida','latent','cmv','clostrid','meningo'].indexOf(e.kind)>=0||e.resistant)return digested?3:2.5;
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
    if(pair)return [[pair[0],level+pair[2],'档'],[pair[1],level+pair[3],'档']];
    if(k==='actin')return [['移速',Math.min(8,speedTier(h.speed)+level),'档'],[h.mode==='cargo'?'吞噬':'射程',Math.min(5,1+level),'档']];
    if(k==='acid')return h.mode==='nets'?[['每',4,'次触杀'],['酸伤',level,'档']]:
      [['容量',5+level*2,'槽'],['消化',Math.min(5,1+level),'档']];
    if(k==='c3')return [['',2,'颗追踪球'],['威力',level,'档']];
    if(k==='ifn')return [['火力',5*level,'%'],['易伤',vulnerability(level),'%']];
    if(k==='mhc')return [['冷却缩短',8*level,'%'],['记忆抗原',1,'颗/12次']];
    if(k==='turret')return [['',2+level,'座哨卫'],['威力',level,'档']];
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
      if(k==='turret'&&!i)return '哨卫 '+old+'▸'+m[1]+'座';
      return (m[0]&&m[0]!=='容量'?m[0]+' ':'')+old+m[2]+'▸'+m[1]+m[2];
    }).join(' · ');
  }
  var releaseNote={
    version:'1.0.6',
    title:'V1.0.6 版本更新公告',
    items:[
      ['新增 Boss 掉落物与「首领遗物」装备','击败 MRSA 菌王、芽孢巨兽、巨荚膜母体或生物被膜母巢时，将在原地掉落对应首领遗物晶核。靠近拾取即可穿戴在免疫细胞身上，细胞外观实时展示专属配饰（紫金质粒皇冠、琥珀芽孢甲壳、棱光多糖晶冠、青脉共鸣菌丝）。'],
      ['双槽装备、共鸣升阶与满槽回收','局内最多同时装备 2 件首领遗物，提供周期护膜反震、抗减速与危急复苏、弹幕拦截与穿透金刺、移速拾取与群体虹吸回血。拾取同款自动共鸣升阶（最高 Lv.3），满级再次拾取触发过载回血、大额经验与 +15 ATP；满槽遇新遗物可自由替换或分解回收。'],
      ['观测站「首领遗物匣」与关底自动回收','已拾取或关底自动回收的遗物会永久收录至首页「首领遗物匣」，出战前可预装 1 件开局穿戴；战斗 HUD、暂停构筑页与巡逻战报同步支持遗物展示，并完全兼容历史存档与断点。']
    ]
  };
  window.DisplayTier={speedTier:speedTier,reachTier:reachTier,digestTier:digestTier,tierDesc:tierDesc,upgradeDelta:upgradeDelta};
  var bossRelicMap={boss:'plasmid_crown',boss_cdiff:'spore_carapace',boss_crypto:'capsule_prism',boss_biofilm:'biofilm_tendrils'};
  var relicSlotCap=2,relicMaxLevel=3;
  var relics=Object.assign(Object.create(null),{
    plasmid_crown:{
      name:'紫金质粒皇冠',short:'质粒冠',glyph:'冠',color:'#d8a6ff',accent:'#ffd875',bossKind:'boss',
      tag:'周期护膜 · 受击反震',unlockHint:'击败第 5 关或无尽深渊中的 MRSA 耐药菌王解锁',
      science:'夺取耐药菌王的耐药质粒，将其改写为细胞膜外抗压屏障。',
      levels:[
        {cooldown:9,reduction:.45,damage:24,desc:'每 9 秒生成护膜，抵挡单次伤害的 45%（至少抵挡 4 点）。破膜时反震 72px，造成 24 伤害并击退小怪。'},
        {cooldown:7.5,reduction:.55,damage:36,desc:'每 7.5 秒生成护膜，抵挡单次伤害的 55%（至少抵挡 4 点）。破膜时反震 72px，造成 36 伤害并击退小怪。'},
        {cooldown:6,reduction:.65,damage:50,desc:'每 6 秒生成护膜，抵挡单次伤害的 65%（至少抵挡 4 点）。破膜时反震 72px，造成 50 伤害并击退小怪。'}
      ]
    },
    spore_carapace:{
      name:'琥珀芽孢甲壳',short:'芽孢甲',glyph:'壳',color:'#f2c976',accent:'#fff3ba',bossKind:'boss_cdiff',
      tag:'抗减速 · 危急复苏',unlockHint:'击败第 6 关或无尽深渊中的芽孢巨兽解锁',
      science:'仿生芽孢抗逆外壳，将剧毒休眠机制转化为免疫细胞应急再生。',
      levels:[
        {cooldown:28,resist:.5,heal:.22,damage:35,desc:'减免 50% 地面减速，毒滩伤害减半。生命降至 35% 时回复最大生命的 22%，释放 90px、35 伤害的冲击波。冷却 28 秒。'},
        {cooldown:24,resist:.7,heal:.28,damage:50,desc:'减免 70% 地面减速，毒滩伤害减半。生命降至 35% 时回复最大生命的 28%，释放 90px、50 伤害的冲击波。冷却 24 秒。'},
        {cooldown:20,resist:1,heal:.35,damage:68,desc:'免疫地面减速，毒滩伤害减半。生命降至 35% 时回复最大生命的 35%，释放 90px、68 伤害的冲击波。冷却 20 秒。'}
      ]
    },
    capsule_prism:{
      name:'棱光多糖晶冠',short:'棱光冠',glyph:'棱',color:'#b8f3ff',accent:'#ffe39a',bossKind:'boss_crypto',
      tag:'拦截弹幕 · 金核反击',unlockHint:'击败第 7 关或无尽深渊中的巨荚膜母体解锁',
      science:'驯化隐球菌多糖荚膜与折射特性，偏折来袭弹幕并反击穿透光刺。',
      levels:[
        {cooldown:3.5,count:2,damage:16,desc:'每 3.5 秒可拦截 46px 内的弹幕，或蓄满后攻击近敌。发射 2 道金刺，每道造成 16 穿透伤害并破荚膜。'},
        {cooldown:2.8,count:3,damage:22,desc:'每 2.8 秒可拦截 46px 内的弹幕，或蓄满后攻击近敌。发射 3 道金刺，每道造成 22 穿透伤害并破荚膜。'},
        {cooldown:2.2,count:4,damage:28,desc:'每 2.2 秒可拦截 46px 内的弹幕，或蓄满后攻击近敌。发射 4 道金刺，每道造成 28 穿透伤害并破荚膜。'}
      ]
    },
    biofilm_tendrils:{
      name:'青脉共鸣菌丝',short:'共鸣丝',glyph:'丝',color:'#79efb8',accent:'#d6ffea',bossKind:'boss_biofilm',
      tag:'移速拾取 · 群体虹吸',unlockHint:'击败第 8 关或无尽深渊中的生物被膜母巢解锁',
      science:'反向接管生物被膜的群体感应网络，抽取周围病原体活力滋养自身。',
      levels:[
        {cooldown:1.8,count:2,speed:.08,magnet:.18,damage:10,heal:.8,desc:'移速 +8%，拾取范围 +18%。每 1.8 秒虹吸 115px 内最多 2 敌，每条连线造成 10 伤害并减速，回复 0.8 生命。'},
        {cooldown:1.4,count:3,speed:.12,magnet:.26,damage:15,heal:1.1,desc:'移速 +12%，拾取范围 +26%。每 1.4 秒虹吸 115px 内最多 3 敌，每条连线造成 15 伤害并减速，回复 1.1 生命。'},
        {cooldown:1.1,count:4,speed:.16,magnet:.35,damage:21,heal:1.5,desc:'移速 +16%，拾取范围 +35%。每 1.1 秒虹吸 115px 内最多 4 敌，每条连线造成 21 伤害并减速，回复 1.5 生命。'}
      ]
    }
  });
  window.ImmuneData = {relics:relics,bossRelicMap:bossRelicMap,relicSlotCap:relicSlotCap,relicMaxLevel:relicMaxLevel,releaseNote:releaseNote,bossKinds:bossKinds,capsule:capsule,cargoSlots:cargoSlots,infected:infected,vulnerability:vulnerability,cooldownScale:cooldownScale,actives:actives,stampHints:stampHints,nextXP:nextXP,antigenValue:antigenValue,heroes:heroes,maps:maps,events:events,achievements:achievements,memorySkills:memorySkills,species:species,upgrades:upgrades,supers:supers,tips:tips,clock:clock};
}());

;
(function(){
  'use strict';
  var tau=Math.PI*2, hues={macrophage:'#69efd4',neutrophil:'#f0ead0',nk:'#bbacff',dc:'#ffcba3'};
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
  var organKinds=['strepto','salmonella','meningo','clostrid','cmv','acineto','boss_cdiff','boss_crypto','boss_biofilm'];
  function organSpecimen(c,k){
    var i,a,x,y;
    if(k==='strepto'){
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
    var tint={skin:'rgba(204,85,82,.19)',lung:'rgba(117,208,237,.18)',gut:'rgba(183,105,64,.24)',brain:'rgba(89,71,220,.25)'};
    var fade=c.createLinearGradient(0,0,w,h);fade.addColorStop(0,tint[g.map]);fade.addColorStop(.5,'rgba(28,40,63,.04)');fade.addColorStop(1,tint[g.map]);c.fillStyle=fade;c.fillRect(0,0,w,h);
    if(g.map==='skin'){
      for(var j=0;j<6;j++){c.save();c.translate((42+j*97+t*(1+j%2))%(w+76)-38,(.12+j*.155)*h);c.rotate(-.42+j);c.scale(1,.62);
        var disk=c.createRadialGradient(-3,-2,1,0,0,20);disk.addColorStop(0,'rgba(108,48,72,.07)');disk.addColorStop(.68,'rgba(249,118,123,.18)');disk.addColorStop(1,'rgba(230,92,109,0)');dot(c,0,0,20,disk);c.restore();}
      g.fibrinNets.forEach(function(s){for(var j=-1;j<=1;j++)line(c,s.x,s.y+j*3,s.xx,s.yy-j*3,'rgba(255,207,110,.65)',1);});
    }else if(g.map==='lung'){
      for(var i=0;i<13;i++){var r=(4+i%4*3)*(1+.13*Math.sin(t*1.8+i));c.beginPath();c.arc((i*71)%w,(i*97)%h,r,0,tau);c.strokeStyle='rgba(155,232,255,.29)';c.lineWidth=1;c.stroke();}
      for(i=0;i<34;i++){var x=i*11;line(c,x,h,x+Math.sin(t*3+i*.42)*8,h-15-8*Math.cos(i),'#739ca9',1.5);}
      if(g.windUntil>t)for(i=0;i<6;i++){var xx=((t*g.windDir*55+i*83)%450+450)%450-45;line(c,xx,h*(i+.6)/6,xx-35*g.windDir,h*(i+.6)/6+3,'rgba(178,235,255,.45)',1.4);}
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
  function extras(c,g,h){
    g.phages.forEach(function(f){c.save();c.translate(f.x,f.y);special(c,'phage',11,g.time);c.restore();});
    g.bifidos.forEach(function(b){c.save();c.translate(b.x,b.y);special(c,'bifido',10,g.time);c.restore();});
    g.hearts.forEach(function(v){gel(c,v.x,v.y,5,'#f1ffd6','#69c677');});
    g.army.forEach(function(f){if(g.heroId==='dc'&&Math.hypot(f.x-g.p.x,f.y-g.p.y)<120)line(c,g.p.x,g.p.y,f.x,f.y,'rgba(255,210,143,.36)',.8);hero(c,f.kind==='ctl'?'nk':'macrophage',f.x,f.y,5,g.time);});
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
      c.save();c.translate(e.x,e.y);c.rotate(t*(intact?.65:1.1));
      for(var plate=0;plate<3;plate++){
        var turn=plate*TAU/3;
        ring(c,0,0,orbit,intact?'#8b602e':'#89e8ce',intact?4:2,turn,turn+(intact?1.1:.28));
        ring(c,0,0,orbit+1.2,intact?'#f0bf72':'#c9ffeb',1,turn,turn+.26);
      }
      c.restore();
    }
    Art.status(c,e);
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
    if(profile&&D.relics[profile.equippedRelic])Art.relicWearables(c,x,y,r,t,[{id:profile.equippedRelic,level:1}]);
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
  function upgradeIcon(cv,k){
    cv.width=cv.height=80;var c=cv.getContext('2d');c.scale(2,2);var x=20,y=20;
    if(k==='mist'||k==='pulse'||k==='veil'){
      if(k==='mist'){for(var m=0;m<5;m++)line(c,8,28,22+m*2,6+m*2,'#bff394',1.7);}
      if(k==='pulse'){ring(c,x,y,12,'#ffb57d',1.5);ring(c,x,y,8,'#ffda82',2);dot(c,x,y,4,'#fff1bb');}
      if(k==='veil'){c.beginPath();c.moveTo(20,7);c.lineTo(31,12);c.quadraticCurveTo(30,26,20,33);c.quadraticCurveTo(10,26,9,12);c.closePath();stroke(c,'#91ecf1',2);line(c,15,20,25,20,'#dcfff2',2);line(c,20,15,20,25,'#dcfff2',2);}return;
    }
    if(k==='turret'){Art.hero(c,'dc',20,20,9,1);return;}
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
    (g.relicDrops||[]).forEach(function(drop){point(drop,'#ffe082');});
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
      var phase=Math.max(0,1-(link.until-g.time)/.28),mx=(p.x+link.x)/2,my=(p.y+link.y)/2-12;
      c.save();c.globalAlpha=1-phase;
      c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(mx,my,link.x,link.y);
      stroke(c,'rgba(85,235,176,.38)',4);stroke(c,'#abffe0',1.05);
      var x=link.x+(p.x-link.x)*phase,y=link.y+(p.y-link.y)*phase-24*phase*(1-phase);
      dot(c,x,y,2.6,'#daffeb');c.restore();
    });
    g.enemies.forEach(function(e){
      if(e.kind==='pylori'&&!e.dead)dot(c,e.x,e.y,38,'rgba(186,107,224,.13)');
      if(e.chargeLeft>0){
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
    g.allies.forEach(function(f){friendly(c,f);});if(g.levels.ctl&&g.hero.mode!=='summon')ctl(c,g.ctl);
    g.shots.forEach(function(v){
      if(v.kind==='matrix'){line(c,v.x,v.y,v.x-9*Math.cos(v.a),v.y-9*Math.sin(v.a),'#b0e7d3',1.5);
        antibody(c,v.x,v.y,5.5,v.a,'#fff0ad');}
      else if(v.kind==='sporebolt'){dot(c,v.x,v.y,3.2,v.from==='boss_biofilm'?'#80e6bb':'#eed6fb');ring(c,v.x,v.y,4.4,'#efd8ad',.75);}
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
      if(!full){var edible=g.enemies.find(function(e){return !e.dead&&!e.bossSerial&&!e.mirrorFor&&!Q.armoredCaptain(e)&&e.kind!=='virus'&&!D.infected(e.kind)&&!e.hypha&&(!D.capsule(e.kind)||e.mark)&&g.capacity-Q.occupancy(p)>=D.cargoSlots(e.kind)&&Math.hypot(p.x-e.x,p.y-e.y)<g.radius+e.r+6;});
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
    Art.relicWearables(c,p.x,p.y,g.radius,g.time,g.relics,g.relicState);
    if(g.hero.mode==='summon'){
      var close=g.orbs.filter(function(o){return Math.hypot(o.x-p.x,o.y-p.y)<150;}).slice(0,4);
      close.forEach(function(o,i){c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo((p.x+o.x)/2+9*Math.sin(g.time+i),(p.y+o.y)/2-8,o.x,o.y);stroke(c,'rgba(255,206,165,.61)',1.2);});
    }c.restore();
    Art.beams(c,g);
    g.effects.forEach(function(v){
      var q=Math.min(1,v.age/v.duration);c.save();c.globalAlpha=(1-q)*.87;
      if(v.kind==='spark')dot(c,v.x+v.dx*(2*q-q*q),v.y+v.dy*(2*q-q*q),2.3*(1-q)+.2,v.color);
      else if(v.kind==='hole'){dot(c,v.x,v.y,v.r*(.35+.65*q),'#061611');ring(c,v.x,v.y,v.r*(.35+.65*q),v.color,2.7);}
      else ring(c,v.x,v.y,Math.max(.2,v.r*q),v.color,2.5-q);c.restore();
    });
    if(g.time-g.pickupAt<.12)ring(c,p.x,p.y,g.radius*(1+(g.time-g.pickupAt)*3),'#ffedaa',1.2);
    if(g.rallyUntil>g.time){c.save();c.setLineDash([6,5]);ring(c,p.x,p.y,95,'#ebc06c',1.3);c.restore();}
    if(g.shieldHP>0&&g.shieldUntil>g.time){ring(c,p.x,p.y,g.radius+5,'#a9fbdc',2);ring(c,p.x,p.y,g.radius+8,'rgba(159,225,255,.48)',1);}
    floaters(c,g);c.restore();if(!ending)edgePointers(c,g,h);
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
    label('存活时长',64,386,22,'#b4e7df');label('清除菌落总数',396,386,22,'#b4e7df');
    label(D.clock(record.time),61,455,60,'#f5fff4',true);label(String(record.kills),393,455,60,'#f5fff4',true);
    label(meta?'免疫人格':'巡逻称号',46,542,24,navy,true);
    c.save();c.translate(375,609);c.rotate(-.027);
    box(-326,-43,652,86,16,'#dfd7ef');drawRoundRect(c,-326,-43,652,86,16);stroke(c,purple,3);
    c.setLineDash([8,5]);drawRoundRect(c,-318,-35,636,70,11);stroke(c,'#8073a8',1.7);c.setLineDash([]);
    c.textAlign='center';label(meta?meta.persona:rank.title,0,15,40,purple,true,593);c.restore();
    label(meta?'本局超武':'巡逻进度',46,710,23,navy,true);
    label(map.short+'巡逻 · '+hero.name+(meta?' · +'+meta.atp+' ATP':''),225,710,20,navy,false,475);
    var badges=meta?meta.supers.filter(function(k){return D.supers[k];}).map(function(k){return D.supers[k].name;}):
      ['等级 Lv.'+record.level,'纪元 '+record.epoch];
    (badges.length?badges:['本局未解锁']).forEach(function(s,j){
      var width=Math.min(301,Math.floor((669-13*(badges.length-1))/(badges.length||1))),x=46+j*(width+13);box(x,729,width,48,22,badges.length?'#ffdf8f':'#dce5dc');
      label(badges.length?'✦':'○',x+15,762,24,navy,true);label(s,x+43,760,21,navy,true,width-52);
    });
    label('本局进化配装',45,810,21,navy,true);
    for(var slot=0;slot<6;slot++){var xx=49+slot*66;box(xx,825,54,52,10,'#d8e6dd');var skill=record.skills[slot];if(skill&&D.upgrades[skill.key]){
      var iconCanvas=surface(80);upgradeIcon(iconCanvas,skill.key);c.drawImage(iconCanvas,xx+8,826,38,38);label('Lv.'+skill.level,xx+11,873,14,navy,true);}}
    var k=meta&&meta.specimen;
    if(k&&D.species[k]){enemy(c,{kind:k,r:18,x:480,y:850,angle:-.35},1);label(D.species[k].danger+' · '+D.species[k].name,509,856,16,navy,true,185);}
    var stamps=meta?meta.stamps:[];
    if(stamps.length){
      var space=560/stamps.length,r=Math.min(23,space*.45);
      label('检验印章',47,911,17,navy,true);
      stamps.forEach(function(k,j){fc.stamp(c,k,152+j*Math.min(space,55),903,r,true);});
    }
    var tipY=stamps.length?934:891;
    box(40,tipY,670,58,13,'#d7ebe6');paragraph(meta?meta.tip:map.info,54,tipY+23,639,16);
    line(c,42,1003,705,1003,'#839a9a',1.2);
    label(fc.warning,45,1027,18,navy,true,660);paragraph(fc.statement,45,1053,658,15);
    return cv.toDataURL('image/png');
  }
  window.ImmuneRender={cell:cell,enemy:enemy,antibody:antibody,ground:ground,cover:cover,frame:frame,outro:outro,report:report,icon:icon,slots:slots,upgradeIcon:upgradeIcon};
}());

;
(function () {
  'use strict';
  // Sixteenth-note scores from the seven-scene soundtrack. Zero is a rest.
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
      var now=ctx.currentTime,score=TRACKS[track];
      if(next<now-.02)next=now+.015;
      while(next<now+.12){
        rate+=(targetRate-rate)*.23;
        var duration=15/(score.bpm*rate);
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
          old.gain.setTargetAtTime(.0001,ctx.currentTime,.025);
          setTimeout(function(){old.disconnect();},180);
        }
      }
      if(enabled&&!hidden&&track){
        layer=ctx.createGain();layer.gain.value=.0001;
        layer.gain.setTargetAtTime(1,ctx.currentTime,.035);layer.connect(filter);
        next=ctx.currentTime+.02;timer=setInterval(pump,40);pump();
      }
    }
    function scene(state,g){
      var field=g&&!g.settled;
      var boss=field&&g.boss&&!g.boss.dead&&!g.boss.elite;
      var id=!field||state==='home'?'home':boss?'boss':g.mode==='endless'?'endless':g.map;
      if(!TRACKS[id])id='skin';
      var hot=field&&(g.hot||g.map==='brain'&&g.barrier<40);
      targetRate=hot?1.12:1;
      var f=id==='home'?(state==='home'?18000:2500):state==='playing'?18000:620;
      if(f!==cutoff){cutoff=f;filter.frequency.setTargetAtTime(f,ctx.currentTime,.08);}
      phase=boss?g.boss.phase:0;epoch=field?g.epoch||0:0;
      if(id!==track){track=id;step=0;rate=1;restart();}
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

  // Hierarchical Body Regions (Image 3: Click region -> zoom into detailed sub-organs!)
  var regions = {
    chest: {
      id: 'chest',
      name: '胸腔防区',
      short: '胸部',
      x: 390,
      y: 185,
      r: 72,
      color: '#73d2de',
      organs: ['lung', 'trachea', 'heart'],
      desc: '包含肺泡气道、气管纤毛带与心脏心肌，呼吸与循环的核心枢纽。'
    },
    abdomen: {
      id: 'abdomen',
      name: '腹腔与造血防区',
      short: '腹部',
      x: 390,
      y: 332,
      r: 78,
      color: '#95d5b2',
      organs: ['stomach', 'liver', 'gut', 'kidney', 'marrow'],
      desc: '包含胃部酸蚀防线、肝窦细胞阵、肾小管、肠道绒毛与骨髓免疫兵工厂。'
    },
    periphery: {
      id: 'periphery',
      name: '体表、肌肉与循环干道',
      short: '体表与四肢',
      x: 215,
      y: 268,
      r: 68,
      color: '#ff9b71',
      organs: ['skin', 'muscle', 'vessel'],
      desc: '包含表皮真皮防线、骨骼肌纤维束与主干动脉/淋巴通道，外伤首当其冲。'
    }
  };

  // Detailed Organs (full-body coords x,y + zoomed region coords zx,zy on 780x560 canvas)
  var organs = {
    marrow: {
      id: 'marrow', region: 'abdomen',
      name: '骨髓与胸腺兵工厂', short: '骨髓枢纽',
      role: '双产线基地 · 招募与扩容',
      x: 390, y: 312, zx: 390, zy: 445,
      color: '#ffd166', hq: true, terrain: 'vessel',
      baseCap: 6, maxCap: 10,
      cellName: '造血干细胞群',
      buff: '双产线免疫兵工厂：消耗经验点招募/升阶免疫细胞，也可扩容各器官驻防上限。',
      debuff: '不直接刷新外伤，但其他器官失控扩散时会威胁全身免疫。',
      neighbors: ['heart', 'liver', 'gut', 'vessel', 'muscle']
    },
    skin: {
      id: 'skin', region: 'periphery',
      name: '皮肤表皮与真皮层', short: '皮肤表皮',
      role: '外伤前线 · 细胞障碍阵 / 外流破口',
      x: 192, y: 245, zx: 210, zy: 230,
      color: '#ff9b71', terrain: 'skin',
      baseCap: 4, maxCap: 8,
      cellName: '真皮与表皮细胞',
      buff: '正面：交错排布的皮肤细胞留有宽敞机动空隙，金色纤维网减速大型病菌；创口修复分 25%/50%/75% 三档衰减外流。',
      debuff: '负面：外伤血液向表皮外流（仅拉动友军不拉病原体）；作为障碍的皮肤细胞被感染爆裂后会消失！',
      neighbors: ['muscle', 'vessel']
    },
    muscle: {
      id: 'muscle', region: 'periphery',
      name: '骨骼肌纤维区', short: '骨骼肌',
      role: '梭形肌细胞障碍 · 绕行卡位',
      x: 568, y: 392, zx: 560, zy: 335,
      color: '#e86f7c', terrain: 'muscle',
      baseCap: 4, maxCap: 8,
      cellName: '横纹肌纤维细胞',
      buff: '正面：斜排梭形肌细胞可卡住冲刺菌与首领，掩护浆细胞超远程输出。',
      debuff: '负面：肌细胞密集阻挡通行，且被感染爆裂后掩体会瓦解并爆出病菌。',
      neighbors: ['skin', 'vessel', 'gut']
    },
    vessel: {
      id: 'vessel', region: 'periphery',
      name: '主动脉与淋巴干道', short: '主动脉/淋巴',
      role: '全流体高速通道 · 跨器官传送',
      x: 246, y: 342, zx: 385, zy: 410,
      color: '#ef476f', terrain: 'vessel',
      baseCap: 5, maxCap: 9,
      cellName: '血管内皮细胞',
      buff: '正面：顺流漂浮加速（+45%）与顺流撞击增伤（+30%），连通各大器官与淋巴节点。',
      debuff: '负面：逆流阻力明显（-35%）；交战区一旦覆盖血管将加速向其他器官扩散。',
      neighbors: ['skin', 'muscle', 'heart', 'liver', 'gut']
    },
    lung: {
      id: 'lung', region: 'chest',
      name: '肺泡气道前线', short: '肺泡',
      role: '囊腔地形 · 周期呼吸潮',
      x: 336, y: 175, zx: 235, zy: 255,
      color: '#73d2de', terrain: 'lung',
      baseCap: 4, maxCap: 8,
      cellName: '肺泡上皮细胞',
      buff: '正面：贴近肺泡上皮细胞团可躲避周期呼吸气流，顺风快速清剿。',
      debuff: '负面：周期吸气/呼气风场干扰走位，肺泡细胞易被病毒侵染潜伏爆裂。',
      neighbors: ['trachea', 'heart']
    },
    trachea: {
      id: 'trachea', region: 'chest',
      name: '气管纤毛通道', short: '气管',
      role: '狭长风道 · 纤毛向上推进',
      x: 392, y: 128, zx: 405, zy: 165,
      color: '#90e0ef', terrain: 'trachea',
      baseCap: 4, maxCap: 8,
      cellName: '纤毛柱状上皮细胞',
      buff: '正面：管壁纤毛带辅助友军向上机动，血管与气管表面之间分布缓冲上皮细胞阵。',
      debuff: '负面：病原体可穿过纤毛带并感染血管与气管间的细胞缓冲带（模拟气管炎），须严防连环爆裂。',
      neighbors: ['lung', 'heart']
    },
    heart: {
      id: 'heart', region: 'chest',
      name: '心脏与心肌防线', short: '心脏心肌',
      role: '高压搏动血流 · 核心泵站',
      x: 438, y: 194, zx: 545, zy: 315,
      color: '#ff5d8f', terrain: 'heart',
      baseCap: 5, maxCap: 9,
      cellName: '心肌细胞',
      buff: '正面：强劲心跳脉冲赋予顺流爆发推进，血管增援抵达速度全场最快。',
      debuff: '负面：周期性高压血流冲击考验走位，心肌细胞受损会加剧全身循环压力。',
      neighbors: ['lung', 'trachea', 'vessel', 'liver']
    },
    stomach: {
      id: 'stomach', region: 'abdomen',
      name: '胃壁与胃酸防线', short: '胃部',
      role: '强酸腐蚀区 · 幽门螺杆菌',
      x: 332, y: 274, zx: 225, zy: 215,
      color: '#f4a261', terrain: 'stomach',
      baseCap: 4, maxCap: 8,
      cellName: '胃黏膜上皮细胞',
      buff: '正面：胃酸池持续灼烧非耐酸常规细菌（幽门螺杆菌免疫酸蚀）。',
      debuff: '负面：己方细胞长时间滞留强酸区也会略微受损，须沿胃壁黏液层穿行。',
      neighbors: ['liver', 'gut']
    },
    liver: {
      id: 'liver', region: 'abdomen',
      name: '肝脏肝窦阵列', short: '肝脏',
      role: '肝细胞纵列迷阵 · 解毒代谢',
      x: 446, y: 268, zx: 555, zy: 215,
      color: '#c97b63', terrain: 'liver',
      baseCap: 5, maxCap: 9,
      cellName: '肝实质细胞',
      buff: '正面：规则排布的肝窦通道便于远程 B/NK 细胞拉锯，肝脏代谢可缩短异常负面状态。',
      debuff: '负面：大量圆形肝细胞构成密集通道障碍，若放任病毒感染将引发连锁爆裂！',
      neighbors: ['heart', 'kidney', 'stomach', 'gut', 'vessel']
    },
    kidney: {
      id: 'kidney', region: 'abdomen', name: '肾脏与肾小管', short: '肾脏',
      role: '肾小球环阵 · 曲折滤过通路',
      x: 482, y: 327, zx: 625, zy: 343, color: '#e783a1', terrain: 'kidney',
      baseCap: 4, maxCap: 8, cellName: '肾小管上皮细胞',
      buff: '借肾小球的弧形掩体绕到敌人侧翼。',
      debuff: '肾小管附近容易形成死角，注意分裂中的癌细胞。',
      neighbors: ['liver', 'gut', 'vessel']
    },
    gut: {
      id: 'gut', region: 'abdomen',
      name: '肠道绒毛丛林', short: '肠道',
      role: '波浪绒毛 · 益生菌共生',
      x: 392, y: 378, zx: 390, zy: 325,
      color: '#95d5b2', terrain: 'gut',
      baseCap: 4, maxCap: 8,
      cellName: '肠绒毛上皮细胞',
      buff: '正面：双歧杆菌巡游撞击病菌并掉落回血球，绒毛后方适合部署浆细胞阵列。',
      debuff: '负面：波浪绒毛弯绕且含黏液减速区，肠上皮细胞易被感染并高速繁殖。',
      neighbors: ['stomach', 'liver', 'muscle', 'vessel', 'kidney']
    }
  };

  var vascularLinks = [
    ['trachea', 'lung'], ['lung', 'heart'], ['trachea', 'heart'],
    ['heart', 'vessel'], ['heart', 'liver'], ['liver', 'stomach'],
    ['liver', 'kidney'], ['kidney', 'gut'], ['liver', 'gut'], ['stomach', 'gut'], ['gut', 'marrow'],
    ['vessel', 'skin'], ['vessel', 'muscle'], ['vessel', 'gut'],
    ['skin', 'muscle'], ['muscle', 'gut'], ['marrow', 'vessel']
  ];

  // Human Body Physiological States (regular, extreme, and external substances)
  var bodyStates = {
    normal: {
      id: 'normal', name: '体征平稳', badge: '正常', tone: 'good',
      speedMult: 1, enemyReproMult: 1, aiCdMult: 1, enemyHpMult: 1,
      desc: '体温 36.8°C，免疫细胞代谢与巡逻节奏处于标准状态。'
    },
    fever: {
      id: 'fever', name: '中度发热 (38.4°C)', badge: '发热', tone: 'warm',
      speedMult: 1.15, enemyReproMult: 0.82, aiCdMult: 0.9, enemyHpMult: 1,
      desc: '体温升高抑制病原繁殖（-18%），免疫细胞移速 +15%、攻速小幅加快。'
    },
    high_fever: {
      id: 'high_fever', name: '高烧警戒 (39.8°C)', badge: '高烧', tone: 'bad',
      speedMult: 1.24, enemyReproMult: 0.72, aiCdMult: 0.85, enemyHpMult: 1, selfBurn: 1.2,
      desc: '强力抑制细菌繁殖且全员大幅提速，但过热环境会让所有免疫细胞缓慢耗损体能。'
    },
    hypothermia: {
      id: 'hypothermia', name: '体表失温 (35.2°C)', badge: '失温', tone: 'bad',
      speedMult: 0.82, enemyReproMult: 1.15, aiCdMult: 1.18, enemyHpMult: 1,
      desc: '低温导致免疫细胞移速 -18%、冷却变慢，血管舒张变缓。'
    },
    stayup: {
      id: 'stayup', name: '熬夜皮质醇偏高', badge: '熬夜', tone: 'bad',
      speedMult: 0.94, enemyReproMult: 1.28, aiCdMult: 1.22, enemyHpMult: 1.08,
      desc: '免疫应答迟钝（AI 冷却 +22%），病原体繁殖速度提升 28%。'
    },
    antibiotic: {
      id: 'antibiotic', name: '广谱抗生素生效', badge: '药物', tone: 'good',
      speedMult: 1, enemyReproMult: 0.55, aiCdMult: 1, enemyHpMult: 0.75,
      desc: '常规细菌生命 -25%、繁殖大幅受抑（耐药精英与病毒不受大幅影响）。'
    },
    adrenaline: {
      id: 'adrenaline', name: '肾上腺素飙升', badge: '兴奋', tone: 'good',
      speedMult: 1.28, enemyReproMult: 1, aiCdMult: 0.78, enemyHpMult: 1,
      desc: '心率加快、血流提速！全员移速 +28%，技能与攻击冷却缩短 22%。'
    }
  };

  // Difficulty Tiers (Low / Mid / High / Extreme)
  var difficultyTiers = {
    low: {
      id: 'low', label: '低难度', color: '#8ef0c9', rank: 1,
      enemyMult: 1.12, bCells: 1, bCellsFixed: true, spreadRate: 1.1,
      deployMode: 'auto_small', maxSquad: 3,
      desc: '少量入侵菌群。出击时仅带周边少量巨噬/中性粒细胞，区域驻防 AI 通常可自行解决（固定 1 个 B 细胞）。'
    },
    mid: {
      id: 'mid', label: '中难度', color: '#ffd166', rank: 2,
      enemyMult: 1.25, bCells: 2, bCellsFixed: true, spreadRate: 1.55,
      deployMode: 'auto_balanced', maxSquad: 5,
      desc: '中等规模感染。自动调度少量辅助细胞（B/树突）与较多战斗细胞协同迎战（固定 2 个 B 细胞）。'
    },
    high: {
      id: 'high', label: '高难度', color: '#ff6b8a', rank: 3,
      enemyMult: 1.4, bCells: 3, bCellsFixed: false, spreadRate: 2.0,
      deployMode: 'manual', maxSquad: 8,
      desc: '高危大规模爆发！出击前开放手动调兵阵容搭配（最多 8 人，基础 3 个 B 细胞，可升级上限）。'
    },
    extreme: {
      id: 'extreme', label: '超高难度', color: '#ff3b6b', rank: 4,
      enemyMult: 1.65, bCells: 4, bCellsFixed: false, spreadRate: 2.4,
      deployMode: 'manual', maxSquad: 12,
      desc: '区域健康度归零沦为感染区！开局约 1/3 细胞已被感染、多首领压境！开放 12 人调兵（基础 4 个 B 细胞，可升级上限），进驻免疫细胞全属性 +5%。'
    }
  };

  // Playable Commander Classes (Reworked per 新免疫游戏设想(2).txt + NEW Eosinophil!)
  var commanders = {
    macrophage: {
      id: 'macrophage', name: '巨噬细胞 · 指挥官', short: '巨噬指挥官',
      role: '180°前向吞噬 · 捕获抗原',
      canCaptureAntigen: true,
      attackArcDeg: 180,
      hp: 170, speed: 152, r: 19, color: '#63ebd1',
      dashName: '伪足猛扑',
      desc: '攻击范围为移动方向前方 180°。可捕获抗原，沿绿色淋巴管前往淋巴结；暗黑剧情中须小心被病原寄生！'
    },
    neutrophil: {
      id: 'neutrophil', name: '中性粒细胞 · 突击长', short: '中性粒突击长',
      role: '100°扇形猛击 · 10层储存酶',
      canCaptureAntigen: false,
      attackArcDeg: 100, maxEnzymes: 10, enzymeRegen: 0.5,
      hp: 138, speed: 184, r: 16, color: '#f1e8cb',
      dashName: 'NETs 诱捕冲刺',
      desc: '仅攻击移动前方 100° 扇形范围，拥有 10 层储存酶（每 0.5 秒恢复 1 层），爆发极快！空格/J 突进张开诱捕网。'
    },
    nk: {
      id: 'nk', name: 'NK 细胞 · 狙击手', short: 'NK 狙击手',
      role: '快速二连射 · 大招四连射',
      canCaptureAntigen: false,
      range: 255,
      hp: 126, speed: 164, r: 16, color: '#bfa8ff',
      dashName: '四连过载模式',
      desc: '普攻极速二连射（射程略缩，绝不误打未暴露的潜伏细胞）；开启大招切换四连射、加速装填并小幅增程！'
    },
    dc: {
      id: 'dc', name: '树突状细胞 · 情报官', short: '树突情报官',
      role: '大范围增益 · 二技能护卫/召援',
      canCaptureAntigen: true,
      hp: 136, speed: 156, r: 17, color: '#ffbe8d',
      dashName: '广域活体增益',
      secondSkillName: '护卫/应急召援',
      desc: '核心抗原捕获者。大招(空格/J)大幅提升大范围友军血量与攻击；二技能(Q)：身边有友军生成环绕护卫细胞，无友军则随机召唤 2 名 AI（冷却翻倍）！'
    },
    eosinophil: {
      id: 'eosinophil', name: '嗜酸性粒细胞 · 重炮手', short: '嗜酸重炮手',
      role: '无视护盾 · 大招双发160%爆破',
      canCaptureAntigen: false,
      range: 195,
      hp: 146, speed: 144, r: 18, color: '#ff8fab',
      dashName: '三发双联爆破',
      desc: '专克 Boss 与大型高甲目标！冷却较长、射程偏短但威力极强且无视护盾；大招强化下 3 次攻击：双目标齐射+60%范围爆破（直击目标共受 160% 伤害）！'
    }
  };

  // Recruitable / Deployable AI Immune Cells
  var allyUnits = {
    neutrophil: {
      id: 'neutrophil', name: '中性粒细胞', tag: '战斗 · 100°扇形 / 储存酶',
      category: 'combat', canCaptureAntigen: false,
      cost: 40, upgradeCost: 50,
      hp: 78, speed: 148, r: 13, damage: 11, range: 28, attackCd: 0.42,
      color: '#ebe4c8', visual: 'neutrophil', garrisonPower: 18,
      desc: '廉价高速先锋，带储存酶连击与残血 NETs 诱捕网。'
    },
    macrophage: {
      id: 'macrophage', name: '巨噬细胞', tag: '战斗 · 180°前向 / 捕抗原',
      category: 'combat', canCaptureAntigen: true,
      cost: 60, upgradeCost: 65,
      hp: 126, speed: 118, r: 16, damage: 14, range: 32, attackCd: 0.66,
      color: '#67ecd4', visual: 'macrophage', garrisonPower: 26,
      desc: '重装前排兼抗原搬运者；携抗原靠近绿色入口，经淋巴管前往淋巴结呈递。'
    },
    bcell: {
      id: 'bcell', name: 'B 细胞', tag: '辅助 · 接收抗原分裂浆细胞',
      category: 'support', canCaptureAntigen: false, maxClones: 2,
      cost: 55, upgradeCost: 60,
      hp: 72, speed: 116, r: 13, damage: 10, range: 520, attackCd: 0.92,
      color: '#ffd670', visual: 'bcell', garrisonPower: 22,
      desc: '淋巴结内接收抗原后分裂两次，连同母细胞最多形成 3 个浆细胞。低/中难度固定 1/2 个，高/超高难度基础可带 3/4 个（可升级上限）。'
    },
    nk: {
      id: 'nk', name: 'NK 细胞', tag: '战斗 · 快速二连射',
      category: 'combat', canCaptureAntigen: false,
      cost: 75, upgradeCost: 80,
      hp: 80, speed: 140, r: 14, damage: 12, range: 245, attackCd: 1.05,
      color: '#c2a8ff', visual: 'nk', garrisonPower: 30,
      desc: '快速二连穿孔素光束，专杀已暴露的感染细胞与高危精英（不会误打未暴露潜伏体）。'
    },
    dc: {
      id: 'dc', name: '树突状细胞', tag: '辅助 · 专职捕抗原 / 增益',
      category: 'support', canCaptureAntigen: true,
      cost: 70, upgradeCost: 80,
      hp: 86, speed: 136, r: 14, damage: 8, range: 165, attackCd: 1.15,
      color: '#ffbe8d', visual: 'dc', garrisonPower: 28,
      desc: '专职捕获抗原并沿淋巴管向 B 细胞呈递，周期为友军提供血量与攻击增益。'
    },
    eosinophil: {
      id: 'eosinophil', name: '嗜酸性粒细胞', tag: '重装功能 · 破盾爆破',
      category: 'combat', canCaptureAntigen: false,
      cost: 110, upgradeCost: 110,
      hp: 108, speed: 122, r: 15, damage: 30, range: 185, attackCd: 1.75,
      color: '#ff8fab', visual: 'eosinophil', garrisonPower: 40,
      desc: '造价昂贵的功能型重炮细胞！优先锁定生命与护盾之和最高的目标，无视护盾，对 Boss 与大型目标附带范围爆破伤害。'
    }
  };

  // Story Mode Tactical Boost Cards (3-pick in Story Chapters)
  var storyBoosts = [
    {
      id: 'rapid_present', name: 'MHC-II 高速呈递', tag: '抗体体系',
      desc: '抗原捕获范围 +45%，B 细胞接收抗原后的分裂激活时间减半。',
      effect: { antigenReach: 1.45, bcellCloneTimeMult: 0.5 }
    },
    {
      id: 'clonal_expansion', name: '长效抗体', tag: '抗体体系',
      desc: '抗体降攻/降防/抑繁殖持续时间 +50%。',
      effect: { antibodyDurationMult: 1.5 }
    },
    {
      id: 'fibrin_anchor', name: '整合素牢锚', tag: '地形抗性',
      desc: '对外伤出血外流与肺泡逆风阻力减免 55%，己方移速 +15%。',
      effect: { flowResist: 0.45, speedMult: 1.15 }
    },
    {
      id: 'lysosome_surge', name: '高能溶酶体', tag: '火力强化',
      desc: '全员伤害 +25%，巨噬消化回血 +3，中性粒酶恢复加速 25%。',
      effect: { damageMult: 1.25, digestHealBonus: 3, enzymeSpeedMult: 1.25 }
    },
    {
      id: 'cytokine_shield', name: '白介素协同护膜', tag: '团队生存',
      desc: '全体友军回复 35% 生命，最大生命 +20%，技能冷却 -22%。',
      effect: { hpMult: 1.2, healNow: 0.35, flareCdMult: 0.78 }
    },
    {
      id: 'latent_scanner', name: '干扰素潜伏雷达', tag: '反潜伏护细胞',
      desc: '对感染组织细胞伤害 +45%，范围攻击也能波及潜伏目标。',
      effect: { infectedDamageMult: 1.45 }
    }
  ];

  // Story Campaigns: Normal (harder than v0.2!) & Dark (dramatically harder + parasite macrophage + terminal finale!)
  var storyCampaigns = {
    normal: {
      id: 'normal',
      name: '常规剧情 · 病原入侵实录',
      subtitle: '强化版常规病案：完整演绎病原侵入→繁殖→抗体反击→清除的全过程（含开局动画与三选一加成）',
      diseases: [
        {
          id: 'norm_wound',
          name: '病案一：深层表皮化脓外伤',
          summary: '锐器划破皮肤表层，金葡菌与链球菌涌入真皮细胞间隙。',
          chapters: [
            {
              id: 'n1_1', index: 1, title: '1-1 · 皮肤破口与窄缝跨壁',
              organ: 'skin', eventType: 'wound', difficulty: 'mid', repairSeconds: 38, xpReward: 85,
              introText: ['尖锐异物划开表皮，红细胞随伤口向表层外流！', '金黄色葡萄球菌正涌入皮肤细胞间隙……', '免疫小队沿薄壁血管抵达窄缝，压缩身躯突入真皮！'],
              brief: '表皮裂口引发强烈外流（随 25%/50%/75% 修复进度逐步减弱，且不拉动病原体）。绕行皮肤细胞障碍，保护皮肤细胞免被感染爆裂，坚守至封口！',
              objectives: '避开外流破口 → 坚持修复(38s)并全歼病原',
              freeAllies: ['neutrophil', 'bcell', 'macrophage'],
              waves: [{ kind: 'staph', count: 10 }, { kind: 'strepto', count: 6 }, { kind: 'rod', count: 4 }],
              boss: null
            },
            {
              id: 'n1_2', index: 2, title: '1-2 · 真皮繁殖与抗体反攻',
              organ: 'skin', eventType: 'infection', difficulty: 'mid', initialLatentCells: 2, xpReward: 105,
              introText: ['创口虽已闭合，但漏网的绿脓杆菌正在真皮深处繁殖！', '数颗真皮障碍细胞已被悄悄感染进入隐蔽潜伏……', '送抗原至绿色淋巴结，激活超远程抗体！'],
              brief: '绿脓杆菌与荚膜菌在广阔真皮层展开繁殖并感染皮肤细胞。让巨噬/树突捕获抗原后迅速脱战交予 B 细胞，用浆细胞抗体抑繁殖、识破潜伏！',
              objectives: '激活浆细胞抗体 → 歼灭繁殖菌群与潜伏皮肤细胞',
              freeAllies: ['macrophage', 'bcell', 'dc', 'nk'],
              waves: [{ kind: 'staph', count: 9 }, { kind: 'rod', count: 8 }, { kind: 'pneumo', count: 6 }],
              boss: null
            }
          ]
        },
        {
          id: 'norm_liver_gut',
          name: '病案二：消化道失衡与肝窦告急',
          summary: '生冷食物引发胃酸防线波动，沙门氏菌与幽门螺杆菌顺肠侵入肝窦。',
          chapters: [
            {
              id: 'n2_1', index: 3, title: '2-1 · 胃酸防线与幽门耐酸菌',
              organ: 'stomach', eventType: 'infection', difficulty: 'mid', initialLatentCells: 2, xpReward: 115,
              introText: ['耐酸的幽门螺杆菌钻入胃黏膜保护层，试图破坏胃壁细胞！', '常规杂菌在胃酸池中受创，但耐酸菌正迅速蔓延……', '免疫部队沿胃壁血管窄缝突入！'],
              brief: '善用胃酸区消耗常规细菌，同时避开强酸灼伤自己，精准清剿耐酸的幽门螺杆菌与潜伏胃黏膜细胞。',
              objectives: '利用胃酸地形 → 肃清耐酸病原体',
              freeAllies: ['macrophage', 'bcell', 'nk', 'neutrophil'],
              waves: [{ kind: 'pylori', count: 8 }, { kind: 'salmonella', count: 7 }, { kind: 'ecoli', count: 5 }],
              boss: null
            },
            {
              id: 'n2_2', index: 4, title: '2-2 · 肝窦阵列保卫战',
              organ: 'liver', eventType: 'infection', difficulty: 'high', initialLatentCells: 3, xpReward: 145,
              introText: ['漏网病原经门静脉冲入肝脏肝窦！', '密集排布的圆形肝细胞正面临连环感染与爆裂崩塌……', '调集多路 B 细胞与嗜酸性粒细胞守住肝窦防线！'],
              brief: '肝细胞阵列一旦大面积爆裂将彻底失去掩体并爆出海量病原！请高强度运转抗原呈递，优先识破并清理潜伏肝细胞。',
              objectives: '守住肝细胞阵列 → 击败芽孢巨兽先锋',
              freeAllies: ['dc', 'bcell', 'bcell', 'eosinophil', 'nk'],
              waves: [{ kind: 'salmonella', count: 8 }, { kind: 'clostrid', count: 5 }, { kind: 'pneumo', count: 6 }],
              boss: 'boss_cdiff'
            }
          ]
        },
        {
          id: 'norm_lung',
          name: '病案三：急性肺炎与心肺保卫',
          summary: '病原突破气管纤毛直插肺泡，引发呼吸潮汐下的全面免疫反击。',
          chapters: [
            {
              id: 'n3_1', index: 5, title: '3-1 · 气管纤毛阻击',
              organ: 'trachea', eventType: 'infection', difficulty: 'mid', initialLatentCells: 3, xpReward: 130,
              introText: ['寒流让气管纤毛摆动减缓，荚膜肺炎链球菌趁虚定植！', '纤毛上皮细胞已被病毒潜伏侵染……', '借助纤毛向上推力展开立体拦截！'],
              brief: '狭长气管内病原密度极高，利用 B 细胞抗体破荚膜并揭露潜伏上皮细胞，防止感染下移肺泡。',
              objectives: '守住气管通道 → 全歼肺炎链球菌群',
              freeAllies: ['bcell', 'dc', 'nk', 'neutrophil'],
              waves: [{ kind: 'pneumo', count: 10 }, { kind: 'latent', count: 5 }, { kind: 'rod', count: 6 }],
              boss: null
            },
            {
              id: 'n3_2', index: 6, title: '3-2 · 肺泡巨荚膜总决战',
              organ: 'lung', eventType: 'infection', difficulty: 'high', initialLatentCells: 3, xpReward: 180,
              introText: ['巨荚膜母体在肺泡深处苏醒，呼吸潮汐剧烈震荡！', '嗜酸性粒细胞破盾重炮与多组分裂浆细胞准备就绪！', '全军穿过肺毛细血管窄缝，决战肺泡！'],
              brief: '常规剧情终章！在周期呼吸气流中借肺泡上皮避风，以多路抗体削弱母体双防，嗜酸性粒细胞破盾斩杀！',
              objectives: '在肺泡潮汐中击败巨荚膜母体',
              freeAllies: ['macrophage', 'bcell', 'bcell', 'eosinophil', 'dc'],
              waves: [{ kind: 'pneumo', count: 9 }, { kind: 'latent', count: 5 }, { kind: 'acineto', count: 4 }],
              boss: 'boss_crypto'
            }
          ]
        }
      ]
    },
    dark: {
      id: 'dark',
      name: '暗黑剧情 · 免疫崩解录',
      subtitle: '极高难度致命病案：支持病原寄生巨噬细胞、大规模潜伏障碍细胞爆兵与绝症无尽坚守终章！',
      diseases: [
        {
          id: 'dark_parasite',
          name: '暗黑病案一：胞内寄生与败血风暴',
          summary: '高致死胞内病原寄生巨噬细胞并随血液扩散，防线濒临崩溃。',
          chapters: [
            {
              id: 'd1_1', index: 1, title: '暗 1-1 · 溃烂表皮与巨噬寄生',
              organ: 'skin', eventType: 'wound', difficulty: 'high', darkParasite: true, initialLatentCells: 4, repairSeconds: 48, xpReward: 185,
              introText: ['【暗黑警报】剧毒耐药菌撕裂皮肤防线，猛烈出血！', '它们甚至能直接寄生在巨噬细胞体内引爆反噬……', '在极度危险的外流与潜伏爆兵中杀出一条血路！'],
              brief: '【极高难度】暗黑模式下巨噬细胞可能被病原寄生（AI 巨噬倒计时爆裂，玩家巨噬持续扣血）！顶住 48 秒猛烈外流并防止皮肤细胞全部爆毁！',
              objectives: '顶住 48s 猛烈外流 → 熬过寄生危机并全歼敌军',
              freeAllies: ['neutrophil', 'bcell', 'bcell', 'dc', 'eosinophil'],
              waves: [{ kind: 'tb', count: 6 }, { kind: 'acineto', count: 7 }, { kind: 'rod', count: 9 }, { kind: 'staph', count: 8 }],
              boss: null
            },
            {
              id: 'd1_2', index: 2, title: '暗 1-2 · 心肌高压与耐药菌王',
              organ: 'heart', eventType: 'infection', difficulty: 'high', darkParasite: true, initialLatentCells: 4, xpReward: 235,
              introText: ['【致命蔓延】被寄生的巨噬细胞将耐药菌带入了心脏泵站！', 'MRSA 菌王挟海量耐药护卫冲击心肌防线……', '一旦心脏失守，全身循环将在数分钟内崩溃！'],
              brief: '【极高难度】在高压心跳血流中迎战 MRSA 耐药菌王与大批耐药精英，全力运转多只 B 细胞抗体压制其攻防与繁殖！',
              objectives: '守住心脏心肌 → 斩杀 MRSA 耐药菌王',
              freeAllies: ['bcell', 'bcell', 'dc', 'nk', 'eosinophil'],
              waves: [{ kind: 'acineto', count: 7 }, { kind: 'pneumo', count: 8 }, { kind: 'rod', count: 8 }, { kind: 'tb', count: 5 }],
              boss: 'boss'
            }
          ]
        },
        {
          id: 'dark_terminal',
          name: '暗黑病案二：绝症 · 全身系统性免疫崩解',
          summary: '100% 致死级绝症侵袭，潜伏细胞连环爆裂，终章为无时间上限的惨烈死守。',
          chapters: [
            {
              id: 'd2_1', index: 3, title: '暗 2-1 · 肠道潜伏连环大爆裂',
              organ: 'gut', eventType: 'infection', difficulty: 'high', darkParasite: true, initialLatentCells: 6, xpReward: 245,
              introText: ['【绝症前兆】开局已有 6 颗肠上皮障碍细胞进入深度潜伏！', '若未在倒计时内以抗体识破清除，它们将接连炸毁防线并原地爆兵！', '不惜一切代价启动多路浆细胞火力网！'],
              brief: '【极高难度】6 颗初始潜伏细胞随时可能连环爆裂！高密度病原＋寄生威胁，全面考验抗原呈递与嗜酸/NK 协同。',
              objectives: '扼杀潜伏连环爆裂 → 歼灭肠道死潮',
              freeAllies: ['dc', 'bcell', 'bcell', 'nk', 'eosinophil'],
              waves: [{ kind: 'latent', count: 7 }, { kind: 'pylori', count: 7 }, { kind: 'salmonella', count: 9 }, { kind: 'clostrid', count: 5 }],
              boss: null
            },
            {
              id: 'd2_2', index: 4, title: '暗 2-2 · 绝症终战（无尽抗争）',
              organ: 'muscle', eventType: 'infection', difficulty: 'high', darkParasite: true, terminalMode: true, initialLatentCells: 6, xpReward: 320,
              introText: ['【绝症终章】病原已全面进化，骨骼肌与全身防线逼近极限。', '本关达成击破母巢目标后不会立刻结束——', '你将带领最后的免疫细胞战斗至身体彻底撑不住的最后一刻！'],
              brief: '【绝症机制】击败生物被膜母巢即达成通关奖励资格，但绝症不会停止反扑：战局将继续涌入狂潮直至指挥官倒下，记录你的最终坚守时长与歼敌数！',
              objectives: '击破母巢达成通关资格 → 死战到底（无时间上限）',
              freeAllies: ['macrophage', 'bcell', 'bcell', 'dc', 'nk', 'eosinophil'],
              waves: [{ kind: 'rod', count: 9 }, { kind: 'acineto', count: 7 }, { kind: 'latent', count: 6 }, { kind: 'tb', count: 5 }],
              boss: 'boss_biofilm'
            }
          ]
        }
      ]
    }
  };

  function flattenTrack(trackId) {
    var track = storyCampaigns[trackId];
    if (!track) return [];
    var out = [];
    track.diseases.forEach(function (d) {
      d.chapters.forEach(function (c) {
        out.push(Object.assign({}, c, { track: trackId, diseaseId: d.id, diseaseName: d.name }));
      });
    });
    return out;
  }

  var storyTracks = {
    normal: flattenTrack('normal'),
    dark: flattenTrack('dark')
  };

  var storyMissions = storyTracks.normal.map(function (c) {
    return Object.assign({}, c, { chapter: c.index });
  });

  // Free Mode Outbreak Templates (Low / Mid / High difficulty tiers!)
  var freeEvents = [
    {
      id: 'kidney_filter', organ: 'kidney', eventType: 'infection', difficulty: 'mid',
      title: '肾小球防线告急', kind: '中危感染 · 弧形掩体',
      desc: '穿过肾小管间隙，清理藏在滤过环内的菌群。', severity: 2, xp: 105,
      waves: [{ kind: 'staph', count: 8 }, { kind: 'rod', count: 5 }], boss: null
    },
    {
      id: 'kidney_cancer', organ: 'kidney', eventType: 'cancer', difficulty: 'high',
      title: '肾脏异常增殖', kind: '癌细胞 · 接触转化',
      desc: '血管两岸各有一处病灶。紫色癌细胞每 4 秒分裂，接触正常细胞 2 秒即可转化，优先清除数字较大的母体。',
      severity: 3, xp: 185, waves: [], boss: null
    },
    {
      id: 'gut_parasite', organ: 'gut', eventType: 'parasite', difficulty: 'high',
      title: '肠道巨型寄生虫', kind: '寄生虫 · 产卵孵化',
      desc: '寄生虫仅瞄准健康细胞（范围攻击顺带波及友军），每毁 2 颗细胞产下一枚带自修减伤盾的虫卵！请用嗜酸性粒细胞破盾速清。',
      severity: 3, xp: 190, waves: [], boss: 'parasite'
    },
    {
      id: 'skin_scratch_low', organ: 'skin', eventType: 'wound', difficulty: 'low', repairSeconds: 26,
      title: '轻度表皮擦伤', kind: '低危外伤 · 出血修复',
      desc: '少量金葡菌从擦伤处渗入，驻防细胞往往即可自行搞定，亦可亲临支援。',
      severity: 1, xp: 55,
      waves: [{ kind: 'staph', count: 6 }, { kind: 'strepto', count: 3 }], boss: null
    },
    {
      id: 'skin_laceration_high', organ: 'skin', eventType: 'wound', difficulty: 'high', repairSeconds: 42,
      title: '深层皮肤撕裂伤', kind: '高危外伤 · 可手动调兵',
      desc: '大面积出血外流＋大批耐药菌涌入真皮细胞阵！开放手动调兵编组。',
      severity: 3, xp: 155,
      waves: [{ kind: 'staph', count: 10 }, { kind: 'rod', count: 8 }, { kind: 'acineto', count: 5 }], boss: null
    },
    {
      id: 'muscle_strain_mid', organ: 'muscle', eventType: 'wound', difficulty: 'mid', repairSeconds: 34,
      title: '运动肌束微撕裂', kind: '中危外伤 · 肌细胞渗血',
      desc: '梭形肌细胞间隙发炎渗血，厌氧菌与绿脓杆菌趁虚繁殖。',
      severity: 2, xp: 95,
      waves: [{ kind: 'rod', count: 8 }, { kind: 'clostrid', count: 4 }, { kind: 'staph', count: 6 }], boss: null
    },
    {
      id: 'muscle_mrsa_high', organ: 'muscle', eventType: 'infection', difficulty: 'high', initialLatentCells: 3,
      title: '深层肌束 MRSA 突袭', kind: '高危首领 · 可手动调兵',
      desc: '耐药菌王潜伏在肌纤维障碍后方大举繁殖，须手动调配破盾嗜酸与多路 B 细胞！',
      severity: 3, xp: 195,
      waves: [{ kind: 'staph', count: 9 }, { kind: 'pneumo', count: 6 }, { kind: 'rod', count: 6 }], boss: 'boss'
    },
    {
      id: 'lung_cold_mid', organ: 'lung', eventType: 'infection', difficulty: 'mid', initialLatentCells: 2,
      title: '肺泡飞沫潜伏潮', kind: '中危感染 · 潜伏爆裂',
      desc: '肺炎链球菌与潜伏病毒侵入肺泡上皮，及时激活抗体识破潜伏。',
      severity: 2, xp: 105,
      waves: [{ kind: 'pneumo', count: 9 }, { kind: 'latent', count: 4 }, { kind: 'staph', count: 5 }], boss: null
    },
    {
      id: 'trachea_cough_low', organ: 'trachea', eventType: 'infection', difficulty: 'low',
      title: '气管轻度上感', kind: '低危感染 · 纤毛阻击',
      desc: '少量飞沫菌附着气管壁，依靠纤毛带与常规驻防即可压制。',
      severity: 1, xp: 60,
      waves: [{ kind: 'strepto', count: 5 }, { kind: 'pneumo', count: 4 }], boss: null
    },
    {
      id: 'heart_sepsis_high', organ: 'heart', eventType: 'infection', difficulty: 'high', initialLatentCells: 3,
      title: '心肌菌血症危机', kind: '高危首领 · 可手动调兵',
      desc: '大批高毒菌冲入心脏泵站！手动调兵集结精锐在高压血流中拦截。',
      severity: 3, xp: 200,
      waves: [{ kind: 'acineto', count: 6 }, { kind: 'rod', count: 8 }, { kind: 'pneumo', count: 6 }], boss: 'boss_crypto'
    },
    {
      id: 'stomach_pylori_mid', organ: 'stomach', eventType: 'infection', difficulty: 'mid', initialLatentCells: 2,
      title: '胃黏膜幽门菌活跃', kind: '中危感染 · 耐酸侵袭',
      desc: '幽门螺杆菌躲避胃酸持续侵染胃壁细胞，需要免疫小队定点清除。',
      severity: 2, xp: 100,
      waves: [{ kind: 'pylori', count: 8 }, { kind: 'salmonella', count: 6 }], boss: null
    },
    {
      id: 'liver_virus_high', organ: 'liver', eventType: 'infection', difficulty: 'high', initialLatentCells: 4,
      title: '肝窦病毒连环潜伏', kind: '高危感染 · 可手动调兵',
      desc: '多颗肝细胞被悄悄感染进入潜伏状态，须立即调兵启用多只 B 细胞识破！',
      severity: 3, xp: 175,
      waves: [{ kind: 'latent', count: 6 }, { kind: 'clostrid', count: 5 }, { kind: 'rod', count: 7 }], boss: 'boss_cdiff'
    },
    {
      id: 'gut_meal_low', organ: 'gut', eventType: 'infection', difficulty: 'low',
      title: '肠道轻度菌群波动', kind: '低危感染 · 益生菌协防',
      desc: '外源沙门氏菌小幅滋生，肠道双歧杆菌与驻防 AI 会主动迎战。',
      severity: 1, xp: 60,
      waves: [{ kind: 'salmonella', count: 5 }, { kind: 'ecoli', count: 4 }], boss: null
    },
    {
      id: 'vessel_surge_mid', organ: 'vessel', eventType: 'infection', difficulty: 'mid',
      title: '主动脉游离菌流', kind: '中危循环感染',
      desc: '游离耐药菌试图借主动脉高速扩散至各器官，顺流截击！',
      severity: 2, xp: 115,
      waves: [{ kind: 'rod', count: 7 }, { kind: 'acineto', count: 5 }, { kind: 'staph', count: 6 }], boss: null
    }
  ];

  window.BodyWorldData = {
    regions: regions,
    organs: organs,
    vascularLinks: vascularLinks,
    bodyStates: bodyStates,
    difficultyTiers: difficultyTiers,
    commanders: commanders,
    allyUnits: allyUnits,
    storyBoosts: storyBoosts,
    storyCampaigns: storyCampaigns,
    storyTracks: storyTracks,
    storyMissions: storyMissions,
    freeEvents: freeEvents
  };
}());

;
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var WORLD_W = 2800;
  var WORLD_H = 1960;
  var VESSEL_Y = 1165;
  var GRID_SIZE = 44;
  var GRID_W = Math.ceil(WORLD_W / GRID_SIZE);
  var GRID_H = Math.ceil(WORLD_H / GRID_SIZE);

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function hash(n) {
    var s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  function closestOnSegment(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay;
    var len2 = dx * dx + dy * dy || 1;
    var t = clamp(((px - ax) * dx + (py - ay) * dy) / len2, 0, 1);
    var cx = ax + dx * t, cy = ay + dy * t;
    var rx = px - cx, ry = py - cy;
    return { x: cx, y: cy, dx: rx, dy: ry, dist: Math.hypot(rx, ry), t: t };
  }

  // Convert an oriented oval/spindle cell obstacle into an equivalent capsule segment (ax,ay)-(bx,by) + radius r
  function makeCellObstacle(id, x, y, rx, ry, angle, kind, palette) {
    var major = Math.max(rx, ry);
    var minor = Math.min(rx, ry);
    var halfSpine = Math.max(0, major - minor);
    var rot = rx >= ry ? angle : angle + Math.PI * 0.5;
    var cos = Math.cos(rot), sin = Math.sin(rot);
    return {
      id: id,
      x: x,
      y: y,
      rx: rx,
      ry: ry,
      r: minor,
      angle: angle,
      ax: x - cos * halfSpine,
      ay: y - sin * halfSpine,
      bx: x + cos * halfSpine,
      by: y + sin * halfSpine,
      kind: kind,
      palette: palette,
      state: 'healthy', // 'healthy' | 'infected' | 'latent' | 'ruptured'
      hp: 64,
      maxHp: 64,
      burstTimer: 0,
      burstMax: 16,
      exposedUntil: 0,
      reinfectAt: 0,
      isCellObstacle: true
    };
  }

  // Build slim endothelial vessel walls with periodic narrow slits along the entire vessel length!
  function addSlimVesselWalls(walls, x1, y1, x2, y2, halfWidth, wallThick, gaps, skipSide) {
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var sides = skipSide === 'top' ? [1] : skipSide === 'bottom' ? [-1] : [-1, 1];
    sides.forEach(function (side) {
      var ox = nx * (halfWidth + wallThick * 0.5) * side;
      var oy = ny * (halfWidth + wallThick * 0.5) * side;
      var sx = x1 + ox, sy = y1 + oy, ex = x2 + ox, ey = y2 + oy;
      var splits = [{ t0: 0, t1: 1 }];
      gaps.forEach(function (g) {
        var next = [];
        splits.forEach(function (seg) {
          var ax = sx + (ex - sx) * seg.t0, ay = sy + (ey - sy) * seg.t0;
          var bx = sx + (ex - sx) * seg.t1, by = sy + (ey - sy) * seg.t1;
          var hit = closestOnSegment(g.x, g.y, ax, ay, bx, by);
          if (hit.dist < g.r + wallThick + 6) {
            var segLen = Math.hypot(bx - ax, by - ay) || 1;
            var pad = (g.r + 4) / segLen;
            var cut0 = seg.t0 + (seg.t1 - seg.t0) * clamp(hit.t - pad, 0, 1);
            var cut1 = seg.t0 + (seg.t1 - seg.t0) * clamp(hit.t + pad, 0, 1);
            if (cut0 - seg.t0 > 0.015) next.push({ t0: seg.t0, t1: cut0 });
            if (seg.t1 - cut1 > 0.015) next.push({ t0: cut1, t1: seg.t1 });
          } else {
            next.push(seg);
          }
        });
        splits = next;
      });
      splits.forEach(function (seg) {
        walls.push({
          kind: 'vessel_wall',
          ax: sx + (ex - sx) * seg.t0,
          ay: sy + (ey - sy) * seg.t0,
          bx: sx + (ex - sx) * seg.t1,
          by: sy + (ey - sy) * seg.t1,
          r: wallThick * 0.52
        });
      });
    });
  }

  function build(terrainType, options) {
    options = options || {};
    var type = terrainType || 'skin';
    var eventType = options.eventType || 'infection';
    var organId = options.organId || type;
    var vessels = [];
    var walls = [];
    var hostCells = []; // ALL tissue cell obstacles live here! When ruptured, they vanish as physical obstacles!
    var gaps = [];
    var zones = []; // fibrin webs, mucus pools, gastric acid pool, cilia bed
    var portals = [];
    var woundZone = null;
    var spawnPoint = { x: 165, y: 1135 };
    var tissueEntry = { x: 760, y: 950 };
    var isFullVessel = type === 'vessel';
    var hasLowerBank = !isFullVessel && type !== 'trachea';
    var mapH = (isFullVessel || hasLowerBank) ? WORLD_H : (VESSEL_Y + 68 + 15 + 48);
    var gridH = Math.ceil(mapH / GRID_SIZE);
    var enemyBounds = {
      x0: 260,
      y0: 185,
      x1: WORLD_W - 160,
      y1: hasLowerBank ? WORLD_H - 110 : VESSEL_Y - 125
    };

    var cellPalettes = {
      skin: { fill: '#b86c64', rim: '#f7c1b2', nuc: '#5d2b3b', name: '真皮细胞' },
      muscle: { fill: '#bd4c5e', rim: '#f8aeb9', nuc: '#591e3a', name: '肌纤维细胞' },
      lung: { fill: '#638ca6', rim: '#bce9f7', nuc: '#2a415c', name: '肺泡上皮细胞' },
      trachea: { fill: '#5f98ad', rim: '#c4f2ff', nuc: '#29485e', name: '纤毛上皮细胞' },
      heart: { fill: '#c94b68', rim: '#ffa8be', nuc: '#631932', name: '心肌细胞' },
      stomach: { fill: '#be7c57', rim: '#fbd0a7', nuc: '#5d3124', name: '胃黏膜细胞' },
      liver: { fill: '#a95f50', rim: '#ebb09a', nuc: '#4f2222', name: '肝实质细胞' },
      kidney: { fill: '#a44e7f', rim: '#ffc5dc', nuc: '#54213e', name: '肾小管细胞' },
      gut: { fill: '#bc7f61', rim: '#fad3ae', nuc: '#5f352a', name: '肠上皮细胞' },
      vessel: { fill: '#9f4741', rim: '#e99f8c', nuc: '#4e1d20', name: '内皮细胞' }
    };
    var pal = cellPalettes[type] || cellPalettes.skin;

    if (isFullVessel) {
      // Wide arterial + lymphatic highway (Image 1 bottom-left & aorta)
      spawnPoint = { x: 145, y: 640 };
      tissueEntry = { x: 820, y: 640 };
      enemyBounds = { x0: 660, y0: 220, x1: WORLD_W - 240, y1: WORLD_H - 220 };

      vessels = [
        { x1: 30, y1: 640, x2: 720, y2: 640, hw: 145, speed: 88 },
        { x1: 680, y1: 640, x2: 1580, y2: 330, hw: 132, speed: 102 },
        { x1: 680, y1: 640, x2: 1580, y2: 950, hw: 132, speed: 102 },
        { x1: 1530, y1: 330, x2: WORLD_W - 40, y2: 470, hw: 138, speed: 94 },
        { x1: 1530, y1: 950, x2: WORLD_W - 40, y2: 810, hw: 138, speed: 94 },
        { x1: 1480, y1: 340, x2: 1480, y2: 940, hw: 104, speed: 56 },
        { x1: 1620, y1: 350, x2: 1620, y2: 930, hw: 104, speed: 56 }
      ];

      walls = [
        { kind: 'vessel_wall', ax: 30, ay: 486, bx: 685, by: 486, r: 10 },
        { kind: 'vessel_wall', ax: 685, ay: 486, bx: 1575, by: 192, r: 10 },
        { kind: 'vessel_wall', ax: 1575, ay: 192, bx: WORLD_W - 20, by: 325, r: 10 },
        { kind: 'vessel_wall', ax: 30, ay: 794, bx: 685, by: 794, r: 10 },
        { kind: 'vessel_wall', ax: 685, ay: 794, bx: 1575, by: 1088, r: 10 },
        { kind: 'vessel_wall', ax: 1575, ay: 1088, bx: WORLD_W - 20, by: 955, r: 10 },
        { kind: 'island', ax: 1020, ay: 640, bx: 1265, by: 640, r: 86 },
        { kind: 'island', ax: 1810, ay: 640, bx: 2045, by: 640, r: 72 }
      ];

      gaps = [
        { x: 700, y: 640, nx: 1, ny: 0, r: 72, label: '主动脉加速分叉', triggered: false, isVirtual: true }
      ];

      // Endothelial / lymph-node infectable cells anchored along vessel banks
      [
        [920, 410], [1220, 320], [1860, 355], [2140, 440],
        [920, 870], [1220, 960], [1860, 925], [2140, 840]
      ].forEach(function (pt, idx) {
        hostCells.push(makeCellObstacle('hc_' + idx, pt[0], pt[1], 28, 22, 0.2 * idx, type, pal));
      });
    } else {
      // One artery connects both banks through staggered openings.
      var vesselY = VESSEL_Y;
      var vesselHW = 68;
      var wallThick = 15; // pressed thin & crisp!
      spawnPoint = { x: 145, y: vesselY };
      tissueEntry = { x: 640, y: vesselY - 155 };

      vessels = [
        { x1: 20, y1: vesselY, x2: WORLD_W - 20, y2: vesselY, hw: vesselHW, speed: type === 'heart' ? 115 : 82 }
      ];

      var gapSides = hasLowerBank ? [-1, 1] : [-1];
      gapSides.forEach(function (side) {
        for (var x = side < 0 ? 430 : 300; x < WORLD_W - 100; x += 430) {
          gaps.push({
            x: x, y: vesselY + side * (vesselHW + wallThick * 0.5),
            nx: 0, ny: side, r: 23, label: (side < 0 ? '上' : '下') + '岸窄缝',
            triggered: false
          });
        }
      });

      addSlimVesselWalls(walls, 20, vesselY, WORLD_W - 20, vesselY, vesselHW, wallThick, gaps, null);

      // Build organ-specific LIVING INFECTABLE CELL OBSTACLES directly matching the 3 blueprints!
      var cid = 0;
      if (type === 'skin') {
        // Image 2: Epidermis bar across top + 4 staggered rows of oval dermal cells with generous navigable gaps!
        var rows = [235, 445, 655, 865];
        rows.forEach(function (ry, rIdx) {
          var count = 7;
          var xStart = rIdx % 2 === 0 ? 225 : 335;
          var xStep = 310;
          for (var c = 0; c < count; c++) {
            var cx = xStart + c * xStep + (hash(rIdx * 31 + c * 17) - 0.5) * 44;
            if (cx > WORLD_W - 190) continue;
            var cy = ry + (hash(rIdx * 19 + c * 43) - 0.5) * 34;
            var ovalRx = rIdx < 2 ? (54 + hash(cid * 11) * 18) : (40 + hash(cid * 13) * 14);
            var ovalRy = rIdx < 2 ? (24 + hash(cid * 7) * 7) : (27 + hash(cid * 9) * 8);
            var tilt = (hash(cid * 23) - 0.5) * 0.22;
            hostCells.push(makeCellObstacle('hc_' + (cid++), cx, cy, ovalRx, ovalRy, tilt, type, pal));
          }
        });
        zones = [
          { kind: 'fibrin', x: 780, y: 540, r: 135 },
          { kind: 'fibrin', x: 1490, y: 490, r: 145 },
          { kind: 'fibrin', x: 1980, y: 680, r: 125 }
        ];
      } else if (type === 'muscle') {
        // Image 1 bottom-center: Oblique rows of elongated spindle-shaped striated muscle fiber cells!
        var mRows = [240, 470, 700, 910];
        mRows.forEach(function (ry, rIdx) {
          var xStart = rIdx % 2 === 0 ? 260 : 390;
          for (var c = 0; c < 6; c++) {
            var cx = xStart + c * 355 + (hash(rIdx * 17 + c * 29) - 0.5) * 40;
            if (cx > WORLD_W - 210) continue;
            var cy = ry + (hash(rIdx * 23 + c * 13) - 0.5) * 30;
            hostCells.push(makeCellObstacle('hc_' + (cid++), cx, cy, 88, 26, -0.34, type, pal));
          }
        });
      } else if (type === 'liver') {
        // Image 1 middle-left: Parallel hepatic sinusoid columns of round hepatocytes with narrow channels!
        var colXs = [320, 620, 920, 1220, 1520, 1820, 2120];
        colXs.forEach(function (lx, cIdx) {
          for (var r = 0; r < 4; r++) {
            var ly = 225 + r * 205 + (cIdx % 2 === 0 ? 0 : 52);
            if (ly > 945) continue;
            hostCells.push(makeCellObstacle('hc_' + (cid++), lx, ly, 42, 38, hash(cid * 19) * 0.5, type, pal));
          }
        });
      } else if (type === 'lung') {
        // Image 1 top-left: Alveolar chambers formed by curved rings of alveolar epithelial cells!
        var sacs = [
          { cx: 560, cy: 480, r: 215 },
          { cx: 1260, cy: 520, r: 235 },
          { cx: 1950, cy: 470, r: 215 }
        ];
        sacs.forEach(function (sac, sIdx) {
          for (var k = 0; k < 7; k++) {
            // Leave bottom & top openings so players and enemies move freely into/out of alveolar sacs
            var a = -Math.PI * 0.78 + k * (Math.PI * 1.56 / 6);
            if (Math.abs(a - Math.PI * 0.5) < 0.38) continue;
            var px = sac.cx + Math.cos(a) * sac.r;
            var py = sac.cy + Math.sin(a) * sac.r;
            hostCells.push(makeCellObstacle('hc_' + (cid++), px, py, 46, 26, a + Math.PI * 0.5, type, pal));
          }
        });
        for (var cx = 155; cx < WORLD_W - 90; cx += 180) {
          hostCells.push(makeCellObstacle('hc_' + cid++, cx, 963, 40, 21, 0.1, type, pal));
          hostCells.push(makeCellObstacle('hc_' + cid++, cx + 48, 695, 37, 24, -0.12, type, pal));
        }
        zones = [{ kind: 'cilia', x: WORLD_W * 0.5, y: 1015, w: WORLD_W - 220, h: 64 }];
      } else if (type === 'kidney') {
        for (var kx = 310; kx < WORLD_W - 180; kx += 520) {
          for (var ki = 0; ki < 7; ki++) {
            var ka = ki * TAU / 8 + kx * 0.012;
            hostCells.push(makeCellObstacle('hc_' + cid++, kx + 136 * Math.cos(ka),
              340 + 133 * Math.sin(ka), 45, 26, ka + Math.PI / 2, type, pal));
          }
          for (var j = 0; j < 4; j++) {
            hostCells.push(makeCellObstacle('hc_' + cid++, kx - 145 + j * 107,
              720 + 105 * Math.sin(j * 1.4), 56, 24, Math.cos(j * 1.4), type, pal));
          }
        }
      } else if (type === 'trachea') {
        // 1.3 A: Remove lower map half; cilia airway surface at top + dense infectable cell buffer band between trachea surface and blood vessel!
        zones = [{ kind: 'cilia', x: WORLD_W * 0.5, y: 150, w: WORLD_W - 160, h: 96 }];
        // Row 1: Tracheal ciliated surface epithelium (just below cilia)
        for (var tx = 215; tx <= WORLD_W - 210; tx += 250) {
          hostCells.push(makeCellObstacle('hc_' + (cid++), tx, 270, 52, 26, 0, type, pal));
        }
        // Rows 2-4: Submucosal cell buffer band between tracheal surface and vessel (all infectable, simulating tracheitis)
        var bufRows = [470, 685, 900];
        bufRows.forEach(function (by, rIdx) {
          var startX = rIdx % 2 === 0 ? 270 : 185;
          for (var bx = startX; bx <= WORLD_W - 180; bx += 235) {
            var jx = (hash(rIdx * 41 + bx) - 0.5) * 28;
            var jy = (hash(rIdx * 19 + bx) - 0.5) * 22;
            hostCells.push(makeCellObstacle('hc_' + (cid++), bx + jx, by + jy, 48, 25, (hash(cid * 17) - 0.5) * 0.16, type, pal));
          }
        });
      } else if (type === 'stomach') {
        // Image 1 upper-middle-left: Top gastric acid zone + dense mucosal cell wall rows!
        zones = [{ kind: 'acid', x: WORLD_W * 0.5, y: 215, w: WORLD_W - 140, h: 260 }];
        for (var sx = 240; sx <= WORLD_W - 220; sx += 265) {
          hostCells.push(makeCellObstacle('hc_' + (cid++), sx, 435, 54, 30, 0, type, pal));
          hostCells.push(makeCellObstacle('hc_' + (cid++), sx + 120, 680, 58, 30, 0.08, type, pal));
          hostCells.push(makeCellObstacle('hc_' + (cid++), sx + 30, 900, 52, 28, -0.06, type, pal));
        }
      } else if (type === 'heart') {
        // Image 1 top-right: Branching myocardial cells flanking pulsatile coronary flow
        var hRows = [235, 465, 695, 905];
        hRows.forEach(function (ry, rIdx) {
          for (var c = 0; c < 6; c++) {
            var cx = (rIdx % 2 ? 360 : 240) + c * 365;
            if (cx > WORLD_W - 220) continue;
            hostCells.push(makeCellObstacle('hc_' + (cid++), cx, ry, 76, 28, rIdx % 2 ? 0.16 : -0.16, type, pal));
          }
        });
      } else {
        // gut (Image 1 middle-left): Wavy villi ridges built out of infectable enterocytes + mucus pools!
        for (var gx = 260; gx <= WORLD_W - 240; gx += 320) {
          var waveY = (Math.floor(gx / 320) % 2 === 0) ? 260 : 390;
          hostCells.push(makeCellObstacle('hc_' + (cid++), gx, waveY, 34, 62, 0.12, type, pal));
          hostCells.push(makeCellObstacle('hc_' + (cid++), gx + 145, 760 - (waveY - 260), 34, 62, -0.12, type, pal));
        }
        zones = [
          { kind: 'mucus', x: 860, y: 540, r: 125 },
          { kind: 'mucus', x: 1640, y: 560, r: 130 }
        ];
      }
    }

    if (hasLowerBank) {
      // Preserve an open approach to each slit and a second, deeper tissue bank.
      for (var row = 0; row < 3; row++) {
        for (var col = 0; col < 12; col++) {
          var px = 115 + col * 218 + (row % 2) * 92;
          var py = 1420 + row * 198 + 38 * Math.sin(col + row);
          var longCell = type === 'muscle' || type === 'heart';
          hostCells.push(makeCellObstacle('hc_' + cid++, px, py, longCell ? 76 : 42 + 12 * hash(cid),
            longCell ? 19 : 29, longCell ? -0.48 : Math.sin(col) * 0.38, type, pal));
        }
      }
    }

    // Bleeding wound surface breach (TOP epidermal surface for skin/wound maps, never pulls pathogens!)
    if (eventType === 'wound' && !isFullVessel) {
      woundZone = {
        x: WORLD_W * 0.5,
        y: 68,
        halfW: 360,
        reachY: 430,
        dangerY: 162,
        spawnPoints: [
          { x: WORLD_W * 0.5 - 220, y: 122 },
          { x: WORLD_W * 0.5, y: 122 },
          { x: WORLD_W * 0.5 + 220, y: 122 }
        ]
      };
    }

    // Helper: currently active solid obstacles = permanent walls + non-ruptured living hostCells!
    var solidCache;
    function activeSolids() {
      if (solidCache) return solidCache;
      var list = walls.slice();
      for (var i = 0; i < hostCells.length; i++) {
        if (hostCells[i].state !== 'ruptured') list.push(hostCells[i]);
      }
      solidCache = list;
      return list;
    }

    function pointInVessel(x, y) {
      var best = null, bestDist = Infinity;
      for (var i = 0; i < vessels.length; i++) {
        var v = vessels[i];
        var hit = closestOnSegment(x, y, v.x1, v.y1, v.x2, v.y2);
        if (hit.dist <= v.hw && hit.dist < bestDist) {
          bestDist = hit.dist;
          best = v;
        }
      }
      return best;
    }

    function isClearTissuePoint(x, y, radius) {
      if (x < radius + 24 || x > WORLD_W - radius - 24 || y < radius + 90 || y > mapH - radius - 24) return false;
      if (!isFullVessel && pointInVessel(x, y)) return false;
      if (isFullVessel && !pointInVessel(x, y)) return false;
      var solids = activeSolids();
      for (var i = 0; i < solids.length; i++) {
        var s = solids[i];
        if (closestOnSegment(x, y, s.ax, s.ay, s.bx, s.by).dist < s.r + radius + 5) return false;
      }
      return true;
    }

    // Precompute validated entry, exit & tissue-side guard slots for every narrow endothelial slit
    gaps.forEach(function (g) {
      g.entry = { x: g.x - g.nx * 34, y: g.y - g.ny * 34 };
      g.exit = { x: g.x + g.nx * 74, y: g.y + g.ny * 74 };
      if (!isClearTissuePoint(g.exit.x, g.exit.y, 18)) {
        for (var d = 64; d <= 180; d += 18) {
          var tx = g.x + g.nx * d, ty = g.y + g.ny * d;
          if (isClearTissuePoint(tx, ty, 18)) { g.exit = { x: tx, y: ty }; break; }
        }
      }
      g.guardSlots = [];
      var tangX = -g.ny, tangY = g.nx;
      [[78, 0], [92, -52], [92, 52], [126, -28], [126, 28]].forEach(function (pair) {
        var sx = g.x + g.nx * pair[0] + tangX * pair[1];
        var sy = g.y + g.ny * pair[0] + tangY * pair[1];
        if (isClearTissuePoint(sx, sy, 18)) g.guardSlots.push({ x: sx, y: sy });
      });
      if (!g.guardSlots.length) g.guardSlots.push(g.exit);
    });

    // Vascular transit portals at both ends of the vessel (for Free Mode organ hopping!)
    var orgData = window.BodyWorldData && window.BodyWorldData.organs[organId];
    var neighbors = (orgData && orgData.neighbors)
      ? orgData.neighbors.filter(function (id) { return id !== 'marrow'; })
      : ['vessel'];
    if (isFullVessel) {
      portals = [
        { x: WORLD_W - 95, y: 465, r: 52, targetOrgan: neighbors[0] || 'lung', label: '血管传送 → ' + ((window.BodyWorldData && window.BodyWorldData.organs[neighbors[0] || 'lung'].short) || '肺泡') },
        { x: WORLD_W - 95, y: 815, r: 52, targetOrgan: neighbors[1] || 'gut', label: '血管传送 → ' + ((window.BodyWorldData && window.BodyWorldData.organs[neighbors[1] || 'gut'].short) || '肠道') }
      ];
    } else {
      var p1 = neighbors[0] || 'vessel';
      var p2 = neighbors[1] || 'vessel';
      portals = [
        { x: 76, y: VESSEL_Y, r: 44, targetOrgan: p1, label: '血管传送 → ' + ((window.BodyWorldData && window.BodyWorldData.organs[p1].short) || '主动脉') },
        { x: WORLD_W - 84, y: VESSEL_Y, r: 44, targetOrgan: p2, label: '血管传送 → ' + ((window.BodyWorldData && window.BodyWorldData.organs[p2].short) || '主动脉') }
      ];
    }

    // Dynamic walkability grid — rebuilt whenever an infected tissue-cell obstacle bursts and disappears!
    var blockedFriendly = new Uint8Array(GRID_W * gridH);
    var blockedEnemy = new Uint8Array(GRID_W * gridH);
    var gridVersion = 0, gridDirty = false;

    function rebuildWalkGrid() {
      blockedFriendly.fill(0);
      blockedEnemy.fill(0);
      var solids = activeSolids();
      for (var gy = 0; gy < gridH; gy++) {
        for (var gx = 0; gx < GRID_W; gx++) {
          var wx = (gx + 0.5) * GRID_SIZE;
          var wy = (gy + 0.5) * GRID_SIZE;
          var idx = gy * GRID_W + gx;
          var inGap = gaps.some(function (g) {
            return Math.hypot(wx - g.x, wy - g.y) < g.r + 24;
          });
          for (var s = 0; s < solids.length; s++) {
            var o = solids[s];
            var hit = closestOnSegment(wx, wy, o.ax, o.ay, o.bx, o.by);
            if (hit.dist < o.r + 17) {
              if (!inGap || o.kind !== 'vessel_wall') blockedFriendly[idx] = 1;
            }
            if (hit.dist < o.r + 15) blockedEnemy[idx] = 1;
          }
          if (!isFullVessel && pointInVessel(wx, wy) && !inGap) {
            blockedEnemy[idx] = 1;
          }
        }
      }
      gridDirty = false;
    }
    rebuildWalkGrid();

    function markCellRuptured(cell) {
      if (!cell || cell.state === 'ruptured') return;
      cell.state = 'ruptured';
      cell.hp = 0;
      cell.exposedUntil = 0;
      solidCache = null;
      gridVersion++;
      gridDirty = true;
    }

    // Pre-bake ONLY static stroma, vessel lumen, ground zones, and permanent vessel walls!
    // Living tissue cell obstacles are drawn dynamically so they glow when infected and VANISH when ruptured!
    var baked = document.createElement('canvas');
    baked.width = WORLD_W;
    baked.height = mapH;
    bakeStaticBase(baked.getContext('2d'), type, vessels, walls, zones, mapH, hasLowerBank);

    // Animated red blood cells streaming along vessels
    var rbcs = [];
    vessels.forEach(function (v, vi) {
      var len = Math.hypot(v.x2 - v.x1, v.y2 - v.y1);
      var count = Math.max(10, Math.floor(len / 72));
      for (var i = 0; i < count; i++) {
        rbcs.push({
          vi: vi,
          t: (i + hash(vi * 31 + i)) / count,
          lat: (hash(vi * 71 + i * 3) - 0.5) * 1.4,
          r: 7 + hash(vi * 19 + i) * 4.5,
          rot: hash(vi * 53 + i) * TAU,
          spin: (hash(vi * 97 + i) - 0.5) * 1.5
        });
      }
    });

    // Item D: Wound outflow NEVER pulls pathogens; decays in 25% / 50% / 75% tiers!
    function woundTierMultiplier(repairPct) {
      if (repairPct >= 100) return 0;
      if (repairPct >= 75) return 0.20;
      if (repairPct >= 50) return 0.45;
      if (repairPct >= 25) return 0.75;
      return 1.0;
    }

    function flowAt(x, y, time, isFriendly, woundRepairPct) {
      // Blend overlapping vessel segments smoothly so crossing arterial bifurcations never snaps direction!
      var sumVx = 0, sumVy = 0, sumW = 0;
      var pulse = type === 'heart' ? (1 + 0.34 * Math.sin(time * 5.6)) : (1 + 0.16 * Math.sin(time * 4.2));
      for (var vi = 0; vi < vessels.length; vi++) {
        var v = vessels[vi];
        var hit = closestOnSegment(x, y, v.x1, v.y1, v.x2, v.y2);
        if (hit.dist <= v.hw) {
          var dx = v.x2 - v.x1, dy = v.y2 - v.y1;
          var len = Math.hypot(dx, dy) || 1;
          var w = 1.0 - (hit.dist / (v.hw + 8)) * 0.7;
          sumVx += (dx / len) * v.speed * pulse * w;
          sumVy += (dy / len) * v.speed * pulse * w;
          sumW += w;
        }
      }
      if (sumW > 0) {
        return {
          vx: sumVx / sumW,
          vy: sumVy / sumW,
          inVessel: true,
          sheltered: false,
          inWoundDanger: false,
          inAcid: false
        };
      }

      var resVx = 0, resVy = 0, sheltered = false, inWoundDanger = false, inAcid = false;

      // Wound outward pull: FRIENDLY ONLY (never pulls pathogens!), 25/50/75% tiered decay!
      if (woundZone && isFriendly) {
        var pct = typeof woundRepairPct === 'number' ? woundRepairPct : 0;
        var tier = woundTierMultiplier(pct);
        if (tier > 0 && Math.abs(x - woundZone.x) < woundZone.halfW + 180 && y < woundZone.reachY) {
          var horizFactor = clamp(1 - Math.max(0, Math.abs(x - woundZone.x) - woundZone.halfW) / 180, 0, 1);
          var vertFactor = clamp(1 - (y - woundZone.y) / (woundZone.reachY - woundZone.y), 0, 1);
          var pull = (30 + vertFactor * vertFactor * 155) * horizFactor * tier;
          resVy -= pull; // pulls UP toward the bleeding epidermal surface!
          if (y <= woundZone.dangerY && Math.abs(x - woundZone.x) <= woundZone.halfW) {
            inWoundDanger = true;
          }
        }
      }

      // Lung periodic breathing wind (living alveolar cells shield you!)
      if (type === 'lung') {
        var cycle = Math.sin(time * 0.85);
        var wind = Math.abs(cycle) > 0.25 ? Math.sign(cycle) * (Math.abs(cycle) - 0.25) * 115 : 0;
        if (wind !== 0) {
          for (var i = 0; i < hostCells.length; i++) {
            var hc = hostCells[i];
            if (hc.state === 'ruptured') continue;
            var withinY = Math.abs(y - hc.y) < hc.r + 24;
            var behind = wind > 0 ? (x > hc.x && x < hc.x + 115) : (x < hc.x && x > hc.x - 115);
            if (withinY && behind) { sheltered = true; break; }
          }
        }
        if (!sheltered) resVx += wind;
      }

      // Trachea upward ciliary flow
      if (type === 'trachea') {
        if (isFriendly && y < VESSEL_Y) resVy -= 18;
      }

      // Stomach gastric acid zone check
      if (type === 'stomach') {
        for (var z = 0; z < zones.length; z++) {
          var zn = zones[z];
          if (zn.kind === 'acid' && Math.abs(y - zn.y) <= zn.h * 0.5 && Math.abs(x - zn.x) <= zn.w * 0.5) {
            inAcid = true;
          }
        }
      }

      return { vx: resVx, vy: resVy, inVessel: false, sheltered: sheltered, inWoundDanger: inWoundDanger, inAcid: inAcid };
    }

    function speedModifierAt(x, y, isFriendly, radius) {
      var mult = 1;
      for (var i = 0; i < zones.length; i++) {
        var z = zones[i];
        if (z.kind === 'fibrin') {
          if (Math.hypot(x - z.x, y - z.y) < z.r) {
            mult *= isFriendly ? 0.88 : (radius >= 12 ? 0.36 : 0.62);
          }
        } else if (z.kind === 'mucus') {
          if (Math.hypot(x - z.x, y - z.y) < z.r) {
            mult *= isFriendly ? 0.80 : 0.68;
          }
        }
      }
      return mult;
    }

    function resolveCollision(entity, isFriendly) {
      var pad = entity.r + 16;
      entity.x = clamp(entity.x, pad, WORLD_W - pad);
      entity.y = clamp(entity.y, isFullVessel ? pad : Math.max(pad, 78), mapH - pad);

      // Detect narrow endothelial slit passage (require lateral alignment inside slit opening!)
      var nearGap = null;
      for (var g = 0; g < gaps.length; g++) {
        var gap = gaps[g];
        if (gap.isVirtual) continue;
        var gx = entity.x - gap.x, gy = entity.y - gap.y;
        var along = gx * gap.nx + gy * gap.ny;
        var tang = Math.abs(-gx * gap.ny + gy * gap.nx);
        if (Math.abs(along) < 36 && tang < gap.r + 6) {
          nearGap = gap;
          break;
        }
      }

      var wasSqueezing = !!entity.squeezing;
      // Blend between normal and compressed shapes across the slit boundary.
      entity.squeezing = !!(isFriendly && nearGap);
      if (nearGap) entity.squeezeAngle = Math.atan2(nearGap.ny, nearGap.nx);
      entity.squeezeGap = entity.squeezing ? nearGap : null;
      var crossedNow = entity.squeezing && !wasSqueezing;

      var solids = activeSolids();
      for (var pass = 0; pass < 2; pass++) {
        for (var i = 0; i < solids.length; i++) {
          var s = solids[i];
          var margin = entity.r + s.r;
          if (entity.x < Math.min(s.ax, s.bx) - margin || entity.x > Math.max(s.ax, s.bx) + margin ||
              entity.y < Math.min(s.ay, s.by) - margin || entity.y > Math.max(s.ay, s.by) + margin) continue;
          var effR = entity.r;
          // Inside a narrow slit, immune cells compress laterally (~56% width) while still colliding with solid wall ends!
          if (isFriendly && nearGap && s.kind === 'vessel_wall') {
            effR = Math.max(7, entity.r * 0.52);
          }
          var hit = closestOnSegment(entity.x, entity.y, s.ax, s.ay, s.bx, s.by);
          var minDist = s.r + effR;
          if (hit.dist < minDist) {
            var nx = hit.dist > 0.001 ? hit.dx / hit.dist : 0;
            var ny = hit.dist > 0.001 ? hit.dy / hit.dist : -1;
            var push = minDist - hit.dist;
            entity.x += nx * push;
            entity.y += ny * push;
          }
        }
      }

      // Non-stray tissue enemies cannot leak backward into the slim blood vessel
      if (!isFriendly && !isFullVessel && !entity.stray && pointInVessel(entity.x, entity.y)) {
        if (typeof entity.prevX === 'number' && !pointInVessel(entity.prevX, entity.prevY)) {
          entity.x = entity.prevX;
          entity.y = entity.prevY;
        } else {
          entity.y = VESSEL_Y + (entity.y < VESSEL_Y ? -1 : 1) * (88 + entity.r);
        }
      }

      return { crossedGap: crossedNow ? nearGap : null, inVessel: !!pointInVessel(entity.x, entity.y) };
    }

    function computeFlowField(targetX, targetY, isFriendly) {
      if (gridDirty) rebuildWalkGrid();
      var blocked = isFriendly ? blockedFriendly : blockedEnemy;
      var distGrid = new Int16Array(GRID_W * gridH);
      distGrid.fill(-1);
      var tx = clamp(Math.floor(targetX / GRID_SIZE), 0, GRID_W - 1);
      var ty = clamp(Math.floor(targetY / GRID_SIZE), 0, gridH - 1);
      var startIdx = ty * GRID_W + tx;
      if (blocked[startIdx]) {
        var found = -1, bestR = 99, bestX = tx, bestY = ty;
        for (var ry = -2; ry <= 2; ry++) {
          for (var rx = -2; rx <= 2; rx++) {
            var nx = tx + rx, ny = ty + ry;
            if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= gridH) continue;
            var ni = ny * GRID_W + nx;
            var r2 = rx * rx + ry * ry;
            if (!blocked[ni] && r2 < bestR) { bestR = r2; found = ni; bestX = nx; bestY = ny; }
          }
        }
        if (found >= 0) { startIdx = found; tx = bestX; ty = bestY; }
      }
      var qx = new Int16Array(GRID_W * gridH);
      var qy = new Int16Array(GRID_W * gridH);
      var head = 0, tail = 0;
      distGrid[startIdx] = 0;
      qx[tail] = tx; qy[tail] = ty; tail++;
      var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (head < tail) {
        var cx = qx[head], cy = qy[head]; head++;
        var cd = distGrid[cy * GRID_W + cx];
        for (var d = 0; d < 4; d++) {
          var nx = cx + dirs[d][0], ny = cy + dirs[d][1];
          if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= gridH) continue;
          var ni = ny * GRID_W + nx;
          if (distGrid[ni] !== -1 || blocked[ni]) continue;
          distGrid[ni] = cd + 1;
          qx[tail] = nx; qy[tail] = ny; tail++;
        }
      }
      return distGrid;
    }

    function sampleFlow(distGrid, x, y, fallbackX, fallbackY) {
      var gx = clamp(Math.floor(x / GRID_SIZE), 0, GRID_W - 1);
      var gy = clamp(Math.floor(y / GRID_SIZE), 0, gridH - 1);
      var curD = distGrid[gy * GRID_W + gx];
      if (curD === 0) {
        var fx = fallbackX - x, fy = fallbackY - y, fl = Math.hypot(fx, fy) || 1;
        return { x: fx / fl, y: fy / fl };
      }
      var bestD = curD > 0 ? curD : 32767;
      var bestX = 0, bestY = 0, hasBest = false;
      var scan = curD > 0 ? 1 : 2;
      for (var oy = -scan; oy <= scan; oy++) {
        for (var ox = -scan; ox <= scan; ox++) {
          if (!ox && !oy) continue;
          var nx = gx + ox, ny = gy + oy;
          if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= gridH) continue;
          var d = distGrid[ny * GRID_W + nx];
          if (d < 0) continue;
          if (curD > 0 && ox !== 0 && oy !== 0) {
            if (distGrid[gy * GRID_W + nx] < 0 || distGrid[ny * GRID_W + gx] < 0) continue;
          }
          if (d < bestD) {
            bestD = d;
            bestX = (nx + 0.5) * GRID_SIZE;
            bestY = (ny + 0.5) * GRID_SIZE;
            hasBest = true;
          }
        }
      }
      if (hasBest) {
        var tx = bestX - x, ty = bestY - y, tl = Math.hypot(tx, ty) || 1;
        return { x: tx / tl, y: ty / tl };
      }
      var rx = fallbackX - x, ry = fallbackY - y, rl = Math.hypot(rx, ry) || 1;
      return { x: rx / rl, y: ry / rl };
    }

    function pickEnemySpawn(rng, radius) {
      var minR = radius || 18;
      for (var tries = 0; tries < 90; tries++) {
        var x = enemyBounds.x0 + rng() * (enemyBounds.x1 - enemyBounds.x0);
        var y = enemyBounds.y0 + rng() * (enemyBounds.y1 - enemyBounds.y0);
        if (isClearTissuePoint(x, y, minR + 5)) return { x: x, y: y };
      }
      return isFullVessel ? { x: 1320, y: 340 } : { x: WORLD_W * 0.5, y: 540 };
    }

    function drawBackground(ctx, camX, camY, viewW, viewH, time, opts) {
      opts = opts || {};
      var woundRepairPct = typeof opts.woundRepairPct === 'number' ? opts.woundRepairPct : (opts.woundOpen === false ? 100 : 0);
      var woundOpen = woundRepairPct < 100;
      var showPortals = !!opts.showPortals;
      var sx = clamp(Math.floor(camX), 0, WORLD_W - 1);
      var sy = clamp(Math.floor(camY), 0, mapH - 1);
      var sw = Math.min(Math.ceil(viewW) + 2, WORLD_W - sx);
      var sh = Math.min(Math.ceil(viewH) + 2, mapH - sy);
      if (sw > 0 && sh > 0) ctx.drawImage(baked, sx, sy, sw, sh, sx, sy, sw, sh);

      ctx.save();
      // Animated red blood cells streaming along vessels
      for (var i = 0; i < rbcs.length; i++) {
        var rbc = rbcs[i];
        var v = vessels[rbc.vi];
        var dx = v.x2 - v.x1, dy = v.y2 - v.y1;
        var len = Math.hypot(dx, dy) || 1;
        var progress = (rbc.t + time * (v.speed / len) * 0.85) % 1;
        var nx = -dy / len, ny = dx / len;
        var rx = v.x1 + dx * progress + nx * rbc.lat * (v.hw - 12);
        var ry = v.y1 + dy * progress + ny * rbc.lat * (v.hw - 12);
        if (rx < camX - 30 || rx > camX + viewW + 30 || ry < camY - 30 || ry > camY + viewH + 30) continue;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(rbc.rot + time * rbc.spin);
        ctx.scale(1, 0.72);
        ctx.beginPath(); ctx.arc(0, 0, rbc.r, 0, TAU);
        ctx.fillStyle = 'rgba(188, 36, 48, 0.44)'; ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, rbc.r * 0.46, 0, TAU);
        ctx.fillStyle = 'rgba(104, 14, 22, 0.56)'; ctx.fill();
        ctx.restore();
      }

      // Draw periodic narrow endothelial slits along slim vessel wall
      if (!isFullVessel) {
        for (var g = 0; g < gaps.length; g++) {
          var gap = gaps[g];
          if (gap.x < camX - 90 || gap.x > camX + viewW + 90 || gap.y < camY - 90 || gap.y > camY + viewH + 90) continue;
          var pulse = 0.5 + 0.5 * Math.sin(time * 3.6 + g);
          var gg = ctx.createRadialGradient(gap.x, gap.y, 2, gap.x, gap.y, gap.r + 18);
          gg.addColorStop(0, 'rgba(130, 255, 226, ' + (0.34 + pulse * 0.2) + ')');
          gg.addColorStop(1, 'rgba(130, 255, 226, 0)');
          ctx.fillStyle = gg;
          ctx.beginPath(); ctx.arc(gap.x, gap.y, gap.r + 18, 0, TAU); ctx.fill();

          ctx.save();
          ctx.translate(gap.x, gap.y);
          ctx.rotate(Math.atan2(gap.ny, gap.nx));
          ctx.strokeStyle = 'rgba(205, 255, 240, ' + (0.48 + pulse * 0.4) + ')';
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          var ox = ((time * 24) % 10) - 5;
          ctx.beginPath(); ctx.moveTo(ox - 4, -6); ctx.lineTo(ox + 3, 0); ctx.lineTo(ox - 4, 6); ctx.stroke();
          ctx.restore();
        }
      }

      // Top epidermal bleeding breach (with 25/50/75% visual outflow attenuation!)
      if (woundZone) {
        var wx0 = woundZone.x - woundZone.halfW;
        var ww = woundZone.halfW * 2;
        if (woundOpen) {
          var tier = woundTierMultiplier(woundRepairPct);
          var wg = ctx.createLinearGradient(woundZone.x, 68, woundZone.x, woundZone.reachY);
          wg.addColorStop(0, 'rgba(255, 58, 92, ' + (0.46 * tier + 0.12) + ')');
          wg.addColorStop(0.45, 'rgba(220, 38, 68, ' + (0.20 * tier) + ')');
          wg.addColorStop(1, 'rgba(220, 38, 68, 0)');
          ctx.fillStyle = wg;
          ctx.fillRect(wx0, 68, ww, woundZone.reachY - 68);

          ctx.strokeStyle = 'rgba(255, 138, 156, ' + (0.35 + 0.4 * tier) + ')';
          ctx.lineWidth = 2;
          for (var s = 0; s < 12; s++) {
            var sx2 = wx0 + 24 + s * ((ww - 48) / 11);
            var sy2 = woundZone.reachY - 40 - ((time * (135 * tier + 25) + s * 37) % 240);
            ctx.beginPath(); ctx.moveTo(sx2, sy2); ctx.lineTo(sx2, sy2 - 26); ctx.stroke();
          }
          ctx.font = '700 13px "PingFang SC", sans-serif';
          ctx.fillStyle = '#ffd5dd';
          ctx.textAlign = 'center';
          ctx.fillText('⚠ 表皮破口 · 外流强度 ' + Math.round(tier * 100) + '%（勿靠近，不拉病原体）', woundZone.x, 94);
        } else {
          var cg = ctx.createLinearGradient(woundZone.x, 68, woundZone.x, 165);
          cg.addColorStop(0, 'rgba(255, 214, 118, 0.36)');
          cg.addColorStop(1, 'rgba(255, 214, 118, 0)');
          ctx.fillStyle = cg;
          ctx.fillRect(wx0, 68, ww, 97);
          ctx.font = '700 13px "PingFang SC", sans-serif';
          ctx.fillStyle = '#ffe9a8';
          ctx.textAlign = 'center';
          ctx.fillText('✓ 表皮创口已修复封口 · 增援停止', woundZone.x, 94);
        }
      }

      // Draw LIVING INFECTABLE CELL OBSTACLES dynamically (vanish completely when ruptured!)
      for (var hc = 0; hc < hostCells.length; hc++) {
        var cell = hostCells[hc];
        if (cell.x + cell.rx + 25 < camX || cell.x - cell.rx - 25 > camX + viewW ||
            cell.y + cell.ry + 25 < camY || cell.y - cell.ry - 25 > camY + viewH) continue;
        drawCellObstacle(ctx, cell, time);
      }

      // Lung breathing wind streaks
      if (type === 'lung') {
        var cycle = Math.sin(time * 0.85);
        if (Math.abs(cycle) > 0.25) {
          var dir = Math.sign(cycle);
          var alpha = Math.min(0.42, (Math.abs(cycle) - 0.25) * 0.6);
          ctx.strokeStyle = dir > 0 ? 'rgba(165, 240, 255, ' + alpha + ')' : 'rgba(255, 225, 165, ' + alpha + ')';
          ctx.lineWidth = 2;
          for (var w = 0; w < 22; w++) {
            var wy = 140 + ((w * 53) % (WORLD_H - 340));
            var wx = 120 + (((time * 240 * dir + w * 193) % (WORLD_W - 240)) + (WORLD_W - 240)) % (WORLD_W - 240);
            ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + dir * 56, wy); ctx.stroke();
          }
        }
      }

      // Vascular transit portals in Free Mode
      if (showPortals && portals.length) {
        portals.forEach(function (pt, idx) {
          if (pt.x < camX - 90 || pt.x > camX + viewW + 90 || pt.y < camY - 90 || pt.y > camY + viewH + 90) return;
          var pPulse = 0.5 + 0.5 * Math.sin(time * 3.4 + idx);
          var pg = ctx.createRadialGradient(pt.x, pt.y, 4, pt.x, pt.y, pt.r + 14);
          pg.addColorStop(0, 'rgba(130, 238, 255, ' + (0.36 + pPulse * 0.2) + ')');
          pg.addColorStop(1, 'rgba(130, 238, 255, 0)');
          ctx.fillStyle = pg;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r + 14, 0, TAU); ctx.fill();
          ctx.strokeStyle = 'rgba(164, 244, 255, ' + (0.55 + pPulse * 0.35) + ')';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r * 0.72, 0, TAU); ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = '600 11px "PingFang SC", sans-serif';
          ctx.fillStyle = '#d7f9ff';
          ctx.textAlign = 'center';
          ctx.fillText(pt.label, pt.x, pt.y - pt.r * 0.88);
        });
      }
      ctx.restore();
    }

    return {
      type: type,
      eventType: eventType,
      width: WORLD_W,
      height: mapH,
      hasLowerBank: hasLowerBank,
      vesselY: VESSEL_Y,
      vessels: vessels,
      walls: walls,
      get obstacles() { return hostCells.filter(function (c) { return c.state !== 'ruptured'; }); },
      getActiveSolids: activeSolids,
      getGridVersion: function () { return gridVersion; },
      markCellRuptured: markCellRuptured,
      woundTierMultiplier: woundTierMultiplier,
      gaps: gaps,
      zones: zones,
      hostCells: hostCells,
      woundZone: woundZone,
      portals: portals,
      spawnPoint: spawnPoint,
      tissueEntry: tissueEntry,
      isFullVessel: isFullVessel,
      flowAt: flowAt,
      speedModifierAt: speedModifierAt,
      resolveCollision: resolveCollision,
      computeFlowField: computeFlowField,
      sampleFlow: sampleFlow,
      drawBackground: drawBackground,
      pointInVessel: pointInVessel,
      pickEnemySpawn: pickEnemySpawn
    };
  }

  // Draw a living tissue cell obstacle (healthy, subtly latent, pulsing infected, or dead faded scar!)
  function drawCellObstacle(c, cell, time) {
    c.save();
    c.translate(cell.x, cell.y);
    c.rotate(cell.angle || 0);

    if (cell.state === 'ruptured') {
      // Obstacle is GONE — only a faint flat tissue scar remains, fully walkable!
      c.strokeStyle = 'rgba(180, 120, 130, 0.16)';
      c.lineWidth = 1.2;
      c.setLineDash([4, 5]);
      c.beginPath();
      c.ellipse(0, 0, cell.rx * 0.72, cell.ry * 0.72, 0, 0, TAU);
      c.stroke();
      c.setLineDash([]);
      c.restore();
      return;
    }

    var pal = cell.palette;
    var infected = cell.state === 'infected';
    var latent = cell.state === 'latent';
    var exposed = cell.exposedUntil > time;
    var breath = 1 + 0.018 * Math.sin(time * 2.1 + cell.x * 0.02);
    c.scale(breath, breath);

    // Soft organic shadow
    c.shadowColor = 'rgba(16, 4, 8, 0.45)';
    c.shadowBlur = 10;
    c.shadowOffsetY = 3;

    var grad = c.createRadialGradient(-cell.rx * 0.25, -cell.ry * 0.25, 4, 0, 0, Math.max(cell.rx, cell.ry));
    if (infected) {
      grad.addColorStop(0, '#ff8eb0');
      grad.addColorStop(0.55, '#c83b6b');
      grad.addColorStop(1, '#681a39');
    } else if (latent) {
      // Latent cells look subtly darker/deceptive so AI ignores them until exposed by antibodies!
      grad.addColorStop(0, '#b57488');
      grad.addColorStop(0.6, '#7e3d59');
      grad.addColorStop(1, '#4c2139');
    } else {
      grad.addColorStop(0, pal.rim);
      grad.addColorStop(0.45, pal.fill);
      grad.addColorStop(1, pal.nuc);
    }

    c.beginPath();
    c.ellipse(0, 0, cell.rx, cell.ry, 0, 0, TAU);
    c.fillStyle = grad;
    c.fill();
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;

    // Striations for muscle/heart cells
    if (cell.kind === 'muscle' || cell.kind === 'heart') {
      c.save();
      c.clip();
      c.strokeStyle = 'rgba(255, 215, 220, 0.22)';
      c.lineWidth = 2.6;
      for (var sx = -cell.rx; sx <= cell.rx; sx += 11) {
        c.beginPath(); c.moveTo(sx, -cell.ry); c.lineTo(sx + 3, cell.ry); c.stroke();
      }
      c.restore();
    }

    // Cell membrane outline
    c.strokeStyle = infected ? '#ff9ec2' : latent ? (exposed ? '#80fff0' : 'rgba(218, 172, 228, 0.45)') : pal.rim;
    c.lineWidth = infected || exposed ? 2.4 : 1.6;
    if (latent && !exposed) c.setLineDash([6, 4]);
    c.stroke();
    c.setLineDash([]);

    // Nucleus + wet microscopic specular sheen & cytoplasm organelles
    c.fillStyle = infected ? '#ffe09b' : latent ? 'rgba(130, 62, 138, 0.72)' : 'rgba(65, 22, 46, 0.58)';
    c.beginPath();
    c.ellipse(-cell.rx * 0.14, 0, Math.min(14, cell.rx * 0.26), Math.min(9, cell.ry * 0.34), 0, 0, TAU);
    c.fill();
    c.strokeStyle = infected ? 'rgba(255, 240, 195, 0.55)' : 'rgba(255, 232, 238, 0.24)';
    c.lineWidth = 1;
    c.stroke();
    // Subtle translucent organelles + wet specular highlight crescent
    c.fillStyle = infected ? 'rgba(255, 220, 140, 0.45)' : 'rgba(255, 235, 225, 0.22)';
    c.beginPath();
    c.ellipse(cell.rx * 0.26, -cell.ry * 0.16, Math.min(5, cell.rx * 0.11), Math.min(3.5, cell.ry * 0.14), 0.3, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(-cell.rx * 0.24, -cell.ry * 0.38, cell.rx * 0.36, cell.ry * 0.14, -0.15, 0, TAU);
    c.fillStyle = 'rgba(255, 250, 246, 0.22)';
    c.fill();
    c.restore();

    // Burst countdown ring & antibody lock-on reticle (drawn unrotated)
    if (infected || latent) {
      var frac = clamp((cell.burstTimer || 0) / (cell.burstMax || 16), 0, 1);
      var ringR = Math.max(cell.rx, cell.ry) + 6;
      c.save();
      c.beginPath();
      c.arc(cell.x, cell.y, ringR, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * frac);
      c.strokeStyle = exposed ? '#7dfff2' : '#ff7aa8';
      c.lineWidth = 3;
      c.stroke();
      c.fillStyle = cell.load === 6 ? '#ffae93' : '#fff1ce';
      c.textAlign = 'center';
      c.font = 'bold 13px sans-serif';
      c.fillText((cell.load || 1) + '/6', cell.x, cell.y + 5);
      if (cell.hp < cell.maxHp) {
        c.fillStyle = 'rgba(20, 16, 28, 0.75)';
        c.fillRect(cell.x - 22, cell.y - cell.ry - 13, 44, 5);
        c.fillStyle = '#ff9bc0';
        c.fillRect(cell.x - 22, cell.y - cell.ry - 13, 44 * clamp(cell.hp / cell.maxHp, 0, 1), 5);
      }
      c.restore();
    }
  }

  function bakeStaticBase(c, type, vessels, walls, zones, mapH, hasLowerBank) {
    mapH = mapH || WORLD_H;
    var palettes = {
      skin: ['#683430', '#4f2424', '#331618'],
      muscle: ['#5d242a', '#481a20', '#311116'],
      liver: ['#562926', '#401d1c', '#2b1213'],
      lung: ['#383148', '#292438', '#1c1828'],
      trachea: ['#2d3c4e', '#202b3a', '#151c27'],
      heart: ['#5f1e2f', '#461523', '#2c0c16'],
      stomach: ['#5e3729', '#46261e', '#2e1814'],
      gut: ['#5d312c', '#452221', '#2c1517'],
      vessel: ['#4a181e', '#341016', '#210a0f']
    };
    var pal = palettes[type] || palettes.skin;
    var bg = c.createRadialGradient(WORLD_W * 0.5, mapH * 0.48, 120, WORLD_W * 0.5, mapH * 0.5, WORLD_W * 0.65);
    bg.addColorStop(0, pal[0]); bg.addColorStop(0.6, pal[1]); bg.addColorStop(1, pal[2]);
    c.fillStyle = bg;
    c.fillRect(0, 0, WORLD_W, mapH);

    // Subtle extracellular matrix dots + organic collagen fiber strands
    for (var i = 0; i < 620; i++) {
      var tx = hash(i * 13 + 7) * WORLD_W;
      var ty = hash(i * 29 + 3) * mapH;
      var tr = 14 + hash(i * 41) * 38;
      var tg = c.createRadialGradient(tx, ty, 1, tx, ty, tr);
      tg.addColorStop(0, i % 2 ? 'rgba(255, 182, 168, 0.055)' : 'rgba(16, 4, 10, 0.16)');
      tg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = tg;
      c.beginPath(); c.arc(tx, ty, tr, 0, TAU); c.fill();
    }
    c.save();
    c.lineCap = 'round';
    for (var f = 0; f < 46; f++) {
      var fx = hash(f * 61 + 5) * WORLD_W;
      var fy = hash(f * 83 + 11) * mapH;
      var fang = hash(f * 17) * TAU;
      var flen = 120 + hash(f * 23) * 180;
      c.strokeStyle = f % 2 ? 'rgba(255, 210, 198, 0.048)' : 'rgba(135, 214, 224, 0.036)';
      c.lineWidth = 1.4 + (f % 3) * 0.8;
      c.beginPath();
      c.moveTo(fx, fy);
      c.quadraticCurveTo(fx + Math.cos(fang + 0.4) * flen * 0.5, fy + Math.sin(fang + 0.4) * flen * 0.5,
        fx + Math.cos(fang) * flen, fy + Math.sin(fang) * flen);
      c.stroke();
    }
    c.restore();

    if (type === 'trachea') {
      // Subtle submucosal cell buffer band tint between trachea surface and blood vessel
      var bufGrad = c.createLinearGradient(0, 340, 0, 1070);
      bufGrad.addColorStop(0, 'rgba(115, 210, 222, 0.04)');
      bufGrad.addColorStop(0.5, 'rgba(130, 198, 224, 0.09)');
      bufGrad.addColorStop(1, 'rgba(170, 92, 108, 0.08)');
      c.fillStyle = bufGrad;
      c.fillRect(0, 340, WORLD_W, 730);
    }

    // Top epidermis layer bar for skin (matching Image 2!)
    if (type !== 'vessel') {
      var epiGrad = c.createLinearGradient(0, 0, 0, 74);
      epiGrad.addColorStop(0, '#9e6253');
      epiGrad.addColorStop(0.7, '#754038');
      epiGrad.addColorStop(1, '#4c2320');
      c.fillStyle = epiGrad;
      c.fillRect(0, 0, WORLD_W, 70);
      c.strokeStyle = 'rgba(245, 200, 178, 0.36)';
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, 70); c.lineTo(WORLD_W, 70); c.stroke();
    }

    // Blood vessel lumen
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    vessels.forEach(function (v) {
      c.strokeStyle = 'rgba(135, 30, 32, 0.5)';
      c.lineWidth = (v.hw + 14) * 2;
      c.beginPath(); c.moveTo(v.x1, v.y1); c.lineTo(v.x2, v.y2); c.stroke();
      c.strokeStyle = '#3b0509';
      c.lineWidth = v.hw * 2;
      c.beginPath(); c.moveTo(v.x1, v.y1); c.lineTo(v.x2, v.y2); c.stroke();
      c.strokeStyle = 'rgba(116, 14, 24, 0.62)';
      c.lineWidth = v.hw * 1.1;
      c.beginPath(); c.moveTo(v.x1, v.y1); c.lineTo(v.x2, v.y2); c.stroke();
    });
    c.restore();

    // Ground zones (fibrin webs, mucus, cilia, stomach acid)
    zones.forEach(function (z) {
      if (z.kind === 'fibrin') {
        var fg = c.createRadialGradient(z.x, z.y, 12, z.x, z.y, z.r);
        fg.addColorStop(0, 'rgba(255, 212, 118, 0.16)');
        fg.addColorStop(1, 'rgba(255, 212, 118, 0)');
        c.fillStyle = fg;
        c.beginPath(); c.arc(z.x, z.y, z.r, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(255, 219, 132, 0.42)';
        c.lineWidth = 1.6;
        for (var k = 0; k < 16; k++) {
          var a1 = hash(z.x + k * 7) * TAU;
          var a2 = a1 + 1.4 + hash(z.y + k * 13) * 2.2;
          c.beginPath();
          c.moveTo(z.x + Math.cos(a1) * z.r * 0.92, z.y + Math.sin(a1) * z.r * 0.92);
          c.lineTo(z.x + Math.cos(a2) * z.r * 0.92, z.y + Math.sin(a2) * z.r * 0.92);
          c.stroke();
        }
      } else if (z.kind === 'mucus') {
        var mg = c.createRadialGradient(z.x, z.y, 8, z.x, z.y, z.r);
        mg.addColorStop(0, 'rgba(155, 232, 152, 0.24)');
        mg.addColorStop(1, 'rgba(110, 196, 130, 0)');
        c.fillStyle = mg;
        c.beginPath(); c.arc(z.x, z.y, z.r, 0, TAU); c.fill();
      } else if (z.kind === 'acid') {
        var ag = c.createLinearGradient(z.x, z.y - z.h * 0.5, z.x, z.y + z.h * 0.5);
        ag.addColorStop(0, 'rgba(222, 235, 92, 0.30)');
        ag.addColorStop(1, 'rgba(182, 208, 62, 0.06)');
        c.fillStyle = ag;
        c.fillRect(z.x - z.w * 0.5, z.y - z.h * 0.5, z.w, z.h);
        c.font = '700 13px "PingFang SC", sans-serif';
        c.fillStyle = 'rgba(244, 255, 165, 0.72)';
        c.fillText('胃酸腐蚀区（灼伤非耐酸常规细菌，久留微伤己方）', z.x - 160, z.y - z.h * 0.35);
      } else if (z.kind === 'cilia') {
        c.fillStyle = 'rgba(115, 210, 222, 0.16)';
        c.fillRect(z.x - z.w * 0.5, z.y - z.h * 0.5, z.w, z.h);
        c.strokeStyle = 'rgba(145, 235, 244, 0.42)';
        c.lineWidth = 2;
        for (var cx = z.x - z.w * 0.5 + 14; cx < z.x + z.w * 0.5; cx += 18) {
          c.beginPath();
          c.moveTo(cx, z.y + z.h * 0.5);
          c.quadraticCurveTo(cx + 6, z.y, cx - 2, z.y - z.h * 0.5 + 8);
          c.stroke();
        }
      }
    });

    // Slim columnar brick-like endothelial walls (Image 1 bottom-right!)
    walls.forEach(function (w, wi) {
      if (w.kind === 'island') {
        drawEndothelialIsland(c, w);
        return;
      }
      drawSlimEndothelialWall(c, w.ax, w.ay, w.bx, w.by, w.r * 1.9, wi);
    });

    // Subtle orientation watermarks
    c.save();
    c.font = '600 14px "PingFang SC", sans-serif';
    c.fillStyle = 'rgba(255, 228, 214, 0.34)';
    if (type !== 'vessel') {
      if (type === 'trachea') {
        c.fillText('薄壁血管通道 · 上侧窄缝通往细胞缓冲带 ↑', 165, VESSEL_Y + 5);
        c.fillText('气管-血管细胞缓冲带（病原可穿纤毛侵入并感染）', 165, 382);
      } else {
        c.fillText('薄壁血管通道 · 两侧窄缝均可穿过 ↕', 165, VESSEL_Y + 5);
      }
    } else {
      c.fillText('主动脉与淋巴加速干道 · 顺流漂浮增伤 →', 160, 560);
    }
    c.restore();
  }

  function drawSlimEndothelialWall(c, ax, ay, bx, by, thick, seed) {
    var dx = bx - ax, dy = by - ay;
    var len = Math.hypot(dx, dy);
    if (len < 4) return;
    var ang = Math.atan2(dy, dx);
    c.save();
    c.translate(ax, ay);
    c.rotate(ang);
    c.fillStyle = 'rgba(34, 8, 10, 0.65)';
    c.fillRect(-2, -thick * 0.55, len + 4, thick * 1.1);
    var cursor = 0, idx = 0;
    while (cursor < len) {
      var cw = 18 + hash(seed * 91 + idx * 17) * 14;
      if (cursor + cw > len) cw = len - cursor;
      var ch = thick * (0.88 + hash(seed * 37 + idx * 23) * 0.18);
      var grad = c.createLinearGradient(cursor, -ch * 0.5, cursor, ch * 0.5);
      grad.addColorStop(0, '#ce7056');
      grad.addColorStop(0.5, '#9f4334');
      grad.addColorStop(1, '#68211b');
      c.fillStyle = grad;
      c.beginPath();
      c.roundRect(cursor + 0.6, -ch * 0.5, Math.max(2, cw - 1.2), ch, 2.5);
      c.fill();
      c.strokeStyle = 'rgba(54, 12, 12, 0.72)';
      c.lineWidth = 1;
      c.stroke();
      cursor += cw;
      idx++;
    }
    c.restore();
  }

  function drawEndothelialIsland(c, w) {
    var dx = w.bx - w.ax, dy = w.by - w.ay;
    var len = Math.hypot(dx, dy);
    var ang = Math.atan2(dy, dx);
    c.save();
    c.translate(w.ax, w.ay);
    c.rotate(ang);
    var grad = c.createRadialGradient(len * 0.5, 0, 8, len * 0.5, 0, w.r * 1.4);
    grad.addColorStop(0, '#8d3a30'); grad.addColorStop(0.75, '#64201c'); grad.addColorStop(1, '#3f1112');
    c.fillStyle = grad;
    c.beginPath(); c.roundRect(-w.r, -w.r, len + w.r * 2, w.r * 2, w.r); c.fill();
    c.strokeStyle = '#c4674e'; c.lineWidth = 5; c.stroke();
    c.restore();
  }

  window.TissueTerrain = {
    WORLD_W: WORLD_W,
    WORLD_H: WORLD_H,
    build: build
  };
}());

;
(function () {
  'use strict';

  var VIEW_W = 1040;
  var VIEW_H = 585;
  var STEP = 1 / 60;
  var TAU = Math.PI * 2;
  var DASH_COOLDOWN = { macrophage: 5.5, neutrophil: 6.5, nk: 9, dc: 10, eosinophil: 9.5 };

  var ANTIBODY_RANGE = 520;
  var PLASMA_DEF = { hp: 62, speed: 108, r: 13, range: ANTIBODY_RANGE, attackCd: 0.78, damage: 11, color: '#ffc86a' };

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function angleDiff(current, target) {
    var delta = target - current;
    return Math.atan2(Math.sin(delta), Math.cos(delta));
  }
  function lerpAngle(current, target, factor) {
    return current + angleDiff(current, target) * factor;
  }
  function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function direction(x, y) {
    var d = Math.hypot(x, y) || 1;
    return { x: x / d, y: y / d };
  }
  function toward(a, b) { return direction(b.x - a.x, b.y - a.y); }
  function offset(p, dx, dy) { return { x: p.x + dx, y: p.y + dy }; }

  function pointToLine(x, y, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay;
    var t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    return Math.hypot(x - ax - dx * t, y - ay - dy * t);
  }

  function intersectsSolid(a, b, solid, pad) {
    var radius = solid.r + pad;
    if (Math.max(a.x, b.x) + radius < Math.min(solid.ax, solid.bx) ||
        Math.min(a.x, b.x) - radius > Math.max(solid.ax, solid.bx) ||
        Math.max(a.y, b.y) + radius < Math.min(solid.ay, solid.by) ||
        Math.min(a.y, b.y) - radius > Math.max(solid.ay, solid.by)) return false;
    var dx = b.x - a.x, dy = b.y - a.y;
    var sx = solid.bx - solid.ax, sy = solid.by - solid.ay;
    var cross = dx * sy - dy * sx;
    if (Math.abs(cross) > 0.001) {
      var ax = solid.ax - a.x, ay = solid.ay - a.y;
      var t = (ax * sy - ay * sx) / cross;
      var u = (ax * dy - ay * dx) / cross;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return true;
    }
    return pointToLine(a.x, a.y, solid.ax, solid.ay, solid.bx, solid.by) < radius ||
      pointToLine(b.x, b.y, solid.ax, solid.ay, solid.bx, solid.by) < radius ||
      pointToLine(solid.ax, solid.ay, a.x, a.y, b.x, b.y) < radius ||
      pointToLine(solid.bx, solid.by, a.x, a.y, b.x, b.y) < radius;
  }

  function circle(ctx, x, y, r, fill, stroke, width) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width || 1; ctx.stroke(); }
  }

  function line(ctx, x, y, endX, endY, color, width) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function create(canvas, config, callbacks) {
    var ctx = canvas.getContext('2d');
    var world = window.BodyWorldData;
    var data = window.ImmuneData;
    var species = Object.assign({}, data.species, {
      cancer: { name: '癌细胞', hp: 48, speed: 47, r: 15, color: '#db87ff' },
      parasite: { name: '巨型寄生虫', hp: 1550, speed: 18, r: 36, color: '#ffac76' },
      parasite_egg: { name: '寄生虫卵', hp: 260, speed: 0, r: 18, color: '#e5a4ff' }
    });
    var tier = world.difficultyTiers[config.difficulty] || world.difficultyTiers.mid;
    var maxBCells = Number.isFinite(config.bCellLimit) && config.bCellLimit > 0 ? config.bCellLimit : tier.bCells;
    var neighborThreat = Number(config.neighborThreat) || 0;
    var emergencyBoost = !!config.emergencyBoost;
    var emStat = emergencyBoost ? 1.05 : 1;
    var emCd = emergencyBoost ? (1 / 1.05) : 1;
    var emDef = emergencyBoost ? 0.95 : 1;
    var waveScale = config.mode === 'story' ? (config.track === 'dark' ? 2 : 1.3) : (tier.enemyMult + neighborThreat * 0.15);
    var render = window.ImmuneRender;
    var art = window.PatrolArt;
    var roam = !!config.roam;
    var spectator = !!config.spectator;
    var introText = !spectator && config.introText && config.introText.length ? config.introText : [];
    if (!spectator && !config.roam && !introText.length && (config.eventType === 'cancer' || config.eventType === 'parasite')) {
      introText = [config.title, config.brief];
    }
    var introDuration = 3.6;
    var introTimer = 0;
    var introCaption = -1;
    var introOrigin;
    var bodyState = Object.assign({}, world.bodyStates.normal, config.bodyState);
    var eventType = roam ? 'infection' : config.eventType || 'infection';
    var terrain = typeof config.terrain === 'object' && config.terrain ? config.terrain :
      window.TissueTerrain.build(config.terrain || world.organs[config.organId].terrain,
        { eventType: eventType, organId: config.organId });
    var hostCells = terrain.hostCells || [];
    var bindings = [], alerts = [];
    var infectionReady = 2, bCount = 0;
    var node = terrain.isFullVessel ? { x: 620, y: 640 } : { x: 860, y: terrain.spawnPoint.y - 152 };
    var lymphGates = terrain.isFullVessel ? [{ x: 315, y: 640 }, { x: 910, y: 554 }, { x: 910, y: 726 }] :
      terrain.gaps.map(function (gap) { return gap.exit; });
    var terminalCleared = false;
    var terminalWave = 0;
    var nextTerminalWave = Infinity;
    var repairSeconds = Number.isFinite(config.repairSeconds) && config.repairSeconds > 0 ? config.repairSeconds : 32;
    if (eventType !== 'wound') repairSeconds = 0;
    var woundOpen = eventType === 'wound';
    var woundRepair = 0;
    var nextWoundWarning = 0;
    var nextReinforcement = 6.2;
    var nextReplication = 8.5;
    var portalHover = null;
    var portalDwell = 0;
    var portalTriggered = false;
    var boostState = {
      antigenReach: 1, bcellCloneTimeMult: 1, antibodyDurationMult: 1,
      flowResist: 1, speedMult: 1, damageMult: 1, digestHealBonus: 0, hpMult: 1,
      flareCdMult: 1, infectedDamageMult: 1, enzymeSpeedMult: 1
    };
    var appliedBoosts = new Set();
    var boostMilestones = [false, false];
    var pendingBoosts = null;
    var solids;
    var gridVersion;
    var commander = world.commanders[config.commanderId] || world.commanders.macrophage;
    var player = spectator ? null : makePlayer();
    var allies = [];
    var enemies = [];
    var probiotics = [];
    var orbs = [];
    var antigens = [];
    var shots = [];
    var nets = [];
    var effects = [];
    var particles = [];
    var floaters = [];
    var shakeMag = 0;
    var fields = new Map();
    var boss = null;
    var bosses = [];
    var kills = 0;
    var totalEnemies = 0;
    var time = 0;
    var nextHud = 0;
    var nextField = 0;
    var nextTrail = 0;
    var dashUntil = 0;
    var dashReadyAt = 0;
    var dashAngle = 0;
    var flareReadyAt = 0;
    var nkOverdriveUntil = 0;
    var eoCharges = 0;
    var secondSkillReadyAt = 0;
    var guard = null;
    var order = 'engage';
    var keys = {};
    var pointer = {};
    var running = false;
    var destroyed = false;
    var completed = false;
    var settled = false;
    var outcome = null;
    var viewW = VIEW_W;
    var viewH = VIEW_H;
    var frameId = null;
    var previous = null;
    var accumulator = 0;
    var activeGap = null;
    var nearGap = null;
    var inVessel = true;
    var nextAllySlot = 0;
    var cam;
    callbacks = callbacks || {};

    function sound(name) { if (window.ImmuneAudio) window.ImmuneAudio.play(name); }
    function banner(message, tone) { if (callbacks.onBanner) callbacks.onBanner(message, tone); }

    function makeCell(type, def, position, level) {
      var maxHp = Math.round(def.hp * (1 + (level - 1) * 0.23) * boostState.hpMult * emStat);
      return {
        type: type, def: def, x: position.x, y: position.y, r: def.r, hp: maxHp, maxHp: maxHp,
        speed: def.speed * (1 + (level - 1) * 0.07) * emStat, level: level, angle: 0, targetAngle: 0, motion: 0,
        maxEnzymes: def.maxEnzymes || (type === 'neutrophil' ? 10 : 0),
        enzymes: def.maxEnzymes || (type === 'neutrophil' ? 10 : 0), enzymeProgress: 0,
        attackIn: 0, buffUntil: 0, hasteUntil: 0, rallyUntil: 0, invulnerableUntil: 0, biteTime: -1,
        canCaptureAntigen: def.canCaptureAntigen === true, hasAntigen: false, lastCombatAt: -Infinity,
        damage: (def.damage || 0) * (1 + (level - 1) * 0.30) * emStat
      };
    }

    function makePlayer() {
      var cell = makeCell(commander.id, commander, terrain.spawnPoint, 1);
      cell.cargo = [];
      return cell;
    }

    function spawnAllies(entries, arriving) {
      var vesselSlot = 0, garrisonSlot = 0;
      entries.forEach(function (entry) {
        var def = world.allyUnits[entry.type];
        if (entry.type === 'bcell' && bCount >= maxBCells) return;
        if (!def || (arriving && entry.uid && allies.some(function (ally) {
          return ally.uid === entry.uid && ally.hp > 0;
        }))) return;
        var garrison = !arriving && entry.source === 'garrison';
        var index = garrison ? garrisonSlot++ : vesselSlot++;
        var row = Math.floor(index / 3);
        var position = offset(terrain.spawnPoint, -28 - row * 14, (index % 3 - 1) * 24);
        if (garrison) {
          var advance = terrain.isFullVessel ? -68 - row * 30 : 30 + row * 24;
          position = offset(terrain.tissueEntry, advance, (index % 3 - 1) * 32);
        }
        var ally = addAlly(entry.type, def, position, clamp(entry.level || 1, 1, 3), entry.source);
        ally.uid = entry.uid;
        if (entry.type === 'bcell') return;
        ally.waiting = !terrain.isFullVessel && !garrison && !spectator;
        if (spectator && !garrison) {
          ally.x = terrain.tissueEntry.x + row * 35;
          ally.y = terrain.tissueEntry.y + (index % 3 - 1) * 38;
          terrain.resolveCollision(ally, true);
        }
        ally.home = { x: ally.x, y: ally.y };
        if (!ally.waiting) ally.garrisonAnchor = true;
      });
      while (!roam && bCount < maxBCells) {
        addAlly('bcell', world.allyUnits.bcell, node, 1, 'resident');
      }
    }

    function addAlly(type, def, position, level, source) {
      var ally = makeCell(type, def, position, level);
      ally.source = source;
      ally.slot = nextAllySlot++;
      ally.supportAt = time + (type === 'dc' ? 10 : 5) * bodyState.aiCdMult * emCd;
      if (type === 'bcell') {
        ally.clonesMade = 0;
        ally.maxClones = 2;
        ally.x = node.x + (bCount - (maxBCells - 1) / 2) * 33;
        ally.y = node.y;
        bCount++;
        ally.activated = false;
        ally.dividingUntil = 0;
      }
      terrain.resolveCollision(ally, true);
      allies.push(ally);
      return ally;
    }

    function spawnEnemy(kind, position, options) {
      var def = species[kind];
      if (!def) return null;
      options = options || {};
      var hp = Math.max(1, Math.round(def.hp * (options.elite && !options.boss ? 1.4 : 1) *
        bodyState.enemyHpMult * (options.hpMult || 1)));
      var enemy = {
        kind: kind, x: position.x, y: position.y, hp: hp, max: hp, r: def.r, angle: 0, targetAngle: 0,
        speed: def.speed + (kind === 'parasite_egg' ? 0 : (options.boss ? 28 : 16)), attackIn: 0, hurt: 0, rootUntil: 0,
        slowUntil: 0, antibodyUntil: 0, infectAt: 0, mark: false, alerted: false, boss: !!options.boss, elite: !!options.elite,
        stray: !!options.stray, home: position, rushAt: time + 4.5, rushUntil: 0, warningUntil: 0
      };
      if (kind === 'parasite') {
        var adultMaxHp = hp;
        var adultMaxShield = 620;
        var adultSpeed = def.speed + 28;
        enemy.adultMaxHp = adultMaxHp;
        enemy.adultMaxShield = adultMaxShield;
        enemy.adultSpeed = adultSpeed;
        if (options.juvenile) {
          enemy.juvenile = true;
          enemy.max = Math.max(1, Math.round(adultMaxHp * 0.7));
          enemy.hp = enemy.max;
          enemy.maxShield = Math.round(adultMaxShield * 0.7);
          enemy.shield = enemy.maxShield;
          enemy.speed = adultSpeed * 0.7;
          enemy.r = Math.round(def.r * 0.7);
          enemy.matureAt = 0;
        } else {
          enemy.juvenile = false;
          enemy.maxShield = adultMaxShield;
          enemy.shield = adultMaxShield;
          enemy.speed = adultSpeed;
          enemy.cellsDestroyed = 0;
        }
      }
      if (kind === 'parasite_egg') {
        enemy.maxShield = 120;
        enemy.shield = 120;
        enemy.shieldRegen = 4;
        enemy.hatchAt = time + 15;
        enemy.speed = 0;
      }
      if (kind === 'cancer') {
        enemy.r = options.radius || def.r;
        enemy.generation = options.generation || 0;
        enemy.divisions = Math.max(0, 3 - enemy.generation);
        enemy.divideAt = time + 4;
      }
      if (kind === 'latent') {
        enemy.hidden = true;
        enemy.load = 1;
        enemy.burstTimer = 12;
      }
      enemy.infectAt = kind === 'cancer' ? (time + 1.5) : (time + 2 + Math.random() * 4);
      resolveEnemy(enemy);
      enemies.push(enemy);
      if (enemy.boss) bosses.push(enemy);
      totalEnemies++;
      return enemy;
    }

    function fittingSpawn(candidate, radius, vesselRequired) {
      if (candidate.x < radius + 14 || candidate.x > terrain.width - radius - 14 ||
          candidate.y < radius + 14 || candidate.y > terrain.height - radius - 14) return false;
      if (!!terrain.pointInVessel(candidate.x, candidate.y) !== vesselRequired) return false;
      return !activeSolids().some(function (solid) { return intersectsSolid(candidate, candidate, solid, radius + 2); });
    }

    function spawnBattle() {
      var deployed = spectator && config.mode === 'free' && !roam && config.garrison ? config.garrison : config.squad;
      if (spectator && config.mode === 'free' && !roam &&
          !(deployed || []).some(function (a) { return a.type !== 'bcell'; })) {
        deployed = (deployed || []).concat([{ type: 'neutrophil', source: 'patrol' }]);
      }
      spawnAllies(deployed || [], false);
      var remainingStrays = terrain.isFullVessel || spectator ? 0 : 2;
      (roam ? [] : config.waves || []).forEach(function (wave, waveIndex) {
        var def = species[wave.kind];
        if (!def) return;
        var pocket = terrain.pickEnemySpawn(Math.random);
        var count = Math.round(wave.count * waveScale);
        for (var i = 0; i < count; i++) {
          var stray = remainingStrays > 0 && !data.infected(wave.kind) && !data.capsule(wave.kind);
          var position;
          if (stray) {
            position = offset(terrain.spawnPoint, 100 + (2 - remainingStrays) * 75, 50 + (2 - remainingStrays) * 30);
            remainingStrays--;
          } else {
            // A wave occupies small pockets around several valid spawn points.
            if (i > 0 && i % 2 === 0) pocket = terrain.pickEnemySpawn(Math.random, def.r);
            var angle = Math.random() * TAU, radius = 24 + 56 * Math.random();
            position = offset(pocket, Math.cos(angle) * radius, Math.sin(angle) * radius);
            if (!fittingSpawn(position, def.r, terrain.isFullVessel)) position = terrain.pickEnemySpawn(Math.random, def.r);
          }
          spawnEnemy(wave.kind, position, {
            stray: stray, elite: !stray && (wave.kind === 'acineto' || (wave.kind === 'rod' && waveIndex > 0 && i === count - 1))
          });
        }
      });
      if (eventType === 'cancer') {
        var seed = nearest({ x: 1160, y: 415 }, hostCells, Infinity);
        if (seed) convertCell(seed);
        var lowerSeed = nearest({ x: 1790, y: 1680 }, hostCells, Infinity, null, function (c) {
          return c.state === 'healthy' && c.y > terrain.spawnPoint.y;
        });
        if (lowerSeed) convertCell(lowerSeed);
      }
      if (!roam && (config.boss || (config.bossCount || 0) > 0 || config.difficulty === 'extreme')) {
        var totalBosses = Math.max(config.boss ? 1 : 0, Number(config.bossCount) || (config.difficulty === 'extreme' ? 2 : 0));
        var extraPool = ['boss_crypto', 'boss_cdiff', 'boss_biofilm', 'boss'];
        for (var bi = 0; bi < totalBosses; bi++) {
          var kind;
          if (bi === 0 && typeof config.boss === 'string' && species[config.boss]) {
            kind = config.boss;
          } else {
            kind = extraPool[(bi + (config.boss === extraPool[0] ? 1 : 0)) % extraPool.length];
            if (!species[kind]) kind = 'boss';
          }
          var bossR = species[kind].r;
          var bossPos = terrain.pickEnemySpawn(Math.random, bossR);
          for (var i = 0; i < 12; i++) {
            var candidate = terrain.pickEnemySpawn(Math.random, bossR);
            var preferred = kind === 'parasite'
              ? distance(candidate, { x: 1130, y: 550 }) < distance(bossPos, { x: 1130, y: 550 })
              : candidate.x > bossPos.x;
            if (preferred && fittingSpawn(candidate, bossR, terrain.isFullVessel)) bossPos = candidate;
          }
          var spawnedBoss = spawnEnemy(kind, bossPos, { boss: true, elite: true });
          if (!boss) boss = spawnedBoss;
        }
      }
      if (terrain.type === 'gut') {
        for (var j = 0; j < 3; j++) {
          var home = terrain.pickEnemySpawn(Math.random, 12);
          probiotics.push({ kind: 'bifido', x: home.x, y: home.y, home: home, r: 11, speed: 91, angle: 0, slot: j, bumpAt: 0 });
        }
      }
      var ratioInfected = roam ? 0 : (Number(config.initialInfectedRatio) > 0
        ? Math.max(1, Math.round(hostCells.length * Number(config.initialInfectedRatio)))
        : (config.difficulty === 'extreme' ? Math.max(1, Math.round(hostCells.length / 3)) : 0));
      var initLatent = roam ? 0 : Math.min(hostCells.length, Math.max(0, Math.floor(Number(config.initialLatentCells) || 0)));
      var initTotal = Math.min(hostCells.length, Math.max(ratioInfected, initLatent));
      for (var lc = 0; lc < initTotal; lc++) {
        var hc = hostCells[Math.floor(lc * hostCells.length / initTotal)];
        if (hc.state !== 'healthy') continue;
        hc.state = ratioInfected > initLatent && lc % 2 === 1 ? 'infected' : 'latent';
        hc.hp = 52;
        hc.load = 1;
        hc.burstMax = hc.burstTimer = 12;
      }
    }

    function cameraAt(point) {
      return {
        x: clamp(point.x - viewW * 0.5, 0, Math.max(0, terrain.width - viewW)),
        y: clamp(point.y - viewH * 0.5, 0, Math.max(0, terrain.height - viewH))
      };
    }

    function cameraTarget() {
      if (player) return cameraAt(player);
      var active = allies.filter(function (ally) { return ally.hp > 0; });
      var focus = active.find(function (ally) { return time - ally.lastCombatAt < 2; }) || active.find(function (a) { return a.type !== 'bcell'; });
      if (!focus) return cameraAt(boss && boss.hp > 0 ? boss : enemies[0] || terrain.tissueEntry);
      var enemy = nearest(focus, enemies, 430);
      return cameraAt(enemy ? offset(focus, (enemy.x - focus.x) * 0.4, (enemy.y - focus.y) * 0.4) : focus);
    }

    function activeSolids() {
      var version = terrain.getGridVersion();
      if (version !== gridVersion) {
        gridVersion = version;
        solids = terrain.getActiveSolids();
        fields.clear();
      }
      return solids;
    }

    function clearPath(a, b, pad, ignoredSolid) {
      return !activeSolids().some(function (solid) {
        return solid !== ignoredSolid && solid !== a && solid !== b && intersectsSolid(a, b, solid, pad);
      });
    }

    function hostContact(cell, host) {
      var dx = host.bx - host.ax, dy = host.by - host.ay;
      var t = clamp(((cell.x - host.ax) * dx + (cell.y - host.ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      return { x: host.ax + t * dx, y: host.ay + t * dy };
    }

    function meleeTarget(cell, target, reach, checkArc) {
      var point = target.isCellObstacle ? hostContact(cell, target) : target;
      var range = target.isCellObstacle && cell === player ? cell.r + 2 : reach;
      var arc = cell.type === 'neutrophil' ? 50 : cell.type === 'macrophage' ? 90 : 180;
      return distance(cell, point) <= range + target.r &&
        (checkArc === false || Math.abs(angleDiff(cell.angle, Math.atan2(point.y - cell.y, point.x - cell.x))) <= arc * Math.PI / 180) &&
        clearPath(cell, point, 0, target);
    }

    function navigate(entity, target, friendly) {
      if (clearPath(entity, target, Math.max(4, entity.r + 1))) return toward(entity, target);
      var key = [friendly ? 1 : 0, Math.floor(target.x / 40), Math.floor(target.y / 40)].join(':');
      var field = fields.get(key);
      if (!field) {
        field = terrain.computeFlowField(target.x, target.y, friendly);
        fields.set(key, field);
      }
      return terrain.sampleFlow(field, entity.x, entity.y, target.x, target.y);
    }

    function nearest(origin, choices, limit, score, accept) {
      var best = null, bestScore = Infinity;
      choices.forEach(function (choice) {
        if (choice.hp <= 0) return;
        var d = distance(origin, choice);
        if (d > limit || (accept && !accept(choice))) return;
        var rank = score ? score(choice, d) : d;
        if (rank < bestScore) { best = choice; bestScore = rank; }
      });
      return best;
    }

    function isInfectedCell(cell) {
      return cell.state === 'infected' || cell.state === 'latent';
    }

    function isAntibodyUnit(cell) {
      return cell.type === 'plasma' || (cell.type === 'bcell' && cell.activated);
    }

    function nkPriority(enemy, d) {
      if (isInfectedCell(enemy)) return d - 290;
      return d - (enemy.boss ? 260 : data.infected(enemy.kind) ? 200 : enemy.elite ? 110 : 0);
    }

    function unexposed(cell) {
      return cell.state === 'latent' || !!cell.hidden;
    }

    function combatTarget(attacker, limit, accept) {
      var antibody = isAntibodyUnit(attacker);
      return nearest(attacker, enemies.concat(hostCells), limit, function (target, d) {
        if (antibody) {
          var infected = target.isCellObstacle || data.infected(target.kind);
          var tagged = target.iggPending || target.antibodyUntil > time || target.exposedUntil > time;
          return d + (tagged ? 20000 : infected ? 10000 : 0);
        }
        if (attacker.type === 'eosinophil') {
          if (d > 195) return d;
          var barrier = data.capsule(target.kind) && !target.digestMark && !(target.antibodyUntil > time)
            ? target.hp * (1 / 0.62 - 1) : target.shield || 0;
          return -(target.hp + barrier) + d / 10000;
        }
        if (target.exposedUntil > time) return d - terrain.width - terrain.height;
        return attacker.type === 'nk' ? nkPriority(target, d) : d;
      }, function (target) {
        if (target.isCellObstacle && !isInfectedCell(target)) return false;
        if (unexposed(target) && !antibody) return false;
        return !accept || accept(target);
      });
    }

    function woundsRepaired() {
      return eventType === 'wound' ? clamp(woundRepair / repairSeconds * 100, 0, 100) : 100;
    }

    function updateEnzymes(cell, dt) {
      if (cell.enzymes >= cell.maxEnzymes) return;
      cell.enzymeProgress += dt;
      var interval = 0.5 * emCd / boostState.enzymeSpeedMult;
      while (cell.enzymeProgress + 1e-8 >= interval && cell.enzymes < cell.maxEnzymes) {
        cell.enzymeProgress -= interval;
        cell.enzymes++;
      }
      if (cell.enzymes === cell.maxEnzymes) cell.enzymeProgress = 0;
    }

    function aim(cell, target, duration) {
      cell.targetAngle = Math.atan2(target.y - cell.y, target.x - cell.x);
      cell.aimUntil = time + duration;
    }

    function separation(entity, neighbors, gap) {
      var x = 0, y = 0;
      neighbors.forEach(function (other) {
        if (other === entity || other.hp <= 0) return;
        var d = distance(entity, other);
        var space = entity.r + other.r + 12;
        if (d >= space) return;
        var vector = d > 0.01 ? toward(other, entity) : direction(Math.cos(entity.slot || 0), Math.sin(entity.slot || 0));
        var weight = (1 - d / space) * (gap ? 0.45 : 1);
        x += vector.x * weight;
        y += vector.y * weight;
      });
      return { x: x, y: y };
    }

    function emit(x, y, count, color, speed) {
      for (var i = 0; i < count && particles.length < 450; i++) {
        var angle = Math.random() * TAU;
        var velocity = speed * (0.3 + Math.random() * 0.7);
        var life = 0.24 + 0.48 * Math.random();
        particles.push({ x: x, y: y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity,
          color: color, life: life, maxLife: life, r: 1 + Math.random() * 2.8 });
      }
    }

    function ring(x, y, radius, color, duration) {
      effects.push({ kind: 'ring', x: x, y: y, radius: radius, color: color, born: time, end: time + duration });
    }

    function addFloater(x, y, text, color, scale) {
      if (floaters.length >= 42) floaters.shift();
      floaters.push({ x: x + (Math.random() - 0.5) * 14, y: y - 12, text: text, color: color || '#fff4cf',
        scale: scale || 1, born: time, end: time + 0.85 });
    }

    function addShake(amount) {
      shakeMag = Math.min(12, Math.max(shakeMag, amount));
    }

    function movement(entity, move, speed, friendly, dt) {
      var flow = terrain.flowAt(entity.x, entity.y, time, friendly, woundsRepaired());
      var flowLength = Math.hypot(flow.vx, flow.vy) || 1;
      var dot = (move.x * flow.vx + move.y * flow.vy) / flowLength;
      var currentBonus = 1;
      var downstream = flow.inVessel && friendly && dot > 0.35;
      entity.downstream = downstream;
      if (flow.inVessel && friendly) currentBonus = downstream ? 1.45 : dot < -0.35 ? 0.65 : 1;
      var drift = entity === player ? 0.70 : friendly ? 0.46 : 0.60;
      if (entity.waiting && !move.x && !move.y) drift *= 0.35;
      if (friendly) {
        speed *= boostState.speedMult * bodyState.speedMult;
        if (!flow.inVessel && (woundOpen || terrain.type === 'lung')) drift *= boostState.flowResist;
      }
      if (!friendly && time < entity.rootUntil) { speed = 0; drift = 0; }
      var rate = speed * currentBonus * terrain.speedModifierAt(entity.x, entity.y, friendly, entity.r);
      var dx = move.x * rate + flow.vx * drift;
      var dy = move.y * rate + flow.vy * drift;
      entity.prevX = entity.x;
      entity.prevY = entity.y;
      entity.x += dx * dt;
      entity.y += dy * dt;
      var collision = friendly ? terrain.resolveCollision(entity, true) : resolveEnemy(entity);
      if (friendly) entity.squeezeBlend = (entity.squeezeBlend || 0) +
        ((entity.squeezing ? 1 : 0) - (entity.squeezeBlend || 0)) * (1 - Math.exp(-dt * 24));
      var movedX = entity.x - entity.prevX, movedY = entity.y - entity.prevY;
      var netSpeed = Math.hypot(movedX, movedY) / dt;
      var hasIntent = Math.hypot(move.x, move.y) > 0.15;
      if (entity === player && hasIntent) {
        entity.targetAngle = Math.atan2(move.y, move.x);
      } else if (!(entity.aimUntil > time) && entity !== player && hasIntent) {
        if (netSpeed > 28 && movedX * dx + movedY * dy > 0) {
          entity.targetAngle = Math.atan2(movedY, movedX);
        }
      }
      entity.angle = lerpAngle(entity.angle, entity.targetAngle, 1 - Math.exp(-dt * 12));
      entity.motion += (Math.min(1, netSpeed / 220) - entity.motion) * (1 - Math.exp(-dt * 10));
      var zone = terrain.flowAt(entity.x, entity.y, time, friendly, woundsRepaired());
      if (entity.hp > 0 && zone.inAcid && (friendly || entity.kind !== 'pylori')) {
        var acidInterval = friendly ? 0.9 : 0.5;
        entity.acidTime = (entity.acidTime || 0) + dt;
        if (entity.acidTime + 1e-8 >= acidInterval) {
          entity.acidTime -= acidInterval;
          if (friendly) hurt(entity, 2, true);
          else damageEnemy(entity, 4, entity);
        }
      } else entity.acidTime = 0;
      if (friendly && !roam && bodyState.selfBurn) hurt(entity, bodyState.selfBurn * dt, true);
      if (entity === player && downstream && time >= nextTrail) {
        emit(player.x - move.x * 15, player.y - move.y * 15, 2, '#a5ffeb', 31);
        nextTrail = time + 0.055;
      }
      if (friendly && entity.hp > 0 && woundOpen &&
          zone.inWoundDanger && time >= (entity.nextWoundHit || 0)) {
        entity.nextWoundHit = time + 0.6;
        hurt(entity, 7);
        if (time >= nextWoundWarning) {
          nextWoundWarning = time + 4;
          banner('⚠ 过于靠近皮肤破口！血液外流拉扯中，请后撤！', 'warn');
        }
      }
      return collision;
    }

    function resolveEnemy(enemy) {
      return terrain.resolveCollision(enemy, false);
    }

    function heal(cell, points) {
      cell.hp = Math.min(cell.maxHp, cell.hp + points);
      if (points > 0) {
        cell.parasiteTimer = 0;
      }
    }

    function attackPower(cell) {
      return cell.buffUntil > time ? 1.35 : 1;
    }

    function dropAntigen(target) {
      if (antigens.length >= 18) antigens.shift();
      antigens.push({ x: target.x, y: target.y, life: 22, r: 7 });
    }

    function hitHost(cell, damage, antibody) {
      if (!isInfectedCell(cell)) return false;
      if (antibody) {
        var revealed = cell.state === 'latent';
        cell.state = 'infected';
        cell.exposedUntil = time + 9 * boostState.antibodyDurationMult;
        if (revealed) {
          ring(cell.x, cell.y, cell.r + 18, '#8dfff9', 0.62);
          addFloater(cell.x, cell.y - cell.r, '识破!', '#7dfff2', 1.15);
          banner('抗体识破潜伏细胞！AI 已锁定目标', 'good');
        }
      }
      cell.hp = Math.max(0, cell.hp - damage * boostState.infectedDamageMult);
      if (cell.hp > 0) return false;
      releaseCell(cell, true);
      return true;
    }

    function hit(enemy, damage, from, pierce, antibody, splash) {
      if (unexposed(enemy) && !antibody && !splash) return false;
      damage *= boostState.damageMult;
      if (enemy.state) return hitHost(enemy, damage, antibody);
      if (enemy.hp <= 0) return false;
      if (antibody) {
        enemy.hidden = false;
        enemy.antibodyUntil = time + 6.5 * boostState.antibodyDurationMult;
        enemy.mark = true;
        enemy.slowUntil = time + 2.6;
      }
      if (enemy.kind === 'parasite_egg') {
        if (pierce || !(enemy.shield > 0)) {
          return damageEnemy(enemy, damage, from);
        }
        // 1.3 F: Egg has 90% DR shield that absorbs 80% of incoming non-pierce attack damage
        var absorbedRaw = damage * 0.80;
        var shieldLoss = absorbedRaw * 0.10;
        var toHp = damage * 0.20;
        if (shieldLoss > enemy.shield) {
          var leftoverRaw = (shieldLoss - enemy.shield) * 10;
          enemy.shield = 0;
          toHp += leftoverRaw;
        } else {
          enemy.shield -= shieldLoss;
        }
        return damageEnemy(enemy, toHp, from);
      }
      if (enemy.kind === 'parasite') {
        var absorbed = pierce ? 0 : Math.min(enemy.shield, damage * 0.55);
        enemy.shield -= absorbed;
        return damageEnemy(enemy, damage - absorbed, from);
      }
      var marked = enemy.antibodyUntil > time;
      var shielded = !marked && !enemy.digestMark && data.capsule(enemy.kind);
      var shield = pierce ? 1 : shielded ? 0.62 : enemy.boss && enemy.hp > enemy.max * 0.3 ? 0.82 : 1;
      return damageEnemy(enemy, damage * shield * (marked ? 1.35 : 1), from);
    }

    function damageEnemy(enemy, damage, from) {
      if (enemy.hp <= 0) return false;
      enemy.hp = Math.max(0, enemy.hp - damage);
      enemy.hurt = 0.09;
      enemy.impact = Math.atan2(enemy.y - from.y, enemy.x - from.x);
      enemy.alerted = true;
      if (damage >= 8 && (from === player || enemy.boss || damage >= 28)) {
        addFloater(enemy.x, enemy.y - enemy.r, '-' + Math.round(damage),
          from === player ? (damage >= 35 ? '#ffdf78' : '#ffffff') : '#ffb9cf', damage >= 35 ? 1.12 : 0.94);
      }
      if (!enemy.hp) {
        if (enemy.kind === 'latent' && !enemy.released) releaseCell(enemy, true);
        enemy.dead = true;
        kills++;
        dropAntigen(enemy);
        emit(enemy.x, enemy.y, enemy.boss ? 45 : 9, species[enemy.kind].color, enemy.boss ? 168 : 80);
        if (enemy.boss) {
          ring(enemy.x, enemy.y, 168, '#e4bdff', 0.65);
          addShake(9);
          addFloater(enemy.x, enemy.y - enemy.r, '首领击破!', '#ffde82', 1.3);
          sound('burst');
        }
      }
      return !enemy.hp;
    }

    function hurt(cell, damage, periodic) {
      if (cell.hp <= 0 || (!periodic && cell.invulnerableUntil > time)) return false;
      var actual = damage * emDef * (cell === player && guard && !periodic ? 0.75 : 1);
      cell.hp = Math.max(0, cell.hp - actual);
      if (!periodic) {
        cell.lastCombatAt = time;
        cell.invulnerableUntil = time + (cell === player ? 0.30 : 0.18);
        emit(cell.x, cell.y, 4, '#ff9a9c', 53);
        if (cell === player) {
          addShake(Math.min(7, 2.5 + actual * 0.25));
          addFloater(cell.x, cell.y - cell.r, '-' + Math.round(actual), '#ff7894', 1.05);
          sound('hit');
        }
      }
      return true;
    }

    function beam(cell, target, damage) {
      aim(cell, target, 0.15);
      effects.push({ kind: 'beam', x: cell.x, y: cell.y, endX: target.x, endY: target.y,
        born: time, end: time + 0.16 });
      cell.lastCombatAt = time;
      hit(target, damage * attackPower(cell) * (target.isCellObstacle || data.infected(target.kind) ? 1.45 : 1), cell, true);
      if (cell === player) sound('impact');
    }

    function updateNk(cell, damage, reload) {
      var overdrive = cell === player && nkOverdriveUntil > time;
      var range = 255 + (overdrive ? 55 : 0);
      if (cell.burstShots) {
        if (time + 1e-8 < cell.nextBurstShot) return;
      } else if (cell.attackIn > 0) return;
      var target = combatTarget(cell, range, function (enemy) { return clearPath(cell, enemy, 0); });
      if (!target) {
        cell.burstShots = 0;
        return;
      }
      if (!cell.burstShots) {
        cell.burstShots = overdrive ? 4 : 2;
        cell.burstReload = reload * (overdrive ? 0.7 : 1);
        cell.nextBurstShot = time;
      }
      beam(cell, target, damage);
      cell.burstShots--;
      cell.nextBurstShot += 0.09;
      if (!cell.burstShots) cell.attackIn = cell.burstReload;
    }

    function deployNet(cell, radius, duration, damage) {
      cell.lastCombatAt = time;
      nets.push({ x: cell.x, y: cell.y, radius: radius, born: time, end: time + duration, tickAt: time, damage: damage, from: cell });
      ring(cell.x, cell.y, radius, '#ffdd99', 0.48);
    }

    function setKeys(nextKeys) { keys = nextKeys || {}; }
    function setPointer(nextPointer) { pointer = nextPointer || {}; }
    function setSquadOrder(nextOrder) {
      if (nextOrder !== 'engage' && nextOrder !== 'follow' && nextOrder !== 'hold') return false;
      order = nextOrder;
      nextHud = 0;
      return true;
    }

    function playerInput() {
      var left = keys.a || keys.A || keys.KeyA || keys.ArrowLeft || keys.arrowleft || keys.left;
      var right = keys.d || keys.D || keys.KeyD || keys.ArrowRight || keys.arrowright || keys.right;
      var up = keys.w || keys.W || keys.KeyW || keys.ArrowUp || keys.arrowup || keys.up;
      var down = keys.s || keys.S || keys.KeyS || keys.ArrowDown || keys.arrowdown || keys.down;
      var x = Number(!!right) - Number(!!left);
      var y = Number(!!down) - Number(!!up);
      if (x || y) return direction(x, y);
      if (!pointer.active) return { x: 0, y: 0 };
      x = clamp(Number(pointer.dx) || 0, -1, 1);
      y = clamp(Number(pointer.dy) || 0, -1, 1);
      if (Math.hypot(x, y) < 0.085) return { x: 0, y: 0 };
      var magnitude = Math.max(1, Math.hypot(x, y));
      return { x: x / magnitude, y: y / magnitude };
    }

    function canUseSkills() { return running && player && !player.lymphTrip && player.hp > 0 && !outcome && introTimer >= introDuration; }

    function triggerDash() {
      if (!canUseSkills() || time < dashReadyAt) return false;
      dashReadyAt = time + DASH_COOLDOWN[commander.id] * emCd;
      var input = playerInput();
      var angle = input.x || input.y ? Math.atan2(input.y, input.x) : player.angle;
      if (player.type === 'nk') {
        nkOverdriveUntil = time + 5.5;
      } else if (player.type === 'eosinophil') {
        eoCharges = 3;
      } else if (player.type === 'dc') {
        ring(player.x, player.y, 290, '#ffc683', 0.62);
        allies.forEach(function (ally) {
          if (ally.hp <= 0 || distance(ally, player) > 290) return;
          if (!ally.maxHpBonus) {
            ally.maxHpBonus = Math.round(ally.maxHp * 0.15);
            ally.maxHp += ally.maxHpBonus;
          }
          ally.buffUntil = Math.max(ally.buffUntil, time + 6);
          ally.maxHpBuffUntil = time + 6;
          heal(ally, 25);
        });
        banner('广域活体增益 · 友军恢复生命并提高生命上限和攻击', 'good');
      } else {
        dashAngle = angle;
        dashUntil = time + (player.type === 'macrophage' ? 0.34 : 0.22);
        player.invulnerableUntil = Math.max(player.invulnerableUntil, dashUntil + 0.08);
        if (player.type === 'neutrophil') deployNet(player, 130, 3.5, 4.5);
      }
      ring(player.x, player.y, 50, commander.color, 0.32);
      sound('cast');
      nextHud = 0;
      return true;
    }

    function triggerSecondSkill() {
      if (!canUseSkills() || player.type !== 'dc' || time < secondSkillReadyAt) return false;
      var nearby = nearest(player, allies, 170);
      secondSkillReadyAt = time + (nearby ? 10 : 20) * emCd;
      if (nearby) {
        guard = { x: player.x + 35, y: player.y, r: 8, expiresAt: time + 12, hitAt: time };
      } else {
        var types = ['neutrophil', 'macrophage', 'nk'];
        for (var i = 0; i < 2; i++) {
          var type = types[Math.floor(Math.random() * types.length)];
          var position = offset(player, -16, i === 0 ? -30 : 30);
          addAlly(type, world.allyUnits[type], position, 1, 'summon').home = position;
        }
      }
      ring(player.x, player.y, 58, '#a4edff', 0.45);
      sound('cast');
      nextHud = 0;
      return true;
    }

    function updateGuard() {
      if (!guard) return;
      if (time >= guard.expiresAt) { guard = null; return; }
      var angle = (12 - (guard.expiresAt - time)) * 5;
      guard.x = player.x + Math.cos(angle) * 35;
      guard.y = player.y + Math.sin(angle) * 35;
      if (time < guard.hitAt) return;
      var target = nearest(guard, enemies, 64, null, function (enemy) {
        return !unexposed(enemy) && distance(guard, enemy) <= guard.r + enemy.r && clearPath(guard, enemy, 0);
      });
      if (!target) return;
      hit(target, 10 * attackPower(player), guard, false);
      guard.hitAt = time + 0.42;
    }

    function triggerFlare() {
      if (!canUseSkills() || time < flareReadyAt) return false;
      flareReadyAt = time + 11 * boostState.flareCdMult * emCd;
      ring(player.x, player.y, 230, '#79fff0', 0.7);
      emit(player.x, player.y, 28, '#a6ffde', 125);
      allies.forEach(function (ally) {
        if (ally.hp <= 0 || distance(ally, player) > 230) return;
        heal(ally, 15);
        ally.buffUntil = Math.max(ally.buffUntil, time + 4.5);
        ally.rallyUntil = time + 1.15;
      });
      banner('趋化信号已释放 · 小队集结', 'good');
      sound('shield');
      nextHud = 0;
      return true;
    }

    function engagePlayer(dt) {
      updateEnzymes(player, dt);
      player.attackIn -= dt;
      if (player.type === 'nk') { updateNk(player, 23 * emStat, 0.72 * emCd); return; }
      if (player.type === 'macrophage') digest(dt);
      if (player.attackIn > 0) return;
      if (player.type === 'dc' || player.type === 'eosinophil') {
        var range = player.type === 'dc' ? 205 : 195;
        var ranged = combatTarget(player, range, function (target) { return clearPath(player, target, 0); });
        if (!ranged) return;
        if (player.type === 'dc') {
          fireShot(player, ranged, 16 * emStat, 'cytokine');
          player.attackIn = 0.55 * emCd;
        } else {
          fireEosinophil(player, ranged, 38 * emStat, eoCharges > 0);
          player.attackIn = 1.6 * emCd;
          if (eoCharges > 0) eoCharges--;
        }
        return;
      }
      var macrophage = player.type === 'macrophage';
      if (!macrophage && !player.enzymes) return;
      var target = combatTarget(player, 130, function (enemy) {
        return meleeTarget(player, enemy, player.r + (macrophage ? 5 : 12));
      });
      if (!target) return;
      if (!macrophage) player.enzymes--;
      player.biteTime = time;
      player.lastCombatAt = time;
      if (macrophage && !target.state && !target.boss && !data.infected(target.kind) &&
          (!data.capsule(target.kind) || target.digestMark || target.antibodyUntil > time) &&
          target.hp <= 26 * emStat * attackPower(player) && player.cargo.length < 4) {
        var swallowDamage = target.hp;
        if (target.antibodyUntil > time) swallowDamage /= 1.35;
        hit(target, swallowDamage, player, true);
        player.cargo.push({ kind: target.kind, progress: 0, duration: target.max > 25 ? 1.45 : 0.95 });
        player.attackIn = (time < dashUntil ? 0.09 : 0.22) * emCd;
        emit(player.x, player.y, 7, '#82f7db', 47);
        sound('pickup');
      } else {
        var damage = (macrophage ? (time < dashUntil ? 29 : 22) : 16) * emStat;
        hit(target, damage * attackPower(player) * (player.downstream ? 1.3 : 1), player, false);
        player.attackIn = (macrophage ? 0.47 : 0.24) * emCd;
        effects.push({ kind: 'slash', x: player.x, y: player.y, angle: player.angle,
          halfArc: macrophage ? Math.PI * 0.5 : (50 * Math.PI / 180),
          radius: player.r + 15, color: commander.color, born: time, end: time + 0.18 });
        sound('impact');
      }
    }

    function digest(dt) {
      player.cargo = player.cargo.filter(function (cargo) {
        cargo.progress = Math.min(1, cargo.progress + dt / cargo.duration);
        if (cargo.progress < 1) return true;
        heal(player, 4 + boostState.digestHealBonus);
        addFloater(player.x, player.y - player.r, '+' + (4 + boostState.digestHealBonus) + ' HP', '#8effc8', 1);
        ring(player.x, player.y, 67, '#a3ef96', 0.38);
        enemies.concat(hostCells.filter(isInfectedCell)).forEach(function (enemy) {
          if (distance(enemy, player) < 67 + enemy.r && clearPath(player, enemy, 0)) {
            if (data.capsule(enemy.kind)) enemy.mark = enemy.digestMark = true;
            player.lastCombatAt = time;
            hit(enemy, 9 * attackPower(player), player, false, false, true);
          }
        });
        return false;
      });
    }

    function confirmCrossing(collision) {
      if (activeGap || terrain.isFullVessel) return;
      if (collision.crossedGap) nearGap = collision.crossedGap;
      if (!nearGap) return;
      var outside = (player.x - nearGap.x) * nearGap.nx + (player.y - nearGap.y) * nearGap.ny;
      if (!collision.inVessel && outside >= 3) {
        activeGap = nearGap;
        allies.forEach(function (ally) {
          if (ally.waiting) ally.surgeUntil = time + 5;
        });
        banner('已穿透血管缝隙！AI 免疫小队正从缺口突入', 'good');
        sound('gate');
        emit(nearGap.x, nearGap.y, 26, '#ffe099', 150);
        emit(nearGap.x, nearGap.y, 24, '#83fff1', 135);
        ring(nearGap.x, nearGap.y, 86, '#aeffde', 0.7);
        nextHud = 0;
      } else if (!player.squeezing) nearGap = null;
    }

    function gapPoint(gap, amount) { return offset(gap, gap.nx * amount, gap.ny * amount); }

    function allyGoal(ally, target) {
      var gap = activeGap || terrain.gaps[0];
      if (ally.waiting && activeGap) {
        if (!terrain.pointInVessel(ally.x, ally.y) && distance(ally, gap) < 115 &&
            (ally.x - gap.x) * gap.nx + (ally.y - gap.y) * gap.ny > 12) {
          ally.waiting = false;
        } else {
          var entry = gap.entry || gapPoint(gap, -34);
          var exit = gap.exit || gapPoint(gap, 78);
          return distance(ally, gap) < 62 ? exit : entry;
        }
      }
      if (ally.hasAntigen && availableB()) return nearest(ally, lymphGates, Infinity);
      if (!ally.waiting && ally.canCaptureAntigen && availableB() && order === 'engage' && !nearest(ally, enemies, 95)) {
        var fragment = nearest(ally, antigens, 220);
        if (fragment) return fragment;
      }
      var angle = ally.slot * 2.39996;
      if (ally.waiting && order === 'hold') return gap.entry || gapPoint(gap, -45);
      if ((roam || spectator) && !target && order === 'engage') {
        var home = ally.home || terrain.tissueEntry;
        var patrolAngle = time * 0.34 + angle;
        return offset(home, Math.cos(patrolAngle) * 78, Math.sin(patrolAngle) * (ally.waiting ? 16 : 54));
      }
      if (player && (ally.waiting || order === 'follow' || ally.rallyUntil > time)) {
        var radius = ally.rallyUntil > time ? 41 : 64;
        var follow = offset(player, Math.cos(angle) * radius, Math.sin(angle) * radius);
        if (ally.waiting && (!terrain.pointInVessel(follow.x, follow.y) || !inVessel)) return player;
        return follow;
      }
      if (order === 'hold' || !target) {
        if (terrain.isFullVessel) {
          return offset(terrain.tissueEntry, Math.cos(angle) * 41, Math.sin(angle) * 41);
        }
        if (gap.guardSlots && gap.guardSlots.length) {
          return gap.guardSlots[ally.slot % gap.guardSlots.length];
        }
        return gap.exit || offset(terrain.tissueEntry, 55, 0);
      }
      var antibody = isAntibodyUnit(ally);
      var reach = antibody ? ANTIBODY_RANGE - 40 :
        ally.type === 'bcell' ? 105 : ally.type === 'nk' ? 215 : ally.type === 'dc' ? 127 : ally.type === 'eosinophil' ? 160 : 0;
      if (!reach) {
        if (!target.isCellObstacle) {
          return meleeTarget(ally, target, ally.def.range - 3, false) ? ally : target;
        }
        var contact = hostContact(ally, target);
        var awayFromCell = toward(contact, ally);
        return offset(contact, awayFromCell.x * (target.r + ally.r + 3), awayFromCell.y * (target.r + ally.r + 3));
      }
      var d = distance(ally, target);
      if (d > reach + 16 || (!antibody && !clearPath(ally, target, 2))) return target;
      if (antibody || d >= reach - 17) return ally;
      var away = toward(target, ally);
      var retreat = offset(ally, away.x * 50, away.y * 50);
      return clearPath(ally, retreat, ally.r) ? retreat : ally;
    }

    function summonHelper(ally) {
      var position = offset(ally, -Math.sin(ally.angle) * 27, Math.cos(ally.angle) * 27);
      if (ally !== player) {
        var count = allies.filter(function (unit) { return unit.summoner === ally && unit.hp > 0; }).length;
        if (count >= 2) return;
        if (terrain.isFullVessel) position = terrain.tissueEntry;
        else {
          var gap = terrain.gaps.reduce(function (best, candidate) {
            return distance(ally, candidate) < distance(ally, best) ? candidate : best;
          }, terrain.gaps[0]);
          position = gapPoint(gap, 56);
        }
      }
      var def = { hp: 48, speed: 167, r: 11, range: 26, attackCd: 0.54, damage: 12, color: '#a0e4ff' };
      var helper = makeCell('tcell', def, position, ally.level);
      helper.slot = nextAllySlot++;
      helper.summoner = ally;
      helper.expiresAt = time + 21;
      terrain.resolveCollision(helper, true);
      allies.push(helper);
      emit(helper.x, helper.y, 12, def.color, 78);
    }

    function fireShot(cell, target, damage, kind, explosive, peerTarget) {
      aim(cell, target, 0.17);
      cell.lastCombatAt = time;
      if (kind === 'igg') target.iggPending = (target.iggPending || 0) + 1;
      shots.push({ x: cell.x, y: cell.y, from: cell, target: target, damage: damage, kind: kind,
        explosive: !!explosive, peerTarget: peerTarget || null, angle: cell.targetAngle,
        end: time + (kind === 'igg' ? 3.8 : 0.82) });
    }

    function fireEosinophil(cell, target, damage, empowered) {
      if (empowered) {
        var second = combatTarget(cell, 195, function (enemy) {
          return enemy !== target && clearPath(cell, enemy, 0);
        });
        // Fire at up to 2 distinct targets; tag peerTarget so neither target takes cross-splash above 160%!
        fireShot(cell, target, damage * attackPower(cell), 'eosinophil', true, second || null);
        if (second) fireShot(cell, second, damage * attackPower(cell), 'eosinophil', true, target);
        return;
      }
      fireShot(cell, target, damage * attackPower(cell), 'eosinophil', false, null);
    }

    function attackRange(ally) {
      if (isAntibodyUnit(ally)) return ANTIBODY_RANGE;
      if (ally.type === 'eosinophil') return 195;
      return ally.type === 'bcell' ? 126 : ally.def.range;
    }

    function allyAttack(ally, target) {
      var damage = ally.damage * attackPower(ally);
      ally.lastCombatAt = time;
      switch (ally.type) {
        case 'bcell':
        case 'plasma':
          if (isAntibodyUnit(ally)) fireShot(ally, target, damage, 'igg');
          else fireShot(ally, target, damage * 0.45, 'cytokine');
          break;
        case 'dc':
          fireShot(ally, target, damage, 'cytokine');
          break;
        case 'eosinophil':
          fireEosinophil(ally, target, ally.damage, false);
          break;
        default:
          if (ally.type === 'neutrophil') ally.enzymes--;
          var killed = hit(target, damage, ally, ally.type === 'tcell' && data.infected(target.kind));
          if (ally.type === 'macrophage' && killed && !target.state && !target.boss && !data.infected(target.kind)) {
            heal(ally, 3 + boostState.digestHealBonus);
          }
          ally.biteTime = time;
          effects.push({ kind: 'slash', x: ally.x, y: ally.y, angle: ally.angle,
            halfArc: ally.type === 'macrophage' ? Math.PI * 0.5 : (50 * Math.PI / 180),
            radius: ally.r + 12, color: ally.def.color, born: time, end: time + 0.14 });
      }
      var cooldown = ally.type === 'eosinophil' ? 1.6 : ally.def.attackCd;
      ally.attackIn = cooldown * bodyState.aiCdMult * emCd * (ally.type === 'bcell' && ally.hasteUntil > time ? 0.8 : 1);
    }

    function updateCellStatus(cell, dt) {
      if (cell.maxHpBonus && time >= cell.maxHpBuffUntil) {
        cell.maxHp -= cell.maxHpBonus;
        cell.maxHpBonus = 0;
        cell.hp = Math.min(cell.hp, cell.maxHp);
      }
      if (cell.parasiteUntil > time && time + 1e-8 >= cell.parasiteHitAt) {
        cell.parasiteHitAt += 0.6;
        hurt(cell, 3, true);
      }
      if (cell.parasiteTimer > 0) {
        cell.parasiteTimer = Math.max(0, cell.parasiteTimer - dt);
        if (cell.parasiteTimer <= 1e-8) {
          cell.hp = 0;
          var stray = !!terrain.pointInVessel(cell.x, cell.y);
          spawnAround(cell.parasiteKind, cell, 0, stray);
          spawnAround(cell.parasiteKind, cell, Math.PI, stray);
          ring(cell.x, cell.y, 76, '#cf8dff', 0.6);
          banner('受寄生的巨噬细胞爆裂！', 'warn');
        }
      }
    }

    function inflictParasite(enemy, cell) {
      if (!config.darkParasite || cell.type !== 'macrophage' || cell.hp <= 0 ||
          !(enemy.boss || enemy.kind === 'tb' || enemy.kind === 'acineto') ||
          cell.parasiteTimer > 0 || cell.parasiteUntil > time || Math.random() >= 0.28) return;
      if (cell === player) {
        cell.parasiteUntil = time + 4.5;
        cell.parasiteHitAt = time + 0.6;
        banner('巨噬指挥官受到寄生！', 'warn');
      } else {
        cell.parasiteTimer = 6;
        cell.parasiteKind = enemy.boss ? 'acineto' : enemy.kind;
      }
    }

    function updateAlly(ally, dt, neighbors) {
      if (ally.hp <= 0) return;
      if (ally.expiresAt && time >= ally.expiresAt) {
        ally.hp = 0;
        emit(ally.x, ally.y, 8, ally.def.color, 42);
        return;
      }
      updateCellStatus(ally, dt);
      if (ally.hp <= 0) return;
      if (ally.lymphTrip) { travelLymph(ally, dt); return; }
      if (ally.type === 'bcell' && !ally.activated) return;
      updateEnzymes(ally, dt);
      var defendEntry = !spectator && !activeGap && !terrain.isFullVessel && (ally.garrisonAnchor || ally.source === 'resident');
      var target = combatTarget(ally, defendEntry && !isAntibodyUnit(ally) ? 230 : Infinity);
      var goal = allyGoal(ally, target);
      if (target && (ally.type === 'neutrophil' || ally.type === 'macrophage') &&
          meleeTarget(ally, target, ally.def.range, false)) {
        aim(ally, target.isCellObstacle ? hostContact(ally, target) : target, 0.18);
      }
      var move = distance(ally, goal) > (goal === target ? 2 : 17) ? navigate(ally, goal, true) : { x: 0, y: 0 };
      // Anti-stall recovery if an ally gets wedged against a dense muscle fiber corner
      if (move.x || move.y) {
        if (ally.lastCheckX === undefined) { ally.lastCheckX = ally.x; ally.lastCheckY = ally.y; ally.stuckTime = 0; }
        ally.stuckTime += dt;
        if (ally.stuckTime >= 0.65) {
          var moved = Math.hypot(ally.x - ally.lastCheckX, ally.y - ally.lastCheckY);
          ally.lastCheckX = ally.x; ally.lastCheckY = ally.y; ally.stuckTime = 0;
          if (moved < 10) {
            ally.unstuckDir = ally.unstuckDir ? -ally.unstuckDir : (ally.slot % 2 ? 1 : -1);
            ally.unstuckUntil = time + 0.55;
            fields.clear();
          }
        }
        if (ally.unstuckUntil > time) {
          var sign = ally.unstuckDir || 1;
          move = direction(move.x * 0.35 - move.y * sign * 0.9, move.y * 0.35 + move.x * sign * 0.9);
        }
      }
      var push = separation(ally, neighbors, ally.squeezing);
      var x = move.x + push.x * 0.8, y = move.y + push.y * 0.8;
      // Smooth short steering reversals from collision avoidance and crowding.
      var easing = 1 - Math.exp(-dt * 15);
      ally.steerX = (ally.steerX || 0) * (1 - easing) + x * easing;
      ally.steerY = (ally.steerY || 0) * (1 - easing) + y * easing;
      x = ally.steerX; y = ally.steerY;
      var len = Math.max(1, Math.hypot(x, y));
      var multiplier = (ally.buffUntil > time ? 1.35 : 1) * (ally.hasteUntil > time ? 1.18 : 1);
      if (ally.waiting && ally.surgeUntil > time) multiplier *= 1.25;
      movement(ally, { x: x / len, y: y / len }, ally.speed * multiplier, true, dt);

      if (ally.hp <= 0) return;
      if (ally.type === 'neutrophil' && !ally.usedNet && ally.hp / ally.maxHp < 0.4) {
        ally.usedNet = true;
        deployNet(ally, 88, 2.7, 4);
      } else if (ally.type === 'macrophage' && time >= ally.supportAt) {
        ally.supportAt = time + 5 * bodyState.aiCdMult;
        ring(ally.x, ally.y, 112, '#79ebc9', 0.45);
        neighbors.forEach(function (other) {
          if (other !== player && other.hp > 0 && distance(ally, other) < 112) other.hasteUntil = time + 2;
        });
      } else if (ally.type === 'dc' && time >= ally.supportAt) {
        ally.supportAt = time + 10 * bodyState.aiCdMult;
        summonHelper(ally);
      }
      ally.attackIn -= dt;
      if (ally.type === 'nk') { updateNk(ally, ally.damage, ally.def.attackCd * bodyState.aiCdMult * emCd); return; }
      if (ally.attackIn > 0 || (ally.type === 'neutrophil' && !ally.enzymes)) return;
      var range = attackRange(ally);
      var strike = combatTarget(ally, range < 50 ? range + 100 : range, function (enemy) {
        if (range < 50) return meleeTarget(ally, enemy, range);
        return isAntibodyUnit(ally) || clearPath(ally, enemy, 0);
      });
      if (strike) allyAttack(ally, strike);
    }

    function spawnParasiteEgg(parent) {
      var tailAngle = parent.angle + Math.PI;
      var egg = spawnAround('parasite_egg', parent, tailAngle, false);
      ring(egg.x, egg.y, 44, '#e5a4ff', 0.55);
      addFloater(egg.x, egg.y - 16, '产卵!', '#f0a6ff', 1.15);
      banner('⚠ 寄生虫产下一枚虫卵！15 秒后孵化，请用破盾攻击速清！', 'warn');
      return egg;
    }

    function matureParasite(enemy) {
      var hpRatio = enemy.max > 0 ? clamp(enemy.hp / enemy.max, 0, 1) : 1;
      var shieldRatio = enemy.maxShield > 0 ? clamp((enemy.shield || 0) / enemy.maxShield, 0, 1) : 0;
      var adultMaxHp = enemy.adultMaxHp || Math.max(1, Math.round(species.parasite.hp * bodyState.enemyHpMult));
      var adultMaxShield = enemy.adultMaxShield || 620;
      enemy.juvenile = false;
      enemy.matureAt = 0;
      enemy.max = adultMaxHp;
      enemy.hp = Math.max(1, adultMaxHp * hpRatio);
      enemy.maxShield = adultMaxShield;
      enemy.shield = adultMaxShield * shieldRatio;
      enemy.speed = enemy.adultSpeed || (species.parasite.speed + 28);
      enemy.r = species.parasite.r;
      enemy.cellsDestroyed = 0;
      ring(enemy.x, enemy.y, 88, '#ff9c6e', 0.65);
      addFloater(enemy.x, enemy.y - enemy.r, '成年体!', '#ffb37d', 1.25);
      addShake(6);
      banner('⚠ 幼年寄生虫已成熟为成年体！', 'warn');
    }

    function parasiteAttack(enemy, friends) {
      var aoeR = enemy.juvenile ? Math.round(94 * 0.7) : 94;
      var cellDmgFrac = enemy.juvenile ? 0.20 : 0.35;
      var baseFriendDmg = enemy.juvenile ? 4.2 : 6;
      var friendDmg = enemy.antibodyUntil > time ? baseFriendDmg * (4 / 6) : baseFriendDmg;
      if (enemy.strike) {
        if (time < enemy.strike.at) return;
        var head = enemy.strike;
        var strikeR = head.r || aoeR;
        enemy.strike = null;
        ring(head.x, head.y, strikeR, '#ff8c63', 0.42);
        addShake(enemy.juvenile ? 3.5 : 6.5);
        // Incidental AoE damage to nearby immune cells
        friends.forEach(function (friend) {
          if (distance(head, friend) <= strikeR + friend.r) hurt(friend, friendDmg);
        });
        hostCells.forEach(function (cell) {
          if (cell.state === 'ruptured' || distance(head, hostContact(head, cell)) > strikeR + cell.r) return;
          var wasHealthy = cell.state === 'healthy';
          cell.hp = Math.max(0, cell.hp - cellDmgFrac * cell.maxHp);
          if (cell.hp <= 1e-6) {
            cell.hp = 0;
            terrain.markCellRuptured(cell);
            alertAt(cell);
            if (wasHealthy) {
              if (enemy.juvenile) {
                if (!enemy.matureAt) enemy.matureAt = time + 8;
              } else {
                enemy.cellsDestroyed = (enemy.cellsDestroyed || 0) + 1;
                if (enemy.cellsDestroyed % 2 === 0) spawnParasiteEgg(enemy);
              }
            }
          }
        });
        enemy.attackIn = enemy.juvenile ? 1.6 : 1.9;
      } else if (enemy.attackIn <= 0) {
        var center = offset(enemy, Math.cos(enemy.angle) * enemy.r, Math.sin(enemy.angle) * enemy.r);
        // 1.3 F: Parasite ONLY targets healthy host cells (immune cell damage is strictly incidental AoE)
        var closeHealthy = hostCells.some(function (cell) {
          return cell.state === 'healthy' && cell.hp > 0 && distance(center, hostContact(center, cell)) < (aoeR - 6) + cell.r;
        });
        if (closeHealthy) enemy.strike = { x: center.x, y: center.y, r: aoeR, at: time + (enemy.juvenile ? 0.72 : 0.85) };
      }
    }

    function updateEnemy(enemy, dt, friends) {
      if (enemy.hp <= 0) return;
      enemy.hurt = Math.max(0, enemy.hurt - dt);
      if (enemy.stunUntil > time) return;
      enemy.mark = enemy.antibodyUntil > time || !!enemy.digestMark;
      enemy.attackIn -= dt;

      // 1.3 F: Parasite egg — no attack, slow shield auto-repair, hatches into juvenile after 15s
      if (enemy.kind === 'parasite_egg') {
        if (enemy.shield < enemy.maxShield) {
          enemy.shield = Math.min(enemy.maxShield, enemy.shield + (enemy.shieldRegen || 4) * dt);
        }
        if (time + 1e-8 >= enemy.hatchAt) {
          enemy.hp = 0;
          totalEnemies = Math.max(kills, totalEnemies - 1);
          var juv = spawnEnemy('parasite', { x: enemy.x, y: enemy.y }, { juvenile: true, boss: true, elite: true });
          if (!boss || boss.hp <= 0) boss = juv;
          ring(enemy.x, enemy.y, 68, '#ff9a72', 0.6);
          banner('⚠ 寄生虫卵已孵化出幼年寄生虫！', 'warn');
          sound('burst');
        }
        return;
      }

      // 1.3 F: Juvenile parasite matures into adult 8s after destroying a healthy cell
      if (enemy.kind === 'parasite' && enemy.juvenile && enemy.matureAt && time + 1e-8 >= enemy.matureAt) {
        matureParasite(enemy);
      }

      // 1.3 B: Cancer divides every 4 seconds
      if (enemy.kind === 'cancer' && enemy.divisions > 0 && time + 1e-8 >= enemy.divideAt) {
        enemy.divisions--;
        enemy.divideAt = time + 4;
        var child = spawnEnemy('cancer', offset(enemy, Math.cos(time) * enemy.r * 2, Math.sin(time) * enemy.r * 2),
          { generation: enemy.generation + 1, radius: enemy.r });
        child.infectAt = time + 1.5;
        child.home = { x: child.x, y: child.y };
        ring(enemy.x, enemy.y, 46, '#f3a2ff', 0.5);
      }

      // 1.1 L: Pathogens near a vessel slit enter the blood vessel and migrate downstream to another organ
      if (!terrain.isFullVessel && !enemy.boss && !enemy.stray && !enemy.migrating &&
          enemy.kind !== 'cancer' && enemy.kind !== 'parasite' && enemy.kind !== 'latent' && !(enemy.rootUntil > time)) {
        var nearSlit = terrain.gaps.find(function (g) { return distance(enemy, g) <= 58; });
        if (nearSlit && !nearest(enemy, friends, 55)) {
          enemy.migrating = true;
          enemy.stray = true;
          enemy.migrateGap = nearSlit;
        }
      }
      if (enemy.migrating) {
        var vY = terrain.vesselY || 1165;
        var inStream = !!terrain.pointInVessel(enemy.x, enemy.y);
        var entryGap = enemy.migrateGap || nearest(enemy, terrain.gaps, Infinity);
        var mGoal = inStream
          ? { x: terrain.width - 40, y: vY }
          : (entryGap ? (entryGap.entry || { x: entryGap.x, y: vY }) : { x: enemy.x + 20, y: vY });
        var mMove = toward(enemy, mGoal);
        var mSpeed = enemy.speed * (enemy.slowUntil > time ? 0.65 : 1);
        movement(enemy, mMove, mSpeed, false, dt);
        if (enemy.x >= terrain.width - 70) {
          enemy.hp = 0;
          enemy.escaped = true;
          totalEnemies = Math.max(kills, totalEnemies - 1);
          if (callbacks.onPathogenTransfer) callbacks.onPathogenTransfer(config.organId, enemy.kind);
        }
        return;
      }

      var host = tissueTarget(enemy);
      // Parasite ONLY targets healthy host cells (never chases immune cells); cancer prefers healthy cells unless an immune cell is right next to it
      var target = enemy.kind === 'parasite' ? null : nearest(enemy, friends,
        host ? (enemy.kind === 'cancer' ? 65 : 155) : Infinity, null, function (friend) {
          return !friend.lymphTrip && (terrain.isFullVessel || enemy.stray ||
            (sameBank(enemy, friend) && !terrain.pointInVessel(friend.x, friend.y)));
        });
      var goal = target || host || offset(enemy.home, 160 * Math.cos(time * 0.48 + enemy.r), 128 * Math.sin(time * 0.36 + enemy.r));
      if (goal === host) {
        var contact = hostContact(enemy, host);
        var normal = toward(contact, enemy);
        goal = offset(contact, normal.x * (host.r + enemy.r + 2), normal.y * (host.r + enemy.r + 2));
      }
      var reach = target ? enemy.r + target.r + 1 : 4;
      if (distance(enemy, goal) <= reach) enemy.steer = { x: 0, y: 0 };
      else if (!enemy.steer || time >= enemy.steerAt || enemy.chasing !== (target || host)) {
        enemy.steer = navigate(enemy, goal, false);
        enemy.steerAt = time + 0.10;
        enemy.chasing = target || host;
      }
      var move = enemy.steer;
      var speed = enemy.speed * (enemy.slowUntil > time ? 0.65 : 1);
      if (enemy.kind === 'parasite') {
        if (!enemy.strike) {
          if (host) aim(enemy, host, 0.15);
          movement(enemy, move, speed, false, dt);
        }
        parasiteAttack(enemy, friends);
        return;
      }
      if (target) enemy.alerted = true;
      if (target && enemy.boss && time >= enemy.rushAt && distance(enemy, target) < 230) {
        enemy.warningUntil = time + 0.72;
        enemy.rushUntil = enemy.warningUntil + 0.55;
        enemy.rushAt = time + 5;
        enemy.rushDirection = toward(enemy, target);
        ring(enemy.x, enemy.y, 100, '#ff777d', 0.72);
        sound('boss');
      }
      if (enemy.warningUntil > time) speed *= 0.20;
      else if (enemy.rushUntil > time) { move = enemy.rushDirection; speed *= 3.8; }
      movement(enemy, move, speed, false, dt);
      if (enemy.hp > 0) infectNearbyCell(enemy, host, dt);
      if (enemy.hp > 0 && target && enemy.attackIn <= 0 && distance(enemy, target) <= enemy.r + target.r + 4 && clearPath(enemy, target, 0)) {
        var damage = enemy.boss ? (enemy.rushUntil > time ? 25 : 17) : enemy.elite ? 11 : 7;
        if (hurt(target, damage * (enemy.antibodyUntil > time ? 0.70 : 1))) inflictParasite(enemy, target);
        enemy.attackIn = enemy.boss ? 0.58 : 0.66;
      }
    }

    function eosinophilDamage(target, damage) {
      return damage * (target.boss || target.r >= 20 || Math.max(target.rx || 0, target.ry || 0) >= 40 ? 1.3 : 1);
    }

    function isAntibodyMarked(entity) {
      return entity.antibodyUntil > time || entity.exposedUntil > time || (entity.iggBound || 0) > 0;
    }

    function impactShot(shot) {
      var target = shot.target;
      if (shot.kind !== 'eosinophil') {
        var antibody = shot.kind === 'igg';
        if (antibody) {
          shot.boundAt = time;
          // 1.3 G: Antibody delay reduced from 1.5s->1s (pathogens) and 3s->2s (infected cells)
          shot.readyAt = time + (target.isCellObstacle || data.infected(target.kind) ? 2 : 1);
          target.iggBound = (target.iggBound || 0) + 1;
          bindings.push(shot);
        } else hit(target, shot.damage, shot.from, false);
        return;
      }
      // Combine direct and splash before applying defenses so the direct target receives both.
      hit(target, eosinophilDamage(target, shot.damage) * (shot.explosive ? 1.6 : 1), shot.from, true);
      if (!shot.explosive) return;
      ring(shot.x, shot.y, 72, '#ff815e', 0.42);
      emit(shot.x, shot.y, 14, '#ff967b', 115);
      addShake(4.5);
      enemies.concat(hostCells).forEach(function (other) {
        if (other === target || other === shot.peerTarget || other.hp <= 0 || distance(shot, other) > 72 ||
            (other.state && !isInfectedCell(other))) return;
        hit(other, eosinophilDamage(other, shot.damage) * 0.6, shot.from, true, false, true);
      });
    }

    function findAntibodyIntercept(shot, next) {
      var best = null, bestDist = Infinity;
      var candidates = enemies.concat(hostCells);
      for (var i = 0; i < candidates.length; i++) {
        var other = candidates[i];
        if (other === shot.target || other.hp <= 0) continue;
        if (other.state && !isInfectedCell(other)) continue;
        // 1.1 M: Pass right through antigens already marked by antibody; intercept if unmarked!
        if (isAntibodyMarked(other)) continue;
        var pt = other.isCellObstacle ? hostContact(next, other) : other;
        if (pointToLine(pt.x, pt.y, shot.x, shot.y, next.x, next.y) <= other.r + 6) {
          var d = distance(shot, pt);
          if (d < bestDist) { bestDist = d; best = other; }
        }
      }
      return best;
    }

    function updateShots(dt) {
      bindings = bindings.filter(function (shot) {
        var target = shot.target;
        if (target.hp > 0 && time + 1e-8 < shot.readyAt) return true;
        target.iggPending = Math.max(0, (target.iggPending || 1) - 1);
        target.iggBound = Math.max(0, (target.iggBound || 1) - 1);
        if (target.hp > 0) hit(target, shot.damage, shot.from, true, true);
        return false;
      });
      shots = shots.filter(function (shot) {
        var target = shot.target;
        var antibody = shot.kind === 'igg';
        var expiredTarget = target.hp <= 0 || (target.state && (!isInfectedCell(target) || (!antibody && unexposed(target))));
        if (time >= shot.end || (expiredTarget && !shot.explosive)) {
          if (antibody) target.iggPending = Math.max(0, (target.iggPending || 1) - 1);
          return false;
        }
        var aimPoint = target.isCellObstacle ? hostContact(shot, target) : target;
        var move = toward(shot, aimPoint);
        // 1.1 M: Slower antibody flight speed (240 vs previous 650)
        var speed = antibody ? 240 : shot.kind === 'eosinophil' ? 480 : 360;
        var step = Math.min(speed * dt, distance(shot, aimPoint));
        var next = offset(shot, move.x * step, move.y * step);
        if (!antibody && !clearPath(shot, next, 0, target)) return false;
        if (antibody) {
          var blocker = findAntibodyIntercept(shot, next);
          if (blocker) {
            target.iggPending = Math.max(0, (target.iggPending || 1) - 1);
            shot.target = blocker;
            shot.x = blocker.x;
            shot.y = blocker.y;
            blocker.iggPending = (blocker.iggPending || 0) + 1;
            impactShot(shot);
            return false;
          }
        }
        shot.x = next.x;
        shot.y = next.y;
        shot.angle = Math.atan2(move.y, move.x);
        if (distance(shot, aimPoint) > target.r + 4) return true;
        // A second empowered shell can still splash after the first has defeated the target.
        if (expiredTarget && target.isCellObstacle && unexposed(target)) return false;
        impactShot(shot);
        return false;
      });
    }

    function updateNets() {
      nets = nets.filter(function (net) {
        if (time >= net.end) return false;
        if (time >= net.tickAt) {
          net.tickAt += 0.42;
          enemies.concat(hostCells.filter(isInfectedCell)).forEach(function (enemy) {
            if (enemy.hp <= 0 || distance(net, enemy) > net.radius + enemy.r) return;
            enemy.rootUntil = Math.max(enemy.rootUntil, net.end);
            hit(enemy, net.damage * attackPower(net.from), net, false, false, true);
          });
        }
        return true;
      });
    }

    function updateProbiotics(dt, friends) {
      probiotics.forEach(function (unit) {
        var angle = time * 0.63 + unit.slot * TAU / 3;
        var patrol = offset(unit.home, Math.cos(angle) * 115, Math.sin(angle) * 82);
        var nearby = nearest(unit, enemies, 158, null, function (e) { return !unexposed(e); });
        movement(unit, navigate(unit, nearby || patrol, true), unit.speed, true, dt);
        if (nearby && time >= unit.bumpAt && distance(unit, nearby) <= unit.r + nearby.r + 5 && clearPath(unit, nearby, 0)) {
          unit.bumpAt = time + 1.65;
          nearby.prevX = nearby.x;
          nearby.prevY = nearby.y;
          hit(nearby, 9, unit, true);
          var push = toward(unit, nearby);
          nearby.x += push.x * 14;
          nearby.y += push.y * 14;
          resolveEnemy(nearby);
          orbs.push({ x: unit.x, y: unit.y, end: time + 10 });
          emit(unit.x, unit.y, 6, '#baf5a5', 50);
        }
      });
      orbs = orbs.filter(function (orb) {
        if (time >= orb.end) return false;
        var cell = nearest(orb, friends, 28, null, function (unit) { return unit.hp < unit.maxHp; });
        if (!cell) return true;
        heal(cell, 9);
        emit(orb.x, orb.y, 8, '#bbffbc', 61);
        sound('pickup');
        return false;
      });
    }

    function availableB() {
      return allies.find(function (cell) {
        return cell.type === 'bcell' && cell.hp > 0 && !cell.activated && !cell.dividingUntil &&
          (!cell.presenter || cell.presenter.hp <= 0);
      });
    }

    function travelLymph(cell, dt) {
      var trip = cell.lymphTrip;
      var delta = toward(cell, trip.goal);
      var step = Math.min(distance(cell, trip.goal), cell.speed * 1.5 * dt);
      cell.x += delta.x * step;
      cell.y += delta.y * step;
      cell.angle = Math.atan2(delta.y, delta.x);
      if (distance(cell, trip.goal) > 0.01) return;
      cell.lymphTrip = null;
      if (trip.bcell && trip.bcell.hp > 0) {
        cell.hasAntigen = false;
        trip.bcell.presenter = null;
        trip.bcell.dividingUntil = time + 12 * boostState.bcellCloneTimeMult;
        sound('discover');
        banner('抗原已送达淋巴结 · ' + Math.round(12 * boostState.bcellCloneTimeMult) + ' 秒后开始分裂', 'good');
      }
      terrain.resolveCollision(cell, true);
    }

    function sendPlasma(cell) {
      var target = nearest(node, enemies.concat(hostCells.filter(isInfectedCell)), Infinity);
      cell.lymphTrip = { goal: nearest(target || terrain.tissueEntry, lymphGates, Infinity) };
      cell.waiting = false;
      cell.home = cell.lymphTrip.goal;
      cell.garrisonAnchor = false;
    }

    function updateAntigens(dt, friends) {
      antigens = antigens.filter(function (fragment) {
        fragment.life -= dt;
        if (fragment.life <= 0) return false;
        var carrier = nearest(fragment, friends, 54 * boostState.antigenReach, null, function (cell) {
          var reach = cell.type === 'dc' ? 54 : 34;
          return cell.canCaptureAntigen && !cell.lymphTrip && availableB() && !cell.hasAntigen && distance(cell, fragment) <= reach * boostState.antigenReach;
        });
        if (!carrier) return true;
        carrier.hasAntigen = true;
        if (carrier === player) banner('携带抗原 · 靠近绿色入口，沿淋巴管自动前往淋巴结', 'good');
        emit(fragment.x, fragment.y, 7, '#ffda80', 53);
        sound('pickup');
        return false;
      });

      friends.forEach(function (carrier) {
        if (carrier.hp <= 0 || !carrier.hasAntigen || carrier.lymphTrip) return;
        var bcell = availableB();
        if (!bcell) { carrier.hasAntigen = false; return; }
        if (!nearest(carrier, lymphGates, 42)) return;
        bcell.presenter = carrier;
        carrier.squeezing = false;
        carrier.squeezeBlend = 0;
        carrier.waiting = false;
        carrier.lymphTrip = { goal: node, bcell: bcell };
      });
      allies.forEach(function (bcell) {
        if (bcell.type !== 'bcell' || bcell.hp <= 0 || !bcell.dividingUntil || time < bcell.dividingUntil) return;
        bcell.clonesMade++;
        var clone = addAlly('plasma', PLASMA_DEF, node, 1, 'clone');
        sendPlasma(clone);
        if (bcell.clonesMade < bcell.maxClones) {
          bcell.dividingUntil = time + 2 * boostState.bcellCloneTimeMult;
        } else {
          bcell.dividingUntil = 0;
          bcell.activated = true;
          sendPlasma(bcell);
        }
        ring(node.x, node.y, 57, '#8fffb8', 0.55);
        banner('淋巴结 · 浆细胞正沿淋巴管赶往交战区', 'good');
      });
    }

    function spawnAround(kind, origin, angle, stray) {
      var radius = species[kind].r;
      var needsVessel = terrain.isFullVessel || !!terrain.pointInVessel(origin.x, origin.y);
      for (var step = 0; step < 12; step++) {
        var heading = angle + step * TAU / 6;
        var reach = step < 6 ? radius + 24 : radius + 7;
        var point = offset(origin, Math.cos(heading) * reach, Math.sin(heading) * reach);
        if (fittingSpawn(point, radius, needsVessel)) return spawnEnemy(kind, point, { stray: stray });
      }
      return spawnEnemy(kind, origin, { stray: stray });
    }

    function alertAt(cell) {
      alerts.push({ x: cell.x, y: cell.y, end: time + 6 });
      if (alerts.length > 12) alerts.shift();
      var side = cell.x < terrain.width / 3 ? '左' : cell.x > terrain.width * 2 / 3 ? '右' : '中';
      banner('细胞爆裂 · ' + side + (cell.y < terrain.spawnPoint.y ? '上' : '下') + '方，查看雷达红圈', 'warn');
      ring(cell.x, cell.y, 84, '#ff6a9f', 0.55);
      emit(cell.x, cell.y, 22, '#ff709e', 120);
      addShake(4.5);
    }

    function releaseCell(cell, early) {
      if (cell.released) return;
      cell.released = true;
      if (cell.isCellObstacle) {
        terrain.markCellRuptured(cell);
        dropAntigen(cell);
      } else if (!early) {
        cell.hp = 0;
        totalEnemies--;
      }
      var delay = early ? (cell.load <= 4 ? 4 : 1.5) : 0;
      for (var i = 0; i < cell.load; i++) {
        var child = spawnAround(['staph', 'rod', 'pneumo'][i % 3], cell, i * TAU / cell.load, false);
        child.stunUntil = time + delay;
        child.infectAt = time + delay + 9;
      }
      alertAt(cell);
      sound('burst');
    }

    function updateHostCells(dt) {
      alerts = alerts.filter(function (a) { return a.end > time; });
      hostCells.concat(enemies).forEach(function (cell) {
        if (!isInfectedCell(cell) && cell.kind !== 'latent') return;
        if (cell.hp <= 0 || cell.released) return;
        cell.burstTimer = Math.max(0, cell.burstTimer - dt);
        cell.load = Math.min(6, 1 + Math.floor((12 - cell.burstTimer + 1e-8) / 2));
        if (cell.burstTimer <= 1e-8) releaseCell(cell, false);
      });
    }

    function sameBank(a, b) {
      return terrain.isFullVessel || (a.y < terrain.spawnPoint.y) === (b.y < terrain.spawnPoint.y);
    }

    function tissueTarget(enemy) {
      if (enemy.stray || enemy.kind === 'latent' || enemy.kind === 'parasite_egg' ||
          (enemy.kind !== 'parasite' && enemy.antibodyUntil > time) ||
          (eventType === 'wound' && !woundOpen)) return null;
      // During large waves, prioritize combat over searching for more hosts.
      if (enemy.kind === 'cancer' && (time < enemy.infectAt || enemies.length >= 32)) return null;
      if (enemy.kind !== 'cancer' && enemy.kind !== 'parasite' &&
          (time < enemy.infectAt || time < infectionReady || enemies.length >= 90)) return null;
      if (enemy.host && enemy.host.state === 'healthy') return enemy.host;
      enemy.host = nearest(enemy, hostCells, Infinity, null, function (c) {
        return c.state === 'healthy' && sameBank(enemy, c);
      });
      if (!enemy.host && enemy.kind === 'parasite') {
        enemy.host = nearest(enemy, hostCells, Infinity, null, function (c) { return c.state === 'healthy'; });
      }
      return enemy.host;
    }

    function convertCell(cell) {
      terrain.markCellRuptured(cell);
      var tumor = spawnEnemy('cancer', cell, { radius: cell.r * 0.5 });
      tumor.infectAt = time + 1.5;
      ring(cell.x, cell.y, 55, '#e992ff', 0.55);
      return tumor;
    }

    function infectNearbyCell(enemy, cell, dt) {
      if (!cell || cell.state !== 'healthy' || time < enemy.infectAt ||
          distance(enemy, hostContact(enemy, cell)) > cell.r + enemy.r + 9) {
        enemy.contact = 0;
        enemy.contactCell = null;
        return;
      }
      if (enemy.contactCell !== cell) { enemy.contact = 0; enemy.contactCell = cell; }
      enemy.contact += dt;
      // 1.3 B: Cancer actively converts healthy cell in 2 seconds
      if (enemy.contact < (enemy.kind === 'cancer' ? 2 : 0.55)) return;
      enemy.contact = 0;
      enemy.contactCell = null;
      enemy.host = null;
      enemy.infectAt = enemy.kind === 'cancer' ? (time + 3) : (time + 9);
      if (enemy.kind === 'cancer') {
        convertCell(cell);
        return;
      }
      infectionReady = time + (tier.id === 'low' ? 10 : (tier.id === 'high' || tier.id === 'extreme') ? 5 : 7);
      cell.state = Math.random() < 0.6 ? 'latent' : 'infected';
      cell.hp = 52;
      cell.load = 1;
      cell.burstMax = cell.burstTimer = 12;
    }

    function updateOutbreak(dt) {
      if (roam || terminalCleared) return;
      if (woundOpen) {
        woundRepair = Math.min(repairSeconds, woundRepair + dt);
        if (woundRepair + 1e-8 >= repairSeconds) {
          woundRepair = repairSeconds;
          woundOpen = false;
          banner('✓ 创口已封口！外部增援停止，请清除残敌与已感染细胞！', 'good');
          sound('gate');
        } else if (time + 1e-8 >= nextReinforcement) {
          nextReinforcement += 6.2;
          var spawnPoints = terrain.woundZone && terrain.woundZone.spawnPoints;
          if (spawnPoints && spawnPoints.length && enemies.length < 28) {
            var count = Math.min(28 - enemies.length, Math.random() < 0.5 ? 1 : 2);
            for (var i = 0; i < count; i++) {
              var point = spawnPoints[Math.floor(Math.random() * spawnPoints.length)];
              var kinds = ['staph', 'rod', 'pneumo'];
              spawnEnemy(kinds[Math.floor(Math.random() * kinds.length)], point);
            }
          }
        }
      }
      if ((eventType === 'infection' || woundOpen) && time + 1e-8 >= nextReplication) {
        nextReplication = time + 8.5 / bodyState.enemyReproMult;
        if (enemies.length > 0 && enemies.length < Math.max(32, initialEnemies + 12)) {
          var microbes = enemies.filter(function (enemy) {
            return !enemy.boss && !enemy.stray && enemy.kind !== 'parasite_egg' && enemy.kind !== 'cancer' &&
              !data.infected(enemy.kind) && !(enemy.stunUntil > time) && enemy.antibodyUntil <= time;
          });
          if (microbes.length) {
            var parent = microbes[Math.floor(Math.random() * microbes.length)];
            var child = spawnAround(parent.kind, parent, Math.random() * TAU, parent.stray);
            ring(parent.x, parent.y, child.r + 28, '#ff9db4', 0.58);
          }
        }
      }
    }

    function applyBoost(boostId) {
      if (config.mode !== 'story' || destroyed || completed || outcome || appliedBoosts.has(boostId)) return false;
      if (pendingBoosts && !pendingBoosts.some(function (card) { return card.id === boostId; })) return false;
      var boost = world.storyBoosts.find(function (card) { return card.id === boostId; });
      if (!boost) return false;
      var effect = boost.effect;
      Object.keys(effect).forEach(function (key) {
        if (key === 'digestHealBonus') boostState[key] += effect[key];
        else if (key !== 'healNow') boostState[key] *= effect[key];
      });
      (player ? [player].concat(allies) : allies).forEach(function (cell) {
        if (cell.hp <= 0) return;
        if (effect.hpMult) {
          var previousHp = cell.maxHp;
          var baseHp = Math.round((previousHp - (cell.maxHpBonus || 0)) * effect.hpMult);
          if (cell.maxHpBonus) cell.maxHpBonus = Math.round(baseHp * 0.15);
          cell.maxHp = baseHp + (cell.maxHpBonus || 0);
          heal(cell, cell.maxHp - previousHp + cell.maxHp * (effect.healNow || 0));
        }
        if (cell.type !== 'bcell') return;
        if (effect.bcellCloneTimeMult && cell.dividingUntil > time) {
          cell.dividingUntil = time + (cell.dividingUntil - time) * effect.bcellCloneTimeMult;
        }
      });
      if (effect.flareCdMult && flareReadyAt > time) {
        flareReadyAt = time + (flareReadyAt - time) * effect.flareCdMult;
      }
      appliedBoosts.add(boostId);
      var wasChoosing = !!pendingBoosts;
      pendingBoosts = null;
      nextHud = 0;
      if (wasChoosing) pause(false);
      return true;
    }

    function offerBoost() {
      if (config.mode !== 'story' || spectator || roam || terminalCleared || !callbacks.onOfferBoost) return;
      var crossed = !!activeGap || (terrain.isFullVessel && time + 1e-8 >= 2);
      var halfway = initialEnemies > 0 && kills >= Math.ceil(initialEnemies * 0.5);
      var index = !boostMilestones[0] && crossed ? 0 : !boostMilestones[1] && halfway ? 1 : -1;
      if (index < 0) return;
      boostMilestones[index] = true;
      var cards = world.storyBoosts.filter(function (card) { return !appliedBoosts.has(card.id); });
      for (var i = cards.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var swap = cards[i];
        cards[i] = cards[j];
        cards[j] = swap;
      }
      var choices = cards.slice(0, 3);
      if (!choices.length) return;
      pendingBoosts = choices;
      pause(true);
      publishHud();
      callbacks.onOfferBoost(choices.slice(), function (id) {
        return pendingBoosts === choices && applyBoost(id);
      });
    }

    function updatePortals(dt) {
      if (!player || config.mode !== 'free' || !callbacks.onPortalTransit) return;
      var portal = (terrain.portals || []).find(function (entry) { return distance(player, entry) <= entry.r; });
      if (portal !== portalHover) {
        portalHover = portal;
        portalDwell = 0;
        portalTriggered = false;
      }
      if (!portal || portalTriggered) return;
      portalDwell += dt;
      if (portalDwell + 1e-8 < 0.65) return;
      portalTriggered = true;
      pause(true);
      callbacks.onPortalTransit(portal.targetOrgan);
    }

    function updateEffects(dt) {
      effects = effects.filter(function (effect) { return effect.end > time; });
      floaters = floaters.filter(function (f) { return f.end > time; });
      shakeMag = shakeMag > 0.1 ? shakeMag * Math.exp(-dt * 14) : 0;
      particles = particles.filter(function (particle) {
        particle.life -= dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vx *= 0.96;
        particle.vy *= 0.96;
        return particle.life > 0;
      });
    }

    function makeResult(won, duration) {
      var healthyCount = hostCells.filter(function (cell) { return cell.state === 'healthy'; }).length;
      var rupturedCount = hostCells.filter(function (cell) { return cell.state === 'ruptured'; }).length;
      return {
        won: won, mission: config, kills: kills, duration: duration,
        xpEarned: won ? config.xpReward || 0 : 0, terminalCleared: terminalCleared,
        survivors: allies.filter(isPermanentAlly).length,
        tissueIntegrityPct: hostCells.length ? 100 * (hostCells.length - rupturedCount) / hostCells.length : 100,
        healthyHostCells: healthyCount,
        rupturedHostCells: rupturedCount,
        totalHostCells: hostCells.length,
        organId: config.organId
      };
    }

    function beginOutcome(won) {
      if (outcome) return;
      outcome = { won: won, end: time + (won ? 0.9 : 0), duration: time, result: makeResult(won, time) };
      if (!settled) {
        settled = true;
        if (callbacks.onSettle) callbacks.onSettle(outcome.result);
      }
      if (won && player) {
        banner('区域净化完成', 'good');
        ring(player.x, player.y, 155, '#c4ffb5', 0.8);
        emit(player.x, player.y, 46, '#a9ffdf', 173);
        emit(player.x, player.y, 38, '#ffe28b', 158);
      }
    }

    function finish() {
      if (completed) return;
      completed = true;
      pause(true);
      publishHud();
      var result = (outcome && outcome.result) || makeResult(false, time);
      if (callbacks.onComplete) callbacks.onComplete(result);
    }

    function notifyIntro(index) {
      if (index === introCaption) return;
      introCaption = index;
      if (callbacks.onIntro) callbacks.onIntro(index < 0 ? null : introText[index]);
    }

    function skipIntro() {
      if (introTimer >= introDuration) return false;
      introTimer = introDuration;
      cam = cameraTarget();
      if (introCaption < 0 && callbacks.onIntro) callbacks.onIntro(null);
      else notifyIntro(-1);
      return true;
    }

    function updateIntro(dt) {
      introTimer += dt;
      if (introTimer + 1e-8 >= introDuration) {
        introTimer = introDuration;
        cam = cameraTarget();
        notifyIntro(-1);
        return;
      }
      var progress = introTimer / introDuration;
      // Hold on the invader for the first caption before panning to the squad.
      var pan = clamp((progress - 0.28) / 0.72, 0, 1);
      var ease = pan * pan * (3 - 2 * pan);
      var origin = cameraAt(introOrigin);
      var target = cameraTarget();
      cam.x = origin.x + (target.x - origin.x) * ease;
      cam.y = origin.y + (target.y - origin.y) * ease;
      notifyIntro(Math.floor(progress * introText.length));
    }

    function joinBattle(commanderId, finalSquad) {
      if (!spectator || destroyed || completed || !world.commanders[commanderId]) return false;
      commander = world.commanders[commanderId];
      player = makePlayer();
      spectator = false;
      config.commanderId = commanderId;
      // Reconcile existing field allies against finalSquad cleanly so zero units are duplicated!
      var list = Array.isArray(finalSquad) ? finalSquad.slice(0, 12) : [];
      var wantedUids = new Set();
      list.forEach(function (entry) { if (entry.uid) wantedUids.add(entry.uid); });
      var existingUids = new Set();
      var storyKept = 0;
      allies = allies.filter(function (ally) {
        if (ally.hp <= 0) return false;
        if (ally.source === 'patrol') return false;
        if (ally.type === 'bcell' && ally.uid) existingUids.add(ally.uid);
        if (ally.type === 'bcell' || ally.source === 'resident' || ally.source === 'clone' || ally.source === 'summon' || ally.summoner) return true;
        if (ally.uid) {
          if (!wantedUids.has(ally.uid)) return false;
          existingUids.add(ally.uid);
          return true;
        }
        if (ally.source === 'story') { storyKept++; return true; }
        return true;
      });
      var toSpawn = [];
      var storySeen = 0;
      list.forEach(function (entry) {
        if (entry.uid && existingUids.has(entry.uid)) return;
        if (!entry.uid && entry.source === 'story') {
          if (storySeen < storyKept) { storySeen++; return; }
        }
        toSpawn.push(entry);
      });
      spawnAllies(toSpawn, true);
      allyTotal = allies.filter(isPermanentAlly).length;
      inVessel = !!terrain.pointInVessel(player.x, player.y);
      keys = {};
      pointer = {};
      publishHud();
      return true;
    }

    function updateTerminal() {
      if (!config.terminalMode || roam || spectator) return;
      // Lock terminal victory eligibility the moment all bosses are defeated (or if no boss, initial wave cleared)!
      var bossDefeated = bosses.length ? bosses.every(function (b) { return b.hp <= 0; }) : (boss ? boss.hp <= 0 : (!woundOpen && !enemies.length));
      if (!terminalCleared && bossDefeated) {
        terminalCleared = true;
        nextTerminalWave = time + 7;
        banner('母巢已击破！通关资格已锁定，绝症狂潮持续反扑，死战到底或随时撤回结算！', 'warn');
      }
      if (!terminalCleared || player.hp <= 0 || time + 1e-8 < nextTerminalWave) return;
      nextTerminalWave += 7;
      terminalWave++;
      var kinds = ['rod', 'acineto', 'latent', 'tb'];
      var count = Math.min(24, 4 + terminalWave * 2);
      for (var i = 0; i < count; i++) {
        var kind = kinds[(i + terminalWave) % kinds.length];
        var position = terrain.pickEnemySpawn(Math.random, species[kind].r);
        spawnEnemy(kind, position, { elite: terminalWave >= 3, hpMult: 1 + terminalWave * 0.14 });
      }
    }

    function update(dt) {
      if (introTimer < introDuration) { updateIntro(dt); return; }
      time += dt;
      if (outcome) {
        if (outcome.won && player && player.cargo.length && !terminalCleared) digest(dt);
        updateEffects(dt);
        if (time >= outcome.end) finish();
        return;
      }
      if (time >= nextField) { fields.clear(); nextField = time + 0.3; }
      if (player && player.lymphTrip) {
        travelLymph(player, dt);
        inVessel = !!terrain.pointInVessel(player.x, player.y);
      } else if (player && player.hp > 0) {
        updateCellStatus(player, dt);
        if (player.hp > 0) {
          var input = playerInput();
          var dashing = time < dashUntil;
          if (dashing) input = { x: Math.cos(dashAngle), y: Math.sin(dashAngle) };
          var collision = movement(player, input, player.speed * (dashing ? 2.65 : 1), true, dt);
          inVessel = collision.inVessel;
          confirmCrossing(collision);
          if (player.hp > 0) engagePlayer(dt);
        }
      }
      var friends = player ? [player].concat(allies) : allies.slice();
      allies.forEach(function (ally) { updateAlly(ally, dt, friends); });
      updateGuard();
      updateNets();
      updateShots(dt);
      enemies.forEach(function (enemy) {
        updateEnemy(enemy, dt, friends);
      });
      updateProbiotics(dt, friends);
      updateHostCells(dt);
      enemies = enemies.filter(function (enemy) { return enemy.hp > 0; });
      updateOutbreak(dt);
      updateAntigens(dt, friends);
      updateEffects(dt);
      allies = allies.filter(function (ally) { return ally.hp > 0; });
      var target = cameraTarget(), easing = 1 - Math.exp(-dt * 7);
      cam.x += (target.x - cam.x) * easing;
      cam.y += (target.y - cam.y) * easing;
      if (player) updateTerminal();
      var fieldCleared = !roam && !config.terminalMode && !woundOpen && !enemies.length &&
        !hostCells.some(isInfectedCell) && !allies.some(function (ally) { return ally.parasiteTimer > 0; });
      if (player && player.hp <= 0) beginOutcome(terminalCleared);
      else if (fieldCleared) beginOutcome(true);
      else if (spectator && !roam && !allies.some(function (a) { return a.hp > 0; })) beginOutcome(false);
      if (outcome && (!outcome.won || terminalCleared)) finish();
      else if (!outcome) {
        offerBoost();
        if (running) updatePortals(dt);
      }
      if (running && time >= nextHud) publishHud();
    }

    function isPermanentAlly(ally) {
      return !ally.summoner && ally.source !== 'summon' && ally.type !== 'plasma' && ally.hp > 0;
    }

    function getHud() {
      var dashCd = Math.max(0, dashReadyAt - time);
      var flareCd = Math.max(0, flareReadyAt - time);
      var secondSkillCd = Math.max(0, secondSkillReadyAt - time);
      var woundRepairPct = woundsRepaired();
      var flow = player ? terrain.flowAt(player.x, player.y, time, true, woundRepairPct) : {};
      var environment = {
        skin: '真皮组织 · 纤维蛋白网', muscle: '骨骼肌 · 肌束障碍',
        lung: flow.sheltered ? '肺泡隔墙 · 避风区' : flow.vx > 0 ? '肺泡 · 呼气潮 →' : flow.vx < 0 ? '肺泡 · 吸气潮 ←' : '肺泡 · 气流平缓',
        gut: '肠道黏膜 · 双歧杆菌协防', vessel: '主动脉 · 顺流截击',
        stomach: flow.inAcid ? '胃酸腐蚀区' : '胃壁黏液层', liver: '肝窦 · 肝实质细胞阵列',
        kidney: '肾脏 · 肾小球环阵', trachea: '气管 · 纤毛向上推进', heart: '心肌 · 搏动血流'
      };
      var permanentAllies = allies.filter(isPermanentAlly);
      var tissueCounts = { infected: 0, latent: 0, healthy: 0, ruptured: 0 };
      hostCells.forEach(function (cell) { tissueCounts[cell.state]++; });
      var livingBosses = bosses.filter(function (b) { return b.hp > 0; });
      var activeBoss = (boss && boss.hp > 0) ? boss : livingBosses[0] || null;
      return {
        spectator: spectator, roam: roam, emergencyBoost: emergencyBoost,
        enzymes: player ? player.enzymes : 0, maxEnzymes: player ? player.maxEnzymes : 0,
        secondSkillName: player ? commander.secondSkillName || '' : '',
        secondSkillReady: !!(player && commander.secondSkillName && secondSkillCd === 0 && introTimer >= introDuration),
        secondSkillCd: secondSkillCd, eoCharges: eoCharges, nkOverdrive: nkOverdriveUntil > time,
        parasiteActive: !!(player && player.parasiteUntil > time), terminalCleared: terminalCleared,
        hp: player ? player.hp : 0, maxHp: player ? player.maxHp : 0,
        remainingEnemies: Math.max(0, totalEnemies - kills), totalEnemies: totalEnemies, kills: kills, time: time,
        eventType: eventType, woundRepairPct: woundRepairPct,
        woundTierPct: Math.round(100 * terrain.woundTierMultiplier(woundRepairPct)),
        woundSealed: eventType === 'wound' && !woundOpen, inWoundDanger: !!flow.inWoundDanger,
        carryingAntigen: !!(player && player.hasAntigen), inLymph: !!(player && player.lymphTrip),
        activeBClones: allies.filter(function (ally) { return isAntibodyUnit(ally) && ally.hp > 0; }).length,
        infectedHostCells: tissueCounts.infected, latentHostCells: tissueCounts.latent,
        healthyHostCells: tissueCounts.healthy, totalHostCells: hostCells.length,
        boostCount: appliedBoosts.size,
        phaseText: outcome ? (outcome.won ? '区域净化完成' : '指挥官倒下') :
          terminalCleared ? '绝症反扑 · 第 ' + terminalWave + ' 波' : spectator ? (roam ? '巡逻观战' : '实时观战') :
          introTimer < introDuration ? '入侵实录' : roam ? '自由探索' : terrain.isFullVessel ? '主动脉截击' :
          activeGap ? '组织清剿' : '沿血流前往内皮缝隙',
        envText: player && inVessel && !terrain.isFullVessel ? '血管内 · 顺流加速' : environment[terrain.type],
        inVessel: !!player && inVessel, crossedGap: !!activeGap,
        dashReady: !!player && introTimer >= introDuration && dashCd === 0, dashCd: dashCd,
        flareReady: !!player && introTimer >= introDuration && flareCd === 0, flareCd: flareCd,
        order: order, allyCount: permanentAllies.length, allyTotal: allyTotal,
        bossCount: livingBosses.length,
        bossShield: activeBoss ? activeBoss.shield || 0 : 0,
        bossHp: activeBoss ? activeBoss.hp : 0, bossMaxHp: activeBoss ? activeBoss.max : 0,
        bossName: activeBoss ? ((activeBoss.juvenile ? '幼年' : '') + species[activeBoss.kind].name + (livingBosses.length > 1 ? '（余 ' + livingBosses.length + ' 首领）' : '')) : ''
      };
    }

    function publishHud() {
      nextHud = time + 0.1;
      if (callbacks.onHud) callbacks.onHud(getHud());
    }

    function getSnapshot() {
      function position(cell) {
        return cell ? { x: cell.x, y: cell.y, hp: cell.hp, type: cell.type, source: cell.source, angle: cell.angle } : null;
      }
      return Object.assign(getHud(), {
        player: position(player), allies: allies.map(position),
        camera: { x: cam.x, y: cam.y }, running: running, complete: completed
      });
    }

    function drawNet(net) {
      ctx.save();
      ctx.translate(net.x, net.y);
      ctx.globalAlpha = Math.min(0.78, Math.max(0, net.end - time) * 1.6);
      circle(ctx, 0, 0, net.radius, '#ffe0a61a', '#ffdaa1', 1.6);
      ctx.strokeStyle = '#ffe5b08f';
      ctx.lineWidth = 1.3;
      for (var i = 0; i < 10; i++) {
        var a = i * TAU / 10;
        var b = a + 3 * TAU / 10;
        ctx.beginPath();
        ctx.moveTo(net.radius * Math.cos(a), net.radius * Math.sin(a));
        ctx.quadraticCurveTo(Math.cos(a + time * 2) * 24, Math.sin(b - time * 2) * 24,
          net.radius * Math.cos(b), net.radius * Math.sin(b));
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawCell(cell) {
      ctx.save();
      ctx.translate(cell.x, cell.y);
      if (cell.squeezeBlend > 0.01) {
        var angle = cell.squeezeAngle || 0;
        ctx.rotate(angle);
        ctx.scale(1 + 0.36 * cell.squeezeBlend, 1 - 0.44 * cell.squeezeBlend);
        ctx.rotate(-angle);
      }
      if (cell === player) {
        ctx.save();
        ctx.setLineDash([14, 6]);
        circle(ctx, 0, 0, cell.r + 7, null, '#adfff3d9', 1.6);
        ctx.restore();
      }
      if (cell.buffUntil > time) circle(ctx, 0, 0, cell.r + 4, null, '#a4ffc0b3', 2);
      if (cell.type === 'macrophage') {
        var cargo = cell.cargo || [];
        render.cell(ctx, 0, 0, cell.r, time, cell.angle, cell.motion, cargo.length >= 4, cargo, cell === player,
          { biteTime: cell.biteTime, nucleusX: Math.sin(time * 0.63) * 0.034, nucleusY: Math.cos(time * 0.51) * 0.025 });
      } else if (cell.type === 'bcell' || cell.type === 'plasma') {
        var tint = ctx.createRadialGradient(-4, -5, 1, 0, 0, cell.r);
        tint.addColorStop(0, '#fff3be');
        tint.addColorStop(0.55, '#d8a674');
        tint.addColorStop(1, '#754b6a');
        if (cell.activated || cell.type === 'plasma') circle(ctx, 0, 0, cell.r + 3, null, '#ffd876b3', 1.4);
        if (cell.dividingUntil > time) {
          circle(ctx, 0, 0, cell.r + 5 + 3 * Math.sin(time * 12), null, '#ffec92', 1.5);
        }
        circle(ctx, 0, 0, cell.r, tint, '#ffe7ac', 1.3);
        var cx = -cell.r * 0.27;
        circle(ctx, cx, 0, cell.r * 0.43, '#805884', '#ffc9b0a3');
        for (var i = 0; i < 5; i++) {
          var a = time * 0.78 + i * TAU / 5;
          circle(ctx, Math.cos(a) * cell.r * 0.7, Math.sin(a) * cell.r * 0.7, 1.05, '#ffe9b5');
        }
      } else if (cell.type === 'eosinophil') {
        drawEosinophil(cell);
      } else if (cell.type === 'tcell') {
        circle(ctx, 0, 0, cell.r, '#4c90a9', '#c2f6ff', 1.5);
        circle(ctx, -2, -1, cell.r * 0.51, '#292c66', '#a0d9ff99');
      } else {
        art.hero(ctx, cell.type, 0, 0, cell.r, time);
      }
      if (cell.parasiteUntil > time || cell.parasiteTimer > 0) {
        circle(ctx, 0, 0, cell.r + 5 + 2 * Math.sin(time * 11), null, '#d497ff', 2);
      }
      if (cell.hasAntigen) {
        var orbit = time * 2.4 + (cell.slot || 0);
        drawAntigen(Math.cos(orbit) * (cell.r + 7), -cell.r - 11 + Math.sin(orbit) * 5, 5);
      }
      ctx.restore();
      if (cell !== player) {
        var barW = cell.r * 1.65;
        var barX = cell.x - barW / 2, barY = cell.y - cell.r - 8;
        ctx.fillStyle = '#251927';
        ctx.fillRect(barX - 1, barY - 1, barW + 2, 4.5);
        ctx.fillStyle = cell.hp < cell.maxHp * 0.4 ? '#ff8998' : '#a1f4c7';
        ctx.fillRect(barX, barY, barW * cell.hp / cell.maxHp, 2.5);
        circle(ctx, barX - 5, barY + 1, 2.1, cell.def.color);
      }
    }

    function drawEosinophil(cell) {
      var r = cell.r;
      ctx.rotate(cell.angle);
      var tint = ctx.createRadialGradient(-r * 0.28, -r * 0.3, 1, 0, 0, r);
      tint.addColorStop(0, '#ffded8');
      tint.addColorStop(0.55, '#ff8fab');
      tint.addColorStop(1, '#b84675');
      circle(ctx, 0, 0, r, tint, '#ffc1cf', 1.4);
      line(ctx, -r * 0.27, 0, r * 0.27, 0, '#78418d', r * 0.24);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.ellipse(r * 0.31 * side, 0, r * 0.27, r * 0.36, 0.25 * side, 0, TAU);
        ctx.fillStyle = '#7f4093';
        ctx.fill();
      });
      for (var i = 0; i < 11; i++) {
        var angle = i * TAU / 11;
        var radius = r * (0.72 + 0.04 * Math.sin(time * 4 + i));
        circle(ctx, Math.cos(angle) * radius, Math.sin(angle) * radius, r * 0.095,
          i % 2 ? '#ff6b3a' : '#df394f', '#ffbd86', 0.5);
      }
    }

    function drawAntigen(x, y, r) {
      ctx.save();
      ctx.shadowColor = '#ffd060';
      ctx.shadowBlur = 13;
      circle(ctx, x, y, r + 3, '#ffd06238');
      circle(ctx, x, y, r, '#ffc659', '#fff1ac', 1.2);
      circle(ctx, x - r * 0.23, y - r * 0.25, r * 0.42, '#fff6ca');
      ctx.restore();
    }

    function drawLymph() {
      if (roam) return;
      ctx.save();
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      lymphGates.forEach(function (gate) {
        line(ctx, gate.x, gate.y, node.x, node.y, '#42cd9c32', 9);
        ctx.setLineDash([5, 16]); ctx.lineDashOffset = -time * 38;
        line(ctx, gate.x, gate.y, node.x, node.y, '#87ffba88', 2);
        ctx.setLineDash([]);
        circle(ctx, gate.x, gate.y, 17, '#113e36a0', '#79f8b9', 2);
        ctx.fillStyle = '#92ffbf';
        ctx.fillText('淋', gate.x, gate.y + 5);
      });
      circle(ctx, node.x, node.y, 54, '#20635396', '#9affe2', 2);
      ctx.fillStyle = '#afffd9';
      ctx.fillText('淋巴结', node.x, node.y - 60);
      if (player && player.hasAntigen && !player.lymphTrip) {
        var gate = nearest(player, lymphGates, Infinity);
        var d = toward(player, gate);
        ctx.translate(player.x + d.x * 50, player.y + d.y * 50);
        ctx.rotate(Math.atan2(d.y, d.x));
        line(ctx, -6, -8, 5, 0, '#85ffbb', 4);
        line(ctx, -6, 8, 5, 0, '#85ffbb', 4);
      }
      ctx.restore();
    }

    function drawPortalDwell() {
      if (!portalHover || portalDwell <= 0) return;
      var portal = portalHover;
      ctx.beginPath();
      ctx.arc(portal.x, portal.y, portal.r * 0.83, -Math.PI / 2,
        -Math.PI / 2 + TAU * clamp(portalDwell / 0.65, 0, 1));
      ctx.strokeStyle = '#d3fbff';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    function drawEffect(effect) {
      var progress = clamp((time - effect.born) / (effect.end - effect.born), 0, 1);
      ctx.save();
      ctx.globalAlpha = 1 - progress;
      if (effect.kind === 'beam') {
        ctx.shadowColor = '#ab84ff';
        ctx.shadowBlur = 16;
        line(ctx, effect.x, effect.y, effect.endX, effect.endY, '#9373ff', 11 * (1 - progress) + 1);
        line(ctx, effect.x, effect.y, effect.endX, effect.endY, '#a4fff8', 4 * (1 - progress) + 1);
      } else if (effect.kind === 'slash') {
        var halfArc = effect.halfArc || 0.88;
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, effect.radius * (0.7 + progress * 0.35), effect.angle - halfArc, effect.angle + halfArc);
        ctx.lineWidth = 4 * (1 - progress) + 1;
        ctx.strokeStyle = effect.color;
        ctx.stroke();
      } else {
        var radius = effect.radius * (0.15 + 0.85 * (1 - Math.pow(1 - progress, 2)));
        circle(ctx, effect.x, effect.y, radius, null, effect.color, 3.5 * (1 - progress) + 0.8);
      }
      ctx.restore();
    }

    function drawInvader(e) {
      ctx.save();
      ctx.translate(e.x, e.y);
      if (e.kind === 'cancer') {
        var r = e.r;
        for (var k = 0; k < 8; k++) {
          var angle = k * TAU / 8 + time * 0.5;
          circle(ctx, Math.cos(angle) * r * 0.74, Math.sin(angle) * r * 0.74,
            r * (0.38 + 0.08 * Math.cos(time * 5 + k)), '#ab419c', '#ff98dc');
        }
        circle(ctx, 0, 0, r * 0.85, e.hurt ? '#ffc4ff' : '#bc58c9');
        circle(ctx, 0, 0, r * 0.59, '#622369');
        ctx.fillStyle = '#fff0ff'; ctx.textAlign = 'center'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(String(e.divisions), 0, 4);
        if (e.divisions) {
          ctx.beginPath();
          ctx.arc(0, 0, r + 6, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(1 - (e.divideAt - time) / 4, 0, 1));
          ctx.strokeStyle = '#ffa4e9'; ctx.lineWidth = 2; ctx.stroke();
        }
        if (e.contact > 0 && e.contactCell && e.contactCell.state === 'healthy') {
          var cx = e.contactCell.x - e.x, cy = e.contactCell.y - e.y;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(e.contactCell.rx, e.contactCell.ry) + 5, -Math.PI / 2,
            -Math.PI / 2 + TAU * clamp(e.contact / 2, 0, 1));
          ctx.strokeStyle = '#f38eff'; ctx.lineWidth = 3; ctx.stroke();
        }
      } else if (e.kind === 'parasite_egg') {
        var er = e.r;
        var pulse = 1 + 0.06 * Math.sin(time * 6 + e.x);
        if (e.shield > 0) {
          circle(ctx, 0, 0, er + 9, '#73d6ff26', '#8fe6ff', 2.6);
        }
        ctx.save();
        ctx.scale(1.18 * pulse, 0.92 * pulse);
        circle(ctx, 0, 0, er, e.hurt ? '#ffe8ff' : '#9c5296', '#f2b8ff', 2);
        circle(ctx, -3, -2, er * 0.45, '#5b225e');
        ctx.restore();
        var hatchFrac = clamp(1 - (e.hatchAt - time) / 15, 0, 1);
        ctx.beginPath();
        ctx.arc(0, 0, er + 13, -Math.PI / 2, -Math.PI / 2 + TAU * hatchFrac);
        ctx.strokeStyle = '#ffbe7d'; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'center'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(Math.max(0, Math.ceil(e.hatchAt - time)) + 's', 0, 4);
        // Egg HP & Shield bars
        ctx.fillStyle = '#1f1526'; ctx.fillRect(-20, -er - 18, 40, 8);
        ctx.fillStyle = '#73d6ff'; ctx.fillRect(-19, -er - 17, 38 * clamp((e.shield || 0) / (e.maxShield || 1), 0, 1), 3);
        ctx.fillStyle = '#ff8bb3'; ctx.fillRect(-19, -er - 13, 38 * clamp(e.hp / e.max, 0, 1), 3);
      } else {
        var sc = e.juvenile ? 0.7 : 1;
        var aoeR = e.juvenile ? Math.round(94 * 0.7) : 94;
        if (e.shield > 0) circle(ctx, 0, 0, 54 * sc, '#79cfff22', '#9cdeff', 3 * sc);
        if (e.strike) circle(ctx, e.strike.x - e.x, e.strike.y - e.y, e.strike.r || aoeR, '#ff52384d', '#ff9977', 2);
        if (e.juvenile && e.matureAt > time) {
          ctx.beginPath();
          ctx.arc(0, 0, 42, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(1 - (e.matureAt - time) / 8, 0, 1));
          ctx.strokeStyle = '#ffdd88'; ctx.lineWidth = 3; ctx.stroke();
        }
        ctx.save();
        ctx.rotate(e.angle);
        var segs = e.juvenile ? 7 : 10;
        for (var i = segs - 1; i >= 0; i--) {
          var x = (10 - i * 14) * sc, y = Math.sin((time + introTimer) * 4 - i * 0.65) * i * 2.3 * sc;
          var segR = Math.max(5, (29 - i * 2) * sc);
          circle(ctx, x, y, segR, e.hurt ? '#ffe1c4' : (e.juvenile ? (i % 2 ? '#c46c59' : '#e89668') : (i % 2 ? '#b75447' : '#dc7950')), '#ffc482', 1.6);
          circle(ctx, x, y - 6 * sc, 5 * sc, '#ffca8d77');
        }
        circle(ctx, e.r, 0, 19 * sc, '#752441', '#ffd395', 4 * sc);
        for (var j = 0; j < 10; j++) circle(ctx, e.r + Math.cos(j * TAU / 10) * 13 * sc, Math.sin(j * TAU / 10) * 13 * sc, 3 * sc, '#ffe3b1');
        ctx.restore();
        if (e.juvenile) {
          ctx.fillStyle = '#ffe5b4'; ctx.textAlign = 'center'; ctx.font = 'bold 11px sans-serif';
          ctx.fillText(e.matureAt > time ? ('成长 ' + Math.ceil(e.matureAt - time) + 's') : '幼体', 0, -e.r - 12);
        }
      }
      ctx.restore();
    }

    function drawRadar() {
      var x = 17, y = Math.max(70, viewH - 103), w = 174, h = 86;
      var scaleX = (w - 12) / terrain.width, scaleY = (h - 9) / terrain.height;
      ctx.save();
      ctx.fillStyle = '#101322de';
      ctx.strokeStyle = '#a3ece17d';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();
      ctx.stroke();
      ctx.clip();
      ctx.translate(x + 6, y + 4);
      ctx.lineCap = 'round';
      terrain.vessels.forEach(function (vessel) {
        var ax = vessel.x1 * scaleX, ay = vessel.y1 * scaleY;
        var bx = vessel.x2 * scaleX, by = vessel.y2 * scaleY;
        line(ctx, ax, ay, bx, by, '#ad526a', vessel.hw * 2 * scaleY + 2);
        line(ctx, ax, ay, bx, by, '#552c45', vessel.hw * 2 * scaleY);
      });
      terrain.obstacles.forEach(function (solid) {
        line(ctx, solid.ax * scaleX, solid.ay * scaleY, solid.bx * scaleX, solid.by * scaleY, '#dfb0b457', solid.r * scaleY);
      });
      ctx.strokeStyle = '#bad2e947';
      ctx.strokeRect(cam.x * scaleX, cam.y * scaleY, viewW * scaleX, viewH * scaleY);
      terrain.gaps.forEach(function (gap) {
        circle(ctx, gap.x * scaleX, gap.y * scaleY, 3.2, gap === activeGap ? '#aaffdf' : '#fff09e', '#222339');
      });
      enemies.forEach(function (enemy) {
        if (enemy.hp > 0) circle(ctx, enemy.x * scaleX, enemy.y * scaleY,
          enemy.boss || enemy.kind === 'cancer' || enemy.kind === 'parasite_egg' ? 3.2 : 1.6,
          enemy.kind === 'cancer' || enemy.kind === 'parasite_egg' ? '#ff97f3' : enemy.migrating ? '#ffe078' : '#ff6d85');
      });
      allies.forEach(function (ally) {
        circle(ctx, ally.x * scaleX, ally.y * scaleY, 1.9, ally.source === 'garrison' ? '#8df4cf' : '#ffd773');
      });
      alerts.forEach(function (a) {
        circle(ctx, a.x * scaleX, a.y * scaleY, 4 + (time * 8) % 5, null, '#ff9965', 1.6);
      });
      hostCells.forEach(function (c) {
        if (isInfectedCell(c)) circle(ctx, c.x * scaleX, c.y * scaleY, 2.1, '#ed96ff');
      });
      if (!roam) {
        lymphGates.forEach(function (g) { circle(ctx, g.x * scaleX, g.y * scaleY, 1.8, '#6affe1'); });
        circle(ctx, node.x * scaleX, node.y * scaleY, 3.6, '#6affae', '#143d33');
      }
      if (player) circle(ctx, player.x * scaleX, player.y * scaleY, 3.1, '#79fff3', '#122e3b');
      ctx.restore();
    }

    function visible(entity) {
      var margin = entity.kind === 'parasite' ? 150 : entity.r * 2 + 18;
      return entity.x >= cam.x - margin && entity.y >= cam.y - margin &&
        entity.x <= cam.x + viewW + margin && entity.y <= cam.y + viewH + margin;
    }

    function draw() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cssW = Math.max(1, canvas.clientWidth || VIEW_W);
      var cssH = Math.max(1, canvas.clientHeight || VIEW_H);
      var width = Math.max(1, Math.round(cssW * dpr));
      var height = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      // Uniform aspect-preserving viewport so circular cells never stretch on ultrawide or narrow landscape screens
      var aspect = cssW / cssH;
      viewH = VIEW_H;
      viewW = clamp(Math.round(viewH * aspect), 720, Math.min(terrain.width, 1340));
      var scale = width / viewW;
      viewH = height / scale;
      cam.x = clamp(cam.x, 0, Math.max(0, terrain.width - viewW));
      cam.y = clamp(cam.y, 0, Math.max(0, terrain.height - viewH));
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.save();
      var shakeX = shakeMag > 0 ? Math.sin(time * 73) * shakeMag : 0;
      var shakeY = shakeMag > 0 ? Math.cos(time * 89) * shakeMag : 0;
      ctx.translate(-cam.x + shakeX, -cam.y + shakeY);
      terrain.drawBackground(ctx, cam.x, cam.y, Math.min(viewW, terrain.width - cam.x),
        Math.min(viewH, terrain.height - cam.y), time + introTimer * Number(!!introText.length), {
          woundRepairPct: woundsRepaired(), woundOpen: woundOpen, showPortals: config.mode === 'free' && !spectator
        });
      drawLymph();
      drawPortalDwell();
      nets.forEach(drawNet);
      antigens.forEach(function (fragment) {
        if (visible(fragment)) drawAntigen(fragment.x, fragment.y, 4.7 + Math.sin(time * 6 + fragment.x) * 0.9);
      });
      orbs.forEach(function (orb) {
        var pulse = 0.5 + Math.sin(time * 7 + orb.x) * 0.5;
        circle(ctx, orb.x, orb.y, 9 + pulse * 4, '#a7ff9d38');
        circle(ctx, orb.x, orb.y, 4 + pulse, '#d9ffb2', '#fff6cb');
      });
      probiotics.forEach(function (unit) {
        if (!visible(unit)) return;
        circle(ctx, unit.x, unit.y, unit.r + 4, null, '#b8fba17d', 1.2);
        render.enemy(ctx, unit, time);
      });
      enemies.forEach(function (enemy) {
        if (enemy.hp <= 0 || !visible(enemy)) return;
        if (enemy.kind === 'cancer' || enemy.kind === 'parasite' || enemy.kind === 'parasite_egg') { drawInvader(enemy); return; }
        if (enemy.migrating) {
          circle(ctx, enemy.x, enemy.y, enemy.r + 5, null, '#ffe078', 1.6);
        }
        if (enemy.kind === 'latent') {
          circle(ctx, enemy.x, enemy.y, enemy.r + 4, null, enemy.hidden ? '#ec9aff' : '#8bf4fd', 1.5);
          ctx.font = 'bold 12px sans-serif';
          ctx.fillStyle = '#ffe2fa';
          ctx.fillText(enemy.load + '/6', enemy.x - 10, enemy.y - enemy.r - 8);
        }
        if (enemy.stunUntil > time) {
          ctx.fillStyle = '#ffed9f';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText('✦ ' + (enemy.stunUntil - time).toFixed(1), enemy.x - 14, enemy.y - enemy.r - 8);
        }
        if (enemy.antibodyUntil > time) circle(ctx, enemy.x, enemy.y, enemy.r + 7, '#fddd6e20', '#fddd6e70', 1.3);
        render.enemy(ctx, enemy, time);
      });
      allies.forEach(function (ally) { if (visible(ally)) drawCell(ally); });
      if (player) drawCell(player);
      if (guard) {
        circle(ctx, guard.x, guard.y, guard.r, '#5ca9c4', '#c9f4ff', 1.4);
        circle(ctx, guard.x - 1.5, guard.y, 3, '#594e8f');
      }
      shots.forEach(function (shot) {
        if (shot.kind === 'igg') {
          line(ctx, shot.x, shot.y, shot.x - Math.cos(shot.angle) * 14, shot.y - Math.sin(shot.angle) * 14, 'rgba(255, 222, 128, 0.42)', 2.4);
          render.antibody(ctx, shot.x, shot.y, 5.8, shot.angle, '#ffdd79');
        } else if (shot.kind === 'eosinophil') {
          line(ctx, shot.x, shot.y, shot.x - Math.cos(shot.angle) * 16, shot.y - Math.sin(shot.angle) * 16, 'rgba(255, 118, 72, 0.56)', shot.explosive ? 4.5 : 3);
          circle(ctx, shot.x, shot.y, shot.explosive ? 7.5 : 5.2, '#ff733e', '#ffd8a8', 1.8);
        } else {
          circle(ctx, shot.x, shot.y, 4.2, '#ffe5b7', '#ffb08e');
        }
      });
      bindings.forEach(function (shot) {
        var t = shot.target;
        var a = -Math.PI / 2 + TAU * (time - shot.boundAt) / (shot.readyAt - shot.boundAt);
        render.antibody(ctx, t.x + Math.cos(a) * (t.r + 6), t.y + Math.sin(a) * (t.r + 6), 6, a, '#ffdf85');
      });
      effects.forEach(drawEffect);
      ctx.save();
      particles.forEach(function (particle) {
        ctx.globalAlpha = particle.life / particle.maxLife;
        circle(ctx, particle.x, particle.y, particle.r, particle.color);
      });
      ctx.restore();
      // Floating combat damage & status callouts
      if (floaters.length) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.lineJoin = 'round';
        floaters.forEach(function (f) {
          var q = clamp((time - f.born) / (f.end - f.born), 0, 1);
          ctx.globalAlpha = q < 0.7 ? 1 : (1 - q) / 0.3;
          ctx.font = '800 ' + Math.round(13 * f.scale) + 'px "PingFang SC", sans-serif';
          var fy = f.y - q * 28;
          ctx.strokeStyle = 'rgba(10, 14, 24, 0.88)';
          ctx.lineWidth = 3.2;
          ctx.strokeText(f.text, f.x, fy);
          ctx.fillStyle = f.color;
          ctx.fillText(f.text, f.x, fy);
        });
        ctx.restore();
      }
      ctx.restore();
      // Screen-space ambient plasma motes + microscope optical vignette + low-HP / emergency pulse
      ctx.save();
      for (var pm = 0; pm < 20; pm++) {
        var px = ((pm * 173 + time * (12 + (pm % 4) * 4) - cam.x * 0.25) % viewW + viewW) % viewW;
        var py = ((pm * 97 + Math.sin(time * 0.9 + pm) * 18 - cam.y * 0.25) % viewH + viewH) % viewH;
        circle(ctx, px, py, 1.2 + (pm % 3) * 0.7, pm % 3 ? 'rgba(205, 250, 246, 0.14)' : 'rgba(255, 224, 172, 0.16)');
      }
      var vig = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, Math.min(viewW, viewH) * 0.34, viewW * 0.5, viewH * 0.5, Math.max(viewW, viewH) * 0.68);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(4, 8, 16, 0.44)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, viewW, viewH);
      if (player && player.hp > 0 && player.hp / player.maxHp < 0.35) {
        var lowPulse = 0.18 + 0.14 * Math.sin(time * 7);
        var lowVig = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, Math.min(viewW, viewH) * 0.25, viewW * 0.5, viewH * 0.5, Math.max(viewW, viewH) * 0.64);
        lowVig.addColorStop(0, 'rgba(255, 40, 75, 0)');
        lowVig.addColorStop(1, 'rgba(255, 36, 78, ' + lowPulse + ')');
        ctx.fillStyle = lowVig;
        ctx.fillRect(0, 0, viewW, viewH);
      } else if (emergencyBoost) {
        ctx.strokeStyle = 'rgba(255, 198, 96, ' + (0.24 + 0.1 * Math.sin(time * 4)) + ')';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, viewW - 4, viewH - 4);
      }
      ctx.restore();
      drawRadar();
      if (introTimer < introDuration && !callbacks.onIntro) {
        var caption = introText[Math.floor(introTimer / introDuration * introText.length)];
        ctx.fillStyle = '#151322dc';
        ctx.fillRect(0, viewH - 53, viewW, 53);
        ctx.font = '700 17px "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff2ed';
        ctx.fillText(caption, viewW / 2, viewH - 22, viewW - 48);
      }
    }

    function frame(timestamp) {
      frameId = null;
      if (!running) return;
      if (previous !== null) accumulator += clamp((timestamp - previous) / 1000, 0, 0.1);
      previous = timestamp;
      while (running && accumulator >= STEP) {
        accumulator -= STEP;
        update(STEP);
      }
      if (!destroyed) draw();
      if (running && frameId === null) frameId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (running || destroyed || completed || pendingBoosts) return;
      running = true;
      previous = null;
      accumulator = 0;
      draw();
      publishHud();
      if (introTimer < introDuration && introCaption < 0) notifyIntro(0);
      if (running && frameId === null) frameId = window.requestAnimationFrame(frame);
    }

    function pause(flag) {
      if (flag === false) {
        start();
        return;
      }
      running = false;
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
      previous = null;
    }

    function settleTerminalRetreat() {
      if (!terminalCleared || completed) return false;
      beginOutcome(true);
      finish();
      return true;
    }

    function destroy() {
      if (destroyed) return;
      pause(true);
      destroyed = true;
      if (introTimer < introDuration) skipIntro();
      if (terminalCleared && !settled) {
        settled = true;
        var result = makeResult(true, time);
        result.retreated = true;
        if (callbacks.onSettle) callbacks.onSettle(result);
      }
    }

    spawnBattle();
    nextReplication /= bodyState.enemyReproMult;
    if (!introText.length) introTimer = introDuration;
    introOrigin = terrain.woundZone || hostCells.find(isInfectedCell) || boss || enemies.find(function (enemy) {
      return !enemy.stray;
    }) || terrain.tissueEntry;
    cam = introTimer < introDuration ? cameraAt(introOrigin) : cameraTarget();
    var initialEnemies = totalEnemies;
    var allyTotal = allies.length;
    return {
      start: start, pause: pause, destroy: destroy, settleTerminalRetreat: settleTerminalRetreat,
      setKeys: setKeys, setPointer: setPointer,
      triggerDash: triggerDash, triggerSecondSkill: triggerSecondSkill, triggerFlare: triggerFlare,
      setSquadOrder: setSquadOrder, applyBoost: applyBoost, joinBattle: joinBattle, skipIntro: skipIntro,
      getHud: getHud, getSnapshot: getSnapshot
    };
  }

  window.TissueBattle = { create: create };
}());

;
// The MiniTool build substitutes its own storage adapter for this file.
window.FrontierStorage = {
  start: function (key, run) { run(); },
  getItem: function (key) { return window.localStorage.getItem(key); },
  setItem: function (key, data) { window.localStorage.setItem(key, data); }
};

;
(function () {
  'use strict';

  var data = window.BodyWorldData;
  var store = window.FrontierStorage;
  var SAVE_KEY = 'immune-frontier.v1';
  var MAP_W = 780;
  var MAP_H = 560;
  var TAU = Math.PI * 2;
  var OUTBREAK_INTERVAL = 45;
  var BODY_STATE_INTERVAL = 55;
  var NORMAL_BODY_CHANCE = 0.55;
  var temporaryBodyStates = ['fever', 'stayup', 'hypothermia', 'antibiotic', 'adrenaline'];
  var regionIds = Object.keys(data.regions);
  var organIds = Object.keys(data.organs);
  var fieldIds = organIds.filter(function (id) { return !data.organs[id].hq; });
  var state;
  var uidCounter = 0;
  var saveClock = 0;
  var storageError = false;
  var storageBound = false;
  var lastTransform = { scale: 1, offX: 0, offY: 0, cssW: MAP_W, cssH: MAP_H };

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function number(n, fallback) { return Number.isFinite(n) ? n : fallback; }
  function uid(prefix) { return prefix + '-' + Date.now().toString(36) + '-' + (++uidCounter).toString(36); }

  function freshState() {
    var tissueIntegrity = {}, organHealth = {}, organStatus = {}, emergencyHealth = {}, garrisons = {}, organCaps = {};
    organIds.forEach(function (id) {
      tissueIntegrity[id] = 100;
      organHealth[id] = id === 'skin' ? 92 : 100;
      organStatus[id] = 'normal';
      emergencyHealth[id] = 100;
      garrisons[id] = [];
      organCaps[id] = data.organs[id].baseCap;
    });
    return {
      rev: 1,
      mode: 'story', commander: 'macrophage', xp: 65, dayHours: 8, spawnClock: 0,
      storyCleared: 0, selectedOrgan: 'skin',
      storyTrack: 'normal', storyProgress: { normal: 0, dark: 0 }, selectedChapterId: 'n1_1',
      zoomRegion: null, bodyState: 'normal', bodyStateTimer: 0, reputation: 0, bCellCapBonus: 0,
      tissueIntegrity: tissueIntegrity, organHealth: organHealth, organStatus: organStatus,
      emergencyHealth: emergencyHealth, organCaps: organCaps, garrisons: garrisons,
      squad: [
        { uid: 'starter-neutrophil', type: 'neutrophil', level: 1 },
        { uid: 'starter-macrophage', type: 'macrophage', level: 1 }
      ],
      freeEvents: [], log: []
    };
  }

  function restoreState(raw) {
    var next = freshState();
    if (!raw || typeof raw !== 'object') return next;
    var usedIds = new Set();
    function restoreUnits(list, cap) {
      if (!Array.isArray(list)) return [];
      return list.filter(function (unit) {
        if (!unit || typeof unit.uid !== 'string' || usedIds.has(unit.uid) || !known(data.allyUnits, unit.type)) return false;
        if (cap === 0) return false;
        cap--;
        usedIds.add(unit.uid);
        return true;
      }).map(function (unit) {
        return { uid: unit.uid, type: unit.type, level: clamp(Math.floor(number(unit.level, 1)), 1, 3) };
      });
    }
    next.rev = Math.max(1, Math.floor(number(raw.rev, 1)));
    next.freeStarted = !!raw.freeStarted || raw.mode === 'free' || !!(raw.freeEvents && raw.freeEvents.length);
    next.mode = raw.mode === 'free' ? 'free' : 'story';
    if (known(data.commanders, raw.commander)) next.commander = raw.commander;
    if (known(data.organs, raw.selectedOrgan)) next.selectedOrgan = raw.selectedOrgan;
    next.xp = Math.max(0, Math.floor(number(raw.xp, next.xp)));
    next.dayHours = Math.max(0, number(raw.dayHours, next.dayHours));
    next.spawnClock = clamp(number(raw.spawnClock, 0), 0, OUTBREAK_INTERVAL);
    if (known(data.regions, raw.zoomRegion)) next.zoomRegion = raw.zoomRegion;
    if (known(data.bodyStates, raw.bodyState)) next.bodyState = raw.bodyState;
    next.bodyStateTimer = clamp(number(raw.bodyStateTimer, 0), 0, BODY_STATE_INTERVAL);
    next.reputation = Math.max(0, Math.floor(number(raw.reputation, 0)));
    next.bCellCapBonus = clamp(Math.floor(number(raw.bCellCapBonus, 0)), 0, 2);
    if (known(data.storyTracks, raw.storyTrack)) next.storyTrack = raw.storyTrack;
    Object.keys(data.storyTracks).forEach(function (track) {
      var legacy = track === 'normal' ? number(raw.storyCleared, 0) : 0;
      next.storyProgress[track] = clamp(
        Math.floor(number(raw.storyProgress && raw.storyProgress[track], legacy)), 0, data.storyTracks[track].length);
    });
    next.storyCleared = next.storyProgress.normal;
    var restoredChapter = data.storyTracks[next.storyTrack].find(function (chapter) {
      return chapter.id === raw.selectedChapterId;
    });
    next.selectedChapterId = (restoredChapter || nextMission(next)).id;
    if (Array.isArray(raw.squad)) next.squad = restoreUnits(raw.squad, 5);
    else next.squad.forEach(function (unit) { usedIds.add(unit.uid); });
    organIds.forEach(function (id) {
      next.organHealth[id] = clamp(number(raw.organHealth && raw.organHealth[id], next.organHealth[id]), 0, 100);
      var rawStatus = raw.organStatus && raw.organStatus[id];
      next.organStatus[id] = (rawStatus === 'infected' || rawStatus === 'severe') ? rawStatus : 'normal';
      if (next.organHealth[id] <= 0 && next.organStatus[id] === 'normal') next.organStatus[id] = 'infected';
      next.emergencyHealth[id] = clamp(number(raw.emergencyHealth && raw.emergencyHealth[id], 100), 0, 100);
      if (next.organStatus[id] === 'infected' && next.emergencyHealth[id] <= 0) next.organStatus[id] = 'severe';
      var organ = data.organs[id];
      next.organCaps[id] = clamp(Math.floor(number(raw.organCaps && raw.organCaps[id], organ.baseCap)), organ.baseCap, organ.maxCap);
      next.tissueIntegrity[id] = clamp(number(raw.tissueIntegrity && raw.tissueIntegrity[id], 100), 0, 100);
      next.garrisons[id] = restoreUnits(raw.garrisons && raw.garrisons[id], next.organCaps[id]);
    });
    if (Array.isArray(raw.freeEvents)) {
      raw.freeEvents.forEach(function (event) {
        if (!event || !event.uid || fieldIds.indexOf(event.organ) < 0 || next.freeEvents.length >= 6) return;
        if (next.freeEvents.some(function (other) { return other.organ === event.organ || other.uid === event.uid; })) return;
        var template = data.freeEvents.find(function (item) { return item.id === event.templateId; });
        if (!template) return;
        var restored = makeEvent(template, event.organ, clamp(number(event.spread, 30), 0, 100), event.uid);
        if (next.organStatus[event.organ] !== 'normal' || event.difficulty === 'extreme') {
          restored.difficulty = 'extreme';
          restored.severity = 4;
          restored.xp = Math.max(restored.xp, next.organStatus[event.organ] === 'severe' ? 320 : 260);
        }
        restored.autoFighting = next.garrisons[event.organ].length > 0;
        next.freeEvents.push(restored);
      });
    }
    if (Array.isArray(raw.log)) next.log = raw.log.filter(function (entry) { return typeof entry === 'string'; }).slice(0, 8);
    return next;
  }

  function known(table, key) { return Object.prototype.hasOwnProperty.call(table, key); }

  function save() {
    saveClock = 0;
    try {
      var existing = store.getItem(SAVE_KEY);
      if (existing) {
        try {
          var parsed = JSON.parse(existing);
          if (parsed && Number.isFinite(parsed.rev) && parsed.rev > state.rev) {
            state.rev = parsed.rev;
          }
        } catch (parseErr) {
          /* Ignore corrupted existing payload so valid state or reset can overwrite it cleanly. */
        }
      }
      state.rev = (state.rev || 1) + 1;
      store.setItem(SAVE_KEY, JSON.stringify(state));
      storageError = false;
    } catch (error) {
      storageError = true;
    }
  }

  function init() {
    if (!storageBound && typeof window !== 'undefined' && window.addEventListener) {
      storageBound = true;
      window.addEventListener('storage', function (e) {
        if (e.key !== SAVE_KEY || !e.newValue) return;
        try {
          var incoming = JSON.parse(e.newValue);
          if (incoming && (!state || (incoming.rev || 0) > (state.rev || 0))) {
            state = restoreState(incoming);
          }
        } catch (err) {}
      });
    }
    if (state) return state;
    try { state = restoreState(JSON.parse(store.getItem(SAVE_KEY))); }
    catch (error) { state = freshState(); }
    return state;
  }

  function log(message) {
    state.log.unshift(message);
    state.log.length = Math.min(state.log.length, 8);
  }

  function adjustHealth(id, amount) {
    state.organHealth[id] = clamp(state.organHealth[id] + amount, 0, 100);
  }

  // 1.3 E: Health drain rate per second based on infection/spread %
  // 50%+ -> -1 / 2s (0.5/s); 70%+ -> -1 / 1s (1/s); 90%+ -> -2 / 1s (2/s); 100% -> -5 / 2s (2.5/s)
  function healthDrainRate(spread) {
    if (spread >= 100) return 2.5;
    if (spread >= 90) return 2.0;
    if (spread >= 70) return 1.0;
    if (spread >= 50) return 0.5;
    return 0;
  }

  function getOrganStatus(organId) {
    init();
    return (state.organStatus && state.organStatus[organId]) || 'normal';
  }

  function getOrganDisplayName(organId) {
    var organ = data.organs[organId];
    if (!organ) return '';
    var st = getOrganStatus(organId);
    if (st === 'severe') return organ.short + ' · 严重感染区';
    if (st === 'infected') return organ.short + ' · 感染区';
    return organ.short;
  }

  // 1.3 D: Infected neighbor adds +0.5 difficulty tier; Severe neighbor adds +1.0 difficulty tier
  function getNeighborThreatBonus(organId) {
    init();
    var organ = data.organs[organId];
    if (!organ || !organ.neighbors) return 0;
    var bonus = 0;
    organ.neighbors.forEach(function (nid) {
      var st = state.organStatus[nid];
      if (st === 'severe') bonus += 1.0;
      else if (st === 'infected') bonus += 0.5;
    });
    return Math.min(2.0, Math.round(bonus * 10) / 10);
  }

  // 1.3 D: Must clear all neighboring organs before challenging a Severe Infected Zone (skip other severe neighbors to avoid mutual deadlock)
  function getSevereBlockers(organId) {
    init();
    if (state.organStatus[organId] !== 'severe') return [];
    var organ = data.organs[organId];
    if (!organ || !organ.neighbors) return [];
    return organ.neighbors.filter(function (nid) {
      return !data.organs[nid].hq && !!eventAt(nid) && state.organStatus[nid] !== 'severe';
    });
  }

  // 1.3 C: Base B-cell carry limit (low=1 fixed, mid=2 fixed, high=3+bonus, extreme=4+bonus)
  function getBCellLimit(difficulty) {
    init();
    var tier = data.difficultyTiers[difficulty] || data.difficultyTiers.mid;
    return tier.bCellsFixed ? tier.bCells : tier.bCells + (state.bCellCapBonus || 0);
  }

  function upgradeBCellCap() {
    init();
    var bonus = state.bCellCapBonus || 0;
    if (bonus >= 2) return failure('B 细胞携带上限已满级');
    var cost = bonus === 0 ? 120 : 200;
    if (state.xp < cost) return failure('经验不足');
    state.xp -= cost;
    state.bCellCapBonus = bonus + 1;
    log('高/超高难度 B 细胞携带上限提升至 ' + (3 + state.bCellCapBonus) + ' / ' + (4 + state.bCellCapBonus) + ' 个');
    save();
    return { ok: true, reason: '', bonus: state.bCellCapBonus, cost: cost };
  }

  function ensureOrganEvent(organId, difficulty) {
    var existing = eventAt(organId);
    if (existing) return existing;
    var choices = data.freeEvents.filter(function (t) { return t.organ === organId; });
    var template = choices[0] || data.freeEvents[0];
    var created = makeEvent(template, organId, 100);
    if (difficulty) created.difficulty = difficulty;
    created.autoFighting = state.garrisons[organId].length > 0;
    state.freeEvents.push(created);
    return created;
  }

  function enterInfectedZone(organId, event) {
    state.organHealth[organId] = 0;
    state.organStatus[organId] = 'infected';
    state.emergencyHealth[organId] = 100;
    var ev = event || ensureOrganEvent(organId, 'extreme');
    ev.difficulty = 'extreme';
    ev.severity = 4;
    ev.spread = 100;
    ev.xp = Math.max(ev.xp || 0, 260);
    ev.kind = '感染区 · 超高难度';
    log(data.organs[organId].short + '健康度归零，更名为【感染区】（超高难度）！周边难度 +0.5 档，进驻免疫细胞全属性 +5%');
  }

  function enterSevereZone(organId, event) {
    state.emergencyHealth[organId] = 0;
    state.organStatus[organId] = 'severe';
    var ev = event || ensureOrganEvent(organId, 'extreme');
    ev.difficulty = 'extreme';
    ev.severity = 4;
    ev.spread = 100;
    ev.xp = Math.max(ev.xp || 0, 320);
    ev.kind = '严重感染区 · 超高难度';
    log(data.organs[organId].short + '紧急健康度归零，恶化为【严重感染区】！周边难度 +1 档，须先清扫周边病原！');
    var neighbors = (data.organs[organId].neighbors || []).filter(function (id) {
      return fieldIds.indexOf(id) >= 0;
    });
    var hasDirtyNeighbor = neighbors.some(function (id) { return !!eventAt(id); });
    if (!hasDirtyNeighbor && neighbors.length) {
      var pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      spawnEvent(pick, ev, null, true);
    }
  }

  function copyWaves(waves) {
    return waves.map(function (wave) { return { kind: wave.kind, count: wave.count }; });
  }

  function makeEvent(template, organ, spread, eventId) {
    return {
      uid: eventId || uid('outbreak'), templateId: template.id, organ: organ,
      title: template.title, kind: template.kind, desc: template.desc, severity: template.severity,
      difficulty: template.difficulty, initialLatentCells: template.initialLatentCells || 0,
      eventType: template.eventType, repairSeconds: template.repairSeconds || 0, autoFighting: false,
      spread: spread, xp: template.xp, waves: copyWaves(template.waves), boss: template.boss
    };
  }

  function eventAt(organ) {
    return state.freeEvents.find(function (event) { return event.organ === organ; });
  }

  function spawnEvent(organ, parent, templateId, allowOverflow) {
    var limit = allowOverflow ? 6 : 3;
    if (state.freeEvents.length >= limit) return false;
    var choices = data.freeEvents.filter(function (template) {
      if (templateId) return template.id === templateId && template.organ === organ;
      return organ ? template.organ === organ : !eventAt(template.organ);
    });
    if (!choices.length || (organ && eventAt(organ))) return false;
    var template = choices[Math.floor(Math.random() * choices.length)];
    var event = makeEvent(template, template.organ, parent ? 35 : 26 + Math.random() * 12);
    event.autoFighting = state.garrisons[event.organ].length > 0;
    state.freeEvents.push(event);
    var target = data.organs[event.organ].short;
    log(parent ? data.organs[parent.organ].short + '的感染已蔓延至' + target : target + '出现告警：' + event.title);
    return true;
  }

  // 1.1 L: Pathogen entered the blood vessel in battle and migrated to a neighboring organ
  function onPathogenTransfer(organId) {
    init();
    if (state.mode !== 'free' || !known(data.organs, organId)) return null;
    var neighbors = (data.organs[organId].neighbors || []).filter(function (id) {
      return fieldIds.indexOf(id) >= 0;
    });
    if (!neighbors.length) return null;
    var quiet = neighbors.filter(function (id) { return !eventAt(id); });
    var targetId;
    if (quiet.length && state.freeEvents.length < 4) {
      targetId = quiet[Math.floor(Math.random() * quiet.length)];
      spawnEvent(targetId, { organ: organId }, null, true);
    } else {
      var active = neighbors.filter(function (id) { return !!eventAt(id); });
      targetId = active.length ? active[Math.floor(Math.random() * active.length)] : neighbors[0];
      var ev = eventAt(targetId);
      if (ev) {
        ev.spread = Math.min(100, ev.spread + 10);
        log(data.organs[organId].short + '的病原体经血管流向' + data.organs[targetId].short + '（感染加剧）');
      } else if (spawnEvent(targetId, { organ: organId }, null, true)) {
        // spawned
      }
    }
    save();
    return data.organs[targetId] ? data.organs[targetId].short : null;
  }

  function startSpecial(id) {
    var template = data.freeEvents.find(function (t) { return t.id === id; });
    if (init().mode !== 'free' || !template || !['cancer', 'parasite'].includes(template.eventType)) return false;
    if (!spawnEvent(template.organ, null, id)) return false;
    state.selectedOrgan = template.organ;
    state.zoomRegion = data.organs[template.organ].region;
    save();
    return true;
  }

  function setMode(mode) {
    init();
    if (mode !== 'story' && mode !== 'free') return state;
    state.mode = mode;
    if (mode === 'free' && !state.freeStarted) {
      state.freeStarted = true;
      spawnEvent();
      spawnEvent();
      state.spawnClock = 0;
    }
    save();
    return state;
  }

  function selectOrgan(id) {
    init();
    if (known(data.organs, id)) { state.selectedOrgan = id; save(); }
    return state;
  }

  function setStoryTrack(trackId) {
    init();
    if (!known(data.storyTracks, trackId) || state.storyTrack === trackId) return state;
    state.storyTrack = trackId;
    return selectStoryChapter(nextMission().id);
  }

  function selectStoryChapter(chapterId) {
    init();
    var chapter = data.storyTracks[state.storyTrack].find(function (entry) { return entry.id === chapterId; });
    if (chapter) {
      state.selectedChapterId = chapter.id;
      state.selectedOrgan = chapter.organ;
      save();
    }
    return state;
  }

  function setCommander(id) {
    init();
    if (known(data.commanders, id)) { state.commander = id; save(); }
    return state;
  }

  function setZoomRegion(regionId) {
    init();
    if ((regionId === null || known(data.regions, regionId)) && state.zoomRegion !== regionId) {
      state.zoomRegion = regionId;
      save();
    }
    return state;
  }

  function getOrganCap(organId) {
    init();
    return known(state.organCaps, organId) ? state.organCaps[organId] : 0;
  }

  function upgradeOrganCap(organId) {
    init();
    if (!known(data.organs, organId)) return failure('器官无效');
    var organ = data.organs[organId];
    var cap = getOrganCap(organId);
    if (cap >= organ.maxCap) return failure('已达驻防上限');
    var cost = 90 * (1 + (cap - organ.baseCap) / 2);
    if (state.xp < cost) return failure('经验不足');
    state.xp -= cost;
    state.organCaps[organId] = Math.min(organ.maxCap, cap + 2);
    log(organ.short + '驻防上限提升至 ' + state.organCaps[organId]);
    save();
    return { ok: true, reason: '', cap: state.organCaps[organId], cost: cost };
  }

  function setBodyState(stateId) {
    init();
    if (!known(data.bodyStates, stateId)) return state;
    state.bodyState = stateId;
    state.bodyStateTimer = 0;
    save();
    return state;
  }

  function applyBodyIntervention(stateId, cost) {
    init();
    if (!known(data.bodyStates, stateId) || !Number.isFinite(cost) || cost < 0 || state.xp < cost) return false;
    state.xp -= cost;
    log('已启用体征干预：' + data.bodyStates[stateId].name);
    setBodyState(stateId);
    return true;
  }

  function getAllTroops() {
    init();
    var squad = deploy(state.squad, 'squad');
    var organs = {}, byType = {}, totalCount = 0;
    Object.keys(data.allyUnits).forEach(function (type) { byType[type] = 0; });
    organIds.forEach(function (id) {
      organs[id] = deploy(state.garrisons[id], id);
    });
    var troops = organIds.reduce(function (units, id) { return units.concat(organs[id]); }, squad);
    troops.forEach(function (unit) {
      byType[unit.type]++;
      totalCount++;
    });
    return { squad: squad, organs: organs, totalCount: totalCount, byType: byType };
  }

  function roster(dest) {
    if (dest === 'squad') return state.squad;
    return known(state.garrisons, dest) ? state.garrisons[dest] : null;
  }

  function locateUnit(id) {
    var destinations = ['squad'].concat(organIds);
    for (var i = 0; i < destinations.length; i++) {
      var list = roster(destinations[i]);
      var index = list.findIndex(function (unit) { return unit.uid === id; });
      if (index !== -1) return { list: list, index: index, unit: list[index] };
    }
    return null;
  }

  function destinationName(dest) { return dest === 'squad' ? '随行小队' : data.organs[dest].short; }
  function failure(reason) { return { ok: false, reason: reason, unit: null }; }
  function success(unit) { return { ok: true, reason: '', unit: unit }; }
  function full(list, dest) { return list.length >= (dest === 'squad' ? 5 : getOrganCap(dest)); }

  function recruitUnit(type, dest) {
    init();
    var list = roster(dest);
    var def = known(data.allyUnits, type) && data.allyUnits[type];
    if (!def || !list) return failure('招募类型或部署位置无效');
    if (full(list, dest)) return failure('该位置已满员');
    if (state.xp < def.cost) return failure('经验不足');
    var unit = { uid: uid('cell'), type: type, level: 1 };
    state.xp -= def.cost;
    list.push(unit);
    log('招募' + def.name + '，部署至' + destinationName(dest));
    save();
    return success(unit);
  }

  function upgradeUnit(id) {
    init();
    var found = locateUnit(id);
    if (!found) return failure('未找到该细胞');
    var unit = found.unit;
    var def = data.allyUnits[unit.type];
    if (unit.level >= 3) return failure('已达最高等级');
    var cost = def.upgradeCost * unit.level;
    if (state.xp < cost) return failure('经验不足');
    state.xp -= cost;
    unit.level++;
    log(def.name + '晋升至 Lv.' + unit.level);
    save();
    return success(unit);
  }

  function moveUnit(id, dest) {
    init();
    var found = locateUnit(id);
    var list = roster(dest);
    if (!found || !list) return failure('细胞或部署位置无效');
    if (found.list === list) return success(found.unit);
    if (full(list, dest)) return failure('该位置已满员');
    found.list.splice(found.index, 1);
    list.push(found.unit);
    log(data.allyUnits[found.unit.type].name + '调往' + destinationName(dest));
    save();
    return success(found.unit);
  }

  function nextMission(saveState) {
    var current = saveState || state;
    var track = current.storyTrack;
    var chapters = data.storyTracks[track];
    return chapters[Math.min(current.storyProgress[track], chapters.length - 1)];
  }

  function deploy(units, source) {
    return units.map(function (unit) {
      return { uid: unit.uid, type: unit.type, level: unit.level, source: source };
    });
  }

  function getGarrisonPower(organId) {
    init();
    var list = state.garrisons[organId];
    if (!Array.isArray(list)) return 0;
    return Math.round(list.reduce(function (sum, unit) {
      return sum + data.allyUnits[unit.type].garrisonPower * (1 + (unit.level - 1) * 0.45);
    }, 0));
  }

  function suppressThreshold(event) {
    if (event.difficulty === 'extreme' || state.organStatus[event.organ] !== 'normal') return 9999;
    return event.severity === 1 ? 18 : event.severity * 28;
  }

  function freeDeployment(squad, garrison, organ, difficulty, manualSquad, roam) {
    var local = squad.concat(garrison);
    var tierCap = (data.difficultyTiers[difficulty] || data.difficultyTiers.high).maxSquad;
    if ((difficulty === 'high' || difficulty === 'extreme') && Array.isArray(manualSquad)) {
      return manualSquad.slice(0, tierCap).map(function (unit) { return Object.assign({}, unit); });
    }
    if (roam) return local;
    if (difficulty === 'low') {
      return local.filter(function (unit) { return unit.type === 'neutrophil' || unit.type === 'macrophage'; }).slice(0, 2);
    }
    if (difficulty === 'mid') {
      var nearby = organ.neighbors.reduce(function (list, id) {
        return list.concat(deploy(state.garrisons[id], 'neighbor'));
      }, []);
      local = local.concat(nearby);
      var support = local.filter(function (unit) { return data.allyUnits[unit.type].category === 'support'; });
      var combat = local.filter(function (unit) { return data.allyUnits[unit.type].category === 'combat'; });
      return support.slice(0, 2).concat(combat.slice(0, 3));
    }
    var helpers = organ.neighbors.reduce(function (units, id) {
      return units.concat(deploy(state.garrisons[id], 'neighbor'));
    }, []);
    return local.concat(helpers.slice(0, difficulty === 'extreme' ? 4 : 2)).slice(0, tierCap);
  }

  function getLaunchConfig(organId, opts) {
    init();
    opts = opts || {};
    var effectiveMode = (opts.forceMode === 'story' || opts.forceMode === 'free') ? opts.forceMode : state.mode;
    organId = known(data.organs, organId) ? organId : state.selectedOrgan;
    var squad = deploy(state.squad, 'squad');
    var config = {
      mode: effectiveMode, commanderId: state.commander,
      bodyState: data.bodyStates[state.bodyState] || data.bodyStates.normal,
      difficulty: 'high', spectator: !!opts.spectator, roam: !!opts.roam,
      introText: [], darkParasite: false, terminalMode: false, initialLatentCells: 0
    };
    if (effectiveMode === 'story' && !config.roam) {
      var track = state.storyTrack;
      var chapters = data.storyTracks[track];
      var progress = state.storyProgress[track];
      var activeNext = nextMission();
      var directMission = chapters.find(function (entry) {
        return entry.id === state.selectedChapterId && entry.organ === organId;
      });
      if (!directMission) {
        directMission = activeNext.organ === organId ? activeNext :
          chapters.find(function (entry) { return entry.organ === organId; });
      }
      var noChapterHere = !directMission && !data.organs[organId].hq;
      var mission = directMission || activeNext;
      var locked = noChapterHere || mission.index > progress + 1;
      var replay = !noChapterHere && mission.index <= progress;
      var reward = replay ? Math.round(mission.xpReward * 0.5) : mission.xpReward;
      var reinforcements = mission.freeAllies.map(function (type) { return { type: type, level: 1, source: 'story' }; });
      var garrisonHere = deploy(state.garrisons[mission.organ], 'garrison');
      return Object.assign(config, {
        id: mission.id, title: noChapterHere ? data.organs[organId].short + '（当前剧情无此关）' : mission.title,
        chapter: mission.index, organId: mission.organ,
        track: track, diseaseName: mission.diseaseName, chapterId: mission.id, chapterIndex: mission.index,
        eventType: mission.eventType, repairSeconds: mission.repairSeconds || 0,
        terrain: data.organs[mission.organ].terrain,
        squad: reinforcements.concat(squad, garrisonHere),
        freeAllies: mission.freeAllies.slice(), garrison: garrisonHere,
        waves: copyWaves(mission.waves), boss: mission.boss, xpReward: reward,
        brief: noChapterHere ? '当前剧情线未包含该器官，点击下方按钮可一键跳转至当前可打章节「' + activeNext.title + '」（自由模式下可随时自由进入各个防区）。' : mission.brief,
        objectives: mission.objectives,
        difficulty: mission.difficulty || 'high',
        bCellLimit: getBCellLimit(mission.difficulty || 'high'),
        organStatus: 'normal', emergencyBoost: false, neighborThreat: 0,
        introText: (mission.introText || []).slice(),
        darkParasite: !!mission.darkParasite, terminalMode: !!mission.terminalMode,
        initialLatentCells: mission.initialLatentCells || 0,
        replay: replay,
        kicker: noChapterHere ? '非本线器官' : locked ? '章节未解锁' : replay ? '复战演练 · 50% XP' : '主线剧情 · 首通奖励',
        locked: locked,
        lockedReason: noChapterHere
          ? '当前剧情线无此器官关卡，点此前往「' + activeNext.title + '」'
          : locked ? '请先通关「' + chapters[mission.index - 2].title + '」' : '',
        recommendedChapterId: activeNext.id,
        recommendedOrgan: activeNext.organ,
        isRedirect: !directMission
      });
    }
    var redirectHq = !!data.organs[organId].hq && !config.roam;
    if (redirectHq) organId = (state.freeEvents[0] && state.freeEvents[0].organ) || nextMission().organ;
    var organStatus = getOrganStatus(organId);
    var isCrisis = organStatus === 'infected' || organStatus === 'severe';
    var event = config.roam ? null : (eventAt(organId) || (isCrisis ? ensureOrganEvent(organId, 'extreme') : null));
    var organ = data.organs[organId];
    var routine = data.freeEvents.find(function (entry) { return entry.organ === organId && entry.waves.length; });
    var power = getGarrisonPower(organId);
    var needPower = event ? suppressThreshold(event) : 0;
    var difficulty = isCrisis ? 'extreme' : ((event && event.difficulty) || (routine && routine.difficulty) || config.difficulty);
    var neighborThreat = getNeighborThreatBonus(organId);
    var blockers = config.roam ? [] : getSevereBlockers(organId);
    var locked = blockers.length > 0;
    var lockedReason = locked
      ? '须先清扫周边区域的病原：' + blockers.map(function (bid) { return data.organs[bid].short; }).join('、')
      : '';
    var garrison = deploy(state.garrisons[organId], 'garrison');
    var baseWaves = event ? copyWaves(event.waves) : config.roam || !routine ? [] : routine.waves.slice(0, 2).map(function (wave) {
      return { kind: wave.kind, count: Math.max(2, Math.round(wave.count / 2)) };
    });
    if (isCrisis && !baseWaves.length && routine) {
      baseWaves = copyWaves(routine.waves);
    }
    return Object.assign(config, {
      eventUid: event ? event.uid : null, organId: organId, terrain: organ.terrain, difficulty: difficulty,
      organStatus: organStatus,
      emergencyHealth: state.emergencyHealth[organId],
      emergencyBoost: isCrisis,
      neighborThreat: neighborThreat,
      bCellLimit: getBCellLimit(difficulty),
      maxSquad: (data.difficultyTiers[difficulty] || data.difficultyTiers.mid).maxSquad,
      initialInfectedRatio: isCrisis ? (1 / 3) : 0,
      bossCount: isCrisis ? 2 : (event && event.boss ? 1 : 0),
      initialLatentCells: (event ? event.initialLatentCells : 0) + (!isCrisis && neighborThreat >= 1 ? 1 : 0),
      eventType: event ? event.eventType : 'infection', repairSeconds: event ? event.repairSeconds : 0,
      title: isCrisis
        ? (organ.short + (organStatus === 'severe' ? ' · 严重感染区收复战' : ' · 感染区紧急防卫'))
        : (event ? event.title : organ.short + (config.roam ? ' · 自由探索' : ' · 常规巡逻')),
      kicker: isCrisis ? (organStatus === 'severe' ? '严重感染区 · 超高难度' : '感染区 · 超高难度') : (event ? event.kind : '日常巡防'),
      brief: isCrisis
        ? '区域已被病原彻底占领（超高难度）！开局约 1/3 细胞感染且多首领压境。所有进驻免疫细胞全属性 +5%，可手动调兵 12 人！'
        : (event ? event.desc : config.roam ? '沿局部血流探索组织与血管。' : '沿局部血流巡查，协同驻防细胞清除散在目标。'),
      waves: baseWaves,
      boss: event ? event.boss : (isCrisis ? 'boss' : null),
      xpReward: event ? event.xp : config.roam ? 0 : 45,
      squad: freeDeployment(squad, garrison, organ, difficulty, opts.manualSquad, config.roam), garrison: garrison,
      locked: locked, lockedReason: lockedReason, severeBlockers: blockers, isRedirect: redirectHq,
      garrisonPower: power, suppressThreshold: needPower
    });
  }

  function tickLivingBody(dt, lockedOrganId) {
    init();
    if (state.mode !== 'free' || !Number.isFinite(dt) || dt <= 0) return false;
    state.dayHours += dt * 0.45;
    var eventsChanged = false;
    state.bodyStateTimer += dt;
    if (state.bodyStateTimer >= BODY_STATE_INTERVAL) {
      state.bodyStateTimer %= BODY_STATE_INTERVAL;
      var roll = Math.random();
      var nextBodyState = roll < NORMAL_BODY_CHANCE ? 'normal' :
        temporaryBodyStates[Math.floor((roll - NORMAL_BODY_CHANCE) / (1 - NORMAL_BODY_CHANCE) * temporaryBodyStates.length)];
      if (nextBodyState !== state.bodyState) {
        state.bodyState = nextBodyState;
        log('全身体征变化：' + data.bodyStates[nextBodyState].name);
        eventsChanged = true;
      }
    }
    organIds.forEach(function (id) {
      if (id === lockedOrganId || eventAt(id) || state.organStatus[id] !== 'normal') return;
      adjustHealth(id, dt * 0.45);
      if (known(state.tissueIntegrity, id)) state.tissueIntegrity[id] = Math.min(100, state.tissueIntegrity[id] + dt * 1.6);
    });
    state.freeEvents.slice().forEach(function (event) {
      // Never auto-clear or mutate the organ the player is actively fighting inside!
      if (lockedOrganId && event.organ === lockedOrganId) return;
      var power = getGarrisonPower(event.organ);
      var status = state.organStatus[event.organ] || 'normal';
      if (event.autoFighting !== (power > 0)) eventsChanged = true;
      event.autoFighting = power > 0;

      if (status === 'normal' && power >= suppressThreshold(event)) {
        event.spread = Math.max(0, event.spread - dt * (4 + power * 0.08));
        if (event.spread === 0) {
          state.freeEvents.splice(state.freeEvents.indexOf(event), 1);
          var bonus = Math.round(event.xp * 0.6);
          state.xp += bonus;
          state.reputation += event.severity;
          adjustHealth(event.organ, 8);
          log(data.organs[event.organ].short + '驻防队清除了' + event.title + '，+' + bonus + ' XP');
          eventsChanged = true;
        }
        return;
      }

      var neighborThreat = getNeighborThreatBonus(event.organ);
      var rate = (data.difficultyTiers[event.difficulty] || data.difficultyTiers.mid).spreadRate *
        Math.min(3, event.severity) * (1 + neighborThreat * 0.25) *
        Math.max(0.35, 1 - power / (Math.max(1, event.severity) * 36));
      event.spread = Math.min(100, event.spread + dt * rate);

      // 1.3 E: Tiered health drain (50%: 0.5/s, 70%: 1/s, 90%: 2/s, 100%: 2.5/s)
      var drain = healthDrainRate(event.spread);
      if (status === 'normal') {
        if (drain > 0) {
          adjustHealth(event.organ, -drain * dt);
          if (state.organHealth[event.organ] <= 0) {
            enterInfectedZone(event.organ, event);
            eventsChanged = true;
            return;
          }
        }
      } else if (status === 'infected') {
        var garrisonSlow = Math.max(0.45, 1 - power / 150);
        if (drain > 0) {
          state.emergencyHealth[event.organ] = clamp(state.emergencyHealth[event.organ] - drain * dt * garrisonSlow, 0, 100);
          if (state.emergencyHealth[event.organ] <= 0) {
            enterSevereZone(event.organ, event);
            eventsChanged = true;
            return;
          }
        }
      }

      if (event.spread >= 95 && state.freeEvents.length < 3) {
        var neighbors = data.organs[event.organ].neighbors.filter(function (id) {
          return fieldIds.indexOf(id) >= 0 && id !== lockedOrganId && !eventAt(id);
        });
        var neighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        if (neighbor && spawnEvent(neighbor, event)) {
          if (status === 'normal') event.spread = 60;
          eventsChanged = true;
        }
      }
    });
    state.spawnClock = (state.spawnClock || 0) + dt;
    if (state.spawnClock >= OUTBREAK_INTERVAL && state.freeEvents.length < 3) {
      state.spawnClock %= OUTBREAK_INTERVAL;
      // Avoid spawning a new outbreak on the organ the player is currently patrolling
      var quietChoices = data.freeEvents.filter(function (t) { return t.organ !== lockedOrganId && !eventAt(t.organ); });
      if (quietChoices.length) {
        var picked = quietChoices[Math.floor(Math.random() * quietChoices.length)];
        if (spawnEvent(picked.organ)) eventsChanged = true;
      }
    }
    saveClock += dt;
    if (eventsChanged || saveClock >= 1) save();
    return eventsChanged;
  }

  function recordPartialDamage(organId, tissueIntegrityPct) {
    init();
    if (known(state.tissueIntegrity, organId) && Number.isFinite(tissueIntegrityPct) && tissueIntegrityPct < 100) {
      state.tissueIntegrity[organId] = clamp(state.tissueIntegrity[organId] * (clamp(tissueIntegrityPct, 0, 100) / 100), 15, 100);
      save();
    }
  }

  function getActiveAlerts() {
    init();
    if (state.mode !== 'free') return [];
    return state.freeEvents.map(function (event) {
      var count = state.garrisons[event.organ].length;
      return {
        uid: event.uid, organId: event.organ, organShort: data.organs[event.organ].short,
        title: event.title, eventType: event.eventType, spread: event.spread, severity: event.severity,
        autoFighting: count > 0, garrisonCount: count
      };
    });
  }

  function onBattleComplete(result) {
    init();
    var mission = result.mission || {};
    if (mission.roam) return state;
    var organId = result.organId || mission.organId;
    var mode = mission.mode || state.mode;
    var award = Math.max(0, Math.round(number(result.xpEarned, 0)));
    var advanced = false;
    var trackCompleted = false;

    // Idempotent check for Free Mode event settlements (prevent double XP if event already cleared)
    if (result.won && mode === 'free' && mission.eventUid) {
      var stillActive = state.freeEvents.some(function (ev) { return ev.uid === mission.eventUid; });
      if (!stillActive) award = 0;
    }

    state.xp += award;
    if (result.won && award > 0) state.reputation += 1;
    result.xpEarned = award;
    if (known(data.organs, organId)) {
      var prevStatus = state.organStatus[organId] || 'normal';
      if (result.won) {
        if (prevStatus !== 'normal') {
          state.organStatus[organId] = 'normal';
          state.organHealth[organId] = Math.max(state.organHealth[organId], 45);
          state.emergencyHealth[organId] = 100;
          log(data.organs[organId].short + '已收复净化，脱离危机状态！');
        } else {
          adjustHealth(organId, 18);
        }
      } else if (mode === 'free') {
        if (prevStatus === 'normal') {
          adjustHealth(organId, -10);
          if (state.organHealth[organId] <= 0) enterInfectedZone(organId, eventAt(organId));
        } else if (prevStatus === 'infected') {
          state.emergencyHealth[organId] = clamp(state.emergencyHealth[organId] - 20, 0, 100);
          if (state.emergencyHealth[organId] <= 0) enterSevereZone(organId, eventAt(organId));
        }
      } else {
        adjustHealth(organId, -10);
      }
    }
    if (!result.retreated && known(state.tissueIntegrity, organId) && Number.isFinite(result.tissueIntegrityPct)) {
      state.tissueIntegrity[organId] = clamp(state.tissueIntegrity[organId] * (clamp(result.tissueIntegrityPct, 0, 100) / 100), 15, 100);
    }
    if (result.won && mode === 'story') {
      var track = known(data.storyTracks, mission.track) ? mission.track : 'normal';
      var list = data.storyTracks[track];
      var frontier = list[state.storyProgress[track]];
      var atFrontier = frontier && (mission.chapterId ? mission.chapterId === frontier.id :
        (mission.chapterIndex || mission.chapter) === frontier.index);
      if (atFrontier) {
        state.storyProgress[track]++;
        state.storyCleared = state.storyProgress.normal;
        advanced = true;
        trackCompleted = state.storyProgress[track] >= list.length;
        if (track === state.storyTrack) {
          var next = nextMission();
          state.selectedChapterId = next.id;
          state.selectedOrgan = next.organ;
        }
      }
    } else if (result.won && mode === 'free') {
      state.freeEvents = state.freeEvents.filter(function (event) {
        return mission.eventUid === undefined ? event.organ !== organId : event.uid !== mission.eventUid;
      });
      if (!state.freeEvents.length) state.spawnClock = 0;
    }
    result.advancedStory = advanced;
    result.trackCompleted = trackCompleted;
    if (mission.title) log((result.won ? '作战胜利：' : '防线受损：') + mission.title);
    save();
    return state;
  }

  function resetSave() {
    state = freshState();
    save();
    return state;
  }

  function circle(ctx, x, y, r, fill, stroke, width) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width || 1; ctx.stroke(); }
  }

  function drawOrganEmblem(ctx, id, x, y, color) {
    ctx.save();
    ctx.translate(x, y - 4);
    ctx.strokeStyle = color;
    ctx.fillStyle = color + '36';
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (id === 'heart') {
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(-9, 1, -10, -7, -4, -7);
      ctx.bezierCurveTo(-1, -7, 0, -4, 0, -4);
      ctx.bezierCurveTo(0, -4, 1, -7, 4, -7);
      ctx.bezierCurveTo(10, -7, 9, 1, 0, 6);
      ctx.fill(); ctx.stroke();
    } else if (id === 'lung') {
      ctx.moveTo(-2, -7); ctx.bezierCurveTo(-9, -6, -10, 4, -5, 6); ctx.bezierCurveTo(-2, 6, -1, 1, -2, -7);
      ctx.moveTo(2, -7); ctx.bezierCurveTo(9, -6, 10, 4, 5, 6); ctx.bezierCurveTo(2, 6, 1, 1, 2, -7);
      ctx.fill(); ctx.stroke();
    } else if (id === 'trachea') {
      ctx.moveTo(-3, -7); ctx.lineTo(-3, 3); ctx.lineTo(-7, 7);
      ctx.moveTo(3, -7); ctx.lineTo(3, 3); ctx.lineTo(7, 7);
      ctx.moveTo(-3, -4); ctx.lineTo(3, -4); ctx.moveTo(-3, -1); ctx.lineTo(3, -1); ctx.moveTo(-3, 2); ctx.lineTo(3, 2);
      ctx.stroke();
    } else if (id === 'liver') {
      ctx.moveTo(-8, 1); ctx.bezierCurveTo(-7, -6, 5, -7, 9, -2); ctx.bezierCurveTo(6, 3, -2, 5, -8, 1);
      ctx.fill(); ctx.stroke();
    } else if (id === 'stomach') {
      ctx.moveTo(-2, -7); ctx.bezierCurveTo(7, -6, 9, 5, 1, 6); ctx.bezierCurveTo(-7, 7, -8, -1, -2, -2);
      ctx.fill(); ctx.stroke();
    } else if (id === 'kidney') {
      ctx.moveTo(-2, -6); ctx.bezierCurveTo(-9, -6, -9, 6, -2, 6); ctx.bezierCurveTo(3, 6, 4, 2, 1, 0); ctx.bezierCurveTo(4, -2, 3, -6, -2, -6);
      ctx.fill(); ctx.stroke();
    } else if (id === 'gut') {
      ctx.moveTo(-7, -4); ctx.bezierCurveTo(-7, -7, 7, -7, 7, -3); ctx.bezierCurveTo(7, 0, -7, 0, -7, 3); ctx.bezierCurveTo(-7, 6, 7, 6, 7, 4);
      ctx.stroke();
    } else if (id === 'muscle') {
      ctx.moveTo(-8, 4); ctx.quadraticCurveTo(0, -6, 8, -4); ctx.quadraticCurveTo(0, 6, -8, 4);
      ctx.fill(); ctx.stroke();
    } else if (id === 'skin') {
      ctx.moveTo(-8, -3); ctx.quadraticCurveTo(-4, -6, 0, -3); ctx.quadraticCurveTo(4, 0, 8, -3);
      ctx.moveTo(-8, 2); ctx.quadraticCurveTo(-4, -1, 0, 2); ctx.quadraticCurveTo(4, 5, 8, 2);
      ctx.stroke();
    } else if (id === 'marrow') {
      for (var k = 0; k < 6; k++) {
        var a = k * TAU / 6 - Math.PI / 6;
        if (k === 0) ctx.moveTo(Math.cos(a) * 7, Math.sin(a) * 7);
        else ctx.lineTo(Math.cos(a) * 7, Math.sin(a) * 7);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      circle(ctx, 0, 0, 2.3, color);
    } else {
      ctx.moveTo(-8, 3); ctx.quadraticCurveTo(-1, 3, 2, -2); ctx.lineTo(7, -6);
      ctx.moveTo(-1, 2); ctx.lineTo(7, 5);
      ctx.stroke();
    }
    ctx.restore();
  }

  function bodySilhouette(ctx, time) {
    var beat = 0.5 + 0.5 * Math.sin((time || 0) * 3.8);
    // Volumetric internal organ warmth aura behind silhouette
    var chestAura = ctx.createRadialGradient(392, 188, 6, 392, 188, 92);
    chestAura.addColorStop(0, 'rgba(92, 224, 232, 0.24)');
    chestAura.addColorStop(0.55, 'rgba(54, 148, 178, 0.08)');
    chestAura.addColorStop(1, 'rgba(54, 148, 178, 0)');
    circle(ctx, 392, 188, 92, chestAura);

    var heartAura = ctx.createRadialGradient(432, 196, 4, 432, 196, 38 + beat * 8);
    heartAura.addColorStop(0, 'rgba(255, 88, 134, ' + (0.28 + beat * 0.16) + ')');
    heartAura.addColorStop(1, 'rgba(255, 88, 134, 0)');
    circle(ctx, 432, 196, 38 + beat * 8, heartAura);

    var abdAura = ctx.createRadialGradient(392, 330, 8, 392, 330, 96);
    abdAura.addColorStop(0, 'rgba(130, 226, 178, 0.18)');
    abdAura.addColorStop(1, 'rgba(130, 226, 178, 0)');
    circle(ctx, 392, 330, 96, abdAura);

    var tint = ctx.createLinearGradient(185, 60, 592, 480);
    tint.addColorStop(0, 'rgba(84,218,226,.24)');
    tint.addColorStop(0.45, 'rgba(92,168,208,.22)');
    tint.addColorStop(1, 'rgba(218,86,126,.25)');
    ctx.fillStyle = tint;
    ctx.strokeStyle = 'rgba(154,238,236,.44)';
    ctx.lineWidth = 1.8;
    ctx.shadowColor = 'rgba(94, 242, 214, 0.28)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(367, 117);
    ctx.bezierCurveTo(345, 106, 337, 80, 350, 59);
    ctx.bezierCurveTo(364, 34, 411, 32, 430, 55);
    ctx.bezierCurveTo(446, 79, 439, 105, 415, 120);
    ctx.lineTo(419, 134);
    ctx.bezierCurveTo(447, 135, 475, 151, 498, 171);
    ctx.bezierCurveTo(530, 192, 547, 223, 582, 235);
    ctx.bezierCurveTo(617, 246, 618, 265, 594, 275);
    ctx.bezierCurveTo(549, 272, 508, 239, 467, 213);
    ctx.bezierCurveTo(464, 247, 452, 265, 459, 291);
    ctx.bezierCurveTo(501, 310, 550, 328, 582, 367);
    ctx.bezierCurveTo(608, 399, 615, 460, 638, 490);
    ctx.bezierCurveTo(658, 513, 617, 524, 600, 501);
    ctx.bezierCurveTo(571, 473, 567, 433, 538, 406);
    ctx.bezierCurveTo(507, 384, 460, 381, 414, 354);
    ctx.bezierCurveTo(391, 379, 350, 396, 323, 415);
    ctx.bezierCurveTo(288, 439, 272, 480, 248, 503);
    ctx.bezierCurveTo(230, 523, 189, 510, 211, 492);
    ctx.bezierCurveTo(238, 463, 250, 412, 286, 378);
    ctx.bezierCurveTo(310, 351, 333, 327, 341, 300);
    ctx.bezierCurveTo(340, 268, 314, 245, 316, 213);
    ctx.bezierCurveTo(270, 231, 247, 266, 199, 276);
    ctx.bezierCurveTo(176, 280, 159, 264, 176, 246);
    ctx.bezierCurveTo(198, 230, 236, 225, 262, 201);
    ctx.bezierCurveTo(296, 174, 321, 143, 364, 135);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.save();
    ctx.clip();
    // Subtle bioluminescent ribcage & spine
    ctx.strokeStyle = 'rgba(176,232,242,.24)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 6; i++) {
      var y = 159 + i * 17;
      ctx.beginPath();
      ctx.moveTo(387, y);
      ctx.bezierCurveTo(330, y - 29, 302, y + 12, 373, y + 25);
      ctx.moveTo(390, y);
      ctx.bezierCurveTo(442, y - 29, 470, y + 12, 403, y + 25);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(160,240,236,.32)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(389, 119);
    ctx.bezierCurveTo(382, 193, 396, 246, 393, 322);
    ctx.stroke();
    for (var v = 0; v < 9; v++) {
      circle(ctx, 389 + Math.sin(v * 0.7) * 2.5, 135 + v * 21, 2.2, 'rgba(195,250,248,0.42)');
    }
    ctx.restore();
  }

  function drawCirculation(ctx, time, region) {
    ctx.lineCap = 'round';
    data.vascularLinks.forEach(function (link, index) {
      var start = data.organs[link[0]], end = data.organs[link[1]];
      if (region && (start.region !== region.id || end.region !== region.id)) return;
      var a = region ? { x: start.zx, y: start.zy } : start;
      var b = region ? { x: end.zx, y: end.zy } : end;
      var dx = b.x - a.x, dy = b.y - a.y;
      var bend = (index % 2 ? -1 : 1) * 0.22;
      var cx = (a.x + b.x) / 2 - dy * bend;
      var cy = (a.y + b.y) / 2 + dx * bend;
      for (var vein = 0; vein <= 1; vein++) {
        var offset = vein ? 7 : -3;
        var ink = vein ? '#a79bff' : '#ff8b9d';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(cx, cy + offset * 4, b.x, b.y);
        ctx.strokeStyle = vein ? 'rgba(115,109,218,.41)' : 'rgba(234,89,111,.48)';
        ctx.lineWidth = vein ? 3.5 : 5;
        ctx.stroke();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        var t = (time * (vein ? 0.23 : 0.32) + index * 0.17) % 1;
        if (vein) t = 1 - t;
        var m = 1 - t;
        var px = m * m * a.x + 2 * m * t * cx + t * t * b.x;
        var py = m * m * a.y + 2 * m * t * (cy + offset * 4) + t * t * b.y;
        ctx.shadowColor = ink;
        ctx.shadowBlur = 9;
        circle(ctx, px, py, vein ? 2 : 2.7, ink);
        ctx.shadowBlur = 0;
      }
    });
  }

  function drawNode(ctx, organ, time, hovered, mission) {
    var x = organ.zx, y = organ.zy;
    var selected = state.selectedOrgan === organ.id;
    var event = state.mode === 'free' ? eventAt(organ.id) : null;
    var status = state.mode === 'free' ? (state.organStatus[organ.id] || 'normal') : 'normal';
    var threat = state.mode === 'free' ? getNeighborThreatBonus(organ.id) : 0;
    var blockers = state.mode === 'free' ? getSevereBlockers(organ.id) : [];
    var warning = event || status !== 'normal' || (mission && mission.organ === organ.id);
    var pulse = 0.5 + 0.5 * Math.sin(time * 4.5);
    var radius = organ.hq ? 24 : 21;
    var glow = ctx.createRadialGradient(x, y, 0, x, y, radius + 27);
    var ringColor = status === 'severe' ? '#ff2a78' : status === 'infected' ? '#ff5964' : organ.color;
    glow.addColorStop(0, ringColor + '87');
    glow.addColorStop(0.6, ringColor + '39');
    glow.addColorStop(1, ringColor + '00');
    circle(ctx, x, y, radius + 27, glow);
    if (organ.hq) circle(ctx, x, y, radius + 7 + pulse * 8, null, '#ffd16655');
    if (warning) circle(ctx, x, y, radius + 9 + pulse * 7, null,
      status === 'severe' ? 'rgba(255,42,120,' + (0.48 + pulse * 0.5) + ')' : 'rgba(255,84,119,' + (0.35 + pulse * 0.5) + ')',
      status !== 'normal' ? 2.6 : 2);
    if (selected || hovered) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 0.9);
      ctx.setLineDash([7, 5]);
      circle(ctx, 0, 0, radius + 11, null, selected ? '#8effeb' : '#ffffffaa', selected ? 2.2 : 1.5);
      ctx.restore();
    }
    var nodeFill = ctx.createRadialGradient(x - 6, y - 7, 2, x, y, radius);
    if (status === 'severe') { nodeFill.addColorStop(0, '#5a1638'); nodeFill.addColorStop(1, '#240717'); }
    else if (status === 'infected') { nodeFill.addColorStop(0, '#5a2232'); nodeFill.addColorStop(1, '#240c16'); }
    else { nodeFill.addColorStop(0, '#1c3954'); nodeFill.addColorStop(1, '#0b1829'); }
    circle(ctx, x, y, radius, nodeFill, ringColor, 2);
    // Subtle glass specular arc on top of lens
    ctx.beginPath();
    ctx.arc(x, y, radius - 3, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.strokeStyle = 'rgba(230, 255, 252, 0.34)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    drawOrganEmblem(ctx, organ.id, x, y, status === 'severe' ? '#ff9cc8' : status === 'infected' ? '#ffbe7d' : organ.color);
    var hpArcPct = status === 'infected' ? (state.emergencyHealth[organ.id] / 100) :
      status === 'severe' ? 0 : (state.organHealth[organ.id] / 100);
    if (hpArcPct > 0) {
      ctx.beginPath();
      ctx.arc(x, y, radius + 3.5, -Math.PI / 2, -Math.PI / 2 + TAU * hpArcPct);
      ctx.strokeStyle = status === 'infected' ? '#ffae42' : state.organHealth[organ.id] < 50 ? '#ff8294' : '#7ef9da';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    var integrity = state.tissueIntegrity[organ.id];
    if (integrity < 100) {
      ctx.beginPath();
      ctx.arc(x, y, radius - 5, -Math.PI / 2, -Math.PI / 2 + TAU * integrity / 100);
      ctx.strokeStyle = '#ffc782';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
    (state.garrisons[organ.id] || []).forEach(function (unit, index, list) {
      var angle = time * 0.9 + index * TAU / list.length;
      circle(ctx, x + Math.cos(angle) * 30, y + Math.sin(angle) * 30,
        3.1 + unit.level * 0.45, data.allyUnits[unit.type].color, '#121d2e', 1.2);
    });
    ctx.fillStyle = status === 'severe' ? '#ff8ec2' : status === 'infected' ? '#ffd080' : organ.hq ? '#ffe0a6' : '#dff7f4';
    ctx.font = '700 9.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(status === 'severe' ? '失守' : status === 'infected' ? ('急' + Math.round(state.emergencyHealth[organ.id]) + '%') : (Math.round(state.organHealth[organ.id]) + '%'), x, y + 11);
    ctx.font = (selected ? '700' : '600') + ' 13.5px "PingFang SC", system-ui, sans-serif';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#101726';
    ctx.lineWidth = 4;
    var labelText = status === 'severe' ? (organ.short + '·严重感染区') : status === 'infected' ? (organ.short + '·感染区') : organ.short;
    ctx.strokeText(labelText, x, y + 38);
    ctx.fillStyle = status === 'severe' ? '#ff9cc6' : status === 'infected' ? '#ffc299' : selected ? '#ecfff9' : '#d8e9ed';
    ctx.fillText(labelText, x, y + 38);
    if (status === 'infected') {
      // Emergency Health Bar directly below infected zone node
      ctx.fillStyle = '#3c1724';
      ctx.fillRect(x - 28, y + 48, 56, 5);
      ctx.fillStyle = '#ffae42';
      ctx.fillRect(x - 28, y + 48, 56 * state.emergencyHealth[organ.id] / 100, 5);
      drawAlert(ctx, x + radius + 11, y - 35, event && event.autoFighting, '感染区');
    } else if (status === 'severe') {
      drawAlert(ctx, x + radius + 11, y - 35, false, blockers.length ? '需清周边' : '严重感染');
    } else if (event) {
      ctx.fillStyle = '#352134';
      ctx.fillRect(x - 24, y + 50, 48, 4);
      ctx.fillStyle = '#ff6b86';
      ctx.fillRect(x - 24, y + 50, 48 * event.spread / 100, 4);
      drawAlert(ctx, x + radius + 11, y - 35, event.autoFighting);
    }
    if (threat > 0 && status === 'normal') {
      drawAlert(ctx, x - radius - 78, y - 35, false, '+' + threat + '档');
    }
    ctx.font = '600 11px "PingFang SC", system-ui, sans-serif';
    ctx.fillStyle = blockers.length ? '#ff9bb4' : '#c1d6e0';
    ctx.textAlign = 'center';
    ctx.fillText(blockers.length ? '先清扫周边区域' : event ? '点击观战 / 进入' : organ.hq ? '点击查看驻防' : '点击进入', x, y + 64);
  }

  function drawAlert(ctx, x, y, fighting, customLabel) {
    ctx.save();
    ctx.font = '700 11.5px "PingFang SC", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var text = customLabel || (fighting ? '交战中' : '感染告警');
    ctx.fillStyle = customLabel === '严重感染' || customLabel === '需清周边' ? '#6b123a' : '#5d2036';
    ctx.strokeStyle = customLabel === '感染区' ? '#ffae42' : '#ff7793';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, 70, 23, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe0e7';
    ctx.fillText(text, x + 35, y + 12);
    ctx.restore();
  }

  function drawRegion(ctx, region, time, hovered) {
    var x = region.x, y = region.y, r = region.r;
    var outbreaks = state.mode === 'free' ? region.organs.map(eventAt).filter(Boolean) : [];
    var selected = data.organs[state.selectedOrgan].region === region.id;
    var pulse = 0.5 + 0.5 * Math.sin(time * 3.4 + x);
    var color = outbreaks.length ? '#ff7793' : region.color;
    var glow = ctx.createRadialGradient(x, y, 5, x, y, r + 18);
    glow.addColorStop(0, color + (hovered ? '55' : '32'));
    glow.addColorStop(0.75, color + (hovered ? '38' : '16'));
    glow.addColorStop(1, color + '00');
    circle(ctx, x, y, r + 18, glow);
    circle(ctx, x, y, r, null, color + (hovered ? 'f4' : selected ? 'c2' : '7a'), hovered ? 2.4 : 1.5);
    // Rotating bio-scanner dashed outer arc
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(time * (hovered ? 0.55 : 0.22) + x * 0.01);
    ctx.setLineDash([12, 10]);
    circle(ctx, 0, 0, r + 6, null, color + (hovered ? 'cc' : '46'), hovered ? 1.8 : 1.1);
    ctx.restore();
    if (outbreaks.length) {
      circle(ctx, x, y, r + 4 + pulse * 6, null, '#ff6a8d68', 1.8);
      var badgeX = region.id === 'periphery' ? x - r - 18 : x + r + 12;
      var hasSevere = region.organs.some(function (oid) { return state.organStatus[oid] === 'severe'; });
      var hasInfected = region.organs.some(function (oid) { return state.organStatus[oid] === 'infected'; });
      drawAlert(ctx, badgeX, y + (region.id === 'chest' ? -30 : 23), outbreaks.some(function (event) {
        return event.autoFighting;
      }), hasSevere ? '严重感染' : hasInfected ? '感染区' : null);
    }
    ctx.save();
    ctx.font = '800 15.5px "PingFang SC", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var pillW = Math.max(66, region.short.length * 16 + 18);
    ctx.fillStyle = hovered ? 'rgba(20, 68, 82, 0.92)' : 'rgba(10, 22, 36, 0.84)';
    ctx.strokeStyle = color + (hovered ? 'dd' : '88');
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x - pillW * 0.5, y + r - 23, pillW, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#effcff';
    ctx.fillText(region.short, x, y + r - 12);
    ctx.restore();
  }

  function anatomyPath(ctx, fill, stroke, width, draw) {
    ctx.beginPath();
    draw();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function drawRegionAnatomy(ctx, region) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (region.id === 'chest') {
      for (var side of [-1, 1]) {
        ctx.save();
        ctx.translate(390, 0);
        ctx.scale(side, 1);
        anatomyPath(ctx, '#65a6c44c', '#9abfd08d', 2, function () {
          ctx.moveTo(26, 172);
          ctx.bezierCurveTo(77, 97, 172, 152, 212, 304);
          ctx.bezierCurveTo(232, 379, 165, 412, 65, 385);
          ctx.bezierCurveTo(23, 371, 26, 305, 49, 275);
          ctx.bezierCurveTo(73, 239, 41, 211, 26, 172);
        });
        for (var i = 0; i < 6; i++) {
          var y = 146 + i * 37;
          anatomyPath(ctx, null, '#b9cde05c', 3.5, function () {
            ctx.moveTo(10, y);
            ctx.bezierCurveTo(104, y - 56, 229, y - 20, 228, y + 58);
          });
        }
        ctx.restore();
      }
      anatomyPath(ctx, null, '#94d9e98a', 22, function () {
        ctx.moveTo(398, 103);
        ctx.lineTo(398, 205);
        ctx.quadraticCurveTo(360, 210, 319, 274);
        ctx.moveTo(398, 205);
        ctx.quadraticCurveTo(445, 215, 480, 278);
      });
      anatomyPath(ctx, '#d45d8566', '#ff92afa3', 2, function () {
        ctx.moveTo(481, 265);
        ctx.bezierCurveTo(530, 217, 613, 283, 599, 331);
        ctx.bezierCurveTo(585, 372, 543, 388, 505, 376);
        ctx.bezierCurveTo(477, 355, 460, 299, 481, 265);
      });
    } else if (region.id === 'abdomen') {
      anatomyPath(ctx, '#bb528566', '#f995b6bb', 2, function () {
        ctx.moveTo(605, 329);
        ctx.bezierCurveTo(563, 291, 624, 253, 662, 305);
        ctx.bezierCurveTo(709, 373, 610, 429, 599, 382);
        ctx.bezierCurveTo(594, 361, 636, 356, 605, 329);
      });
      anatomyPath(ctx, '#dd855961', '#f7b983a3', 2.5, function () {
        ctx.moveTo(232, 111);
        ctx.bezierCurveTo(207, 160, 289, 132, 310, 179);
        ctx.bezierCurveTo(366, 307, 184, 329, 166, 261);
        ctx.bezierCurveTo(145, 196, 218, 208, 208, 117);
        ctx.closePath();
      });
      anatomyPath(ctx, '#c76f6a58', '#ef9b87b3', 2.5, function () {
        ctx.moveTo(407, 181);
        ctx.bezierCurveTo(447, 108, 612, 108, 667, 179);
        ctx.bezierCurveTo(641, 244, 542, 275, 440, 268);
        ctx.bezierCurveTo(409, 265, 385, 226, 407, 181);
      });
      anatomyPath(ctx, null, '#f1a19874', 27, function () {
        ctx.moveTo(247, 377);
        ctx.bezierCurveTo(173, 300, 323, 270, 333, 333);
        ctx.bezierCurveTo(330, 417, 430, 391, 407, 324);
        ctx.bezierCurveTo(390, 262, 516, 262, 517, 336);
        ctx.bezierCurveTo(518, 370, 544, 393, 579, 364);
      });
      anatomyPath(ctx, null, '#f5cb7a77', 18, function () {
        ctx.moveTo(390, 411);
        ctx.quadraticCurveTo(364, 440, 391, 471);
      });
    } else {
      for (var j = 0; j < 6; j++) {
        var lane = 145 + j * 54;
        anatomyPath(ctx, null, j % 2 ? '#d76f8a57' : '#f4a48a5e', 12, function () {
          ctx.moveTo(105, lane);
          ctx.bezierCurveTo(263, lane - 102, 456, lane + 49, 669, lane - 14);
        });
        anatomyPath(ctx, null, '#efb2993d', 1.4, function () {
          ctx.moveTo(115, lane + 6);
          ctx.bezierCurveTo(263, lane - 91, 456, lane + 57, 653, lane);
        });
      }
      anatomyPath(ctx, null, '#8c83d47a', 13, function () {
        ctx.moveTo(127, 464);
        ctx.bezierCurveTo(291, 382, 478, 430, 665, 297);
      });
    }
    ctx.restore();
  }

  function drawTroopSummary(ctx) {
    var troops = getAllTroops();
    var types = Object.keys(troops.byType);
    var x = 600, y = 24, w = 161, h = 46 + types.length * 20;
    ctx.save();
    ctx.fillStyle = '#101d30ef';
    ctx.strokeStyle = '#477082';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 11);
    ctx.fill();
    ctx.stroke();
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = '700 15px "PingFang SC", system-ui, sans-serif';
    ctx.fillStyle = '#e3f5f7';
    ctx.fillText('总兵力', x + 13, y + 20);
    ctx.textAlign = 'right';
    ctx.fillText(String(troops.totalCount), x + w - 13, y + 20);
    ctx.font = '500 11px "PingFang SC", system-ui, sans-serif';
    types.forEach(function (type, index) {
      var row = y + 44 + index * 20;
      var unit = data.allyUnits[type];
      circle(ctx, x + 17, row, 5.5, unit.color);
      circle(ctx, x + 16, row, 2.5, '#4c3a60');
      ctx.fillStyle = '#c9dee8';
      ctx.textAlign = 'left';
      ctx.fillText(unit.name, x + 29, row);
      ctx.textAlign = 'right';
      ctx.fillText(String(troops.byType[type]), x + w - 13, row);
    });
    ctx.restore();
  }

  function renderBodyMap(canvas, time, hoverHit) {
    init();
    var hoverId = hoverHit && typeof hoverHit === 'object' ? hoverHit.id : hoverHit;
    time = number(time, 0);
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = Math.max(1, canvas.clientWidth || MAP_W);
    var cssH = Math.max(1, canvas.clientHeight || MAP_H);
    var width = Math.max(1, Math.round(cssW * dpr));
    var height = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;

    // Uniform aspect-preserving projection so the anatomical silhouette & circular nodes never stretch
    var scale = Math.min(cssW / MAP_W, cssH / MAP_H);
    var offX = (cssW - MAP_W * scale) * 0.5;
    var offY = (cssH - MAP_H * scale) * 0.5;
    lastTransform = { scale: scale, offX: offX, offY: offY, cssW: cssW, cssH: cssH };

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var background = ctx.createRadialGradient(cssW * 0.5, cssH * 0.48, 35, cssW * 0.5, cssH * 0.48, Math.max(cssW, cssH) * 0.68);
    background.addColorStop(0, '#182b3f');
    background.addColorStop(1, '#080e1b');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, offX * dpr, offY * dpr);
    // Concentric bio-observatory radar rings + subtle crosshairs
    ctx.save();
    ctx.strokeStyle = 'rgba(104,224,228,.08)';
    ctx.lineWidth = 1;
    for (var rad = 95; rad <= 380; rad += 95) {
      ctx.beginPath(); ctx.arc(390, 275, rad, 0, TAU); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(104,210,224,.06)';
    ctx.beginPath();
    for (var gx = 30; gx < MAP_W; gx += 40) { ctx.moveTo(gx, 0); ctx.lineTo(gx, MAP_H); }
    for (var gy = 20; gy < MAP_H; gy += 40) { ctx.moveTo(0, gy); ctx.lineTo(MAP_W, gy); }
    ctx.stroke();
    // Drifting ambient bioluminescent motes
    for (var m = 0; m < 26; m++) {
      var mx = ((m * 137 + time * (7 + (m % 4) * 3)) % MAP_W);
      var my = ((m * 89 + Math.sin(time * 0.7 + m) * 24 + MAP_H) % MAP_H);
      circle(ctx, mx, my, 1.2 + (m % 3) * 0.7, m % 3 ? 'rgba(110, 245, 224, 0.22)' : 'rgba(255, 198, 134, 0.2)');
    }
    // Live ECG pulse strip along upper-right / bottom-left telemetry edge
    ctx.beginPath();
    var ecgY = 474;
    for (var ex = 26; ex <= 198; ex += 3) {
      var ph = ((ex - time * 64) % 54 + 54) % 54;
      var spike = ph > 22 && ph < 26 ? -11 : ph >= 26 && ph < 29 ? 8 : ph >= 29 && ph < 33 ? -4 : 0;
      if (ex === 26) ctx.moveTo(ex, ecgY + spike);
      else ctx.lineTo(ex, ecgY + spike);
    }
    ctx.strokeStyle = 'rgba(94, 242, 214, 0.34)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
    var mission = state.mode === 'story' && state.storyProgress[state.storyTrack] < data.storyTracks[state.storyTrack].length ? nextMission() : null;
    var region = data.regions[state.zoomRegion];
    if (region) {
      drawRegionAnatomy(ctx, region);
      drawCirculation(ctx, time, region);
      region.organs.forEach(function (id) { drawNode(ctx, data.organs[id], time, id === hoverId, mission); });
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = '800 19px "PingFang SC", system-ui, sans-serif';
      ctx.fillStyle = '#e8fbff';
      ctx.fillText(region.name, 26, 48);
    } else {
      bodySilhouette(ctx, time);
      drawCirculation(ctx, time);
      regionIds.forEach(function (id) {
        drawRegion(ctx, data.regions[id], time, id === hoverId || (data.organs[hoverId] && data.organs[hoverId].region === id));
      });
      organIds.forEach(function (id) {
        var organ = data.organs[id];
        var selected = id === state.selectedOrgan || id === hoverId || (mission && id === mission.organ);
        var event = state.mode === 'free' ? eventAt(id) : null;
        var st = state.mode === 'free' ? (state.organStatus[id] || 'normal') : 'normal';
        var dotColor = st === 'severe' ? '#ff2a78' : st === 'infected' ? '#ffae42' : event ? '#ff7793' : organ.color;
        circle(ctx, organ.x, organ.y, selected ? 6.5 : 4.5, dotColor, '#0d1e2a', 1.6);
        if (event || selected || st !== 'normal') circle(ctx, organ.x, organ.y, 10, null, dotColor + '99', 1.4);
      });
    }
    if (state.mode === 'free') drawTroopSummary(ctx);
  }

  function clientToLogical(canvas, clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var lx = (clientX - rect.left - lastTransform.offX) / (lastTransform.scale || 1);
    var ly = (clientY - rect.top - lastTransform.offY) / (lastTransform.scale || 1);
    return { x: lx, y: ly };
  }

  function hitTestOrgan(x, y) {
    init();
    var nearest = null, bestScore = Infinity;
    var region = data.regions[state.zoomRegion];
    (region ? region.organs : organIds).forEach(function (id) {
      var organ = data.organs[id];
      var dx = x - (region ? organ.zx : organ.x), dy = y - (region ? organ.zy : organ.y);
      var d = Math.hypot(dx, dy);
      var inLabel = Math.abs(dx) <= 44 && dy >= -28 && dy <= (region ? 70 : 52);
      if (d < 38 || inLabel) {
        var score = d < 38 ? d : d + 12;
        if (score < bestScore) { nearest = id; bestScore = score; }
      }
    });
    return nearest;
  }

  function hitTestBody(x, y) {
    init();
    if (state.zoomRegion) {
      var id = hitTestOrgan(x, y);
      return id ? { kind: 'organ', id: id } : null;
    }
    var nearest = null, best = Infinity;
    regionIds.forEach(function (id) {
      var region = data.regions[id];
      var rank = Math.hypot(x - region.x, y - region.y) / region.r;
      if (rank <= 1 && rank < best) { nearest = id; best = rank; }
    });
    if (nearest) return { kind: 'region', id: nearest };
    var dot = organIds.find(function (id) {
      var organ = data.organs[id];
      return Math.hypot(x - organ.x, y - organ.y) <= 12;
    });
    return dot ? { kind: 'region', id: data.organs[dot].region } : null;
  }

  window.BodyStrategy = {
    start: function (run) { store.start(SAVE_KEY, run); },
    startSpecial: startSpecial, init: init, getState: init, setMode: setMode, selectOrgan: selectOrgan, setCommander: setCommander,
    setStoryTrack: setStoryTrack, selectStoryChapter: selectStoryChapter,
    recruitUnit: recruitUnit, upgradeUnit: upgradeUnit, moveUnit: moveUnit,
    getLaunchConfig: getLaunchConfig, getGarrisonPower: getGarrisonPower,
    tickLivingBody: tickLivingBody, recordPartialDamage: recordPartialDamage,
    getActiveAlerts: getActiveAlerts, onBattleComplete: onBattleComplete,
    onPathogenTransfer: onPathogenTransfer,
    healthDrainRate: healthDrainRate, getOrganStatus: getOrganStatus, getOrganDisplayName: getOrganDisplayName,
    getNeighborThreatBonus: getNeighborThreatBonus, getSevereBlockers: getSevereBlockers,
    getBCellLimit: getBCellLimit, upgradeBCellCap: upgradeBCellCap,
    resetSave: resetSave, renderBodyMap: renderBodyMap, hitTestOrgan: hitTestOrgan, hitTestBody: hitTestBody,
    setZoomRegion: setZoomRegion, getOrganCap: getOrganCap, upgradeOrganCap: upgradeOrganCap,
    setBodyState: setBodyState, applyBodyIntervention: applyBodyIntervention, getAllTroops: getAllTroops,
    clientToLogical: clientToLogical, getStorageError: function () { return storageError || !!store.error; }
  };
}());

;
window.BodyStrategy.start(function () {
  'use strict';

  var WD = window.BodyWorldData;
  var S = window.BodyStrategy;
  var B = window.TissueBattle;
  var A = window.ImmuneAudio;
  var R = window.ImmuneRender;
  var PA = window.PatrolArt;

  function el(id) { return document.getElementById(id); }

  // Procedural living specimen portrait renderers (replaces plain text cards with actual cell & microbe art!)
  function drawUnitPortrait(canvas, type, size) {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var px = Math.round(size * dpr);
    if (canvas.width !== px || canvas.height !== px) { canvas.width = px; canvas.height = px; }
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    var c = canvas.getContext('2d');
    var TAU = Math.PI * 2;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, size, size);
    var half = size * 0.5;
    var r = size * 0.36;
    if (type === 'macrophage' && R && R.cell) {
      R.cell(c, half, half, r * 0.92, 1.4, -0.35, 0.35, false, [], true);
    } else if ((type === 'neutrophil' || type === 'nk' || type === 'dc') && PA && PA.hero) {
      PA.hero(c, type, half, half, r * (type === 'dc' ? 0.68 : 0.96), 1.3);
    } else if (type === 'eosinophil') {
      c.save(); c.translate(half, half); c.rotate(-0.3);
      var eg = c.createRadialGradient(-r * 0.25, -r * 0.25, 1, 0, 0, r);
      eg.addColorStop(0, '#ffe2dc'); eg.addColorStop(0.55, '#ff8fab'); eg.addColorStop(1, '#a93a6b');
      c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = eg; c.fill();
      c.strokeStyle = '#ffc7d4'; c.lineWidth = 1.4; c.stroke();
      c.strokeStyle = '#753c8b'; c.lineWidth = r * 0.24;
      c.beginPath(); c.moveTo(-r * 0.28, 0); c.lineTo(r * 0.28, 0); c.stroke();
      [-1, 1].forEach(function (side) {
        c.beginPath(); c.ellipse(r * 0.32 * side, 0, r * 0.28, r * 0.36, 0.25 * side, 0, TAU);
        c.fillStyle = '#7c3c92'; c.fill();
      });
      for (var i = 0; i < 10; i++) {
        var ang = i * TAU / 10;
        c.beginPath(); c.arc(Math.cos(ang) * r * 0.72, Math.sin(ang) * r * 0.72, r * 0.11, 0, TAU);
        c.fillStyle = i % 2 ? '#ff6f3d' : '#df394f'; c.fill();
      }
      c.restore();
    } else {
      // B cell / Plasma with luminous Y-shaped antibody accents
      c.save(); c.translate(half, half);
      var bg = c.createRadialGradient(-r * 0.25, -r * 0.3, 1, 0, 0, r);
      bg.addColorStop(0, '#fff4c4'); bg.addColorStop(0.55, '#dca86c'); bg.addColorStop(1, '#754b6a');
      c.beginPath(); c.arc(0, 0, r * 0.92, 0, TAU); c.fillStyle = bg; c.fill();
      c.strokeStyle = '#ffe9ac'; c.lineWidth = 1.4; c.stroke();
      c.beginPath(); c.arc(-r * 0.2, 0, r * 0.42, 0, TAU); c.fillStyle = '#7c5385'; c.fill();
      if (R && R.antibody) {
        R.antibody(c, r * 0.85, -r * 0.65, 4.5, -0.5, '#ffdf7e');
        R.antibody(c, r * 0.9, r * 0.55, 4.2, 0.55, '#ffe89c');
      }
      c.restore();
    }
  }

  function drawThreatPortrait(canvas, kind, size) {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var px = Math.round(size * dpr);
    if (canvas.width !== px || canvas.height !== px) { canvas.width = px; canvas.height = px; }
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    var c = canvas.getContext('2d');
    var TAU = Math.PI * 2;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, size, size);
    var half = size * 0.5;
    if (kind === 'cancer') {
      var r = size * 0.28;
      c.save(); c.translate(half, half);
      for (var k = 0; k < 8; k++) {
        var a = k * TAU / 8;
        c.beginPath(); c.arc(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, r * 0.42, 0, TAU);
        c.fillStyle = '#ab419c'; c.fill(); c.strokeStyle = '#ff9be0'; c.lineWidth = 1; c.stroke();
      }
      c.beginPath(); c.arc(0, 0, r * 0.85, 0, TAU); c.fillStyle = '#c45cd4'; c.fill();
      c.beginPath(); c.arc(0, 0, r * 0.5, 0, TAU); c.fillStyle = '#5c1f66'; c.fill();
      c.restore();
    } else if (kind === 'parasite') {
      c.save(); c.translate(half, half);
      c.beginPath(); c.arc(0, 0, size * 0.42, 0, TAU);
      c.fillStyle = 'rgba(121,207,255,0.14)'; c.fill();
      c.strokeStyle = '#92dcff'; c.lineWidth = 1.6; c.stroke();
      for (var s = 4; s >= 0; s--) {
        var sx = 5 - s * 5.2, sy = Math.sin(s * 0.9) * 3.5;
        c.beginPath(); c.arc(sx, sy, 8.2 - s * 0.9, 0, TAU);
        c.fillStyle = s % 2 ? '#b75447' : '#e07d54'; c.fill();
        c.strokeStyle = '#ffc788'; c.lineWidth = 1; c.stroke();
      }
      c.beginPath(); c.arc(9, 0, 5.6, 0, TAU); c.fillStyle = '#752441'; c.fill();
      c.strokeStyle = '#ffd598'; c.lineWidth = 1.4; c.stroke();
      c.restore();
    } else if (R && R.icon) {
      R.icon(canvas, kind || 'staph', size, 0.9, kind && kind.indexOf('boss') === 0);
    }
  }

  function makeSpecimenDish(kind, isThreat, sizeClass) {
    var sz = sizeClass === 'lg' ? 52 : sizeClass === 'md' ? 42 : 34;
    var wrap = document.createElement('div');
    wrap.className = 'specimen-dish ' + (sizeClass || 'sm') + (isThreat ? ' threat' : '');
    var cv = document.createElement('canvas');
    cv.width = sz; cv.height = sz;
    wrap.appendChild(cv);
    if (isThreat) drawThreatPortrait(cv, kind, sz);
    else drawUnitPortrait(cv, kind, sz);
    return wrap;
  }

  function statBarHtml(label, val, max, cls) {
    var pct = Math.max(8, Math.min(100, Math.round((val / max) * 100)));
    return '<div class="sbar-row"><span class="sbar-lbl">' + label + '</span>' +
      '<div class="sbar-track"><div class="sbar-fill ' + (cls || '') + '" style="width:' + pct + '%"></div></div>' +
      '<span class="sbar-val">' + Math.round(val) + '</span></div>';
  }

  var BOOST_ICON_MAP = {
    rapid_present: 'mhc', clonal_expansion: 'igg', fibrin_anchor: 'actin',
    lysosome_surge: 'acid', cytokine_shield: 'veil', latent_scanner: 'pulse'
  };
  var DASH_MAX_CD = { macrophage: 5.5, neutrophil: 6.5, nk: 9, dc: 10, eosinophil: 9.5 };

  var gameVersion = el('game-version').textContent;
  document.title += ' ' + gameVersion;
  el('help-version').textContent = gameVersion;

  var app = el('app');
  var bodyCanvas = el('body-canvas');
  var battleCanvas = el('battle-canvas');
  var touchPad = el('touch-pad');
  var touchKnob = el('touch-knob');

  var view = 'strategy'; // 'strategy' | 'battle'
  var openDrawer = null; // null | 'ops' | 'roster' | 'commander' | 'status'
  var hoverHit = null;
  var audioEnabled = true;
  var battleCtrl = null;
  var lastLaunchConfig = null;
  var lastBattleResult = null;
  var pendingDispatch = null; // { organId, mode, fromSpectator }
  var dispatchPickedUids = [];
  var bannerTimer = null;
  var paused = false;
  var boostOpen = false;
  var introActive = false;
  var keys = {};
  var stick = { active: false, pointerId: null, originX: 0, originY: 0, dx: 0, dy: 0 };

  function fmtClock(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    return (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }

  function fmtDayClock(hours) {
    var total = Math.max(0, Math.floor(hours || 0));
    var day = Math.floor(total / 24) + 1;
    var hh = total % 24;
    return 'D' + day + ' ' + (hh < 10 ? '0' : '') + hh + ':00';
  }

  function unlockAudio() { if (A && A.unlock) A.unlock(); }

  function setDrawer(name) {
    openDrawer = openDrawer === name ? null : name;
    var drawer = el('side-drawer');
    drawer.hidden = !openDrawer;
    var titles = { ops: '病案与突发事件', roster: '招募调兵与部位扩容', commander: '指挥官职业 (5大细胞)', status: '人体状态与环境详情' };
    if (openDrawer) el('drawer-title').textContent = titles[openDrawer] || '详情';
    ['ops', 'roster', 'commander', 'status'].forEach(function (k) {
      el('rail-' + k).classList.toggle('active', openDrawer === k);
      el('pane-' + k).classList.toggle('active', openDrawer === k);
    });
    if (openDrawer) renderStrategyUI();
  }

  function switchView(next) {
    view = next;
    app.setAttribute('data-view', next);
    el('topbar').hidden = next === 'battle';
    el('strategy-view').hidden = next === 'battle';
    el('battle-view').hidden = next !== 'battle';
    if (next === 'strategy') {
      el('pause-overlay').hidden = true;
      el('boost-modal').hidden = true;
      el('live-alert-bar').hidden = true;
      el('spectator-bar').hidden = true;
      el('intro-overlay').hidden = true;
      paused = false;
      boostOpen = false;
      introActive = false;
      clearInputs();
      if (A && A.scene) A.scene('home', null);
      renderStrategyUI();
    }
  }

  function clearInputs() {
    if (stick.active && stick.pointerId !== null && battleCanvas.releasePointerCapture) {
      try { battleCanvas.releasePointerCapture(stick.pointerId); } catch (err) {}
    }
    keys = {};
    stick.active = false;
    stick.pointerId = null;
    stick.dx = 0;
    stick.dy = 0;
    touchPad.classList.remove('visible');
    if (battleCtrl) {
      battleCtrl.setKeys(keys);
      battleCtrl.setPointer({ active: false, dx: 0, dy: 0 });
    }
  }

  function renderStrategyUI() {
    var st = S.getState();
    var organ = WD.organs[st.selectedOrgan] || WD.organs.skin;
    var launch = S.getLaunchConfig(st.selectedOrgan);
    var track = st.storyTrack === 'dark' ? 'dark' : 'normal';
    var trackDef = WD.storyCampaigns[track];
    var trackCleared = (st.storyProgress && st.storyProgress[track]) || 0;
    var trackTotal = (WD.storyTracks[track] || []).length;
    var troops = S.getAllTroops ? S.getAllTroops() : { totalCount: st.squad.length };
    var bState = WD.bodyStates[st.bodyState] || WD.bodyStates.normal;
    var diffDef = WD.difficultyTiers[launch.difficulty || 'mid'] || WD.difficultyTiers.mid;
    var cmdDef = WD.commanders[st.commander] || WD.commanders.macrophage;

    // Top bar
    el('stat-xp').textContent = st.xp + ' XP';
    el('stat-troops').textContent = String(troops.totalCount);
    el('stat-body-state').textContent = bState.badge;
    var statePill = el('btn-state-pill');
    statePill.className = 'stat-pill state-pill ' + (bState.tone || 'good');
    el('btn-mode-story').classList.toggle('active', st.mode === 'story');
    el('btn-mode-story').setAttribute('aria-selected', String(st.mode === 'story'));
    el('btn-mode-free').classList.toggle('active', st.mode === 'free');
    el('btn-mode-free').setAttribute('aria-selected', String(st.mode === 'free'));
    el('clock-pill').hidden = st.mode !== 'free';
    if (st.mode === 'free') el('stat-clock').textContent = fmtDayClock(st.dayHours);

    // Sandbox header & zoom breadcrumb
    var zoomReg = st.zoomRegion && WD.regions[st.zoomRegion];
    el('btn-zoom-back').hidden = !zoomReg;
    el('stage-mode-badge').textContent = zoomReg
      ? zoomReg.name + '（已放大 · 点击器官观战/进入）'
      : (st.mode === 'story' ? (track === 'dark' ? '暗黑剧情' : '常规剧情') + ' · 全身沙盘' : '自由模式 · 开放人体沙盘');
    el('stage-hint').textContent = zoomReg
      ? '点击具体器官进入观战或自由溜达，随时亲自接管作战'
      : '点击人体【胸部 / 腹部 / 体表与四肢】放大查看详细器官';

    // Quick bottom strip
    var targetOrgan = WD.organs[launch.organId] || organ;
    var organStatus = st.mode === 'free' && S.getOrganStatus ? S.getOrganStatus(organ.id) : 'normal';
    var tissuePct = st.tissueIntegrity && typeof st.tissueIntegrity[targetOrgan.id] === 'number'
      ? Math.round(st.tissueIntegrity[targetOrgan.id]) : 100;
    drawUnitPortrait(el('quick-cmd-canvas'), st.commander, 42);
    el('quick-organ-name').textContent = st.mode === 'free' && organStatus !== 'normal'
      ? organ.name + (organStatus === 'severe' ? '（严重感染区）' : '（感染区）')
      : organ.name;
    var diffBadge = el('quick-diff-badge');
    var threatSuffix = st.mode === 'free' && launch.neighborThreat > 0 && organStatus === 'normal'
      ? (' +' + launch.neighborThreat + '档') : '';
    diffBadge.textContent = (launch.eventUid || organStatus !== 'normal' || st.mode === 'story')
      ? (diffDef.label + threatSuffix) : (threatSuffix ? '无战事' + threatSuffix : '无战事');
    diffBadge.className = 'diff-badge ' + ((launch.eventUid || organStatus !== 'normal' || st.mode === 'story') ? diffDef.id : 'low');
    var hpVal = st.mode === 'free' && organStatus === 'infected'
      ? Math.round(st.emergencyHealth[organ.id] || 0)
      : st.mode === 'free' && organStatus === 'severe' ? 0 : Math.round(st.organHealth[organ.id] || 100);
    if (el('quick-hp-label')) {
      el('quick-hp-label').textContent = st.mode === 'free' && organStatus === 'infected' ? '紧急' : st.mode === 'free' && organStatus === 'severe' ? '失守' : '健康';
      el('quick-hp-val').textContent = hpVal + '%';
      var qFill = el('quick-hp-fill');
      qFill.style.width = hpVal + '%';
      qFill.className = 'mini-fill' + (organStatus === 'infected' ? ' amber' : (organStatus === 'severe' || hpVal < 50) ? ' crimson' : '');
      el('quick-tissue-val').textContent = tissuePct + '%';
      el('quick-tissue-fill').style.width = tissuePct + '%';
    }
    if (st.mode === 'free' && organStatus === 'infected') {
      el('quick-hp-chip').textContent = '紧急健康 ' + hpVal + '% · 全免疫+5% · 细胞 ' + tissuePct + '%';
    } else if (st.mode === 'free' && organStatus === 'severe') {
      el('quick-hp-chip').textContent = '严重感染区 · 紧急 0% · 全免疫+5% · 细胞 ' + tissuePct + '%';
    } else {
      el('quick-hp-chip').textContent = '健康 ' + hpVal + '% · 障碍细胞 ' + tissuePct + '%';
    }
    el('quick-mission-line').textContent = launch.locked
      ? '暂不可战：' + launch.lockedReason
      : launch.title + ' · +' + launch.xpReward + ' XP' +
        ((launch.difficulty === 'high' || launch.difficulty === 'extreme') && (launch.eventUid || organStatus !== 'normal') && st.mode === 'free'
          ? (' · 可手动调兵(' + (launch.maxSquad || diffDef.maxSquad) + '人)') : '');

    // Quick buttons: Spectate/Roam & Launch
    var specBtn = el('btn-spectate-or-roam');
    if (st.mode === 'free' && !launch.eventUid && organStatus === 'normal' && !organ.hq) {
      specBtn.textContent = '进入溜达';
    } else {
      specBtn.textContent = '观战防线';
    }
    specBtn.hidden = !!launch.locked;

    var launchMain = el('launch-main-text');
    if (launch.locked) {
      launchMain.textContent = st.mode === 'free' ? '前往周边清扫' : '前往可打章节';
    } else if (st.mode === 'free' && !launch.eventUid && organStatus === 'normal' && !organ.hq) {
      launchMain.textContent = '巡逻清扫';
    } else if (st.mode === 'free' && launch.difficulty === 'extreme') {
      launchMain.textContent = '12人调兵收复';
    } else if (st.mode === 'free' && launch.difficulty === 'high') {
      launchMain.textContent = '手动调兵出击';
    } else {
      launchMain.textContent = '从血管出击';
    }

    // Rail micro-hints & live outbreak badge
    el('rail-ops-sub').textContent = st.mode === 'story'
      ? (track === 'dark' ? '暗黑 ' : '常规 ') + trackCleared + '/' + trackTotal
      : '活跃战事 ' + st.freeEvents.length;
    var opsBadge = el('rail-ops-badge');
    if (opsBadge) {
      opsBadge.hidden = st.mode !== 'free' || !st.freeEvents.length;
      opsBadge.textContent = String(st.freeEvents.length);
    }
    el('rail-roster-sub').textContent = '总兵力 ' + troops.totalCount;
    el('rail-cmd-sub').textContent = cmdDef.short.replace(' · ', '');
    el('rail-state-sub').textContent = bState.badge + ' · ' + organ.short;

    if (S.getStorageError && S.getStorageError()) {
      el('body-log-text').textContent = '存档不可用，本次进度仅暂存在当前页面。';
    } else if (st.log && st.log.length) {
      el('body-log-text').textContent = st.log[0];
    }

    if (!openDrawer) return;
    if (openDrawer === 'ops') renderOpsPane(st, launch, track, trackDef, trackCleared);
    else if (openDrawer === 'roster') renderRosterPane(st);
    else if (openDrawer === 'commander') renderCommanderPane(st);
    else if (openDrawer === 'status') renderStatusPane(st, organ, launch, bState);
  }

  function renderOpsPane(st, launch, track, trackDef, trackCleared) {
    el('story-list-box').hidden = st.mode !== 'story';
    el('free-events-box').hidden = st.mode !== 'free';

    if (st.mode === 'story') {
      el('btn-track-normal').classList.toggle('active', track === 'normal');
      el('btn-track-dark').classList.toggle('active', track === 'dark');
      el('track-subtitle').textContent = trackDef.subtitle;
      var storyBox = el('story-list');
      storyBox.textContent = '';

      trackDef.diseases.forEach(function (disease) {
        var grp = document.createElement('div');
        grp.className = 'disease-group';
        var head = document.createElement('div');
        head.className = 'disease-heading' + (track === 'dark' ? ' dark' : '');
        head.textContent = disease.name + ' · ' + disease.summary;
        grp.appendChild(head);

        disease.chapters.forEach(function (ch) {
          var unlocked = ch.index <= trackCleared + 1;
          var cleared = ch.index <= trackCleared;
          var row = document.createElement('button');
          row.type = 'button';
          row.className = 'story-row' + (launch.chapterId === ch.id ? ' current' : '') + (unlocked ? '' : ' locked');
          var typeLabel = ch.terminalMode ? '绝症持久战' : ch.eventType === 'wound' ? '外伤修复' : '感染清剿';
          var leadKind = ch.boss || (ch.waves && ch.waves[0] && ch.waves[0].kind) || 'staph';
          var main = document.createElement('div');
          main.className = 'row-main';
          main.appendChild(makeSpecimenDish(leadKind, true, 'sm'));
          var body = document.createElement('div');
          body.className = 'row-body';
          body.innerHTML = '<b>' + ch.title + '</b><small>' +
            WD.organs[ch.organ].short + ' · ' + typeLabel + ' · +' + ch.xpReward + ' XP</small>';
          main.appendChild(body);
          row.appendChild(main);
          var statusTag = document.createElement('span');
          statusTag.className = 'mini-tag' + (cleared ? '' : unlocked ? ' gold' : '');
          statusTag.textContent = cleared ? '✓ 已通' : unlocked ? '可出击' : '未解锁';
          row.appendChild(statusTag);
          row.addEventListener('click', function () {
            unlockAudio();
            if (!unlocked) { if (A) A.play('deny'); return; }
            S.selectStoryChapter(ch.id);
            if (A) A.play('flip');
            renderStrategyUI();
          });
          grp.appendChild(row);
        });
        storyBox.appendChild(grp);
      });
    } else {
      var special = el('special-events');
      special.textContent = '';
      WD.freeEvents.filter(function (e) { return e.eventType === 'cancer' || e.eventType === 'parasite'; }).forEach(function (e) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'event-row';
        var busy = st.freeEvents.some(function (item) { return item.organ === e.organ; });
        button.disabled = busy || st.freeEvents.length >= 3;
        var main = document.createElement('div');
        main.className = 'row-main';
        main.appendChild(makeSpecimenDish(e.eventType, true, 'sm'));
        var body = document.createElement('div');
        body.className = 'row-body';
        body.innerHTML = '<b>' + e.title + '</b><small>' + WD.organs[e.organ].short + ' · ' + e.kind + '</small>';
        main.appendChild(body);
        button.appendChild(main);
        var pill = document.createElement('span');
        pill.className = 'mini-tag' + (busy ? ' rose' : ' gold');
        pill.textContent = busy ? '交战中' : button.disabled ? '战事已满' : '开启调兵';
        button.appendChild(pill);
        button.addEventListener('click', function () {
          if (!S.startSpecial(e.id)) return;
          setDrawer(null);
          renderStrategyUI();
          openDispatchModal(e.organ, false);
        });
        special.appendChild(button);
      });
      var evBox = el('free-events-list');
      evBox.textContent = '';
      if (!st.freeEvents.length) {
        var empty = document.createElement('div');
        empty.className = 'pane-tip';
        empty.textContent = '当前全身和平！点击沙盘任意器官放大后可直接「进入溜达」探索人体组织与血管。';
        evBox.appendChild(empty);
      } else {
        st.freeEvents.forEach(function (ev) {
          var dDef = WD.difficultyTiers[ev.difficulty || 'mid'] || WD.difficultyTiers.mid;
          var oStatus = S.getOrganStatus ? S.getOrganStatus(ev.organ) : 'normal';
          var statusNote = oStatus === 'severe' ? ' · 严重感染区' : oStatus === 'infected' ? ' · 感染区' : '';
          var pillTxt = oStatus === 'severe' ? '严重感染' : oStatus === 'infected'
            ? ('紧急 ' + Math.round(st.emergencyHealth[ev.organ] || 0) + '%') : ('扩散 ' + Math.round(ev.spread) + '%');
          var leadKind = ev.eventType === 'cancer' ? 'cancer' : ev.eventType === 'parasite' ? 'parasite' :
            (ev.boss || (ev.waves && ev.waves[0] && ev.waves[0].kind) || 'staph');
          var row = document.createElement('button');
          row.type = 'button';
          row.className = 'event-row' + (st.selectedOrgan === ev.organ ? ' selected' : '');
          row.setAttribute('data-event-uid', ev.uid);
          var main = document.createElement('div');
          main.className = 'row-main';
          main.appendChild(makeSpecimenDish(leadKind, true, 'sm'));
          var body = document.createElement('div');
          body.className = 'row-body';
          body.innerHTML = '<b>' + ev.title + ' <span class="diff-badge ' + dDef.id + '">' + dDef.label + '</span></b><small>' +
            WD.organs[ev.organ].short + statusNote + (ev.autoFighting ? ' · AI迎战' : '') + ' · +' + ev.xp + ' XP</small>';
          main.appendChild(body);
          row.appendChild(main);
          var sp = document.createElement('span');
          sp.className = 'event-spread-pill';
          sp.textContent = pillTxt;
          row.appendChild(sp);
          row.addEventListener('click', function () {
            unlockAudio();
            S.selectOrgan(ev.organ);
            if (WD.organs[ev.organ] && WD.organs[ev.organ].region) S.setZoomRegion(WD.organs[ev.organ].region);
            if (A) A.play('flip');
            renderStrategyUI();
          });
          evBox.appendChild(row);
        });
      }
    }
  }

  function renderRosterPane(st) {
    var recGrid = el('recruit-grid');
    recGrid.textContent = '';
    var destSelect = el('recruit-dest');

    Object.keys(WD.allyUnits).forEach(function (key) {
      var u = WD.allyUnits[key];
      var card = document.createElement('div');
      card.className = 'recruit-card';
      card.appendChild(makeSpecimenDish(key, false, 'md'));
      var info = document.createElement('div');
      info.className = 'recruit-info';
      var badges = '<div class="tag-row"><span class="mini-tag">' + (u.category === 'support' ? '辅助' : '战斗') + '</span>' +
        (u.canCaptureAntigen ? '<span class="mini-tag gold">捕抗原</span>' : '') +
        (key === 'eosinophil' ? '<span class="mini-tag rose">破盾重炮</span>' : '') +
        (key === 'bcell' ? '<span class="mini-tag gold">分裂×2</span>' : '') + '</div>';
      info.innerHTML = '<b style="color:' + u.color + '">' + u.name + '</b>' + badges +
        '<div class="stat-bars">' + statBarHtml('生命', u.hp, 140) + statBarHtml('战力', u.garrisonPower, 45, 'atk') + '</div>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'recruit-btn';
      btn.textContent = u.cost + ' XP';
      btn.disabled = st.xp < u.cost;
      btn.addEventListener('click', function () {
        unlockAudio();
        var res = S.recruitUnit(key, destSelect.value || 'squad');
        if (res.ok) { if (A) A.play('equip'); renderStrategyUI(); }
        else { if (A) A.play('deny'); el('body-log-text').textContent = res.reason || '无法招募'; }
      });
      card.appendChild(info);
      card.appendChild(btn);
      recGrid.appendChild(card);
    });

    // Organ Capacity Expansion row
    var capBox = el('cap-upgrade-row');
    var targetOrg = WD.organs[st.selectedOrgan] && !WD.organs[st.selectedOrgan].hq ? WD.organs[st.selectedOrgan] : WD.organs.skin;
    var curCap = S.getOrganCap ? S.getOrganCap(targetOrg.id) : targetOrg.baseCap;
    var capCost = 90 * (1 + Math.max(0, (curCap - targetOrg.baseCap) / 2));
    capBox.innerHTML = '<div><b>' + targetOrg.short + '驻防容量</b><br><small style="color:#98aeb8">当前上限 ' + curCap + ' / ' + targetOrg.maxCap + ' 名</small></div>';
    var capBtn = document.createElement('button');
    capBtn.type = 'button';
    capBtn.className = 'mini-btn';
    if (curCap >= targetOrg.maxCap) { capBtn.textContent = '已满容'; capBtn.disabled = true; }
    else {
      capBtn.textContent = '扩容 +2 (' + capCost + ' XP)';
      capBtn.disabled = st.xp < capCost;
      capBtn.addEventListener('click', function () {
        unlockAudio();
        var r = S.upgradeOrganCap(targetOrg.id);
        if (r && r.ok) { if (A) A.play('up'); renderStrategyUI(); }
        else if (A) A.play('deny');
      });
    }
    capBox.appendChild(capBtn);

    // B-Cell Carry Limit Upgrade row (1.3 C)
    var bRow = el('bcell-upgrade-row');
    if (bRow && S.getBCellLimit) {
      var bBonus = st.bCellCapBonus || 0;
      var highCap = S.getBCellLimit('high');
      var extCap = S.getBCellLimit('extreme');
      var bCost = bBonus === 0 ? 120 : 200;
      bRow.innerHTML = '<div><b>B 细胞可携带上限</b><br><small style="color:#98aeb8">高难度 ' + highCap + ' 个 · 超高难度 ' + extCap + ' 个（低/中固定 1/2）</small></div>';
      var bBtn = document.createElement('button');
      bBtn.type = 'button';
      bBtn.className = 'mini-btn';
      if (bBonus >= 2) { bBtn.textContent = '已满级'; bBtn.disabled = true; }
      else {
        bBtn.textContent = '上限 +1 (' + bCost + ' XP)';
        bBtn.disabled = st.xp < bCost;
        bBtn.addEventListener('click', function () {
          unlockAudio();
          var r = S.upgradeBCellCap();
          if (r && r.ok) { if (A) A.play('up'); renderStrategyUI(); }
          else if (A) A.play('deny');
        });
      }
      bRow.appendChild(bBtn);
    }

    // Owned units across the squad and all non-HQ organs
    var ownedBox = el('owned-list');
    ownedBox.textContent = '';
    var allOwned = [];
    st.squad.forEach(function (u) { allOwned.push({ unit: u, loc: 'squad' }); });
    Object.keys(st.garrisons).forEach(function (orgId) {
      (st.garrisons[orgId] || []).forEach(function (u) { allOwned.push({ unit: u, loc: orgId }); });
    });

    var locOptions = [['squad', '随行小队']];
    Object.keys(WD.organs).forEach(function (oid) {
      if (!WD.organs[oid].hq) locOptions.push([oid, '驻·' + WD.organs[oid].short]);
    });

    allOwned.forEach(function (item) {
      var u = item.unit;
      var def = WD.allyUnits[u.type];
      if (!def) return;
      var row = document.createElement('div');
      row.className = 'owned-row';
      var main = document.createElement('div');
      main.className = 'row-main';
      main.appendChild(makeSpecimenDish(u.type, false, 'sm'));
      var body = document.createElement('div');
      body.className = 'row-body';
      body.innerHTML = '<b style="color:' + def.color + '">' + def.name + ' Lv.' + u.level + '</b>' +
        '<small style="color:#98aeb8">' + (item.loc === 'squad' ? '随行小队' : '驻守 ' + WD.organs[item.loc].short) + '</small>';
      main.appendChild(body);
      row.appendChild(main);

      var ctrl = document.createElement('div');
      ctrl.className = 'owned-controls';
      var sel = document.createElement('select');
      locOptions.forEach(function (opt) {
        var o = document.createElement('option');
        o.value = opt[0]; o.textContent = opt[1];
        if (opt[0] === item.loc) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () {
        unlockAudio();
        var r = S.moveUnit(u.uid, sel.value);
        if (r.ok) { if (A) A.play('flip'); renderStrategyUI(); }
        else { if (A) A.play('deny'); el('body-log-text').textContent = r.reason || '该位置已满'; sel.value = item.loc; }
      });

      var upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'mini-btn';
      var upCost = def.upgradeCost * u.level;
      if (u.level >= 3) { upBtn.textContent = '满阶'; upBtn.disabled = true; }
      else {
        upBtn.textContent = '升阶 ' + upCost;
        upBtn.disabled = st.xp < upCost;
        upBtn.addEventListener('click', function () {
          unlockAudio();
          var r = S.upgradeUnit(u.uid);
          if (r.ok) { if (A) A.play('up'); renderStrategyUI(); }
          else if (A) A.play('deny');
        });
      }
      ctrl.appendChild(sel);
      ctrl.appendChild(upBtn);
      row.appendChild(ctrl);
      ownedBox.appendChild(row);
    });
  }

  function renderCommanderPane(st) {
    var box = el('commander-list');
    box.textContent = '';
    Object.keys(WD.commanders).forEach(function (cid) {
      var cmd = WD.commanders[cid];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-card' + (st.commander === cid ? ' active' : '');
      btn.appendChild(makeSpecimenDish(cid, false, 'lg'));
      var body = document.createElement('div');
      body.className = 'cmd-body';
      var tags = '<div class="tag-row"><span class="mini-tag">' + cmd.dashName + '</span>' +
        (cmd.canCaptureAntigen ? '<span class="mini-tag gold">✓ 捕抗原</span>' : '') +
        (cid === 'eosinophil' ? '<span class="mini-tag rose">无视护盾</span>' : '') +
        (cid === 'dc' ? '<span class="mini-tag gold">双技能 Q</span>' : '') +
        (st.commander === cid ? '<span class="mini-tag">出战中</span>' : '') + '</div>';
      body.innerHTML = '<b style="color:' + cmd.color + '">' + cmd.name + '</b>' +
        '<small>' + cmd.role + '</small>' + tags +
        '<div class="stat-bars">' +
          statBarHtml('生命', cmd.hp, 180) +
          statBarHtml('移速', cmd.speed, 195, 'spd') +
        '</div><p>' + cmd.desc + '</p>';
      btn.appendChild(body);
      btn.addEventListener('click', function () {
        unlockAudio();
        S.setCommander(cid);
        if (A) A.play('equip');
        renderStrategyUI();
      });
      box.appendChild(btn);
    });
  }

  function renderStatusPane(st, organ, launch, bState) {
    el('organ-role').textContent = organ.role;
    var oStatus = st.mode === 'free' && S.getOrganStatus ? S.getOrganStatus(organ.id) : 'normal';
    el('organ-name').textContent = oStatus === 'severe' ? (organ.name + '（严重感染区）')
      : oStatus === 'infected' ? (organ.name + '（感染区）') : organ.name;
    el('organ-hp').textContent = oStatus === 'infected'
      ? ('紧急 ' + Math.round(st.emergencyHealth[organ.id] || 0) + '%')
      : oStatus === 'severe' ? '严重失守' : (Math.round(st.organHealth[organ.id] || 100) + '%');
    el('organ-buff').textContent = organ.buff;
    el('organ-debuff').textContent = organ.debuff;
    el('body-state-name').textContent = bState.name;
    el('body-state-desc').textContent = bState.desc;
    el('mission-title').textContent = launch.title;
    el('mission-brief').textContent = launch.brief;
    var garrisonHere = launch.squad.filter(function (u) { return u.source === 'garrison'; }).length;
    el('mission-meta-detail').textContent = '出战编制：指挥官 + ' + launch.squad.length + ' 名 AI（含本地驻防 ' + garrisonHere + ' 名 · B 细胞上限 ' + (launch.bCellLimit || 1) + '）· 奖励 +' + launch.xpReward + ' XP';
  }

  function refreshLiveTickUI() {
    var st = S.getState();
    var organ = WD.organs[st.selectedOrgan] || WD.organs.skin;
    var oStatus = st.mode === 'free' && S.getOrganStatus ? S.getOrganStatus(organ.id) : 'normal';
    var bState = WD.bodyStates[st.bodyState] || WD.bodyStates.normal;
    el('stat-xp').textContent = st.xp + ' XP';
    el('stat-body-state').textContent = bState.badge;
    if (st.mode === 'free') {
      el('stat-clock').textContent = fmtDayClock(st.dayHours);
      st.freeEvents.forEach(function (ev) {
        var pill = document.querySelector('[data-event-uid="' + ev.uid + '"] .event-spread-pill');
        if (pill) {
          var es = S.getOrganStatus ? S.getOrganStatus(ev.organ) : 'normal';
          pill.textContent = es === 'severe' ? '严重感染' : es === 'infected'
            ? ('紧急 ' + Math.round(st.emergencyHealth[ev.organ] || 0) + '%') : ('扩散 ' + Math.round(ev.spread) + '%');
        }
      });
    }
    var tissuePct = st.tissueIntegrity && typeof st.tissueIntegrity[organ.id] === 'number'
      ? Math.round(st.tissueIntegrity[organ.id]) : 100;
    var hpVal = st.mode === 'free' && oStatus === 'infected'
      ? Math.round(st.emergencyHealth[organ.id] || 0)
      : st.mode === 'free' && oStatus === 'severe' ? 0 : Math.round(st.organHealth[organ.id] || 100);
    if (el('quick-hp-label')) {
      el('quick-hp-label').textContent = st.mode === 'free' && oStatus === 'infected' ? '紧急' : st.mode === 'free' && oStatus === 'severe' ? '失守' : '健康';
      el('quick-hp-val').textContent = hpVal + '%';
      var qFill = el('quick-hp-fill');
      qFill.style.width = hpVal + '%';
      qFill.className = 'mini-fill' + (oStatus === 'infected' ? ' amber' : (oStatus === 'severe' || hpVal < 50) ? ' crimson' : '');
      el('quick-tissue-val').textContent = tissuePct + '%';
      el('quick-tissue-fill').style.width = tissuePct + '%';
    }
    if (st.mode === 'free' && oStatus === 'infected') {
      el('quick-hp-chip').textContent = '紧急健康 ' + hpVal + '% · 全免疫+5% · 细胞 ' + tissuePct + '%';
    } else if (st.mode === 'free' && oStatus === 'severe') {
      el('quick-hp-chip').textContent = '严重感染区 · 紧急 0% · 全免疫+5% · 细胞 ' + tissuePct + '%';
    } else {
      el('quick-hp-chip').textContent = '健康 ' + hpVal + '% · 障碍细胞 ' + tissuePct + '%';
    }
    if (st.log && st.log.length && !(S.getStorageError && S.getStorageError())) {
      el('body-log-text').textContent = st.log[0];
    }
  }

  // High / Extreme Difficulty Manual Troop Dispatch Modal (Items C & 1.3 C)
  function canPick(item, pool, bCellLimit) {
    return item.unit.type !== 'bcell' || pool.filter(function (p) {
      return p.unit.type === 'bcell' && dispatchPickedUids.indexOf(p.unit.uid) >= 0;
    }).length < bCellLimit;
  }

  function openDispatchModal(organId, fromSpectator) {
    var st = S.getState();
    var preview = S.getLaunchConfig(organId, { forceMode: 'free' });
    var diff = preview.difficulty === 'extreme' ? 'extreme' : 'high';
    var cap = (WD.difficultyTiers[diff] || WD.difficultyTiers.high).maxSquad;
    var bCellLimit = S.getBCellLimit ? S.getBCellLimit(diff) : (WD.difficultyTiers[diff].bCells || 3);
    var pool = [];
    st.squad.forEach(function (u) { pool.push({ unit: u, source: 'squad', locLabel: '随行小队' }); });
    Object.keys(st.garrisons).forEach(function (oid) {
      (st.garrisons[oid] || []).forEach(function (u) {
        pool.push({ unit: u, source: oid === organId ? 'garrison' : 'borrowed', locLabel: '驻·' + WD.organs[oid].short });
      });
    });

    // Default recommended selection: local garrison + squad + fill up to cap
    dispatchPickedUids = [];
    pool.forEach(function (p) {
      if (dispatchPickedUids.length < cap && canPick(p, pool, bCellLimit) && (p.source === 'garrison' || p.source === 'squad')) {
        dispatchPickedUids.push(p.unit.uid);
      }
    });
    pool.forEach(function (p) {
      if (dispatchPickedUids.length < cap && canPick(p, pool, bCellLimit) && dispatchPickedUids.indexOf(p.unit.uid) < 0) {
        dispatchPickedUids.push(p.unit.uid);
      }
    });

    pendingDispatch = { organId: organId, fromSpectator: !!fromSpectator, pool: pool, cap: cap, bCellLimit: bCellLimit, difficulty: diff };
    if (fromSpectator && battleCtrl) {
      clearInputs();
      battleCtrl.pause(true);
    }
    el('dispatch-title').textContent = (diff === 'extreme' ? '超高难度手动调兵（全属性 +5%）· 驰援' : '高难度手动调兵 · 驰援') + WD.organs[organId].short;
    el('dispatch-cap').textContent = String(cap);
    if (el('dispatch-bcap')) el('dispatch-bcap').textContent = String(bCellLimit);
    renderDispatchList();
    el('dispatch-modal').hidden = false;
    el('btn-dispatch-go').focus();
  }

  function renderDispatchList() {
    if (!pendingDispatch) return;
    var box = el('dispatch-list');
    box.textContent = '';
    pendingDispatch.pool.forEach(function (item) {
      var u = item.unit;
      var def = WD.allyUnits[u.type];
      if (!def) return;
      var picked = dispatchPickedUids.indexOf(u.uid) >= 0;
      var row = document.createElement('button');
      row.type = 'button';
      row.disabled = !picked && !canPick(item, pendingDispatch.pool, pendingDispatch.bCellLimit);
      row.className = 'dispatch-item' + (picked ? ' picked' : '');
      var main = document.createElement('div');
      main.className = 'row-main';
      main.appendChild(makeSpecimenDish(u.type, false, 'sm'));
      var body = document.createElement('div');
      body.className = 'row-body';
      body.innerHTML = '<b style="color:' + def.color + '">' + def.name + ' Lv.' + u.level + '</b>' +
        '<small style="color:#98aeb8">' + item.locLabel + '</small>';
      main.appendChild(body);
      row.appendChild(main);
      var stateLbl = document.createElement('strong');
      stateLbl.style.color = picked ? 'var(--mint)' : 'var(--muted)';
      stateLbl.textContent = picked ? '✓' : '+';
      row.appendChild(stateLbl);
      row.addEventListener('click', function () {
        var idx = dispatchPickedUids.indexOf(u.uid);
        if (idx >= 0) dispatchPickedUids.splice(idx, 1);
        else if (dispatchPickedUids.length < pendingDispatch.cap && canPick(item, pendingDispatch.pool, pendingDispatch.bCellLimit)) {
          dispatchPickedUids.push(u.uid);
        } else if (A) A.play('deny');
        renderDispatchList();
      });
      box.appendChild(row);
    });
    el('dispatch-count').textContent = '已选 ' + dispatchPickedUids.length + ' / ' + pendingDispatch.cap + ' 名免疫细胞（B 细胞上限 ' + pendingDispatch.bCellLimit + '）';
  }

  function confirmDispatch() {
    if (!pendingDispatch) return;
    var pickedSquad = pendingDispatch.pool
      .filter(function (item) { return dispatchPickedUids.indexOf(item.unit.uid) >= 0; })
      .map(function (item) {
        return { uid: item.unit.uid, type: item.unit.type, level: item.unit.level, source: item.source };
      });
    var organId = pendingDispatch.organId;
    var fromSpec = pendingDispatch.fromSpectator;
    pendingDispatch = null;
    el('dispatch-modal').hidden = true;

    if (fromSpec && battleCtrl && battleCtrl.joinBattle) {
      var st = S.getState();
      el('spectator-bar').hidden = true;
      el('battle-controls-right').hidden = false;
      el('hp-panel').hidden = false;
      drawUnitPortrait(el('hud-cmd-canvas'), st.commander, 36);
      battleCtrl.joinBattle(st.commander, pickedSquad);
      battleCtrl.pause(false);
      showBattleBanner('高难度调兵编队已就位！沿血管窄缝突入！', 'good');
    } else {
      var cfg = S.getLaunchConfig(organId, { forceMode: 'free', manualSquad: pickedSquad });
      launchBattle(cfg);
    }
  }

  function showBattleBanner(text, tone) {
    var bn = el('battle-banner');
    bn.textContent = text;
    bn.className = 'battle-banner' + (tone === 'warn' ? ' warn' : '');
    bn.hidden = false;
    if (bannerTimer) clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { bn.hidden = true; }, 3500);
  }

  function renderLiveAlertsBar() {
    var bar = el('live-alert-bar');
    if (view !== 'battle' || !lastLaunchConfig || lastLaunchConfig.mode !== 'free') {
      bar.hidden = true;
      return;
    }
    var alerts = S.getActiveAlerts ? S.getActiveAlerts() : [];
    if (!alerts.length) { bar.hidden = true; return; }
    bar.hidden = false;
    var box = el('live-alert-chips');
    box.textContent = '';
    alerts.forEach(function (al) {
      var isHere = lastLaunchConfig.organId === al.organId;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'alert-jump-btn' + (isHere ? ' current' : '');
      btn.innerHTML = '<span>' + al.organShort + ' · ' + ({ wound: '外伤', cancer: '癌细胞', parasite: '寄生虫' }[al.eventType] || '感染') +
        (al.autoFighting ? ' (AI)' : '') + '</span><strong>' + Math.round(al.spread) + '%</strong>';
      btn.addEventListener('click', function () {
        if (isHere || paused || boostOpen) return;
        transitToOrgan(al.organId);
      });
      box.appendChild(btn);
    });
  }

  function showBoostModal(cards, onChoose) {
    boostOpen = true;
    clearInputs();
    var grid = el('boost-grid');
    grid.textContent = '';
    cards.forEach(function (card) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'boost-pick-btn';
      var iconWrap = document.createElement('div');
      iconWrap.className = 'boost-icon-wrap';
      var cv = document.createElement('canvas');
      cv.width = 80; cv.height = 80;
      if (R && R.upgradeIcon) R.upgradeIcon(cv, BOOST_ICON_MAP[card.id] || 'igg');
      iconWrap.appendChild(cv);
      btn.appendChild(iconWrap);
      var meta = document.createElement('div');
      meta.innerHTML = '<small>' + card.tag + '</small><br><b>' + card.name + '</b><p>' + card.desc + '</p>';
      btn.appendChild(meta);
      btn.addEventListener('click', function () {
        boostOpen = false;
        el('boost-modal').hidden = true;
        if (A) A.play('up');
        onChoose(card.id);
      });
      grid.appendChild(btn);
    });
    el('boost-modal').hidden = false;
    if (grid.firstElementChild) grid.firstElementChild.focus();
  }

  function updateBattleHud(hud) {
    var isSpec = !!hud.spectator;
    el('spectator-bar').hidden = !isSpec;
    el('battle-controls-right').hidden = isSpec;
    el('hp-panel').hidden = isSpec;

    if (!isSpec) {
      var pct = Math.max(0, Math.min(100, (hud.hp / (hud.maxHp || 1)) * 100));
      var hpFill = el('hud-hp-fill');
      hpFill.style.width = pct + '%';
      hpFill.classList.toggle('low', pct < 35);
      el('hud-hp-text').textContent = Math.max(0, Math.ceil(hud.hp)) + ' / ' + Math.ceil(hud.maxHp);

      // Visual enzyme pips for Neutrophil
      var pipBox = el('hud-enzyme-pips');
      if (pipBox) {
        if (typeof hud.enzymes === 'number' && hud.maxEnzymes > 0) {
          pipBox.hidden = false;
          if (pipBox.childElementCount !== hud.maxEnzymes) {
            pipBox.textContent = '';
            for (var ep = 0; ep < hud.maxEnzymes; ep++) {
              var pip = document.createElement('span');
              pip.className = 'enzyme-pip';
              pipBox.appendChild(pip);
            }
          }
          for (var j = 0; j < pipBox.children.length; j++) {
            pipBox.children[j].classList.toggle('on', j < hud.enzymes);
          }
        } else {
          pipBox.hidden = true;
        }
      }

      // Class-specific extra telemetry (Eosinophil charges, NK overdrive, Dark parasite, Emergency boost)
      var extra = el('hud-extra-stat');
      var parts = [];
      if (hud.emergencyBoost) parts.push('⚡ 紧急全属性 +5%');
      if (hud.eoCharges > 0) parts.push('💥 双联爆破 ×' + hud.eoCharges);
      if (hud.nkOverdrive) parts.push('⚡ 四连过载');
      if (hud.parasiteActive) parts.push('⚠ 胞内寄生!');
      if (hud.terminalCleared) parts.push('✓ 绝症目标已达');
      extra.hidden = !parts.length;
      extra.textContent = parts.join(' · ');

      var s2Btn = el('btn-skill2');
      if (hud.secondSkillName) {
        s2Btn.hidden = false;
        el('btn-skill2-name').textContent = hud.secondSkillName;
        s2Btn.classList.toggle('cooling', !hud.secondSkillReady);
        el('btn-skill2-cd').textContent = hud.secondSkillReady ? 'Q' : hud.secondSkillCd.toFixed(1) + 's';
        if (el('btn-skill2-mask')) el('btn-skill2-mask').style.height = hud.secondSkillReady ? '0%' : Math.min(100, (hud.secondSkillCd / 20) * 100) + '%';
      } else {
        s2Btn.hidden = true;
      }

      var dashBtn = el('btn-dash');
      dashBtn.classList.toggle('cooling', !hud.dashReady);
      el('btn-dash-cd').textContent = hud.dashReady ? 'SPACE' : hud.dashCd.toFixed(1) + 's';
      var dashMax = (lastLaunchConfig && DASH_MAX_CD[lastLaunchConfig.commanderId]) || 8;
      if (el('btn-dash-mask')) el('btn-dash-mask').style.height = hud.dashReady ? '0%' : Math.min(100, (hud.dashCd / dashMax) * 100) + '%';

      var flareBtn = el('btn-flare');
      flareBtn.classList.toggle('cooling', !hud.flareReady);
      el('btn-flare-cd').textContent = hud.flareReady ? 'E / K' : hud.flareCd.toFixed(1) + 's';
      if (el('btn-flare-mask')) el('btn-flare-mask').style.height = hud.flareReady ? '0%' : Math.min(100, (hud.flareCd / 11) * 100) + '%';

      ['engage', 'follow', 'hold'].forEach(function (ord) {
        el('order-' + ord).classList.toggle('active', hud.order === ord);
      });
    }

    el('hud-env').textContent = hud.roam ? hud.envText + ' · 自由溜达' : hud.envText;
    el('hud-antigen').textContent = (hud.carryingAntigen ? (hud.inLymph ? '淋巴管 +50%' : '沿箭头送抗原') : '待捕获') +
      ' · 浆细胞 ' + (hud.activeBClones || 0);
    var infectedTotal = (hud.infectedHostCells || 0) + (hud.latentHostCells || 0);
    el('hud-host').textContent = infectedTotal > 0
      ? '感染 ' + infectedTotal + (hud.latentHostCells ? '(潜伏' + hud.latentHostCells + ')' : '')
      : '完好 ' + (hud.healthyHostCells || 0) + '/' + (hud.totalHostCells || 0);
    el('hud-enemies').textContent = hud.roam ? '和平' : (hud.remainingEnemies + ' / ' + hud.totalEnemies);
    el('hud-allies').textContent = hud.allyCount + ' / ' + hud.allyTotal;
    el('hud-time').textContent = fmtClock(hud.time);

    var woundBar = el('wound-bar');
    if (hud.eventType === 'wound' && typeof hud.woundRepairPct === 'number') {
      woundBar.hidden = false;
      woundBar.classList.toggle('sealed', !!hud.woundSealed);
      var tierTxt = typeof hud.woundTierPct === 'number' ? '（外流 ' + hud.woundTierPct + '%）' : '';
      el('wound-bar-label').textContent = hud.woundSealed
        ? '✓ 创口已封口 · 外部增援停止，请清剿残敌与感染细胞'
        : hud.inWoundDanger
          ? '⚠ 警告：过于靠近表皮破口！外流拉扯中，速撤！'
          : '外伤出血修复中 ' + tierTxt + ' · 伤口不拉动病原体';
      el('wound-bar-pct').textContent = Math.min(100, Math.round(hud.woundRepairPct)) + '%';
      el('wound-bar-fill').style.width = Math.min(100, Math.max(0, hud.woundRepairPct)) + '%';
    } else {
      woundBar.hidden = true;
    }

    var bossBar = el('boss-bar');
    if (hud.bossMaxHp > 0 && hud.bossHp > 0) {
      bossBar.hidden = false;
      el('boss-name').textContent = (hud.bossName || '首领') + (hud.bossShield ? ' · 盾 ' + Math.ceil(hud.bossShield) : '');
      el('boss-hp-text').textContent = Math.ceil(hud.bossHp) + ' / ' + Math.ceil(hud.bossMaxHp);
      el('boss-hp-fill').style.width = Math.max(0, Math.min(100, (hud.bossHp / hud.bossMaxHp) * 100)) + '%';
    } else {
      bossBar.hidden = true;
    }
  }

  function commitPartialTissueBeforeLeave() {
    if (!battleCtrl || lastBattleResult || !lastLaunchConfig) return;
    var snap = battleCtrl.getSnapshot ? battleCtrl.getSnapshot() : null;
    if (snap && snap.totalHostCells > 0 && S.recordPartialDamage) {
      var nonRuptured = (snap.healthyHostCells || 0) + (snap.infectedHostCells || 0) + (snap.latentHostCells || 0);
      var pct = Math.round((nonRuptured / snap.totalHostCells) * 100);
      if (pct < 100) S.recordPartialDamage(lastLaunchConfig.organId, pct);
    }
  }

  function transitToOrgan(targetOrganId) {
    if (!targetOrganId || !WD.organs[targetOrganId]) return;
    commitPartialTissueBeforeLeave();
    S.selectOrgan(targetOrganId);
    var cfg = S.getLaunchConfig(targetOrganId, { forceMode: 'free' });
    if (cfg.locked) {
      showBattleBanner(cfg.lockedReason || '须先清扫周边区域的病原', 'warn');
      return;
    }
    if ((cfg.eventUid || cfg.organStatus !== 'normal') && (cfg.difficulty === 'high' || cfg.difficulty === 'extreme')) {
      if (battleCtrl) { battleCtrl.destroy(); battleCtrl = null; }
      switchView('strategy');
      openDispatchModal(targetOrganId, false);
      return;
    }
    if (!cfg.eventUid) cfg.roam = true;
    launchBattle(cfg);
    showBattleBanner('沿血管传送至 ' + WD.organs[targetOrganId].short + (cfg.roam ? '（和平区 · 自由溜达）' : '！'), 'good');
  }

  function launchBattle(config) {
    if (!config || config.locked) {
      if (A) A.play('deny');
      switchView('strategy');
      return;
    }
    unlockAudio();
    clearInputs();
    setDrawer(null);
    if (battleCtrl) { battleCtrl.destroy(); battleCtrl = null; }
    paused = false;
    boostOpen = false;
    introActive = false;
    lastLaunchConfig = config;
    lastBattleResult = null;

    var cmd = WD.commanders[config.commanderId] || WD.commanders.macrophage;
    el('hud-commander-name').textContent = cmd.short;
    el('btn-dash-name').textContent = cmd.dashName;
    drawUnitPortrait(el('hud-cmd-canvas'), cmd.id, 36);
    el('pause-overlay').hidden = true;
    el('result-modal').hidden = true;
    el('boost-modal').hidden = true;
    el('boss-bar').hidden = true;
    el('wound-bar').hidden = true;
    el('intro-overlay').hidden = true;
    el('spectator-title').textContent = '正在观察【' + (WD.organs[config.organId] ? WD.organs[config.organId].short : '器官') + '】AI 防线实时运作';

    switchView('battle');
    renderLiveAlertsBar();
    if (A && A.play) A.play('ready');
    if (A && A.scene) {
      A.scene('playing', {
        map: (config.terrain === 'lung' || config.terrain === 'gut') ? config.terrain : 'skin',
        mode: 'campaign',
        boss: !!config.boss
      });
    }

    battleCtrl = B.create(battleCanvas, config, {
      onHud: updateBattleHud,
      onBanner: showBattleBanner,
      onOfferBoost: showBoostModal,
      onIntro: function (caption) {
        introActive = !!caption;
        el('intro-overlay').hidden = !caption;
        if (caption) el('intro-caption-text').textContent = caption;
      },
      onPortalTransit: function (targetOrganId) {
        if (config.mode === 'free') transitToOrgan(targetOrganId);
      },
      onPathogenTransfer: function (fromOrganId) {
        if (config.mode === 'free' && S.onPathogenTransfer) {
          var destShort = S.onPathogenTransfer(fromOrganId);
          if (destShort) {
            showBattleBanner('⚠ 病原体经血管转移至【' + destShort + '】！', 'warn');
            renderLiveAlertsBar();
          }
        } else {
          showBattleBanner('⚠ 病原体闯入血管试图向其他器官扩散！', 'warn');
        }
      },
      onSettle: function (result) {
        lastBattleResult = result;
        S.onBattleComplete(result);
      },
      onComplete: function (result) {
        if (battleCtrl) { battleCtrl.destroy(); battleCtrl = null; }
        clearInputs();
        if (!lastBattleResult) { lastBattleResult = result; S.onBattleComplete(result); }
        showResultModal(result);
      }
    });
    battleCtrl.start();
    if (config.spectator) {
      showBattleBanner('观战模式：正在实时观察防线 AI 运作，随时可点击「进入地图」亲自接管！', 'good');
    } else if (config.roam) {
      showBattleBanner('和平探索模式：可在人体组织与薄壁血管间自由溜达，经两端血管传送口前往其他器官！', 'good');
    }
  }

  function showResultModal(result) {
    if (A && A.scene) A.scene('result', null);
    if (A && A.play) A.play(result.won ? 'victory' : 'defeat');
    if (el('result-crest')) el('result-crest').classList.toggle('defeat', !result.won);
    el('result-kicker').textContent = result.won ? 'MISSION CLEARED' : 'RETREAT TO MARROW';
    el('result-title').textContent = result.won
      ? (lastLaunchConfig && lastLaunchConfig.terminalMode ? '绝症终战 · 死守达成！' : '组织防线已稳固！')
      : '防线暂时失守';
    var durLine = '本次作战耗时 ' + fmtClock(result.duration) + '。';
    el('result-desc').textContent = result.won
      ? durLine + (lastLaunchConfig && lastLaunchConfig.terminalMode
        ? ' 你成功击破生物被膜母巢并在绝症狂潮中坚守到最后！'
        : ' 借调的 AI 免疫细胞已自动返回原驻防器官，爆裂消失的组织细胞将在战后缓慢再生。')
      : durLine + ' 细胞已撤回骨髓休整。可招募嗜酸/B 细胞或在高难度手动调兵后再战！';
    el('res-xp').textContent = '+' + result.xpEarned + ' XP';
    el('res-kills').textContent = String(result.kills);
    el('res-tissue').textContent = typeof result.totalHostCells === 'number' && result.totalHostCells > 0
      ? '健康 ' + (result.healthyHostCells || 0) + '/' + result.totalHostCells +
        (result.rupturedHostCells ? '（爆裂 ' + result.rupturedHostCells + '）' : '')
      : Math.round(typeof result.tissueIntegrityPct === 'number' ? result.tissueIntegrityPct : 100) + '%';
    el('res-allies').textContent = String(result.survivors);

    var retryBtn = el('btn-result-retry');
    var st = S.getState();
    var battleMode = (lastLaunchConfig && lastLaunchConfig.mode) || st.mode;
    if (!result.won) {
      retryBtn.textContent = '重新挑战本区域';
    } else if (battleMode === 'free') {
      var nextCfg = S.getLaunchConfig(result.organId || st.selectedOrgan, { forceMode: 'free' });
      retryBtn.textContent = nextCfg.eventUid ? '处理新告警：' + nextCfg.title : '继续溜达巡防';
    } else if (result.trackCompleted) {
      retryBtn.textContent = '本线战役全通 · 重玩终章';
    } else if (result.advancedStory) {
      var nextStory = S.getLaunchConfig(st.selectedOrgan, { forceMode: 'story' });
      retryBtn.textContent = '进入下一章节：' + nextStory.title;
    } else {
      retryBtn.textContent = '再次复战本章节';
    }
    el('result-modal').hidden = false;
    el('btn-result-back').focus();
  }

  // Body sandbox click & hover (Hierarchical Zoom -> Detailed Organ -> Spectator/Roam!)
  function canvasLogicalCoords(e) {
    if (S.clientToLogical) return S.clientToLogical(bodyCanvas, e.clientX, e.clientY);
    var rect = bodyCanvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * (780 / (rect.width || 780)), y: (e.clientY - rect.top) * (560 / (rect.height || 560)) };
  }

  bodyCanvas.addEventListener('pointermove', function (e) {
    if (view !== 'strategy') return;
    var pt = canvasLogicalCoords(e);
    hoverHit = S.hitTestBody ? S.hitTestBody(pt.x, pt.y) : null;
    bodyCanvas.style.cursor = hoverHit ? 'pointer' : 'default';
  });

  bodyCanvas.addEventListener('pointerleave', function () { hoverHit = null; });

  bodyCanvas.addEventListener('click', function (e) {
    if (view !== 'strategy') return;
    unlockAudio();
    var pt = canvasLogicalCoords(e);
    var hit = S.hitTestBody ? S.hitTestBody(pt.x, pt.y) : null;
    if (!hit) return;
    if (hit.kind === 'region') {
      S.setZoomRegion(hit.id);
      if (A) A.play('discover');
      renderStrategyUI();
    } else if (hit.kind === 'organ') {
      var st = S.getState();
      S.selectOrgan(hit.id);
      if (A) A.play('flip');
      if (hit.id === 'marrow') {
        setDrawer('roster');
      } else if (st.zoomRegion) {
        // Image 3 flow: in zoomed region view, clicking a detailed organ opens Spectator/Roam in 1 click!
        var previewCfg = S.getLaunchConfig(hit.id);
        if (!previewCfg.locked) {
          enterSpectateOrRoam(hit.id);
          return;
        }
      }
      renderStrategyUI();
    }
  });

  function enterSpectateOrRoam(organId) {
    var st = S.getState();
    var targetId = organId || st.selectedOrgan;
    if (WD.organs[targetId] && WD.organs[targetId].hq) { setDrawer('roster'); return; }
    var cfg = S.getLaunchConfig(targetId);
    if (cfg.locked) {
      if (A) A.play('deny');
      showBattleBanner(cfg.lockedReason || '章节尚未解锁', 'warn');
      return;
    }
    if (st.mode === 'free' && !cfg.eventUid) {
      cfg = S.getLaunchConfig(targetId, { forceMode: 'free', roam: true });
    } else {
      cfg = S.getLaunchConfig(targetId, { spectator: true });
    }
    launchBattle(cfg);
  }

  // Event bindings
  el('btn-zoom-back').addEventListener('click', function () {
    unlockAudio(); S.setZoomRegion(null); if (A) A.play('flip'); renderStrategyUI();
  });

  el('btn-mode-story').addEventListener('click', function () {
    unlockAudio(); S.setMode('story'); if (A) A.play('flip'); renderStrategyUI();
  });

  el('btn-mode-free').addEventListener('click', function () {
    unlockAudio(); S.setMode('free'); if (A) A.play('discover'); renderStrategyUI();
  });

  el('btn-state-pill').addEventListener('click', function () { unlockAudio(); setDrawer('status'); });
  if (el('btn-quick-commander')) {
    el('btn-quick-commander').addEventListener('click', function () { unlockAudio(); if (A) A.play('flip'); setDrawer('commander'); });
  }

  ['ops', 'roster', 'commander', 'status'].forEach(function (k) {
    el('rail-' + k).addEventListener('click', function () { unlockAudio(); if (A) A.play('flip'); setDrawer(k); });
  });
  el('btn-drawer-close').addEventListener('click', function () { setDrawer(null); });

  el('btn-track-normal').addEventListener('click', function () { unlockAudio(); S.setStoryTrack('normal'); if (A) A.play('flip'); renderStrategyUI(); });
  el('btn-track-dark').addEventListener('click', function () { unlockAudio(); S.setStoryTrack('dark'); if (A) A.play('boss_warn'); renderStrategyUI(); });

  document.querySelectorAll('[data-use-state]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      unlockAudio();
      var sid = btn.getAttribute('data-use-state');
      var cost = sid === 'antibiotic' ? 30 : sid === 'adrenaline' ? 25 : 15;
      var st = S.getState();
      if (st.xp < cost) { if (A) A.play('deny'); return; }
      if (S.applyBodyIntervention) {
        var ok = S.applyBodyIntervention(sid, cost);
        if (ok) { if (A) A.play('up'); renderStrategyUI(); }
      }
    });
  });

  el('btn-spectate-or-roam').addEventListener('click', function () {
    unlockAudio();
    enterSpectateOrRoam(S.getState().selectedOrgan);
  });

  el('btn-launch').addEventListener('click', function () {
    unlockAudio();
    var st = S.getState();
    var cfg = S.getLaunchConfig(st.selectedOrgan);
    if (cfg.locked && cfg.recommendedChapterId) {
      S.selectStoryChapter(cfg.recommendedChapterId);
      if (A) A.play('flip');
      renderStrategyUI();
      return;
    }
    if (cfg.locked && cfg.severeBlockers && cfg.severeBlockers.length) {
      var blocker = cfg.severeBlockers[0];
      S.selectOrgan(blocker);
      if (WD.organs[blocker] && WD.organs[blocker].region) S.setZoomRegion(WD.organs[blocker].region);
      if (A) A.play('flip');
      renderStrategyUI();
      return;
    }
    if (st.mode === 'free' && (cfg.eventUid || cfg.organStatus !== 'normal') && (cfg.difficulty === 'high' || cfg.difficulty === 'extreme')) {
      openDispatchModal(cfg.organId, false);
      return;
    }
    launchBattle(cfg);
  });

  // Spectator Join button
  el('btn-spectator-join').addEventListener('click', function () {
    if (!battleCtrl || !lastLaunchConfig) return;
    unlockAudio();
    if (lastLaunchConfig.mode === 'free' && (lastLaunchConfig.difficulty === 'high' || lastLaunchConfig.difficulty === 'extreme') && (lastLaunchConfig.eventUid || lastLaunchConfig.organStatus !== 'normal')) {
      openDispatchModal(lastLaunchConfig.organId, true);
      return;
    }
    var st = S.getState();
    var fresh = S.getLaunchConfig(lastLaunchConfig.organId, { forceMode: lastLaunchConfig.mode });
    el('spectator-bar').hidden = true;
    el('battle-controls-right').hidden = false;
    el('hp-panel').hidden = false;
    drawUnitPortrait(el('hud-cmd-canvas'), st.commander, 36);
    battleCtrl.joinBattle(st.commander, fresh.squad);
    showBattleBanner('指挥官已进入血管！沿薄壁窄缝突入接管战局！', 'good');
  });

  el('btn-spectator-back').addEventListener('click', exitBattleToStrategy);
  el('btn-skip-intro').addEventListener('click', function () { if (battleCtrl && battleCtrl.skipIntro) battleCtrl.skipIntro(); });

  el('btn-dispatch-cancel').addEventListener('click', function () {
    var resumeSpec = pendingDispatch && pendingDispatch.fromSpectator && battleCtrl;
    pendingDispatch = null;
    el('dispatch-modal').hidden = true;
    if (resumeSpec) battleCtrl.pause(false);
  });
  el('btn-dispatch-go').addEventListener('click', confirmDispatch);

  el('btn-help').addEventListener('click', function () { unlockAudio(); el('help-modal').hidden = false; });
  el('btn-help-close').addEventListener('click', function () { el('help-modal').hidden = true; });

  el('btn-audio').addEventListener('click', function () {
    unlockAudio(); audioEnabled = !audioEnabled;
    if (A) { A.enable(audioEnabled); A.music(audioEnabled); }
    el('btn-audio').textContent = audioEnabled ? '🔊' : '🔇';
  });

  el('btn-reset').addEventListener('click', function () {
    if (window.confirm('确认重置免疫沙盘存档（经验点、常规/暗黑剧情、部位容量与 AI 兵团恢复初始）？')) {
      S.resetSave(); renderStrategyUI();
    }
  });

  function setPaused(nextPaused) {
    if (!battleCtrl || boostOpen || introActive) return;
    paused = !!nextPaused;
    clearInputs();
    battleCtrl.pause(paused);
    el('pause-overlay').hidden = !paused;
    if (paused) el('btn-resume').focus();
    if (A && A.scene) A.scene(paused ? 'paused' : 'playing', lastLaunchConfig ? { map: 'skin', mode: 'campaign', boss: !!lastLaunchConfig.boss } : null);
  }

  function exitBattleToStrategy() {
    if (battleCtrl && battleCtrl.settleTerminalRetreat && battleCtrl.settleTerminalRetreat()) {
      return;
    }
    commitPartialTissueBeforeLeave();
    if (battleCtrl) { battleCtrl.destroy(); battleCtrl = null; }
    switchView('strategy');
  }

  el('btn-pause').addEventListener('click', function () { setPaused(!paused); });
  el('btn-resume').addEventListener('click', function () { setPaused(false); });
  el('btn-retreat').addEventListener('click', exitBattleToStrategy);
  el('btn-pause-exit').addEventListener('click', exitBattleToStrategy);
  el('btn-boost-exit').addEventListener('click', exitBattleToStrategy);
  el('btn-result-back').addEventListener('click', function () { el('result-modal').hidden = true; switchView('strategy'); });
  el('btn-result-retry').addEventListener('click', function () {
    el('result-modal').hidden = true;
    if (!lastLaunchConfig) { switchView('strategy'); return; }
    var st = S.getState();
    var m = lastLaunchConfig.mode || st.mode;
    var targetOrg = m === 'story' ? st.selectedOrgan : (lastLaunchConfig.organId || st.selectedOrgan);
    var cfg = S.getLaunchConfig(targetOrg, { forceMode: m });
    if (m === 'free' && cfg.locked) {
      switchView('strategy');
      renderStrategyUI();
      return;
    }
    if (m === 'free' && (cfg.eventUid || cfg.organStatus !== 'normal') && (cfg.difficulty === 'high' || cfg.difficulty === 'extreme')) {
      switchView('strategy');
      openDispatchModal(cfg.organId, false);
      return;
    }
    if (m === 'free' && !cfg.eventUid) cfg.roam = true;
    launchBattle(cfg);
  });

  ['engage', 'follow', 'hold'].forEach(function (ord) {
    el('order-' + ord).addEventListener('click', function () { if (battleCtrl) battleCtrl.setSquadOrder(ord); if (A) A.play('flip'); });
  });
  el('btn-dash').addEventListener('click', function () { if (battleCtrl && !boostOpen) battleCtrl.triggerDash(); });
  el('btn-skill2').addEventListener('click', function () { if (battleCtrl && !boostOpen && battleCtrl.triggerSecondSkill) battleCtrl.triggerSecondSkill(); });
  el('btn-flare').addEventListener('click', function () { if (battleCtrl && !boostOpen) battleCtrl.triggerFlare(); });

  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    // Topmost modals always consume Escape / keys first so input never bleeds into the battle behind them!
    if (!el('help-modal').hidden) {
      if (k === 'escape') { e.preventDefault(); el('help-modal').hidden = true; }
      return;
    }
    if (pendingDispatch || !el('dispatch-modal').hidden) {
      if (k === 'escape') {
        e.preventDefault();
        var resumeSpec = pendingDispatch && pendingDispatch.fromSpectator && battleCtrl;
        pendingDispatch = null;
        el('dispatch-modal').hidden = true;
        if (resumeSpec) battleCtrl.pause(false);
      }
      return;
    }
    if (view !== 'battle' || !battleCtrl || boostOpen) return;
    if (introActive) {
      if ((k === ' ' || k === 'enter' || k === 'escape') && !e.repeat && battleCtrl.skipIntro) {
        e.preventDefault();
        battleCtrl.skipIntro();
      }
      return;
    }
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].indexOf(k) >= 0) e.preventDefault();
    if (k === 'escape' || k === 'p') { if (!e.repeat) setPaused(!paused); return; }
    if (paused) return;
    if (k === ' ' || k === 'j') { if (!e.repeat) battleCtrl.triggerDash(); return; }
    if (k === 'q') { if (!e.repeat && battleCtrl.triggerSecondSkill) battleCtrl.triggerSecondSkill(); return; }
    if (k === 'e' || k === 'k') { if (!e.repeat) battleCtrl.triggerFlare(); return; }
    if (k === '1') { if (!e.repeat) battleCtrl.setSquadOrder('engage'); return; }
    if (k === '2') { if (!e.repeat) battleCtrl.setSquadOrder('follow'); return; }
    if (k === '3') { if (!e.repeat) battleCtrl.setSquadOrder('hold'); return; }
    keys[k] = true;
    battleCtrl.setKeys(keys);
  });

  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (keys[k]) { delete keys[k]; if (battleCtrl) battleCtrl.setKeys(keys); }
  });

  window.addEventListener('blur', clearInputs);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) clearInputs();
    if (A && A.background) A.background(document.hidden);
  });
  window.addEventListener('storage', function () { if (view === 'strategy') renderStrategyUI(); });

  battleCanvas.addEventListener('pointerdown', function (e) {
    if (view !== 'battle' || !battleCtrl || paused || boostOpen || introActive || stick.active) return;
    unlockAudio();
    stick.active = true; stick.pointerId = e.pointerId;
    stick.originX = e.clientX; stick.originY = e.clientY;
    stick.dx = 0; stick.dy = 0;
    touchPad.style.left = e.clientX + 'px'; touchPad.style.top = e.clientY + 'px';
    touchKnob.style.transform = 'translate(0px, 0px)';
    touchPad.classList.add('visible');
    if (battleCanvas.setPointerCapture) { try { battleCanvas.setPointerCapture(e.pointerId); } catch (err) {} }
  });

  battleCanvas.addEventListener('pointermove', function (e) {
    if (!stick.active || e.pointerId !== stick.pointerId || !battleCtrl) return;
    var rx = e.clientX - stick.originX, ry = e.clientY - stick.originY;
    var maxR = 46, d = Math.hypot(rx, ry), clamped = Math.min(d, maxR);
    var nx = d > 4 ? rx / d : 0, ny = d > 4 ? ry / d : 0;
    stick.dx = nx * (clamped / maxR); stick.dy = ny * (clamped / maxR);
    touchKnob.style.transform = 'translate(' + (nx * clamped) + 'px, ' + (ny * clamped) + 'px)';
    battleCtrl.setPointer({ active: true, dx: stick.dx, dy: stick.dy });
  });

  function endStick(e) {
    if (!stick.active || (e && e.pointerId !== stick.pointerId)) return;
    stick.active = false; stick.pointerId = null; stick.dx = 0; stick.dy = 0;
    touchPad.classList.remove('visible');
    if (battleCtrl) battleCtrl.setPointer({ active: false, dx: 0, dy: 0 });
  }
  battleCanvas.addEventListener('pointerup', endStick);
  battleCanvas.addEventListener('pointercancel', endStick);
  battleCanvas.addEventListener('lostpointercapture', endStick);

  var prevTs = 0, uiRefreshAcc = 0, battleAlertAcc = 0;
  function mainLoop(ts) {
    var dt = prevTs ? Math.min(0.1, (ts - prevTs) / 1000) : 0.016;
    prevTs = ts;
    var st = S.getState();
    if (view === 'strategy') {
      if (st.mode === 'free') {
        var changed = S.tickLivingBody(dt);
        uiRefreshAcc += dt;
        if (changed) {
          uiRefreshAcc = 0;
          if (openDrawer === 'ops' || !openDrawer) renderStrategyUI();
          else refreshLiveTickUI();
        } else if (uiRefreshAcc >= 0.85) {
          uiRefreshAcc = 0;
          refreshLiveTickUI();
        }
      }
      S.renderBodyMap(bodyCanvas, ts / 1000, hoverHit);
    } else if (view === 'battle' && battleCtrl && !lastBattleResult && lastLaunchConfig && lastLaunchConfig.mode === 'free' && !paused && !boostOpen) {
      var bgChanged = S.tickLivingBody(dt * 0.65, lastLaunchConfig.organId);
      battleAlertAcc += dt;
      if (bgChanged || battleAlertAcc >= 1.2) {
        battleAlertAcc = 0;
        renderLiveAlertsBar();
      }
    }
    requestAnimationFrame(mainLoop);
  }

  S.init();
  renderStrategyUI();
  requestAnimationFrame(mainLoop);
});

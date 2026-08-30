const fs = require('fs');
let html = fs.readFileSync('src/code.html', 'utf8');

// Find sections
const styleEnd = html.indexOf('</style>');
const scriptStart = html.indexOf('<script>', styleEnd); // skip tailwind config
const jsStart = html.indexOf('<script>', html.indexOf('</script>', styleEnd) + 1); // skip tailwind config

// I will just replace the whole file using string replacements.

// 1. Update body background CSS
html = html.replace(/body \{[\s\S]*?body::after \{/g, `body {
            margin: 0;
            background: url('honda_city_car.png') no-repeat center center fixed;
            background-size: cover;
            min-height: 100vh;
            overflow: hidden;
            font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
            color: var(--text-primary);
            -webkit-font-smoothing: antialiased;
        }
        body::before {
            content: '';
            position: fixed; inset: 0;
            background: rgba(10, 14, 26, 0.6); /* darken background to make game pop */
            pointer-events: none; z-index: 0;
        }
        body::after {`);

// 2. Make game world full screen
html = html.replace(/#game-world \{[^}]+\}/g, `#game-world {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            z-index: 1; display: none; background: transparent;
        }`);

// 3. Update top bar (Header) & slider CSS
html = html.replace(/header \{[^}]+\}/g, `header {
            position: fixed; top: 0; left: 0; width: 100%; height: 80px;
            background: rgba(15, 23, 42, 0.4) !important;
            backdrop-filter: blur(24px) saturate(1.2) !important;
            border-bottom: 1px solid rgba(255,255,255,0.1) !important;
            z-index: 40; display: flex; justify-content: space-between; align-items: center; padding: 0 32px;
        }`);

// 4. Update Sidebar (Car Mode Container) CSS
html = html.replace(/aside \{[\s\S]*?aside nav a:hover \{/g, `aside {
            position: fixed; top: 100px; left: 32px; width: 340px;
            background: rgba(255, 255, 255, 0.05) !important;
            backdrop-filter: blur(24px) saturate(1.3) !important;
            border: 1px solid rgba(255,255,255,0.1) !important;
            border-radius: var(--radius-xl); padding: 24px;
            box-shadow: var(--shadow-lg); z-index: 20; height: auto;
        }
        aside nav a { display: none; /* moved to footer */ }
        aside nav a:hover {`);

// 5. Create new Layout HTML from <body> to <script>
const bodyStart = html.indexOf('<body class="bg-background text-on-surface overflow-hidden">') + '<body class="bg-background text-on-surface overflow-hidden">'.length;
const bodyEnd = html.indexOf('<script>', bodyStart);

const newLayout = `
<!-- Top Bar -->
<header id="top-bar">
    <div style="display: flex; align-items: center; gap: 16px;">
        <img src="honda_city_car.png" alt="Logo" style="height: 40px; width: auto; object-fit: contain; filter: drop-shadow(0 0 10px rgba(255,255,255,0.3)); border-radius: 8px;">
        <span class="text-2xl font-black text-primary-container font-headline-lg" style="margin-bottom: 0; font-family: 'Orbitron', sans-serif; letter-spacing: 2px;">CITYDRIVE</span>
    </div>
    <div style="display: flex; align-items: center; gap: 24px; flex: 1; justify-content: center;">
        <div style="width: 300px; display: flex; flex-direction: column; align-items: center;">
            <div style="display: flex; justify-content: space-between; width: 100%; font-family: 'Inter', sans-serif; font-size: 10px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase;">
                <span>Target Speed</span>
                <span id="target-speed-value" style="color: var(--accent-light);">45 KM/H</span>
            </div>
            <input type="range" id="target-speed-slider" class="slider" min="0" max="120" value="45" step="1" style="width: 100%; margin-top: 8px;">
        </div>
    </div>
    <div style="display: flex; align-items: center; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 8px; padding: 6px 14px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 600; color: var(--text-secondary);">
            <span style="color: var(--accent-light);">🎙️</span> MJ ONLINE
        </div>
    </div>
</header>

<main style="padding-top: 80px; height: calc(100vh - 60px);">
    <!-- Left Side: Car Mode Container -->
    <div id="left-control-panel" class="control-panel-left" style="position: absolute; left: 32px; top: 110px; width: 340px; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(24px) saturate(1.3); border: 1px solid rgba(255,255,255,0.15); border-radius: 24px;">
        <div class="panel-title" style="color: #fff;">CAR MODE</div>
        
        <div class="mode-toggle-container" style="background: rgba(0,0,0,0.3); border-color: rgba(255,255,255,0.1);">
            <button class="mode-btn active" id="manual-mode-btn">Manual</button>
            <button class="mode-btn" id="auto-mode-btn">Autonomous</button>
        </div>

        <div class="control-section">
            <div class="section-header">
                <span class="section-label" style="color: rgba(255,255,255,0.7);">VEHICLE</span>
                <span class="section-value" id="vehicle-type-value">Car</span>
            </div>
            <div class="mode-toggle-container" style="margin-bottom: 0; background: rgba(0,0,0,0.3); border-color: rgba(255,255,255,0.1);">
                <button class="mode-btn active" id="vehicle-car-btn">🚗 Car</button>
                <button class="mode-btn" id="vehicle-bike-btn">🏍️ Bike</button>
            </div>
        </div>

        <div class="control-section">
            <div class="sim-params-header" style="background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); color: #fff;">
                <span class="material-symbols-outlined">settings</span> Simulation Settings
            </div>
            
            <div class="param-item">
                <div class="param-header">
                    <span class="param-label" style="color: rgba(255,255,255,0.8);">Weather</span>
                </div>
                <select id="weather-select" class="select-control" style="background: rgba(0,0,0,0.4); border-color: rgba(255,255,255,0.2);">
                    <option value="clear">Clear Day</option>
                    <option value="rain">Heavy Rain</option>
                    <option value="fog">Dense Fog</option>
                </select>
            </div>

            <div class="param-item">
                <div class="param-header">
                    <span class="param-label" style="color: rgba(255,255,255,0.8);">Time of Day</span>
                </div>
                <select id="time-select" class="select-control" style="background: rgba(0,0,0,0.4); border-color: rgba(255,255,255,0.2);">
                    <option value="day">Daytime</option>
                    <option value="night">Nighttime</option>
                    <option value="sunset">Sunset</option>
                </select>
            </div>
        </div>

        <button id="run-sim-btn" class="run-simulation-btn" style="background: linear-gradient(135deg, var(--accent), var(--violet)); border: 1px solid rgba(255,255,255,0.2);">
            <span class="material-symbols-outlined">play_arrow</span> START ENGINE
        </button>
    </div>

    <!-- Game Engine Canvas Container -->
    <div id="game-world">
        <canvas id="game-canvas"></canvas>
        <div id="speed-lines"></div>
        <div class="ui-overlay">
            <div class="hud-panel">
                <div class="speedometer-wrap">
                    <svg viewBox="0 0 100 100">
                        <defs><linearGradient id="speedGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--accent)"/><stop offset="100%" stop-color="var(--cyan)"/></linearGradient></defs>
                        <circle class="speed-track" cx="50" cy="50" r="40" />
                        <circle class="speed-fill" cx="50" cy="50" r="40" id="speed-arc" />
                    </svg>
                    <div class="speed-center">
                        <span id="hud-speed">0</span>
                        <span class="speed-unit">KM/H</span>
                    </div>
                </div>
                <div class="dist-badge">
                    <div class="dist-icon"></div>
                    <span id="hud-score">0 m</span>
                </div>
                <div class="best-badge">
                    <span class="best-label">Best</span>
                    <span id="hud-best">0 m</span>
                </div>
            </div>
            <button class="cam-btn" id="cam-btn"><svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg><span class="cam-label" id="cam-label">Follow</span></button>
            <button class="mute-btn" id="mute-btn"><svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
            <div class="cam-mode-badge" id="cam-mode-badge">Camera Mode</div>
            <div id="milestone-toast"></div>
            <div class="alert-container" id="alert-container"></div>
        </div>
        <div class="joystick-zone" id="joystick-zone"><div class="joystick-base" id="joystick-base"><div class="joystick-knob" id="joystick-knob"></div></div></div>
        <div class="controls-hint" id="controls-hint">Tap & Drag to Steer</div>
    </div>
</main>

<!-- Footer -->
<footer style="position: fixed; bottom: 0; left: 0; width: 100%; height: 60px; background: rgba(10, 14, 26, 0.7); backdrop-filter: blur(16px); border-top: 1px solid rgba(255,255,255,0.1); z-index: 50; display: flex; align-items: center; justify-content: center; gap: 32px;">
    <a style="cursor: pointer; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.7); text-decoration: none; display: flex; align-items: center; gap: 8px; transition: color 0.2s;" id="nav-dashboard-footer" onclick="document.getElementById('nav-dashboard').click();">
        <span class="material-symbols-outlined" style="font-size: 18px;">dashboard</span> Dashboard
    </a>
    <a style="cursor: pointer; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.7); text-decoration: none; display: flex; align-items: center; gap: 8px; transition: color 0.2s;" id="nav-about-footer" onclick="document.getElementById('nav-about').click();">
        <span class="material-symbols-outlined" style="font-size: 18px;">info</span> About CityDrive
    </a>
    <a style="cursor: pointer; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.7); text-decoration: none; display: flex; align-items: center; gap: 8px; transition: color 0.2s;" id="nav-report-footer" onclick="document.getElementById('nav-report').click();">
        <span class="material-symbols-outlined" style="font-size: 18px;">directions_car</span> Car Report
    </a>
</footer>

<!-- Modals -->
<style>
/* Override modal styles for light full-page glassmorphism */
.city-modal-overlay {
    background: url('honda_city_car.png') no-repeat center center fixed; background-size: cover;
}
.city-modal-overlay::before {
    content: ''; position: absolute; inset: 0; background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(40px); z-index: -1;
}
.city-modal-card {
    width: 100vw; max-width: 100vw; height: 100vh; max-height: 100vh; border-radius: 0;
    background: transparent; border: none; box-shadow: none; padding: 60px;
    color: #1a1a1a; font-family: 'Merriweather', 'Georgia', serif;
}
.modal-close-btn {
    top: 30px; right: 40px; background: rgba(0,0,0,0.1); border-color: rgba(0,0,0,0.2); color: #1a1a1a; width: 48px; height: 48px; font-size: 28px;
}
.spec-card {
    background: rgba(255,255,255,0.5); border: 1px solid rgba(0,0,0,0.1); color: #1a1a1a;
}
.spec-card-title { color: #555; font-family: 'Inter', sans-serif; }
.spec-card-value { color: #1a1a1a; }
</style>

<div class="loading-screen" id="loading-screen">
    <div class="loading-logo-ring"><div class="loading-logo-inner">⚡</div></div>
    <div class="loading-title">CITYDRIVE</div>
    <div class="loading-subtitle">Initializing Engine</div>
    <div class="loading-bar-wrap"><div class="loading-bar" id="loading-bar"></div></div>
    <div class="loading-text" id="loading-text">Loading...</div>
</div>

<div class="game-over-overlay" id="game-over-screen">
    <div class="go-card">
        <div class="game-over-title">SYSTEM STOP</div>
        <div class="go-divider"></div>
        <div class="go-stats">
            <div class="go-stat-row"><span class="go-stat-label">Distance</span><span class="go-stat-value" id="go-score">0 m</span></div>
            <div class="go-stat-row"><span class="go-stat-label">Best</span><span class="go-stat-value best" id="go-best">0 m</span></div>
        </div>
        <div class="go-new-best" id="go-new-best" style="display: none;">New Record!</div>
        <button class="restart-btn" id="restart-btn">Restart Engine</button>
    </div>
</div>

<!-- ABOUT CITYDRIVE MODAL -->
<div class="city-modal-overlay" id="modal-about">
    <div class="city-modal-card">
        <button class="modal-close-btn" onclick="closeModal('modal-about')">&times;</button>
        <img src="citydrive_about.png" alt="CityDrive AI Assistant" class="modal-hero-img" style="height: 300px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <div style="font-family: 'Inter', sans-serif; font-size: 36px; font-weight: 800; color: #1a1a1a; margin-bottom: 12px; letter-spacing: -1px;">
            About CityDrive
        </div>
        <div style="font-size: 18px; line-height: 1.8; color: #444; margin-bottom: 24px;">
            CityDrive is a cutting-edge autonomous driving simulation platform. Our MJ AI Co-pilot assists with real-time telemetry, hazard detection, and dynamic weather adaptation.
        </div>
        <div class="spec-grid" style="grid-template-columns: 1fr 1fr 1fr;">
            <div class="spec-card">
                <div class="spec-card-title">Version</div>
                <div class="spec-card-value">4.2.0 Pro</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">Engine</div>
                <div class="spec-card-value">CityRacer 3D</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">AI Module</div>
                <div class="spec-card-value">MJ Vision v2</div>
            </div>
        </div>
    </div>
</div>

<!-- CAR REPORT MODAL -->
<div class="city-modal-overlay" id="modal-report">
    <div class="city-modal-card">
        <button class="modal-close-btn" onclick="closeModal('modal-report')">&times;</button>
        <img src="honda_city_car.png" alt="Honda City" class="modal-hero-img" style="height: 300px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <div style="font-family: 'Inter', sans-serif; font-size: 36px; font-weight: 800; color: #1a1a1a; margin-bottom: 12px; letter-spacing: -1px;">
            Vehicle Diagnostics: Honda City 1.5L
        </div>
        <div style="font-size: 18px; line-height: 1.8; color: #444; margin-bottom: 24px;">
            Comprehensive vehicle telemetry and status report. All systems are operating within optimal parameters.
        </div>
        <div class="spec-grid" style="grid-template-columns: 1fr 1fr;">
            <div class="spec-card">
                <div class="spec-card-title">Engine Status</div>
                <div class="spec-card-value">Optimal (1.5L i-VTEC)</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">Tire Pressure</div>
                <div class="spec-card-value">32 PSI (Front) / 30 PSI (Rear)</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">Fuel Efficiency</div>
                <div class="spec-card-value">18.4 km/l (Avg)</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">Brake Pads</div>
                <div class="spec-card-value">85% Life Remaining</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">Battery Health</div>
                <div class="spec-card-value">98% Capacity</div>
            </div>
            <div class="spec-card">
                <div class="spec-card-title">Software Version</div>
                <div class="spec-card-value">CityOS 1.2.4 (Up to date)</div>
            </div>
        </div>
    </div>
</div>

<!-- Hidden old links to keep JS happy if it binds directly -->
<a id="nav-dashboard" style="display:none;"></a>
<a id="nav-about" style="display:none;" onclick="openModal('modal-about')"></a>
<a id="nav-report" style="display:none;" onclick="openModal('modal-report')"></a>

`;

const finalHtml = html.substring(0, bodyStart) + newLayout + html.substring(bodyEnd);
fs.writeFileSync('src/code.html', finalHtml);
console.log('Update successful!');

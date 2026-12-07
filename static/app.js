/* CineSync — Hybrid Watch Party Client (Local Sync + P2P Live Stream + Voice Mesh + Chat) */

const STORAGE_KEYS = {
  name: "cinesync_name",
  serverUrl: "cinesync_server_url",
  turnConfig: "cinesync_turn_config",
  ducking: "cinesync_ducking",
  reactions: "cinesync_reactions",
  sfuUsage: "cinesync_sfu_usage_v1",
};

const els = {
  lobbyView: document.getElementById("lobbyView"),
  roomView: document.getElementById("roomView"),
  joinForm: document.getElementById("joinForm"),
  displayNameInput: document.getElementById("displayNameInput"),
  roomIdInput: document.getElementById("roomIdInput"),
  randomRoomBtn: document.getElementById("randomRoomBtn"),
  roomStatusHint: document.getElementById("roomStatusHint"),
  serverUrlInput: document.getElementById("serverUrlInput"),
  installAppBtn: document.getElementById("installAppBtn"),

  roomCodeDisplay: document.getElementById("roomCodeDisplay"),
  copyInviteBtn: document.getElementById("copyInviteBtn"),
  modeBtns: Array.from(document.querySelectorAll(".mode-btn")),
  connStatusPill: document.getElementById("connStatusPill"),
  connStatusText: document.getElementById("connStatusText"),
  openSettingsBtn: document.getElementById("openSettingsBtn"),
  openQuotaBtn: document.getElementById("openQuotaBtn"),
  quotaPillText: document.getElementById("quotaPillText"),
  leaveRoomBtn: document.getElementById("leaveRoomBtn"),

  moviePlayer: document.getElementById("moviePlayer"),
  playerContainer: document.getElementById("playerContainer"),
  reactionsLayer: document.getElementById("reactionsLayer"),
  videoSetupOverlay: document.getElementById("videoSetupOverlay"),
  dropZoneCard: document.getElementById("dropZoneCard"),
  videoErrorBox: document.getElementById("videoErrorBox"),
  setupSyncPanel: document.getElementById("setupSyncPanel"),
  setupStreamPanel: document.getElementById("setupStreamPanel"),
  setupUrlPanel: document.getElementById("setupUrlPanel"),
  hostFileHint: document.getElementById("hostFileHint"),
  chooseLocalVideoBtn: document.getElementById("chooseLocalVideoBtn"),
  chooseSubtitleBtn: document.getElementById("chooseSubtitleBtn"),
  localVideoInput: document.getElementById("localVideoInput"),
  subtitleInput: document.getElementById("subtitleInput"),

  hostStreamControls: document.getElementById("hostStreamControls"),
  guestStreamWait: document.getElementById("guestStreamWait"),
  guestStreamStatusText: document.getElementById("guestStreamStatusText"),
  streamQualitySelect: document.getElementById("streamQualitySelect"),
  directPcStreamBtn: document.getElementById("directPcStreamBtn"),
  chooseStreamFileBtn: document.getElementById("chooseStreamFileBtn"),
  streamFileInput: document.getElementById("streamFileInput"),
  shareScreenBtn: document.getElementById("shareScreenBtn"),

  hostUrlControls: document.getElementById("hostUrlControls"),
  guestUrlWait: document.getElementById("guestUrlWait"),
  directUrlInput: document.getElementById("directUrlInput"),
  loadUrlBtn: document.getElementById("loadUrlBtn"),

  autoplayOverlay: document.getElementById("autoplayOverlay"),
  unlockPlaybackBtn: document.getElementById("unlockPlaybackBtn"),

  micToggleBtn: document.getElementById("micToggleBtn"),
  micBtnLabel: document.getElementById("micBtnLabel"),
  deafenBtn: document.getElementById("deafenBtn"),
  resyncBtn: document.getElementById("resyncBtn"),
  changeSourceBtn: document.getElementById("changeSourceBtn"),
  screenFitSelect: document.getElementById("screenFitSelect"),
  viewerQualitySelect: document.getElementById("viewerQualitySelect"),
  fullscreenBtn: document.getElementById("fullscreenBtn"),
  fsFitCycleBtn: document.getElementById("fsFitCycleBtn"),
  fsExitBtn: document.getElementById("fsExitBtn"),
  stopStreamBtn: document.getElementById("stopStreamBtn"),
  reactionBtns: Array.from(document.querySelectorAll(".react-btn")),
  syncBannerText: document.getElementById("syncBannerText"),

  voiceCount: document.getElementById("voiceCount"),
  duckingBadge: document.getElementById("duckingBadge"),
  voiceAvatars: document.getElementById("voiceAvatars"),

  tabChatBtn: document.getElementById("tabChatBtn"),
  tabFriendsBtn: document.getElementById("tabFriendsBtn"),
  unreadBadge: document.getElementById("unreadBadge"),
  friendsUnreadBadge: document.getElementById("friendsUnreadBadge"),
  peerCount: document.getElementById("peerCount"),
  chatPanel: document.getElementById("chatPanel"),
  friendsPanel: document.getElementById("friendsPanel"),
  chatMessages: document.getElementById("chatMessages"),
  chatForm: document.getElementById("chatForm"),
  chatInput: document.getElementById("chatInput"),
  friendsListView: document.getElementById("friendsListView"),
  friendsList: document.getElementById("friendsList"),
  dmThreadView: document.getElementById("dmThreadView"),
  dmBackBtn: document.getElementById("dmBackBtn"),
  dmPeerAvatar: document.getElementById("dmPeerAvatar"),
  dmPeerName: document.getElementById("dmPeerName"),
  dmMessages: document.getElementById("dmMessages"),
  dmForm: document.getElementById("dmForm"),
  dmInput: document.getElementById("dmInput"),

  settingsDialog: document.getElementById("settingsDialog"),
  closeSettingsBtn: document.getElementById("closeSettingsBtn"),
  duckingToggle: document.getElementById("duckingToggle"),
  reactionsToggle: document.getElementById("reactionsToggle"),
  guestControlRow: document.getElementById("guestControlRow"),
  guestControlToggle: document.getElementById("guestControlToggle"),
  turnUrlInput: document.getElementById("turnUrlInput"),
  turnUserInput: document.getElementById("turnUserInput"),
  turnPassInput: document.getElementById("turnPassInput"),
  saveTurnBtn: document.getElementById("saveTurnBtn"),

  inviteDialog: document.getElementById("inviteDialog"),
  closeInviteBtn: document.getElementById("closeInviteBtn"),
  localhostWarningBox: document.getElementById("localhostWarningBox"),
  lanShareSection: document.getElementById("lanShareSection"),
  lanShareInput: document.getElementById("lanShareInput"),
  copyLanLinkBtn: document.getElementById("copyLanLinkBtn"),
  publicShareInput: document.getElementById("publicShareInput"),
  copyPublicLinkBtn: document.getElementById("copyPublicLinkBtn"),
  publicShareNote: document.getElementById("publicShareNote"),

  welcomeDialog: document.getElementById("welcomeDialog"),
  welcomeTitle: document.getElementById("welcomeTitle"),
  welcomeSubtitle: document.getElementById("welcomeSubtitle"),
  welcomeStartBtn: document.getElementById("welcomeStartBtn"),

  quotaDialog: document.getElementById("quotaDialog"),
  closeQuotaBtn: document.getElementById("closeQuotaBtn"),
  quotaSessionSummary: document.getElementById("quotaSessionSummary"),
  quotaScopeBadge: document.getElementById("quotaScopeBadge"),
  quotaGbText: document.getElementById("quotaGbText"),
  quotaGbBar: document.getElementById("quotaGbBar"),
  quotaGbLeftText: document.getElementById("quotaGbLeftText"),
  quotaMinsText: document.getElementById("quotaMinsText"),
  quotaMinsBar: document.getElementById("quotaMinsBar"),
  quotaMinsLeftText: document.getElementById("quotaMinsLeftText"),
  quotaPeopleSelect: document.getElementById("quotaPeopleSelect"),
  quotaDurationSelect: document.getElementById("quotaDurationSelect"),
  quotaMoviesList: document.getElementById("quotaMoviesList"),
  calUsedGbInput: document.getElementById("calUsedGbInput"),
  calUsedMinsInput: document.getElementById("calUsedMinsInput"),
  saveQuotaCalBtn: document.getElementById("saveQuotaCalBtn"),
  resetQuotaBtn: document.getElementById("resetQuotaBtn"),

  toastContainer: document.getElementById("toastContainer"),
  remoteAudioPool: document.getElementById("remoteAudioPool"),
};

const state = {
  selfPeerId: "",
  selfName: "",
  roomId: "",
  hostId: "",
  mode: "sync",
  allowGuestControl: false,
  videoUrl: "",
  streamActive: false,
  hostFileMeta: {},
  peers: new Map(), // peerId -> peerObj
  latestPlayback: null,
  clockOffsetMs: 0,

  ws: null,
  pingInterval: null,
  hostHeartbeatInterval: null,
  speakingMonitorInterval: null,
  reconnectTimer: null,
  intentionalLeave: false,

  // Media & Sync flags
  suppressSyncDepth: 0,
  localObjectUrl: null,
  subtitleObjectUrl: null,
  hasLoadedSource: false,
  localFileMeta: null,

  // WebRTC & LiveKit SFU configs & connections
  iceServers: [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] }],
  livekitEnabled: false,
  livekitRoom: null,
  lkMoviePublications: [],
  lkMovieStream: null,
  lkRemoteAudioEls: new Map(), // trackSid -> { audioEl, analyser, speaking, peerId }
  lkRemoteVideoPubs: new Map(), // trackSid -> RemoteTrackPublication
  lkActiveSpeakerIds: new Set(),
  lkStatsTimer: null,
  lkQuotaTimer: null,
  lkLastByteCounters: new Map(),
  sessionSfuBytes: 0,
  sessionSfuMins: 0,
  voicePeers: new Map(), // peerId -> { pc, audioEl, stream, analyser, speaking }
  streamPeers: new Map(), // peerId -> RTCPeerConnection
  localMicStream: null,
  micEnabled: false,
  deafened: false,
  localStream: null, // Active MediaStream when hosting live P2P stream
  localStreamKind: "", // "file" | "screen"

  // AudioContext & Ducking
  audioCtx: null,
  localMicAnalyser: null,
  wsVoiceProcessor: null,
  wsVoiceSource: null,
  wsVoicePlayQueues: new Map(), // peerId -> nextAudioCtxTime
  wsVoiceSpeakingUntil: new Map(), // peerId -> epoch ms
  localSpeaking: false,
  hostKey: "",
  localHostPickerAvailable: false,
  userPreferredVolume: 1,
  isDucked: false,
  duckRestoreTimer: null,
  programmaticVolumeChange: false,

  // Preferences & UI
  duckingEnabled: false,
  reactionsEnabled: true,
  unreadMessages: 0,
  activeTab: "chat",
  activeDmPeerId: null,
  dmThreads: new Map(), // peerId -> Array<dmMsg>
  dmUnreadCounts: new Map(), // peerId -> number
  lastRoomCheckTimer: null,
};

// ---------------- Utility Helpers ----------------

function isHost() {
  return Boolean(state.selfPeerId && state.selfPeerId === state.hostId);
}

function canControlPlayback() {
  return isHost() || state.allowGuestControl;
}

function getBackendHttpBase() {
  const custom = (els.serverUrlInput.value || "").trim().replace(/\/+$/, "");
  return custom || window.location.origin;
}

function getBackendWsBase() {
  const httpBase = getBackendHttpBase();
  if (httpBase.startsWith("https://")) return "wss://" + httpBase.slice("https://".length);
  if (httpBase.startsWith("http://")) return "ws://" + httpBase.slice("http://".length);
  return (window.location.protocol === "https:" ? "wss://" : "ws://") + window.location.host;
}

function generateRoomCode() {
  const words = ["cine", "popcorn", "night", "chill", "vibe", "show", "party"];
  const pick = words[Math.floor(Math.random() * words.length)];
  const rand = Math.random().toString(36).slice(2, 6);
  return `${pick}-${rand}`;
}

const AVATAR_COLORS = [
  "#e11d48",
  "#2563eb",
  "#059669",
  "#d97706",
  "#7c3aed",
  "#0891b2",
  "#db2777",
];

function getAvatarColor(name) {
  let hash = 0;
  const s = String(name || "F");
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) | 0;
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function getInitials(name) {
  const parts = String(name || "F").trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] || "F").slice(0, 2).toUpperCase();
}

function formatBytes(bytes) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let idx = 0;
  let val = bytes;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val.toFixed(idx >= 2 ? 2 : 0)} ${units[idx]}`;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(rem)}` : `${mins}:${pad(rem)}`;
}

function showToast(message) {
  const div = document.createElement("div");
  div.className = "toast";
  div.textContent = message;
  els.toastContainer.appendChild(div);
  setTimeout(() => {
    div.remove();
  }, 3200);
}

function sendWs(payload) {
  if (state.ws && state.ws.readyState === WebSocket.OPEN) {
    state.ws.send(JSON.stringify(payload));
  }
}

function runSuppressed(fn) {
  state.suppressSyncDepth++;
  try {
    fn();
  } finally {
    setTimeout(() => {
      state.suppressSyncDepth = Math.max(0, state.suppressSyncDepth - 1);
    }, 250);
  }
}

// ---------------- Preferences & Init ----------------

function loadSavedPreferences() {
  const savedName = localStorage.getItem(STORAGE_KEYS.name);
  if (savedName) els.displayNameInput.value = savedName;

  const savedServer = localStorage.getItem(STORAGE_KEYS.serverUrl);
  if (savedServer) els.serverUrlInput.value = savedServer;

  const savedDucking = localStorage.getItem(STORAGE_KEYS.ducking);
  if (savedDucking !== null) {
    state.duckingEnabled = savedDucking === "true";
  }
  els.duckingToggle.checked = state.duckingEnabled;
  els.duckingBadge.textContent = state.duckingEnabled ? "Auto-Duck On" : "Auto-Duck Off";

  const savedReactions = localStorage.getItem(STORAGE_KEYS.reactions);
  if (savedReactions !== null) {
    state.reactionsEnabled = savedReactions === "true";
  }
  els.reactionsToggle.checked = state.reactionsEnabled;

  try {
    const rawTurn = localStorage.getItem(STORAGE_KEYS.turnConfig);
    if (rawTurn) {
      const parsed = JSON.parse(rawTurn);
      els.turnUrlInput.value = parsed.url || "";
      els.turnUserInput.value = parsed.username || "";
      els.turnPassInput.value = parsed.credential || "";
    }
  } catch {
    // Ignore malformed localStorage
  }

  // Extract host launcher key if present (keep out of address bar so sharing URL never leaks it)
  const urlParams = new URLSearchParams(window.location.search);
  const hk = urlParams.get("hk");
  if (hk) {
    sessionStorage.setItem("cinesync_host_key", hk);
    urlParams.delete("hk");
    const cleanQuery = urlParams.toString();
    const cleanUrl = window.location.pathname + (cleanQuery ? `?${cleanQuery}` : "");
    window.history.replaceState({}, "", cleanUrl);
  }
  state.hostKey = sessionStorage.getItem("cinesync_host_key") || "";

  // Extract room ID from URL path `/room/<id>` or `?room=<id>`
  const match = window.location.pathname.match(/^\/room\/([a-zA-Z0-9_-]{2,40})/);
  const queryRoom = urlParams.get("room");
  const initialRoom = match ? match[1] : queryRoom;
  if (initialRoom) {
    els.roomIdInput.value = initialRoom;
    checkRoomPreview(initialRoom);
  } else {
    els.roomIdInput.value = generateRoomCode();
  }
}

async function checkRoomPreview(roomId) {
  const clean = roomId.trim();
  if (!/^[a-zA-Z0-9_-]{2,40}$/.test(clean)) {
    els.roomStatusHint.textContent = "Use 2-40 letters, numbers, '-' or '_'.";
    els.roomStatusHint.classList.remove("live");
    return;
  }
  try {
    const res = await fetch(`${getBackendHttpBase()}/api/rooms/${encodeURIComponent(clean)}`);
    if (!res.ok) return;
    const data = await res.json();
    if (data.exists && data.participantCount > 0) {
      els.roomStatusHint.textContent = `Live room found! ${data.participantCount} watching (${data.mode} mode).`;
      els.roomStatusHint.classList.add("live");
    } else {
      els.roomStatusHint.textContent = "New room — You will start as the Host.";
      els.roomStatusHint.classList.remove("live");
    }
  } catch {
    els.roomStatusHint.textContent = "Ready to connect.";
    els.roomStatusHint.classList.remove("live");
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchIceServers() {
  let servers = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] }];
  try {
    const res = await fetchWithTimeout(`${getBackendHttpBase()}/api/ice-config`, {}, 3500);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.iceServers) && data.iceServers.length > 0) {
        servers = data.iceServers;
      }
    }
  } catch {
    // Fall back to default Google STUN
  }

  const customUrl = els.turnUrlInput.value.trim();
  if (customUrl) {
    const entry = { urls: customUrl.split(",").map((u) => u.trim()).filter(Boolean) };
    if (els.turnUserInput.value.trim()) entry.username = els.turnUserInput.value.trim();
    if (els.turnPassInput.value.trim()) entry.credential = els.turnPassInput.value.trim();
    servers.push(entry);
  }
  state.iceServers = servers;
}

// ---------------- Audio Context & Ducking ----------------

function ensureAudioContext() {
  if (!state.audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      state.audioCtx = new Ctx();
    }
  }
  if (state.audioCtx && state.audioCtx.state === "suspended") {
    state.audioCtx.resume().catch(() => {});
  }
}

function createAnalyserForStream(stream) {
  ensureAudioContext();
  if (!state.audioCtx) return null;
  try {
    const source = state.audioCtx.createMediaStreamSource(stream);
    const analyser = state.audioCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    return analyser;
  } catch {
    return null;
  }
}

function measureRms(analyser) {
  if (!analyser) return 0;
  const buf = new Uint8Array(analyser.fftSize);
  analyser.getByteTimeDomainData(buf);
  let sum = 0;
  for (let i = 0; i < buf.length; i++) {
    const centered = (buf[i] - 128) / 128;
    sum += centered * centered;
  }
  return Math.sqrt(sum / buf.length);
}

function applyVolumeDucking(anyRemoteSpeaking) {
  if (!state.duckingEnabled || els.moviePlayer.muted) {
    if (state.isDucked) restoreMovieVolume();
    return;
  }

  if (anyRemoteSpeaking) {
    if (state.duckRestoreTimer) {
      clearTimeout(state.duckRestoreTimer);
      state.duckRestoreTimer = null;
    }
    if (!state.isDucked) {
      state.userPreferredVolume = els.moviePlayer.volume;
      state.isDucked = true;
      state.programmaticVolumeChange = true;
      els.moviePlayer.volume = Math.max(0.25, state.userPreferredVolume * 0.6);
      setTimeout(() => {
        state.programmaticVolumeChange = false;
      }, 60);
    }
  } else if (state.isDucked && !state.duckRestoreTimer) {
    state.duckRestoreTimer = setTimeout(() => {
      restoreMovieVolume();
    }, 650);
  }
}

function restoreMovieVolume() {
  state.duckRestoreTimer = null;
  if (!state.isDucked) return;
  state.isDucked = false;
  state.programmaticVolumeChange = true;
  els.moviePlayer.volume = state.userPreferredVolume;
  setTimeout(() => {
    state.programmaticVolumeChange = false;
  }, 60);
}

function startSpeakingMonitor() {
  stopSpeakingMonitor();
  state.speakingMonitorInterval = setInterval(() => {
    const THRESHOLD = 0.032;
    let changed = false;

    const localNow = state.micEnabled && measureRms(state.localMicAnalyser) > THRESHOLD;
    if (localNow !== state.localSpeaking) {
      state.localSpeaking = localNow;
      els.micToggleBtn.classList.toggle("speaking", localNow);
      changed = true;
    }

    let anyRemoteSpeaking = false;
    const now = Date.now();
    for (const [peerId, entry] of state.voicePeers.entries()) {
      const wsSpeaking = (state.wsVoiceSpeakingUntil.get(peerId) || 0) > now;
      const speaking = !state.deafened && (measureRms(entry.analyser) > THRESHOLD || wsSpeaking);
      if (speaking) anyRemoteSpeaking = true;
      if (speaking !== entry.speaking) {
        entry.speaking = speaking;
        changed = true;
      }
    }
    for (const entry of state.lkRemoteAudioEls.values()) {
      const speaking =
        !state.deafened &&
        (measureRms(entry.analyser) > THRESHOLD || state.lkActiveSpeakerIds.has(entry.peerId));
      if (speaking) anyRemoteSpeaking = true;
      if (speaking !== entry.speaking) {
        entry.speaking = speaking;
        changed = true;
      }
    }

    applyVolumeDucking(anyRemoteSpeaking);
    if (changed) renderVoiceStrip();
  }, 140);
}

function stopSpeakingMonitor() {
  if (state.speakingMonitorInterval) {
    clearInterval(state.speakingMonitorInterval);
    state.speakingMonitorInterval = null;
  }
}

// ---------------- WebSocket Room Lifecycle ----------------

async function enterRoom(roomId, name) {
  state.intentionalLeave = false;
  state.roomId = roomId;
  state.selfName = name;
  state.sessionSfuBytes = 0;
  state.sessionSfuMins = 0;
  state.lkLastByteCounters.clear();
  updateQuotaPill();
  state.selfPeerId = sessionStorage.getItem("cinesync_peer_id") || crypto.randomUUID().slice(0, 12);
  sessionStorage.setItem("cinesync_peer_id", state.selfPeerId);

  localStorage.setItem(STORAGE_KEYS.name, name);
  localStorage.setItem(STORAGE_KEYS.serverUrl, els.serverUrlInput.value.trim());

  // Update shareable URL cleanly without page reload
  if (!window.location.pathname.endsWith(`/room/${roomId}`)) {
    window.history.pushState({}, "", `/room/${roomId}`);
  }

  els.roomCodeDisplay.textContent = roomId;
  els.lobbyView.classList.add("hidden");
  els.roomView.classList.remove("hidden");

  ensureAudioContext();
  await Promise.all([fetchIceServers(), fetchServerCapabilities()]);
  connectWebSocket();
  if (state.livekitEnabled && window.LivekitClient) {
    connectLivekitSfu();
  }
  startSpeakingMonitor();
  showWelcomePopup(name, roomId);
}

function showWelcomePopup(name, roomId) {
  if (!els.welcomeDialog) return;
  els.welcomeTitle.textContent = `Welcome, ${name}!`;
  els.welcomeSubtitle.textContent = `Room "${roomId}" is ready. Adjust Screen Fit or Stream Quality anytime from the theater bar.`;
  if (!els.welcomeDialog.open) {
    els.welcomeDialog.showModal();
  }
}

async function fetchServerCapabilities() {
  try {
    const res = await fetchWithTimeout(`${getBackendHttpBase()}/api/server-info`, {}, 3500);
    if (res.ok) {
      const info = await res.json();
      state.localHostPickerAvailable = Boolean(info.localHostPicker);
      state.livekitEnabled = Boolean(info.livekitEnabled);
    }
  } catch {
    state.localHostPickerAvailable = false;
    state.livekitEnabled = false;
  }
  updateQuotaPill();
}

// ---------------- LiveKit SFU Integration (10+ Viewers & Built-in TURN) ----------------

function isLivekitActive() {
  return Boolean(
    state.livekitEnabled &&
    window.LivekitClient &&
    state.livekitRoom &&
    state.livekitRoom.state === "connected"
  );
}

async function connectLivekitSfu() {
  if (!window.LivekitClient || !state.livekitEnabled) return;
  disconnectLivekitSfu();

  try {
    const res = await fetchWithTimeout(
      `${getBackendHttpBase()}/api/livekit/token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: state.roomId,
          peerId: state.selfPeerId,
          name: state.selfName,
        }),
      },
      5000
    );
    if (!res.ok) return;
    const data = await res.json();
    if (!data.enabled || !data.token || !data.url) return;

    const LK = window.LivekitClient;
    const lkRoom = new LK.Room({
      adaptiveStream: false,
      dynacast: false,
    });
    state.livekitRoom = lkRoom;

    lkRoom.on(LK.RoomEvent.TrackSubscribed, async (track, publication, participant) => {
      const isMicAudio =
        track.kind === LK.Track.Kind.Audio &&
        publication.source !== LK.Track.Source.ScreenShareAudio;

      if (isMicAudio) {
        const audioEl = document.createElement("audio");
        audioEl.autoplay = true;
        audioEl.playsInline = true;
        audioEl.muted = state.deafened;
        els.remoteAudioPool.appendChild(audioEl);
        track.attach(audioEl);
        audioEl.play().catch(() => {
          els.autoplayOverlay.classList.remove("hidden");
        });
        const stream = new MediaStream([track.mediaStreamTrack]);
        state.lkRemoteAudioEls.set(publication.trackSid, {
          audioEl,
          track,
          analyser: createAnalyserForStream(stream),
          speaking: false,
          peerId: participant.identity,
        });
        return;
      }

      // Movie Video or Movie Audio track from Host SFU broadcast
      if (!state.lkMovieStream) {
        state.lkMovieStream = new MediaStream();
      }
      if (
        track.mediaStreamTrack &&
        !state.lkMovieStream.getTracks().some((t) => t.id === track.mediaStreamTrack.id)
      ) {
        state.lkMovieStream.addTrack(track.mediaStreamTrack);
      }
      if (track.kind === LK.Track.Kind.Video) {
        state.lkRemoteVideoPubs.set(publication.trackSid, publication);
        applyLivekitViewerQualityToPub(publication);
        startLivekitVideoStatsMonitor(track);
      }

      const video = els.moviePlayer;
      if (video.srcObject !== state.lkMovieStream) {
        runSuppressed(() => {
          video.removeAttribute("src");
          video.srcObject = state.lkMovieStream;
          video.muted = false;
        });
        state.hasLoadedSource = true;
        els.videoSetupOverlay.classList.add("hidden");
        updateSyncBanner("Connected via LiveKit Cloud SFU");
      }

      if (video.paused) {
        try {
          await video.play();
        } catch (err) {
          if (err && err.name === "NotAllowedError") {
            runSuppressed(() => {
              video.muted = true;
            });
            video.play().catch(() => {});
            els.unlockPlaybackBtn.textContent = "Tap to Unmute Audio";
            els.autoplayOverlay.classList.remove("hidden");
          }
        }
      }
    });

    lkRoom.on(LK.RoomEvent.TrackUnsubscribed, (track, publication) => {
      const audioEntry = state.lkRemoteAudioEls.get(publication.trackSid);
      if (audioEntry) {
        track.detach(audioEntry.audioEl);
        audioEntry.audioEl.remove();
        state.lkRemoteAudioEls.delete(publication.trackSid);
        return;
      }
      state.lkRemoteVideoPubs.delete(publication.trackSid);
      if (state.lkMovieStream && track.mediaStreamTrack) {
        state.lkMovieStream.removeTrack(track.mediaStreamTrack);
        if (state.lkMovieStream.getVideoTracks().length === 0 && !isHost()) {
          stopLivekitVideoStatsMonitor();
          state.lkMovieStream = null;
          resetVideoElement();
          updateUiForRoomState();
        }
      }
    });

    lkRoom.on(LK.RoomEvent.ActiveSpeakersChanged, (speakers) => {
      state.lkActiveSpeakerIds = new Set(speakers.map((s) => s.identity));
      renderVoiceStrip();
    });

    await lkRoom.connect(data.url, data.token);
    startLivekitQuotaTracker();

    if (state.micEnabled) {
      await lkRoom.localParticipant.setMicrophoneEnabled(true).catch(() => {});
    }
    if (isHost() && state.streamActive && state.localStream) {
      await publishHostStreamToLivekit(state.localStream);
    }
  } catch {
    // Fall back gracefully to built-in WebRTC P2P / WS voice relay
  }
}

async function applyLivekitSenderParams(maxBitrate, scaleResolutionDownBy = 1.0) {
  for (const pub of state.lkMoviePublications) {
    const sender = pub && pub.track && pub.track.sender;
    if (sender && sender.track && sender.track.kind === "video") {
      try {
        const params = sender.getParameters();
        if (!params.encodings || params.encodings.length === 0) params.encodings = [{}];
        params.encodings[0].maxBitrate = maxBitrate;
        params.encodings[0].maxFramerate = 30;
        params.encodings[0].scaleResolutionDownBy = scaleResolutionDownBy;
        params.degradationPreference = maxBitrate >= 2000000 ? "maintain-resolution" : "balanced";
        await sender.setParameters(params);
      } catch {
        // Ignore browser-specific parameter restrictions
      }
    }
  }
}

function stopLivekitVideoStatsMonitor() {
  if (state.lkStatsTimer) {
    clearInterval(state.lkStatsTimer);
    state.lkStatsTimer = null;
  }
}

function startLivekitVideoStatsMonitor(track) {
  stopLivekitVideoStatsMonitor();
  let lastBytes = 0;
  let lastTs = 0;
  state.lkStatsTimer = setInterval(async () => {
    if (!state.livekitRoom || state.livekitRoom.state !== "connected") {
      stopLivekitVideoStatsMonitor();
      return;
    }
    const video = els.moviePlayer;
    let width = video ? video.videoWidth : 0;
    let height = video ? video.videoHeight : 0;
    let fps = 0;
    let mbpsText = "";
    try {
      if (track && typeof track.getRTCStatsReport === "function") {
        const stats = await track.getRTCStatsReport();
        stats.forEach((report) => {
          if (report.type === "inbound-rtp" && report.kind === "video") {
            width = report.frameWidth || width;
            height = report.frameHeight || height;
            fps = Math.round(report.framesPerSecond || 0);
            const bytes = report.bytesReceived || 0;
            const ts = report.timestamp || Date.now();
            if (lastTs > 0 && ts > lastTs && bytes >= lastBytes) {
              const mbps = ((bytes - lastBytes) * 8) / ((ts - lastTs) * 1000);
              if (Number.isFinite(mbps) && mbps > 0.05) {
                mbpsText = ` · ${mbps.toFixed(1)} Mbps`;
              }
            }
            lastBytes = bytes;
            lastTs = ts;
          }
        });
      }
    } catch {
      // Ignore stats failure
    }
    if (width > 0 && height > 0) {
      updateSyncBanner(`Live SFU: ${width}x${height}${fps ? ` @ ${fps}fps` : ""}${mbpsText}`);
    }
  }, 2000);
}

async function publishHostStreamToLivekit(mediaStream) {
  if (!isLivekitActive() || !mediaStream) return;
  const LK = window.LivekitClient;
  await unpublishHostStreamFromLivekit();

  const maxBitrate = parseInt(els.streamQualitySelect.value || "3500000", 10);
  const videoTrack = mediaStream.getVideoTracks()[0];
  const audioTrack = mediaStream.getAudioTracks()[0];

  try {
    if (videoTrack) {
      const vPub = await state.livekitRoom.localParticipant.publishTrack(videoTrack, {
        name: "movie-video",
        source: LK.Track.Source.ScreenShare,
        simulcast: false,
        videoCodec: "h264",
        backupCodec: true,
        degradationPreference: "maintain-resolution",
        videoEncoding: {
          maxBitrate,
          maxFramerate: 30,
        },
      });
      state.lkMoviePublications.push(vPub);
      await applyLivekitSenderParams(maxBitrate, 1.0);
    }
    if (audioTrack) {
      const aPub = await state.livekitRoom.localParticipant.publishTrack(audioTrack, {
        name: "movie-audio",
        source: LK.Track.Source.ScreenShareAudio,
      });
      state.lkMoviePublications.push(aPub);
    }
    const settings = videoTrack && typeof videoTrack.getSettings === "function" ? videoTrack.getSettings() : {};
    const resLabel = settings.width && settings.height ? ` (${settings.width}x${settings.height})` : "";
    updateSyncBanner(`Live SFU HD${resLabel} — crisp single-upload mode`);
  } catch {
    showToast("SFU publish failed — falling back to P2P");
  }
}

async function unpublishHostStreamFromLivekit() {
  if (!state.livekitRoom || state.lkMoviePublications.length === 0) {
    state.lkMoviePublications = [];
    return;
  }
  for (const pub of state.lkMoviePublications) {
    try {
      if (pub.track) {
        await state.livekitRoom.localParticipant.unpublishTrack(pub.track, false);
      }
    } catch {
      // ignore
    }
  }
  state.lkMoviePublications = [];
}

function applyLivekitViewerQualityToPub(pub) {
  if (!window.LivekitClient || !pub || typeof pub.setVideoQuality !== "function") return;
  const LK = window.LivekitClient;
  const key = els.viewerQualitySelect ? els.viewerQualitySelect.value : "hd";
  let q = LK.VideoQuality.HIGH;
  if (key === "sd") q = LK.VideoQuality.MEDIUM;
  else if (key === "saver") q = LK.VideoQuality.LOW;
  try {
    pub.setVideoQuality(q);
  } catch {
    // ignore
  }
}

function disconnectLivekitSfu() {
  stopLivekitVideoStatsMonitor();
  stopLivekitQuotaTracker();
  state.lkMoviePublications = [];
  state.lkMovieStream = null;
  state.lkRemoteVideoPubs.clear();
  state.lkActiveSpeakerIds.clear();
  for (const entry of state.lkRemoteAudioEls.values()) {
    entry.audioEl.srcObject = null;
    entry.audioEl.remove();
  }
  state.lkRemoteAudioEls.clear();
  if (state.livekitRoom) {
    try {
      state.livekitRoom.disconnect();
    } catch {
      // ignore
    }
    state.livekitRoom = null;
  }
}

function connectWebSocket() {
  if (state.ws) {
    try {
      state.ws.close();
    } catch {
      // ignore
    }
  }

  setConnStatus("connecting", "Connecting...");
  const wakeHintTimer = setTimeout(() => {
    if (state.ws && state.ws.readyState === WebSocket.CONNECTING) {
      setConnStatus("connecting", "Waking server...");
      showToast("Waking up server (can take 20-30s on free plan)...");
    }
  }, 3000);

  const wsUrl = `${getBackendWsBase()}/ws/${encodeURIComponent(state.roomId)}`;
  const ws = new WebSocket(wsUrl);
  state.ws = ws;

  ws.onopen = () => {
    clearTimeout(wakeHintTimer);
    setConnStatus("online", "Connected");
    ws.send(
      JSON.stringify({
        type: "join",
        peerId: state.selfPeerId,
        name: state.selfName,
      })
    );
    startPingHeartbeat();
  };

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      handleServerMessage(msg);
    } catch {
      // Ignore malformed messages
    }
  };

  ws.onclose = () => {
    setConnStatus("offline", "Disconnected");
    stopPingHeartbeat();
    stopHostHeartbeat();
    if (!state.intentionalLeave) {
      clearTimeout(state.reconnectTimer);
      state.reconnectTimer = setTimeout(() => {
        showToast("Reconnecting to room...");
        connectWebSocket();
      }, 2000);
    }
  };

  ws.onerror = () => {
    setConnStatus("offline", "Connection error");
  };
}

function setConnStatus(kind, text) {
  els.connStatusPill.className = `status-pill ${kind}`;
  els.connStatusText.textContent = text;
}

function startPingHeartbeat() {
  stopPingHeartbeat();
  sendWs({ type: "ping", clientTime: Date.now() });
  state.pingInterval = setInterval(() => {
    sendWs({ type: "ping", clientTime: Date.now() });
  }, 15000);
}

function stopPingHeartbeat() {
  if (state.pingInterval) {
    clearInterval(state.pingInterval);
    state.pingInterval = null;
  }
}

function startHostHeartbeat() {
  stopHostHeartbeat();
  state.hostHeartbeatInterval = setInterval(() => {
    if (!isHost() || state.mode === "stream") return;
    if (!state.hasLoadedSource || els.moviePlayer.readyState < 1) return;
    sendWs({
      type: "playback-event",
      action: "heartbeat",
      currentTime: els.moviePlayer.currentTime,
      isPlaying: !els.moviePlayer.paused,
      playbackRate: els.moviePlayer.playbackRate,
    });
  }, 2000);
}

function stopHostHeartbeat() {
  if (state.hostHeartbeatInterval) {
    clearInterval(state.hostHeartbeatInterval);
    state.hostHeartbeatInterval = null;
  }
}

// ---------------- Server Message Dispatcher ----------------

function handleServerMessage(msg) {
  switch (msg.type) {
    case "pong": {
      const rtt = Date.now() - (msg.clientTime || Date.now());
      state.clockOffsetMs = msg.serverTime + rtt / 2 - Date.now();
      setConnStatus("online", `${Math.max(1, Math.round(rtt))}ms`);
      break;
    }

    case "room-state": {
      const room = msg.room;
      state.selfPeerId = msg.selfPeerId;
      state.hostId = room.hostId;
      state.mode = room.mode;
      state.allowGuestControl = room.allowGuestControl;
      state.videoUrl = room.videoUrl || "";
      state.streamActive = Boolean(room.streamActive);
      state.hostFileMeta = room.hostFileMeta || {};
      state.latestPlayback = room.playback;

      state.peers.clear();
      for (const p of room.peers) {
        state.peers.set(p.peerId, p);
      }

      if (msg.serverTime) {
        state.clockOffsetMs = msg.serverTime - Date.now();
      }

      updateUiForRoomState();
      syncVoiceMeshWithPeers();

      if (state.mode === "url" && state.videoUrl && !isHost()) {
        loadDirectUrlSource(state.videoUrl, false);
      } else if (state.mode === "stream" && state.streamActive && !isHost() && !isLivekitActive()) {
        // Host also sends an offer on peer-joined; wait 3s before requesting to prevent double-offer collision
        setTimeout(() => {
          const existing = state.streamPeers.get(state.hostId);
          const connected = existing && existing.connectionState === "connected";
          if (state.mode === "stream" && state.streamActive && !isHost() && !isLivekitActive() && !connected) {
            requestLiveStreamFromHost(true);
          }
        }, 3000);
      }

      appendSystemChat(`Joined room "${state.roomId}". ${isHost() ? "You are the Host." : ""}`);
      break;
    }

    case "peer-joined": {
      const peer = msg.peer;
      state.peers.set(peer.peerId, peer);
      renderFriendsList();
      renderVoiceStrip();
      appendSystemChat(`${peer.name} joined the party`);
      if (state.activeDmPeerId === peer.peerId) {
        const note = document.createElement("div");
        note.className = "chat-msg system";
        note.textContent = `${peer.name} rejoined the room.`;
        els.dmMessages.appendChild(note);
        els.dmMessages.scrollTop = els.dmMessages.scrollHeight;
      }
      ensureVoiceConnection(peer.peerId);
      if (isHost() && state.mode === "stream" && state.streamActive && state.localStream && !isLivekitActive()) {
        sendLiveStreamToPeer(peer.peerId);
      }
      break;
    }

    case "peer-left": {
      state.peers.delete(msg.peerId);
      closeVoiceConnection(msg.peerId);
      closeStreamConnection(msg.peerId);
      renderFriendsList();
      renderVoiceStrip();
      appendSystemChat(`${msg.name} left`);
      if (state.activeDmPeerId === msg.peerId) {
        const note = document.createElement("div");
        note.className = "chat-msg system";
        note.textContent = `${msg.name} left the room.`;
        els.dmMessages.appendChild(note);
        els.dmMessages.scrollTop = els.dmMessages.scrollHeight;
      }
      break;
    }

    case "peer-updated": {
      state.peers.set(msg.peer.peerId, msg.peer);
      if (msg.hostFileMeta) {
        state.hostFileMeta = msg.hostFileMeta;
      }
      renderFriendsList();
      renderVoiceStrip();
      updateFileMatchBanner();
      break;
    }

    case "host-changed": {
      state.hostId = msg.hostId;
      state.streamActive = false;
      for (const p of state.peers.values()) {
        p.isHost = p.peerId === state.hostId;
      }
      updateUiForRoomState();
      appendSystemChat(`${msg.hostName} is now the Host.`);
      showToast(`${msg.hostName} is now Host`);
      break;
    }

    case "room-settings": {
      state.allowGuestControl = Boolean(msg.allowGuestControl);
      els.guestControlToggle.checked = state.allowGuestControl;
      showToast(
        state.allowGuestControl
          ? "Friends can now play/pause/seek"
          : "Playback locked to Host only"
      );
      updateSyncBanner();
      break;
    }

    case "mode-changed": {
      const prevMode = state.mode;
      state.mode = msg.mode;
      state.videoUrl = msg.videoUrl || "";
      state.streamActive = Boolean(msg.streamActive);
      if (prevMode === "stream" && state.mode !== "stream") {
        cleanupAllStreamConnections();
      }
      updateUiForRoomState();
      appendSystemChat(`${msg.byName} switched mode to ${modeLabel(state.mode)}`);

      if (state.mode === "url" && state.videoUrl && els.moviePlayer.getAttribute("src") !== state.videoUrl) {
        loadDirectUrlSource(state.videoUrl, false);
      } else if (state.mode === "stream" && state.streamActive && !isHost()) {
        requestLiveStreamFromHost();
      }
      break;
    }

    case "stream-status": {
      state.streamActive = Boolean(msg.streamActive);
      if (!state.streamActive && !isHost()) {
        closeStreamConnection(state.hostId);
        resetVideoElement();
        showToast("Host stopped the live stream");
      } else if (state.streamActive && !isHost()) {
        requestLiveStreamFromHost();
      }
      updateUiForRoomState();
      break;
    }

    case "playback-sync": {
      state.latestPlayback = msg.playback;
      if (state.mode !== "stream") {
        applyRemotePlayback(msg.playback, msg.action);
      }
      if (msg.action === "pause") {
        updateSyncBanner(`Paused by ${msg.fromName} at ${formatTime(msg.playback.currentTime)}`);
      } else if (msg.action === "play") {
        updateSyncBanner(`Playing — synced with ${msg.fromName}`);
      } else if (msg.action === "seek") {
        updateSyncBanner(`${msg.fromName} jumped to ${formatTime(msg.playback.currentTime)}`);
      }
      break;
    }

    case "chat": {
      appendUserChat(msg);
      break;
    }

    case "dm": {
      handleIncomingDm(msg);
      break;
    }

    case "reaction": {
      if (state.reactionsEnabled) {
        spawnFloatingReaction(msg.emoji);
      }
      break;
    }

    case "voice-pcm": {
      handleIncomingWsVoicePcm(msg);
      break;
    }

    case "rtc-signal": {
      if (msg.channel === "voice") {
        handleVoiceSignal(msg.fromPeerId, msg.signalType, msg.data);
      } else if (msg.channel === "stream") {
        handleStreamSignal(msg.fromPeerId, msg.signalType, msg.data);
      }
      break;
    }
  }
}

function modeLabel(mode) {
  if (mode === "sync") return "Local Sync";
  if (mode === "stream") return "Live P2P Stream";
  return "Video URL";
}

// ---------------- UI Updates ----------------

function updateUiForRoomState() {
  const host = isHost();

  // Mode buttons: only Host can switch modes
  for (const btn of els.modeBtns) {
    btn.classList.toggle("active", btn.dataset.mode === state.mode);
    btn.disabled = !host;
  }

  // Settings: guest control toggle only editable by Host
  els.guestControlToggle.checked = state.allowGuestControl;
  els.guestControlToggle.disabled = !host;
  els.guestControlRow.style.opacity = host ? "1" : "0.6";

  // Show appropriate overlay panel when no source loaded
  els.setupSyncPanel.classList.toggle("hidden", state.mode !== "sync");
  els.setupStreamPanel.classList.toggle("hidden", state.mode !== "stream");
  els.setupUrlPanel.classList.toggle("hidden", state.mode !== "url");

  els.hostStreamControls.classList.toggle("hidden", !host);
  if (els.directPcStreamBtn) {
    els.directPcStreamBtn.classList.toggle("hidden", !(host && state.hostKey && state.localHostPickerAvailable));
  }
  els.guestStreamWait.classList.toggle("hidden", host);
  if (!host) {
    els.guestStreamStatusText.textContent = state.streamActive
      ? "Connecting to Host's live stream..."
      : "Waiting for Host to start the live stream...";
  }

  els.hostUrlControls.classList.toggle("hidden", !host);
  els.guestUrlWait.classList.toggle("hidden", host);
  if (state.videoUrl) els.directUrlInput.value = state.videoUrl;

  els.stopStreamBtn.classList.toggle("hidden", !(host && state.streamActive));

  if (host) {
    startHostHeartbeat();
  } else {
    stopHostHeartbeat();
  }

  const shouldHideOverlay =
    (state.mode === "sync" && state.hasLoadedSource) ||
    (state.mode === "url" && state.hasLoadedSource) ||
    (state.mode === "stream" && (state.streamActive && (host || els.moviePlayer.srcObject)));

  els.videoSetupOverlay.classList.toggle("hidden", Boolean(shouldHideOverlay));

  renderFriendsList();
  renderVoiceStrip();
  updateFileMatchBanner();
  updateSyncBanner();
}

function updateFileMatchBanner() {
  const meta = state.hostFileMeta;
  if (!meta || !meta.fileName) {
    els.hostFileHint.classList.add("hidden");
    return;
  }

  els.hostFileHint.classList.remove("hidden");
  const sizeStr = formatBytes(meta.fileSize);
  if (state.localFileMeta) {
    if (state.localFileMeta.fileSize === meta.fileSize) {
      els.hostFileHint.textContent = `File matched: ${meta.fileName} (${sizeStr})`;
    } else {
      els.hostFileHint.textContent = `Host loaded "${meta.fileName}" (${sizeStr}), yours is ${formatBytes(state.localFileMeta.fileSize)}. Verify both files match.`;
    }
  } else {
    els.hostFileHint.textContent = `Host selected "${meta.fileName}" (${sizeStr}). Choose the matching file on your device.`;
  }
}

function updateSyncBanner(customText) {
  if (customText) {
    els.syncBannerText.textContent = customText;
    return;
  }
  const controlText = canControlPlayback() ? "Playback unlocked" : "Host controls playback";
  els.syncBannerText.textContent = `Mode: ${modeLabel(state.mode)} • ${controlText}`;
}

function renderFriendsList() {
  els.peerCount.textContent = String(state.peers.size);
  els.friendsList.innerHTML = "";

  const sorted = Array.from(state.peers.values()).sort((a, b) => {
    if (a.isHost !== b.isHost) return a.isHost ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  for (const peer of sorted) {
    const isSelf = peer.peerId === state.selfPeerId;
    const li = document.createElement("li");
    li.className = "friend-item";

    const identity = document.createElement("div");
    identity.className = "friend-identity";

    const avatar = document.createElement("span");
    avatar.className = "avatar-circle";
    avatar.style.background = getAvatarColor(peer.name);
    avatar.textContent = getInitials(peer.name);
    identity.appendChild(avatar);

    const main = document.createElement("div");
    main.className = "friend-main";

    const nameRow = document.createElement("div");
    nameRow.className = "friend-name";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = isSelf ? `${peer.name} (You)` : peer.name;
    nameRow.appendChild(nameSpan);

    if (peer.isHost) {
      const tag = document.createElement("span");
      tag.className = "role-tag";
      tag.textContent = "HOST";
      nameRow.appendChild(tag);
    }

    const sub = document.createElement("div");
    sub.className = "friend-sub";
    const micTxt = peer.micEnabled ? "Mic Live" : "Muted";
    const fileTxt =
      state.mode === "sync"
        ? peer.hasFile
          ? `• ${peer.fileName} (${formatBytes(peer.fileSize)})`
          : "• No file"
        : "";
    sub.textContent = `${micTxt} ${fileTxt}`.trim();

    main.appendChild(nameRow);
    main.appendChild(sub);
    identity.appendChild(main);
    li.appendChild(identity);

    if (!isSelf) {
      const actions = document.createElement("div");
      actions.className = "friend-actions";

      const unread = state.dmUnreadCounts.get(peer.peerId) || 0;
      const dmBtn = document.createElement("button");
      dmBtn.type = "button";
      dmBtn.className = "btn btn-secondary btn-sm";
      dmBtn.textContent = unread > 0 ? `Message (${unread})` : "Message";
      dmBtn.onclick = () => openDmThread(peer.peerId);
      actions.appendChild(dmBtn);

      if (isHost()) {
        const promoteBtn = document.createElement("button");
        promoteBtn.type = "button";
        promoteBtn.className = "btn btn-secondary btn-sm";
        promoteBtn.textContent = "Host";
        promoteBtn.title = "Transfer host controls";
        promoteBtn.onclick = () => {
          sendWs({ type: "transfer-host", targetPeerId: peer.peerId });
        };
        actions.appendChild(promoteBtn);
      }

      li.appendChild(actions);
    }

    els.friendsList.appendChild(li);
  }
}

function renderVoiceStrip() {
  const activeSpeakers = [];
  if (state.micEnabled) {
    activeSpeakers.push({
      name: `${state.selfName} (You)`,
      speaking: state.localSpeaking,
    });
  }
  for (const [peerId, peer] of state.peers.entries()) {
    if (peerId === state.selfPeerId) continue;
    if (peer.micEnabled) {
      const rtc = state.voicePeers.get(peerId);
      let lkSpeaking = state.lkActiveSpeakerIds.has(peerId);
      for (const lkEntry of state.lkRemoteAudioEls.values()) {
        if (lkEntry.peerId === peerId && lkEntry.speaking) lkSpeaking = true;
      }
      activeSpeakers.push({
        name: peer.name,
        speaking: Boolean((rtc && rtc.speaking) || lkSpeaking),
      });
    }
  }

  els.voiceCount.textContent = String(activeSpeakers.length);
  els.voiceAvatars.innerHTML = "";

  if (activeSpeakers.length === 0) {
    const empty = document.createElement("span");
    empty.className = "hint-text";
    empty.textContent = "Click Mic Off to join voice";
    els.voiceAvatars.appendChild(empty);
    return;
  }

  for (const s of activeSpeakers) {
    const chip = document.createElement("span");
    chip.className = `voice-chip ${s.speaking ? "speaking" : ""}`;
    chip.textContent = s.name;
    els.voiceAvatars.appendChild(chip);
  }
}

// ---------------- Playback & Drift Sync Engine ----------------

function applyRemotePlayback(playback, action) {
  if (!playback || !state.hasLoadedSource || state.mode === "stream") return;
  const video = els.moviePlayer;
  if (video.readyState < 1) return;

  const estimatedServerNow = Date.now() + state.clockOffsetMs;
  const elapsed = playback.isPlaying
    ? Math.max(0, (estimatedServerNow - playback.updatedAt) / 1000) * (playback.playbackRate || 1)
    : 0;
  const targetTime = Math.max(0, (playback.currentTime || 0) + elapsed);
  const drift = targetTime - video.currentTime;

  runSuppressed(() => {
    if (action === "heartbeat") {
      if (Math.abs(drift) > 1.5) {
        video.currentTime = targetTime;
        video.playbackRate = playback.playbackRate || 1;
      } else if (Math.abs(drift) > 0.35 && playback.isPlaying) {
        // Gentle speed catch-up so audio stays smooth without jumping
        video.playbackRate = drift > 0 ? 1.05 : 0.95;
      } else {
        video.playbackRate = playback.playbackRate || 1;
      }
    } else {
      if (Math.abs(drift) > 0.45) {
        video.currentTime = targetTime;
      }
      video.playbackRate = playback.playbackRate || 1;
    }

    if (playback.isPlaying && video.paused) {
      video.play().catch((err) => {
        if (err && err.name === "NotAllowedError") {
          els.autoplayOverlay.classList.remove("hidden");
        }
      });
    } else if (!playback.isPlaying && !video.paused) {
      video.pause();
    }
  });
}

function showVideoError(message) {
  els.videoErrorBox.textContent = message;
  els.videoErrorBox.classList.remove("hidden");
  els.videoSetupOverlay.classList.remove("hidden");
}

function clearVideoError() {
  els.videoErrorBox.textContent = "";
  els.videoErrorBox.classList.add("hidden");
}

function attachVideoErrorHandler(fileName, options = {}) {
  const video = els.moviePlayer;
  let recoveryAttempts = 0;

  video.onerror = () => {
    const code = video.error ? video.error.code : 0;
    const errMsg = video.error && video.error.message ? video.error.message : "";
    const failedAt = video.currentTime || 0;

    // Auto-recover once from a mid-movie corrupted frame / GPU decoder reset (MEDIA_ERR_DECODE)
    if (code === 3 && failedAt > 1 && state.localObjectUrl && recoveryAttempts < 2) {
      recoveryAttempts++;
      const resumeAt = failedAt + 1.5;
      showToast(`Recovering playback past glitch at ${formatTime(failedAt)}...`);
      runSuppressed(() => {
        video.src = state.localObjectUrl;
        video.load();
      });
      video.oncanplay = async () => {
        video.oncanplay = null;
        try {
          video.currentTime = resumeAt;
          await video.play();
          if (options.onRecoveredStream && typeof (video.captureStream || video.mozCaptureStream) === "function") {
            await new Promise((r) => setTimeout(r, 200));
            const captureFn = video.captureStream || video.mozCaptureStream;
            const captured = captureFn.call(video, 30);
            if (captured && captured.getVideoTracks().length > 0) {
              activateHostStream(captured, "file", `Streaming: ${fileName}`);
            }
          }
        } catch {
          // Fall through to error display if recovery fails
        }
      };
      return;
    }

    let detail = `Could not play "${fileName}".`;
    if (code === 3) {
      detail =
        `Browser video decoder stopped at ${formatTime(failedAt)} (${errMsg || "corrupted frame or large-file memory glitch"}). ` +
        `Try clicking Select/Stream again and jumping past ${formatTime(failedAt)}, OR play it in VLC and use "Share Screen / Tab".`;
    } else if (code === 4) {
      detail =
        `Browser cannot play "${fileName}" format/codec (e.g. HEVC/x265 or AC3 audio). ` +
        `Use an MP4 (H.264/AAC) file, or play it in VLC and click "Share Screen / Tab".`;
    } else if (code === 2) {
      detail = `File or network read error for "${fileName}". If it is on OneDrive or a slow stream, copy/check locally.`;
    }
    state.hasLoadedSource = false;
    showVideoError(detail);
    showToast("Video playback error — see message on screen");
  };
}

function resetVideoElement() {
  const video = els.moviePlayer;
  video.onerror = null;
  video.onloadedmetadata = null;
  video.oncanplay = null;
  runSuppressed(() => {
    video.pause();
    video.srcObject = null;
    video.removeAttribute("src");
    video.load();
  });
  state.hasLoadedSource = false;
  state.localFileMeta = null;
  if (state.localObjectUrl) {
    URL.revokeObjectURL(state.localObjectUrl);
    state.localObjectUrl = null;
  }
}

function loadLocalVideoFile(file) {
  if (!file) return;
  clearVideoError();
  resetVideoElement();
  const url = URL.createObjectURL(file);
  state.localObjectUrl = url;
  state.localFileMeta = { fileName: file.name, fileSize: file.size };

  const video = els.moviePlayer;
  video.muted = false;
  attachVideoErrorHandler(file.name);
  video.src = url;
  state.hasLoadedSource = true;
  els.videoSetupOverlay.classList.add("hidden");

  video.onloadedmetadata = () => {
    sendWs({
      type: "file-meta",
      hasFile: true,
      fileName: file.name,
      fileSize: file.size,
      duration: video.duration || 0,
    });
    if (state.latestPlayback && !isHost()) {
      applyRemotePlayback(state.latestPlayback, "seek");
    }
  };

  updateFileMatchBanner();
  updateSyncBanner(`Loaded local file: ${file.name} (${formatBytes(file.size)})`);
}

function loadDirectUrlSource(url, broadcastToRoom) {
  if (!url) return;
  clearVideoError();
  resetVideoElement();
  const video = els.moviePlayer;
  video.muted = false;
  attachVideoErrorHandler("Video URL");
  video.src = url;
  state.hasLoadedSource = true;
  els.videoSetupOverlay.classList.add("hidden");

  if (broadcastToRoom && isHost()) {
    sendWs({ type: "mode-change", mode: "url", videoUrl: url });
  }

  video.onloadedmetadata = () => {
    if (state.latestPlayback && !isHost()) {
      applyRemotePlayback(state.latestPlayback, "seek");
    }
  };
  updateSyncBanner("Loaded direct video URL");
}

function srtToVtt(srtText) {
  const normalized = srtText.replace(/\r+/g, "");
  const vttBody = normalized.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
  return `WEBVTT\n\n${vttBody}`;
}

async function attachSubtitleFile(file) {
  if (!file) return;
  let text = await file.text();
  if (file.name.toLowerCase().endsWith(".srt")) {
    text = srtToVtt(text);
  }
  if (state.subtitleObjectUrl) {
    URL.revokeObjectURL(state.subtitleObjectUrl);
  }
  const blob = new Blob([text], { type: "text/vtt" });
  state.subtitleObjectUrl = URL.createObjectURL(blob);

  // Remove old tracks
  const existingTracks = els.moviePlayer.querySelectorAll("track");
  existingTracks.forEach((t) => t.remove());

  const track = document.createElement("track");
  track.kind = "subtitles";
  track.label = file.name;
  track.srclang = "en";
  track.src = state.subtitleObjectUrl;
  track.default = true;
  els.moviePlayer.appendChild(track);
  if (els.moviePlayer.textTracks[0]) {
    els.moviePlayer.textTracks[0].mode = "showing";
  }
  showToast(`Subtitle loaded: ${file.name}`);
}

// Video Player Event Listeners
els.moviePlayer.addEventListener("play", () => {
  if (state.suppressSyncDepth > 0 || state.mode === "stream") return;
  if (!canControlPlayback()) {
    showToast("Only Host can control playback right now");
    runSuppressed(() => els.moviePlayer.pause());
    return;
  }
  sendWs({
    type: "playback-event",
    action: "play",
    currentTime: els.moviePlayer.currentTime,
    isPlaying: true,
    playbackRate: els.moviePlayer.playbackRate,
  });
});

els.moviePlayer.addEventListener("pause", () => {
  if (state.suppressSyncDepth > 0 || state.mode === "stream") return;
  if (!canControlPlayback()) {
    if (state.latestPlayback?.isPlaying) {
      runSuppressed(() => els.moviePlayer.play().catch(() => {}));
    }
    return;
  }
  sendWs({
    type: "playback-event",
    action: "pause",
    currentTime: els.moviePlayer.currentTime,
    isPlaying: false,
    playbackRate: els.moviePlayer.playbackRate,
  });
});

els.moviePlayer.addEventListener("seeked", () => {
  if (state.suppressSyncDepth > 0 || state.mode === "stream") return;
  if (!canControlPlayback()) return;
  sendWs({
    type: "playback-event",
    action: "seek",
    currentTime: els.moviePlayer.currentTime,
    isPlaying: !els.moviePlayer.paused,
    playbackRate: els.moviePlayer.playbackRate,
  });
});

els.moviePlayer.addEventListener("volumechange", () => {
  if (!state.programmaticVolumeChange && !state.isDucked) {
    state.userPreferredVolume = els.moviePlayer.volume;
  }
});

// ---------------- WebRTC Voice Mesh (Glare-Free via ReplaceTrack) ----------------

function syncVoiceMeshWithPeers() {
  if (state.livekitEnabled && window.LivekitClient) return;
  for (const peerId of state.peers.keys()) {
    if (peerId !== state.selfPeerId) {
      ensureVoiceConnection(peerId);
    }
  }
}

function ensureVoiceConnection(remotePeerId, forceNoOffer = false) {
  if (state.livekitEnabled && window.LivekitClient && isLivekitActive()) {
    return null;
  }
  if (state.voicePeers.has(remotePeerId)) {
    return state.voicePeers.get(remotePeerId);
  }

  const pc = new RTCPeerConnection({ iceServers: state.iceServers });
  const audioEl = document.createElement("audio");
  audioEl.autoplay = true;
  audioEl.playsInline = true;
  audioEl.muted = state.deafened;
  els.remoteAudioPool.appendChild(audioEl);

  const isInitiator = !forceNoOffer && state.selfPeerId < remotePeerId;
  let transceiver = null;

  if (isInitiator) {
    // Only the initiator creates the audio transceiver upfront; Answerer binds to the negotiated transceiver!
    transceiver = pc.addTransceiver("audio", { direction: "sendrecv" });
    if (state.micEnabled && state.localMicStream) {
      const track = state.localMicStream.getAudioTracks()[0];
      if (track) transceiver.sender.replaceTrack(track).catch(() => {});
    }
  }

  const entry = {
    pc,
    transceiver,
    audioEl,
    stream: null,
    analyser: null,
    speaking: false,
    pendingCandidates: [],
  };
  state.voicePeers.set(remotePeerId, entry);

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      sendWs({
        type: "rtc-signal",
        targetPeerId: remotePeerId,
        channel: "voice",
        signalType: "ice-candidate",
        data: event.candidate,
      });
    }
  };

  pc.ontrack = (event) => {
    const remoteStream = event.streams[0] || new MediaStream([event.track]);
    entry.stream = remoteStream;
    audioEl.srcObject = remoteStream;
    audioEl.play().catch(() => {
      // Mobile Safari/Chrome might need user gesture if they haven't tapped yet
      els.autoplayOverlay.classList.remove("hidden");
    });
    entry.analyser = createAnalyserForStream(remoteStream);
  };

  pc.onconnectionstatechange = () => {
    if (pc.connectionState === "failed") {
      pc.restartIce();
    }
  };

  if (isInitiator) {
    (async () => {
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        sendWs({
          type: "rtc-signal",
          targetPeerId: remotePeerId,
          channel: "voice",
          signalType: "offer",
          data: pc.localDescription,
        });
      } catch {
        // Ignore transient close
      }
    })();
  }

  return entry;
}

async function handleVoiceSignal(fromPeerId, signalType, data) {
  const entry = ensureVoiceConnection(fromPeerId, signalType === "offer");
  if (!entry) return;
  const pc = entry.pc;

  try {
    if (signalType === "offer") {
      await pc.setRemoteDescription(new RTCSessionDescription(data));

      // Bind entry.transceiver to the exact negotiated m=audio transceiver
      const negotiated =
        pc.getTransceivers().find((t) => t.receiver?.track?.kind === "audio") ||
        pc.getTransceivers()[0];
      if (negotiated) {
        entry.transceiver = negotiated;
        try {
          negotiated.direction = "sendrecv";
        } catch {
          // ignore if read-only
        }
        if (state.micEnabled && state.localMicStream) {
          const track = state.localMicStream.getAudioTracks()[0];
          if (track) await negotiated.sender.replaceTrack(track).catch(() => {});
        }
      }

      for (const c of entry.pendingCandidates) {
        await pc.addIceCandidate(new RTCIceCandidate(c));
      }
      entry.pendingCandidates = [];
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      sendWs({
        type: "rtc-signal",
        targetPeerId: fromPeerId,
        channel: "voice",
        signalType: "answer",
        data: pc.localDescription,
      });
    } else if (signalType === "answer") {
      await pc.setRemoteDescription(new RTCSessionDescription(data));
      for (const c of entry.pendingCandidates) {
        await pc.addIceCandidate(new RTCIceCandidate(c));
      }
      entry.pendingCandidates = [];
    } else if (signalType === "ice-candidate" && data) {
      if (pc.remoteDescription) {
        await pc.addIceCandidate(new RTCIceCandidate(data));
      } else {
        entry.pendingCandidates.push(data);
      }
    }
  } catch {
    // Ignore stale signaling race
  }
}

function closeVoiceConnection(peerId) {
  const entry = state.voicePeers.get(peerId);
  if (!entry) return;
  try {
    entry.pc.close();
  } catch {
    // ignore
  }
  entry.audioEl.srcObject = null;
  entry.audioEl.remove();
  state.voicePeers.delete(peerId);
  state.wsVoicePlayQueues.delete(peerId);
  state.wsVoiceSpeakingUntil.delete(peerId);
}

// ---------------- WebSocket Voice Fallback (100% Firewall/CGNAT Proof) ----------------

function hasUnconnectedVoicePeers() {
  for (const [peerId, entry] of state.voicePeers.entries()) {
    if (peerId !== state.selfPeerId && entry.pc.connectionState !== "connected") {
      return true;
    }
  }
  return false;
}

function downsampleToInt16Base64(float32Input, inSampleRate, outSampleRate = 16000) {
  const ratio = inSampleRate / outSampleRate;
  const outLen = Math.max(1, Math.floor(float32Input.length / ratio));
  const int16 = new Int16Array(outLen);
  let energy = 0;
  for (let i = 0; i < outLen; i++) {
    const sample = float32Input[Math.min(float32Input.length - 1, Math.floor(i * ratio))];
    const clamped = Math.max(-1, Math.min(1, sample));
    energy += clamped * clamped;
    int16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  const rms = Math.sqrt(energy / outLen);
  if (rms < 0.004) return null; // Simple silence gate saves bandwidth

  const bytes = new Uint8Array(int16.buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function startWsVoiceFallbackCapture() {
  stopWsVoiceFallbackCapture();
  if (!state.localMicStream) return;
  ensureAudioContext();
  if (!state.audioCtx) return;

  try {
    const source = state.audioCtx.createMediaStreamSource(state.localMicStream);
    const processor = state.audioCtx.createScriptProcessor(4096, 1, 1);
    const silentGain = state.audioCtx.createGain();
    silentGain.gain.value = 0;

    processor.onaudioprocess = (event) => {
      if (!state.micEnabled || !hasUnconnectedVoicePeers()) return;
      const input = event.inputBuffer.getChannelData(0);
      const b64 = downsampleToInt16Base64(input, state.audioCtx.sampleRate, 16000);
      if (b64) {
        sendWs({ type: "voice-pcm", sampleRate: 16000, pcm: b64 });
      }
    };

    source.connect(processor);
    processor.connect(silentGain);
    silentGain.connect(state.audioCtx.destination);
    state.wsVoiceSource = source;
    state.wsVoiceProcessor = processor;
  } catch {
    // Ignore if AudioContext unavailable
  }
}

function stopWsVoiceFallbackCapture() {
  if (state.wsVoiceProcessor) {
    try {
      state.wsVoiceProcessor.disconnect();
    } catch {
      // ignore
    }
    state.wsVoiceProcessor = null;
  }
  if (state.wsVoiceSource) {
    try {
      state.wsVoiceSource.disconnect();
    } catch {
      // ignore
    }
    state.wsVoiceSource = null;
  }
}

function handleIncomingWsVoicePcm(msg) {
  if (state.deafened || !msg.pcm || !msg.fromPeerId) return;
  const rtcEntry = state.voicePeers.get(msg.fromPeerId);
  if (rtcEntry && rtcEntry.pc.connectionState === "connected") return;

  ensureAudioContext();
  if (!state.audioCtx || state.audioCtx.state !== "running") {
    els.autoplayOverlay.classList.remove("hidden");
    return;
  }

  try {
    const binary = atob(msg.pcm);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const int16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 32768;
    }

    const sampleRate = msg.sampleRate || 16000;
    const audioBuffer = state.audioCtx.createBuffer(1, float32.length, sampleRate);
    audioBuffer.copyToChannel(float32, 0);

    const src = state.audioCtx.createBufferSource();
    src.buffer = audioBuffer;
    src.connect(state.audioCtx.destination);

    const now = state.audioCtx.currentTime;
    let nextTime = state.wsVoicePlayQueues.get(msg.fromPeerId) || 0;
    if (nextTime < now || nextTime > now + 0.6) {
      nextTime = now + 0.06;
    }
    src.start(nextTime);
    state.wsVoicePlayQueues.set(msg.fromPeerId, nextTime + audioBuffer.duration);
    state.wsVoiceSpeakingUntil.set(msg.fromPeerId, Date.now() + 350);
  } catch {
    // Ignore malformed packet
  }
}

async function toggleMic() {
  ensureAudioContext();
  if (isLivekitActive()) {
    const nextEnabled = !state.micEnabled;
    try {
      await state.livekitRoom.localParticipant.setMicrophoneEnabled(nextEnabled);
      state.micEnabled = nextEnabled;
      els.micToggleBtn.classList.toggle("muted", !nextEnabled);
      if (!nextEnabled) els.micToggleBtn.classList.remove("speaking");
      els.micBtnLabel.textContent = nextEnabled ? "Mic On" : "Mic Off";
      sendWs({ type: "mic-state", enabled: nextEnabled });
      renderVoiceStrip();
    } catch {
      showToast("Mic permission denied or unavailable");
    }
    return;
  }

  if (!state.micEnabled) {
    try {
      if (!state.localMicStream) {
        state.localMicStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
          video: false,
        });
        state.localMicAnalyser = createAnalyserForStream(state.localMicStream);
      }
      if (state.audioCtx && state.audioCtx.state === "suspended") {
        await state.audioCtx.resume().catch(() => {});
      }
      const track = state.localMicStream.getAudioTracks()[0];
      track.enabled = true;
      for (const entry of state.voicePeers.values()) {
        if (entry.transceiver) {
          await entry.transceiver.sender.replaceTrack(track).catch(() => {});
        }
      }
      state.micEnabled = true;
      startWsVoiceFallbackCapture();
      els.micToggleBtn.classList.remove("muted");
      els.micBtnLabel.textContent = "Mic On";
      sendWs({ type: "mic-state", enabled: true });
    } catch {
      showToast("Mic permission denied or unavailable");
    }
  } else {
    state.micEnabled = false;
    stopWsVoiceFallbackCapture();
    if (state.localMicStream) {
      state.localMicStream.getAudioTracks().forEach((t) => (t.enabled = false));
    }
    for (const entry of state.voicePeers.values()) {
      if (entry.transceiver) {
        await entry.transceiver.sender.replaceTrack(null).catch(() => {});
      }
    }
    els.micToggleBtn.classList.add("muted");
    els.micToggleBtn.classList.remove("speaking");
    els.micBtnLabel.textContent = "Mic Off";
    sendWs({ type: "mic-state", enabled: false });
  }
  renderVoiceStrip();
}

function toggleDeafen() {
  state.deafened = !state.deafened;
  for (const entry of state.voicePeers.values()) {
    entry.audioEl.muted = state.deafened;
  }
  for (const entry of state.lkRemoteAudioEls.values()) {
    entry.audioEl.muted = state.deafened;
  }
  els.deafenBtn.textContent = state.deafened ? "Audio Muted" : "Audio On";
  showToast(state.deafened ? "Incoming friend audio muted" : "Incoming friend audio enabled");
}

// ---------------- WebRTC Live P2P Movie Stream (Hybrid Mode 2) ----------------

async function startLiveStreamFromFile(file) {
  if (!file || !isHost()) return;
  clearVideoError();
  resetVideoElement();

  const video = els.moviePlayer;
  const captureFn = video.captureStream || video.mozCaptureStream;
  if (typeof captureFn !== "function") {
    showVideoError("This browser doesn't support file streaming. Use PC/Android Chrome or Local Sync!");
    return;
  }

  const url = URL.createObjectURL(file);
  state.localObjectUrl = url;
  video.muted = false;
  attachVideoErrorHandler(file.name, { onRecoveredStream: true });
  video.src = url;
  state.hasLoadedSource = true;
  els.videoSetupOverlay.classList.add("hidden");

  video.oncanplay = async () => {
    video.oncanplay = null;
    try {
      await video.play();
      // Wait until the browser decodes full native videoWidth x videoHeight frames before captureStream
      for (let i = 0; i < 15; i += 1) {
        if (video.videoWidth > 0 && video.readyState >= 2) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      const captured = captureFn.call(video, 30);
      if (!captured || captured.getVideoTracks().length === 0) {
        showVideoError("No playable video track captured. Try .mp4 (H.264) or 'Share Screen / Tab'.");
        return;
      }
      const resLabel = video.videoWidth > 0 ? ` (${video.videoWidth}x${video.videoHeight})` : "";
      activateHostStream(captured, "file", `Streaming${resLabel}: ${file.name}`);
    } catch {
      showVideoError("Could not start playback for streaming. Tap play or check the video format.");
    }
  };
}

async function startLiveStreamFromScreen() {
  if (!isHost()) return;
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getDisplayMedia !== "function") {
    showToast("Screen share isn't supported on this mobile browser. Use 'Stream Local Movie File' or Local Sync!");
    return;
  }

  try {
    const displayStream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: { ideal: 30, max: 60 } },
      audio: true,
    });
    resetVideoElement();
    const video = els.moviePlayer;
    video.muted = true; // Prevent host hearing echo of their own shared tab
    video.srcObject = displayStream;
    await video.play().catch(() => {});
    state.hasLoadedSource = true;
    els.videoSetupOverlay.classList.add("hidden");

    const videoTrack = displayStream.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.onended = () => stopLiveStream();
    }

    activateHostStream(displayStream, "screen", "Live Screen/Tab Share active");
  } catch {
    showToast("Screen share cancelled");
  }
}

function activateHostStream(mediaStream, kind, bannerMsg) {
  cleanupAllStreamConnections();
  state.localStream = mediaStream;
  state.localStreamKind = kind;
  state.streamActive = true;
  state.mode = "stream";

  for (const track of mediaStream.getVideoTracks()) {
    if ("contentHint" in track) {
      track.contentHint = "motion";
    }
  }

  sendWs({ type: "mode-change", mode: "stream", streamActive: true });
  updateUiForRoomState();
  updateSyncBanner(bannerMsg);

  if (isLivekitActive()) {
    publishHostStreamToLivekit(mediaStream);
    return;
  }

  for (const peerId of state.peers.keys()) {
    if (peerId !== state.selfPeerId) {
      sendLiveStreamToPeer(peerId);
    }
  }
}

function stopLiveStream() {
  unpublishHostStreamFromLivekit();
  if (state.localStream) {
    state.localStream.getTracks().forEach((t) => t.stop());
    state.localStream = null;
  }
  state.localStreamKind = "";
  state.streamActive = false;
  cleanupAllStreamConnections();
  resetVideoElement();
  if (isHost()) {
    sendWs({ type: "stream-status", streamActive: false });
  }
  updateUiForRoomState();
  showToast("Live stream stopped");
}

async function applyVideoSenderQuality(sender) {
  const maxBitrate = parseInt(els.streamQualitySelect.value || "3500000", 10);
  try {
    const params = sender.getParameters();
    if (!params.encodings || params.encodings.length === 0) {
      params.encodings = [{}];
    }
    params.encodings[0].maxBitrate = maxBitrate;
    // Keep crisp resolution instead of downscaling to blurry video during brief dips
    params.degradationPreference = maxBitrate >= 2000000 ? "maintain-resolution" : "balanced";
    await sender.setParameters(params);
  } catch {
    // Some browsers restrict setParameters fields; ignore gracefully
  }
}

function preferMobileFriendlyVideoCodecs(pc) {
  if (typeof RTCRtpReceiver === "undefined" || !RTCRtpReceiver.getCapabilities) return;
  try {
    const caps = RTCRtpReceiver.getCapabilities("video");
    if (!caps || !caps.codecs) return;
    const h264 = caps.codecs.filter((c) => c.mimeType.toLowerCase() === "video/h264");
    const vp8 = caps.codecs.filter((c) => c.mimeType.toLowerCase() === "video/vp8");
    const rest = caps.codecs.filter((c) => {
      const m = c.mimeType.toLowerCase();
      return m !== "video/h264" && m !== "video/vp8";
    });
    const ordered = [...h264, ...vp8, ...rest];
    for (const t of pc.getTransceivers()) {
      if (t.sender && t.sender.track && t.sender.track.kind === "video" && typeof t.setCodecPreferences === "function") {
        t.setCodecPreferences(ordered);
      }
    }
  } catch {
    // Ignore if browser restricts codec reordering
  }
}

function attachStreamConnectionDiagnostics(pc, remotePeerId, isSender) {
  const startedAt = Date.now();

  pc.onconnectionstatechange = () => {
    const st = pc.connectionState;
    if (st === "failed") {
      if (!isSender) {
        updateSyncBanner("P2P stream failed — retrying ICE (try Direct HD Stream or TURN)");
      }
      try {
        pc.restartIce();
      } catch {
        // ignore
      }
    } else if (st === "connected" && !isSender) {
      updateSyncBanner("Stream connected — buffering video frames...");
    }
  };

  if (isSender) return;

  pc._statsTimer = setInterval(async () => {
    if (pc.connectionState === "closed") {
      clearInterval(pc._statsTimer);
      return;
    }
    try {
      const stats = await pc.getStats();
      let framesDecoded = 0;
      let width = 0;
      let height = 0;
      let fps = 0;
      let bytesReceived = 0;
      stats.forEach((report) => {
        if (report.type === "inbound-rtp" && report.kind === "video") {
          framesDecoded = report.framesDecoded || 0;
          width = report.frameWidth || 0;
          height = report.frameHeight || 0;
          fps = Math.round(report.framesPerSecond || 0);
          bytesReceived = report.bytesReceived || 0;
        }
      });

      if (framesDecoded > 0 && width > 0) {
        updateSyncBanner(`Live Stream: ${width}x${height}${fps ? ` @ ${fps}fps` : ""}`);
      } else if (Date.now() - startedAt > 7000) {
        const iceState = pc.iceConnectionState;
        if (iceState === "failed" || iceState === "disconnected" || bytesReceived === 0) {
          updateSyncBanner("P2P video blocked by network — switch to Direct HD Stream or Local Sync");
        } else {
          updateSyncBanner("Waiting for video keyframe — click Sync if delayed");
        }
      }
    } catch {
      // ignore stats errors
    }
  }, 2000);
}

async function sendLiveStreamToPeer(remotePeerId, force = false) {
  if (!state.localStream || !isHost()) return;
  const existing = state.streamPeers.get(remotePeerId);
  if (
    !force &&
    existing &&
    existing.connectionState !== "failed" &&
    existing.connectionState !== "closed" &&
    Date.now() - (existing._createdAt || 0) < 2500
  ) {
    return;
  }
  closeStreamConnection(remotePeerId);

  const pc = new RTCPeerConnection({ iceServers: state.iceServers });
  pc._createdAt = Date.now();
  pc._pendingCandidates = [];
  state.streamPeers.set(remotePeerId, pc);

  for (const track of state.localStream.getTracks()) {
    const sender = pc.addTrack(track, state.localStream);
    if (track.kind === "video") {
      await applyVideoSenderQuality(sender);
    }
  }
  preferMobileFriendlyVideoCodecs(pc);
  attachStreamConnectionDiagnostics(pc, remotePeerId, true);

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      sendWs({
        type: "rtc-signal",
        targetPeerId: remotePeerId,
        channel: "stream",
        signalType: "ice-candidate",
        data: event.candidate,
      });
    }
  };

  try {
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    sendWs({
      type: "rtc-signal",
      targetPeerId: remotePeerId,
      channel: "stream",
      signalType: "offer",
      data: pc.localDescription,
    });
  } catch {
    // Ignore transient failure
  }
}

function requestLiveStreamFromHost(force = false) {
  if (!state.hostId || isHost()) return;
  sendWs({
    type: "rtc-signal",
    targetPeerId: state.hostId,
    channel: "stream",
    signalType: "request-stream",
    data: { force },
  });
}

async function handleStreamSignal(fromPeerId, signalType, data) {
  if (signalType === "request-stream") {
    if (isHost() && state.streamActive && state.localStream) {
      await sendLiveStreamToPeer(fromPeerId, Boolean(data && data.force));
    }
    return;
  }

  if (signalType === "set-quality") {
    if (!isHost()) return;
    const pc = state.streamPeers.get(fromPeerId);
    if (!pc || !data) return;
    for (const sender of pc.getSenders()) {
      if (sender.track && sender.track.kind === "video") {
        try {
          const params = sender.getParameters();
          if (!params.encodings || params.encodings.length === 0) {
            params.encodings = [{}];
          }
          if (data.maxBitrate) params.encodings[0].maxBitrate = Number(data.maxBitrate);
          if (data.scaleResolutionDownBy) {
            params.encodings[0].scaleResolutionDownBy = Number(data.scaleResolutionDownBy);
          }
          params.degradationPreference = "balanced";
          await sender.setParameters(params);
        } catch {
          // Ignore if browser rejects parameter update
        }
      }
    }
    return;
  }

  if (signalType === "offer") {
    closeStreamConnection(fromPeerId);
    const pc = new RTCPeerConnection({ iceServers: state.iceServers });
    pc._pendingCandidates = [];
    pc._remoteStream = new MediaStream();
    state.streamPeers.set(fromPeerId, pc);
    attachStreamConnectionDiagnostics(pc, fromPeerId, false);

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        sendWs({
          type: "rtc-signal",
          targetPeerId: fromPeerId,
          channel: "stream",
          signalType: "ice-candidate",
          data: event.candidate,
        });
      }
    };

    pc.ontrack = async (event) => {
      const track = event.track;
      if (track && !pc._remoteStream.getTracks().some((t) => t.id === track.id)) {
        pc._remoteStream.addTrack(track);
      }
      const video = els.moviePlayer;
      if (video.srcObject !== pc._remoteStream) {
        runSuppressed(() => {
          video.removeAttribute("src");
          video.srcObject = pc._remoteStream;
          video.muted = false;
        });
        state.hasLoadedSource = true;
        els.videoSetupOverlay.classList.add("hidden");
        updateSyncBanner("Connecting to live stream...");
      }

      if (video.paused) {
        try {
          await video.play();
        } catch (err) {
          if (err && err.name === "NotAllowedError") {
            // iOS Safari blocks unmuted autoplay: play muted so video picture appears immediately!
            runSuppressed(() => {
              video.muted = true;
            });
            video.play().catch(() => {});
            els.unlockPlaybackBtn.textContent = "Tap to Unmute Audio";
            els.autoplayOverlay.classList.remove("hidden");
          }
        }
      }
    };

    await pc.setRemoteDescription(new RTCSessionDescription(data));
    for (const c of pc._pendingCandidates) {
      await pc.addIceCandidate(new RTCIceCandidate(c));
    }
    pc._pendingCandidates = [];

    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    sendWs({
      type: "rtc-signal",
      targetPeerId: fromPeerId,
      channel: "stream",
      signalType: "answer",
      data: pc.localDescription,
    });
    // Apply viewer's chosen quality preset right after connecting
    setTimeout(() => applyViewerQualitySelection(true), 500);
    return;
  }

  const pc = state.streamPeers.get(fromPeerId);
  if (!pc) return;

  if (signalType === "answer") {
    await pc.setRemoteDescription(new RTCSessionDescription(data));
    if (Array.isArray(pc._pendingCandidates)) {
      for (const c of pc._pendingCandidates) {
        await pc.addIceCandidate(new RTCIceCandidate(c));
      }
      pc._pendingCandidates = [];
    }
  } else if (signalType === "ice-candidate" && data) {
    if (pc.remoteDescription) {
      await pc.addIceCandidate(new RTCIceCandidate(data));
    } else if (pc._pendingCandidates) {
      pc._pendingCandidates.push(data);
    }
  }
}

function closeStreamConnection(peerId) {
  const pc = state.streamPeers.get(peerId);
  if (!pc) return;
  if (pc._statsTimer) {
    clearInterval(pc._statsTimer);
    pc._statsTimer = null;
  }
  try {
    pc.close();
  } catch {
    // ignore
  }
  state.streamPeers.delete(peerId);
}

function cleanupAllStreamConnections() {
  for (const peerId of Array.from(state.streamPeers.keys())) {
    closeStreamConnection(peerId);
  }
}

// ---------------- Chat & Floating Reactions ----------------

function appendSystemChat(text) {
  const div = document.createElement("div");
  div.className = "chat-msg system";
  div.textContent = text;
  els.chatMessages.appendChild(div);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
}

function appendUserChat(msg) {
  const isSelf = msg.peerId === state.selfPeerId;
  const div = document.createElement("div");
  div.className = `chat-msg ${isSelf ? "self" : ""}`;

  const meta = document.createElement("div");
  meta.className = "chat-meta";

  const author = document.createElement("span");
  author.className = "chat-author";
  author.textContent = msg.isHost ? `${msg.name} (Host)` : msg.name;

  const timeSpan = document.createElement("span");
  timeSpan.className = "chat-time";
  const dt = new Date(msg.timestamp || Date.now());
  timeSpan.textContent = dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  meta.appendChild(author);
  meta.appendChild(timeSpan);

  const body = document.createElement("div");
  body.textContent = msg.text;

  div.appendChild(meta);
  div.appendChild(body);
  els.chatMessages.appendChild(div);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;

  if (state.activeTab !== "chat" && !isSelf) {
    state.unreadMessages++;
    els.unreadBadge.textContent = String(state.unreadMessages);
    els.unreadBadge.classList.remove("hidden");
  }
}

function updateFriendsUnreadBadge() {
  let total = 0;
  for (const count of state.dmUnreadCounts.values()) {
    total += count;
  }
  if (total > 0) {
    els.friendsUnreadBadge.textContent = String(total);
    els.friendsUnreadBadge.classList.remove("hidden");
  } else {
    els.friendsUnreadBadge.classList.add("hidden");
  }
}

function openDmThread(peerId) {
  const peer = state.peers.get(peerId);
  if (!peer) return;
  state.activeDmPeerId = peerId;
  state.dmUnreadCounts.set(peerId, 0);
  updateFriendsUnreadBadge();
  renderFriendsList();

  els.dmPeerAvatar.style.background = getAvatarColor(peer.name);
  els.dmPeerAvatar.textContent = getInitials(peer.name);
  els.dmPeerName.textContent = peer.name;

  els.friendsListView.classList.add("hidden");
  els.dmThreadView.classList.remove("hidden");
  switchSidebarTab("friends");
  renderDmMessages(peerId);
  els.dmInput.focus();
}

function closeDmThread() {
  state.activeDmPeerId = null;
  els.dmThreadView.classList.add("hidden");
  els.friendsListView.classList.remove("hidden");
  renderFriendsList();
}

function renderDmMessages(peerId) {
  els.dmMessages.innerHTML = "";
  const list = state.dmThreads.get(peerId) || [];
  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-msg system";
    empty.textContent = "Messages here are private between the two of you.";
    els.dmMessages.appendChild(empty);
    return;
  }

  for (const msg of list) {
    const isSelf = msg.fromPeerId === state.selfPeerId;
    const div = document.createElement("div");
    div.className = `chat-msg ${isSelf ? "self" : ""}`;

    const meta = document.createElement("div");
    meta.className = "chat-meta";

    const author = document.createElement("span");
    author.className = "chat-author";
    author.textContent = isSelf ? "You" : msg.fromName;

    const timeSpan = document.createElement("span");
    timeSpan.className = "chat-time";
    const dt = new Date(msg.timestamp || Date.now());
    timeSpan.textContent = dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    meta.appendChild(author);
    meta.appendChild(timeSpan);

    const body = document.createElement("div");
    body.textContent = msg.text;

    div.appendChild(meta);
    div.appendChild(body);
    els.dmMessages.appendChild(div);
  }
  els.dmMessages.scrollTop = els.dmMessages.scrollHeight;
}

function handleIncomingDm(msg) {
  const isSelf = msg.fromPeerId === state.selfPeerId;
  const otherPeerId = isSelf ? msg.targetPeerId : msg.fromPeerId;
  if (!otherPeerId) return;

  if (!state.dmThreads.has(otherPeerId)) {
    state.dmThreads.set(otherPeerId, []);
  }
  state.dmThreads.get(otherPeerId).push(msg);

  const viewingThisThread =
    state.activeTab === "friends" && state.activeDmPeerId === otherPeerId;

  if (viewingThisThread) {
    renderDmMessages(otherPeerId);
  } else if (!isSelf) {
    state.dmUnreadCounts.set(otherPeerId, (state.dmUnreadCounts.get(otherPeerId) || 0) + 1);
    updateFriendsUnreadBadge();
    renderFriendsList();
    showToast(`Private message from ${msg.fromName}`);
  }
}

function spawnFloatingReaction(emoji) {
  const span = document.createElement("span");
  span.className = "floating-emoji";
  span.textContent = emoji;
  const leftPct = 12 + Math.random() * 76;
  span.style.left = `${leftPct}%`;
  els.reactionsLayer.appendChild(span);
  setTimeout(() => span.remove(), 2250);
}

// ---------------- Leave Room Cleanup ----------------

function leaveRoom() {
  state.intentionalLeave = true;
  clearTimeout(state.reconnectTimer);
  stopPingHeartbeat();
  stopHostHeartbeat();
  stopSpeakingMonitor();
  stopWsVoiceFallbackCapture();
  restoreMovieVolume();

  if (state.localMicStream) {
    state.localMicStream.getTracks().forEach((t) => t.stop());
    state.localMicStream = null;
  }
  state.micEnabled = false;
  els.micToggleBtn.classList.add("muted");
  els.micBtnLabel.textContent = "Mic Off";

  if (state.localStream) {
    state.localStream.getTracks().forEach((t) => t.stop());
    state.localStream = null;
  }
  state.streamActive = false;

  for (const peerId of Array.from(state.voicePeers.keys())) {
    closeVoiceConnection(peerId);
  }
  cleanupAllStreamConnections();
  disconnectLivekitSfu();
  resetVideoElement();

  if (state.ws) {
    try {
      sendWs({ type: "leave" });
      state.ws.close();
    } catch {
      // ignore
    }
    state.ws = null;
  }

  els.chatMessages.innerHTML = "";
  els.dmMessages.innerHTML = "";
  state.dmThreads.clear();
  state.dmUnreadCounts.clear();
  state.activeDmPeerId = null;
  updateFriendsUnreadBadge();
  closeDmThread();
  els.roomView.classList.add("hidden");
  els.lobbyView.classList.remove("hidden");
  window.history.pushState({}, "", "/");
}

// ---------------- Event Bindings ----------------

els.randomRoomBtn.addEventListener("click", () => {
  const code = generateRoomCode();
  els.roomIdInput.value = code;
  checkRoomPreview(code);
});

els.roomIdInput.addEventListener("input", () => {
  clearTimeout(state.lastRoomCheckTimer);
  state.lastRoomCheckTimer = setTimeout(() => {
    checkRoomPreview(els.roomIdInput.value);
  }, 350);
});

els.joinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = els.displayNameInput.value.trim();
  const roomId = els.roomIdInput.value.trim();
  if (!name || !/^[a-zA-Z0-9_-]{2,40}$/.test(roomId)) {
    showToast("Enter a valid name and room code!");
    return;
  }
  enterRoom(roomId, name);
});

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(text);
  }
}

els.copyInviteBtn.addEventListener("click", async () => {
  const host = window.location.hostname;
  const isLocalOnly = host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0";
  const currentUrl = `${window.location.origin}/room/${state.roomId}`;

  if (!isLocalOnly) {
    await copyText(currentUrl, "Invite link copied to clipboard");
    return;
  }

  // On localhost: check if launcher already opened a live public tunnel URL!
  let lanUrl = "";
  let publicUrl = "";
  try {
    const res = await fetch(`${getBackendHttpBase()}/api/server-info`);
    if (res.ok) {
      const info = await res.json();
      lanUrl = info.lanUrl ? `${info.lanUrl}/room/${state.roomId}` : "";
      publicUrl = info.publicUrl ? `${info.publicUrl}/room/${state.roomId}` : "";
    }
  } catch {
    // Ignore info fetch failure
  }

  if (publicUrl) {
    await copyText(publicUrl, "Public invite link copied to clipboard");
    return;
  }

  els.localhostWarningBox.classList.remove("hidden");
  els.lanShareSection.classList.toggle("hidden", !lanUrl);
  if (lanUrl) els.lanShareInput.value = lanUrl;
  els.publicShareInput.value = "Launch CineSync.bat for automatic public link";

  els.inviteDialog.showModal();
});

els.closeInviteBtn.addEventListener("click", () => els.inviteDialog.close());
els.inviteDialog.addEventListener("click", (e) => {
  if (e.target === els.inviteDialog) els.inviteDialog.close();
});
els.copyLanLinkBtn.addEventListener("click", () => {
  copyText(els.lanShareInput.value, "Local Wi-Fi link copied");
});
els.copyPublicLinkBtn.addEventListener("click", () => {
  const val = els.publicShareInput.value;
  if (val.startsWith("http")) {
    copyText(val, "Public HTTPS link copied");
  } else {
    showToast("Launch CineSync.bat to generate a public HTTPS link");
  }
});

els.leaveRoomBtn.addEventListener("click", leaveRoom);

for (const btn of els.modeBtns) {
  btn.addEventListener("click", () => {
    if (!isHost()) return;
    const nextMode = btn.dataset.mode;
    if (nextMode === state.mode) return;
    if (state.mode === "stream" && state.streamActive) {
      stopLiveStream();
    }
    state.mode = nextMode;
    sendWs({ type: "mode-change", mode: nextMode, streamActive: false });
    updateUiForRoomState();
  });
}

els.chooseLocalVideoBtn.addEventListener("click", () => {
  els.localVideoInput.click();
});

els.chooseSubtitleBtn.addEventListener("click", () => {
  els.subtitleInput.click();
});

els.chooseStreamFileBtn.addEventListener("click", () => {
  els.streamFileInput.click();
});

els.localVideoInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (file) loadLocalVideoFile(file);
});

els.subtitleInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (file) attachSubtitleFile(file);
});

els.streamFileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (file) startLiveStreamFromFile(file);
});

// Drag & Drop movie or subtitle directly from folder
function handleDroppedFile(file) {
  if (!file) return;
  const lower = file.name.toLowerCase();
  if (lower.endsWith(".srt") || lower.endsWith(".vtt")) {
    attachSubtitleFile(file);
    return;
  }
  if (state.mode === "stream") {
    if (!isHost()) {
      showToast("Only Host can stream in Live Stream mode");
      return;
    }
    startLiveStreamFromFile(file);
  } else {
    if (state.mode !== "sync" && isHost()) {
      state.mode = "sync";
      sendWs({ type: "mode-change", mode: "sync", streamActive: false });
      updateUiForRoomState();
    }
    loadLocalVideoFile(file);
  }
}

["dragenter", "dragover"].forEach((evt) => {
  els.playerContainer.addEventListener(evt, (e) => {
    e.preventDefault();
    els.dropZoneCard.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((evt) => {
  els.playerContainer.addEventListener(evt, (e) => {
    e.preventDefault();
    els.dropZoneCard.classList.remove("drag-over");
  });
});

els.playerContainer.addEventListener("drop", (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (file) handleDroppedFile(file);
});

async function pickAndStreamDirectHostMedia() {
  if (!isHost() || !state.hostKey) return;
  clearVideoError();
  try {
    showToast("Opening file picker on your PC...");
    const res = await fetch(`${getBackendHttpBase()}/api/rooms/${encodeURIComponent(state.roomId)}/pick-host-media`, {
      method: "POST",
      headers: { "X-Host-Key": state.hostKey },
    });
    if (!res.ok) {
      showVideoError("Could not open Host PC picker. Make sure you opened the link from CineSync.bat.");
      return;
    }
    const data = await res.json();
    if (!data.selected || !data.mediaUrl) return;
    state.mode = "url";
    loadDirectUrlSource(data.mediaUrl, true);
    updateUiForRoomState();
    updateSyncBanner(`Direct HD Stream: ${data.fileName} (${formatBytes(data.fileSize)})`);
    showToast(`Streaming ${data.fileName} to friends!`);
  } catch {
    showVideoError("Failed to start Direct HD Stream from PC.");
  }
}

if (els.directPcStreamBtn) {
  els.directPcStreamBtn.addEventListener("click", pickAndStreamDirectHostMedia);
}

els.shareScreenBtn.addEventListener("click", startLiveStreamFromScreen);
els.stopStreamBtn.addEventListener("click", stopLiveStream);

els.loadUrlBtn.addEventListener("click", () => {
  const url = els.directUrlInput.value.trim();
  if (!url) return;
  loadDirectUrlSource(url, true);
});

els.changeSourceBtn.addEventListener("click", () => {
  els.videoSetupOverlay.classList.toggle("hidden");
});

els.resyncBtn.addEventListener("click", () => {
  if (state.mode === "stream" && !isHost()) {
    requestLiveStreamFromHost(true);
    showToast("Requesting live stream sync...");
    return;
  }
  if (state.latestPlayback) {
    applyRemotePlayback(state.latestPlayback, "seek");
    showToast("Synced with Host!");
  } else {
    showToast("No active playback to sync yet");
  }
});

els.unlockPlaybackBtn.addEventListener("click", () => {
  ensureAudioContext();
  els.autoplayOverlay.classList.add("hidden");
  els.unlockPlaybackBtn.textContent = "Tap to Sync & Enable Audio";
  for (const entry of state.voicePeers.values()) {
    entry.audioEl.play().catch(() => {});
  }
  if (state.hasLoadedSource) {
    runSuppressed(() => {
      els.moviePlayer.muted = false;
    });
    els.moviePlayer.play().catch(() => {});
    if (state.latestPlayback && state.mode !== "stream") {
      applyRemotePlayback(state.latestPlayback, "seek");
    }
  }
});

els.micToggleBtn.addEventListener("click", toggleMic);
els.deafenBtn.addEventListener("click", toggleDeafen);

for (const btn of els.reactionBtns) {
  btn.addEventListener("click", () => {
    sendWs({ type: "reaction", emoji: btn.dataset.emoji });
  });
}

// Sidebar Tabs
function switchSidebarTab(tab) {
  state.activeTab = tab;
  const isChat = tab === "chat";
  els.tabChatBtn.classList.toggle("active", isChat);
  els.tabFriendsBtn.classList.toggle("active", !isChat);
  els.tabChatBtn.setAttribute("aria-selected", String(isChat));
  els.tabFriendsBtn.setAttribute("aria-selected", String(!isChat));
  els.chatPanel.classList.toggle("active", isChat);
  els.friendsPanel.classList.toggle("active", !isChat);
  if (isChat) {
    state.unreadMessages = 0;
    els.unreadBadge.classList.add("hidden");
  }
}

els.tabChatBtn.addEventListener("click", () => switchSidebarTab("chat"));
els.tabFriendsBtn.addEventListener("click", () => switchSidebarTab("friends"));

els.dmBackBtn.addEventListener("click", closeDmThread);

els.chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = els.chatInput.value.trim();
  if (!text) return;
  sendWs({ type: "chat", text });
  els.chatInput.value = "";
});

els.dmForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!state.activeDmPeerId) return;
  const text = els.dmInput.value.trim();
  if (!text) return;
  sendWs({ type: "dm", targetPeerId: state.activeDmPeerId, text });
  els.dmInput.value = "";
});

// Settings Dialog
els.openSettingsBtn.addEventListener("click", () => {
  els.settingsDialog.showModal();
});

els.closeSettingsBtn.addEventListener("click", () => {
  els.settingsDialog.close();
});

els.settingsDialog.addEventListener("click", (e) => {
  if (e.target === els.settingsDialog) {
    els.settingsDialog.close();
  }
});

els.duckingToggle.addEventListener("change", () => {
  state.duckingEnabled = els.duckingToggle.checked;
  localStorage.setItem(STORAGE_KEYS.ducking, String(state.duckingEnabled));
  els.duckingBadge.textContent = state.duckingEnabled ? "Auto-Duck On" : "Auto-Duck Off";
  if (!state.duckingEnabled) restoreMovieVolume();
});

els.reactionsToggle.addEventListener("change", () => {
  state.reactionsEnabled = els.reactionsToggle.checked;
  localStorage.setItem(STORAGE_KEYS.reactions, String(state.reactionsEnabled));
});

els.guestControlToggle.addEventListener("change", () => {
  if (!isHost()) return;
  sendWs({ type: "room-settings", allowGuestControl: els.guestControlToggle.checked });
});

els.saveTurnBtn.addEventListener("click", async () => {
  const payload = {
    url: els.turnUrlInput.value.trim(),
    username: els.turnUserInput.value.trim(),
    credential: els.turnPassInput.value.trim(),
  };
  localStorage.setItem(STORAGE_KEYS.turnConfig, JSON.stringify(payload));
  await fetchIceServers();
  for (const peerId of Array.from(state.voicePeers.keys())) {
    closeVoiceConnection(peerId);
  }
  syncVoiceMeshWithPeers();
  showToast("TURN config saved & voice reconnected!");
});

// ---------------- Lightweight PWA Install & Service Worker ----------------

let deferredInstallPrompt = null;

function setupPwaInstall() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) return;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    els.installAppBtn.classList.remove("hidden");
  });

  // Show helpful iOS Safari Add-to-Home-Screen option
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos) {
    els.installAppBtn.classList.remove("hidden");
  }

  els.installAppBtn.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (choice.outcome === "accepted") {
        els.installAppBtn.classList.add("hidden");
        showToast("CineSync installed!");
      }
      return;
    }
    if (isIos) {
      showToast("iPhone/iPad: Tap Share (↑) -> 'Add to Home Screen'");
    } else {
      showToast("Browser menu -> 'Install CineSync' or 'Add to Home Screen'");
    }
  });
}

// ---------------- Screen Fit, Fullscreen & Viewer Quality Controls ----------------

const QUALITY_PRESETS = {
  high: { maxBitrate: 6000000, scaleResolutionDownBy: 1.0, label: "1080p Ultra Sharp" },
  hd: { maxBitrate: 3500000, scaleResolutionDownBy: 1.0, label: "720p+ Crisp HD" },
  sd: { maxBitrate: 1500000, scaleResolutionDownBy: 1.5, label: "480p Smooth" },
  saver: { maxBitrate: 700000, scaleResolutionDownBy: 2.0, label: "360p Saver" },
};

const FIT_MODES = ["contain", "cover", "fill"];
const FIT_LABELS = {
  contain: "Fit: Original",
  cover: "Fit: Fill",
  fill: "Fit: Stretch",
};

function applyScreenFitMode(mode) {
  const safeMode = FIT_MODES.includes(mode) ? mode : "contain";
  els.moviePlayer.classList.remove("fit-contain", "fit-cover", "fit-fill");
  els.moviePlayer.classList.add(`fit-${safeMode}`);
  if (els.screenFitSelect) els.screenFitSelect.value = safeMode;
  if (els.fsFitCycleBtn) els.fsFitCycleBtn.textContent = FIT_LABELS[safeMode];
  localStorage.setItem("cinesync_screen_fit", safeMode);
}

function cycleScreenFitMode() {
  const current = localStorage.getItem("cinesync_screen_fit") || "contain";
  const next = FIT_MODES[(FIT_MODES.indexOf(current) + 1) % FIT_MODES.length];
  applyScreenFitMode(next);
  showToast(FIT_LABELS[next]);
}

async function enterTheaterFullscreen() {
  const container = els.playerContainer;
  if (document.fullscreenElement || container.classList.contains("pseudo-fullscreen")) {
    exitTheaterFullscreen();
    return;
  }
  const reqFs =
    container.requestFullscreen ||
    container.webkitRequestFullscreen ||
    container.mozRequestFullScreen;
  if (typeof reqFs === "function") {
    try {
      await reqFs.call(container);
      return;
    } catch {
      // Fall back to CSS full-viewport mode (e.g. iOS Safari)
    }
  }
  container.classList.add("pseudo-fullscreen");
}

function exitTheaterFullscreen() {
  els.playerContainer.classList.remove("pseudo-fullscreen");
  const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
  if (document.fullscreenElement && typeof exitFs === "function") {
    exitFs.call(document).catch(() => {});
  }
}

async function applyViewerQualitySelection(silent = false) {
  const key = els.viewerQualitySelect ? els.viewerQualitySelect.value : "hd";
  const preset = QUALITY_PRESETS[key] || QUALITY_PRESETS.hd;

  if (state.mode !== "stream") {
    if (!silent) {
      showToast("In Local Sync / Direct Stream, playback uses original file quality");
    }
    return;
  }

  if (isHost()) {
    // Host updates active stream senders (and syncs host quality dropdown)
    if (els.streamQualitySelect && (key === "high" || key === "hd" || key === "saver")) {
      const targetVal = key === "high" ? "6000000" : key === "hd" ? "3500000" : "1200000";
      els.streamQualitySelect.value = targetVal;
    }
    if (isLivekitActive() && state.lkMoviePublications.length > 0) {
      await applyLivekitSenderParams(preset.maxBitrate, preset.scaleResolutionDownBy);
    }
    for (const pc of state.streamPeers.values()) {
      for (const sender of pc.getSenders()) {
        if (sender.track && sender.track.kind === "video") {
          try {
            const params = sender.getParameters();
            if (!params.encodings || params.encodings.length === 0) params.encodings = [{}];
            params.encodings[0].maxBitrate = preset.maxBitrate;
            params.encodings[0].scaleResolutionDownBy = preset.scaleResolutionDownBy;
            params.degradationPreference = preset.maxBitrate >= 2000000 ? "maintain-resolution" : "balanced";
            await sender.setParameters(params);
          } catch {
            // ignore
          }
        }
      }
    }
    if (!silent) showToast(`Stream quality set to ${preset.label}`);
    return;
  }

  if (!state.hostId || !state.streamActive) {
    if (!silent) showToast(`Quality preference saved: ${preset.label}`);
    return;
  }

  if (isLivekitActive() && state.lkRemoteVideoPubs.size > 0) {
    for (const pub of state.lkRemoteVideoPubs.values()) {
      applyLivekitViewerQualityToPub(pub);
    }
    if (!silent) showToast(`SFU stream quality set to ${preset.label}`);
    return;
  }

  sendWs({
    type: "rtc-signal",
    targetPeerId: state.hostId,
    channel: "stream",
    signalType: "set-quality",
    data: preset,
  });
  if (!silent) showToast(`Requested stream quality: ${preset.label}`);
}

if (els.screenFitSelect) {
  els.screenFitSelect.addEventListener("change", () => {
    applyScreenFitMode(els.screenFitSelect.value);
  });
}
if (els.fsFitCycleBtn) {
  els.fsFitCycleBtn.addEventListener("click", cycleScreenFitMode);
}
if (els.fullscreenBtn) {
  els.fullscreenBtn.addEventListener("click", enterTheaterFullscreen);
}
if (els.fsExitBtn) {
  els.fsExitBtn.addEventListener("click", exitTheaterFullscreen);
}
if (els.viewerQualitySelect) {
  els.viewerQualitySelect.addEventListener("change", () => applyViewerQualitySelection(false));
}
if (els.streamQualitySelect) {
  els.streamQualitySelect.addEventListener("change", async () => {
    const val = parseInt(els.streamQualitySelect.value || "3500000", 10);
    if (isHost() && state.streamActive && isLivekitActive() && state.lkMoviePublications.length > 0) {
      await applyLivekitSenderParams(val, 1.0);
      showToast(`SFU stream bitrate updated to ${(val / 1000000).toFixed(1)} Mbps`);
    }
  });
}

if (els.welcomeStartBtn && els.welcomeDialog) {
  const closeWelcome = () => {
    els.welcomeDialog.close();
    ensureAudioContext();
    els.autoplayOverlay.classList.add("hidden");
    for (const entry of state.voicePeers.values()) {
      entry.audioEl.play().catch(() => {});
    }
    for (const entry of state.lkRemoteAudioEls.values()) {
      entry.audioEl.play().catch(() => {});
    }
    if (state.hasLoadedSource) {
      runSuppressed(() => {
        els.moviePlayer.muted = false;
      });
      els.moviePlayer.play().catch(() => {});
      if (state.latestPlayback && state.mode !== "stream") {
        applyRemotePlayback(state.latestPlayback, "seek");
      }
    }
  };
  els.welcomeStartBtn.addEventListener("click", closeWelcome);
  els.welcomeDialog.addEventListener("click", (e) => {
    if (e.target === els.welcomeDialog) closeWelcome();
  });
}

applyScreenFitMode(localStorage.getItem("cinesync_screen_fit") || "contain");
setupPwaInstall();
loadSavedPreferences();
initQuotaTrackerUi();
showToast("Welcome to CineSync — Powered by Sedhuraman");

// ---------------- Monthly SFU Quota & Remaining Movies Tracker ----------------

const LIVEKIT_MONTHLY_GB_LIMIT = 50;
const LIVEKIT_MONTHLY_MINS_LIMIT = 5000;

function getCurrentMonthKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function loadMonthlySfuUsage() {
  const monthKey = getCurrentMonthKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.sfuUsage);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.monthKey === monthKey) {
        return {
          monthKey,
          bytes: Math.max(0, Number(parsed.bytes) || 0),
          mins: Math.max(0, Number(parsed.mins) || 0),
        };
      }
    }
  } catch {
    // ignore corrupt storage
  }
  const fresh = { monthKey, bytes: 0, mins: 0 };
  saveMonthlySfuUsage(fresh);
  return fresh;
}

function saveMonthlySfuUsage(usage) {
  try {
    localStorage.setItem(STORAGE_KEYS.sfuUsage, JSON.stringify(usage));
  } catch {
    // ignore quota errors
  }
}

function formatDataSize(bytes) {
  const gb = bytes / (1000 * 1000 * 1000);
  if (gb >= 1) return `${gb.toFixed(2)} GB`;
  const mb = bytes / (1000 * 1000);
  return `${mb.toFixed(1)} MB`;
}

function updateQuotaPill() {
  if (!els.quotaPillText) return;
  const usage = loadMonthlySfuUsage();
  const usedGb = usage.bytes / (1000 * 1000 * 1000);
  const leftGb = Math.max(0, LIVEKIT_MONTHLY_GB_LIMIT - usedGb);
  els.quotaPillText.textContent = state.livekitEnabled
    ? `${leftGb.toFixed(1)} GB left`
    : "Quota";
}

function setProgressBar(el, pct) {
  if (!el) return;
  const clamped = Math.max(0, Math.min(100, pct));
  el.style.width = `${clamped.toFixed(1)}%`;
  el.classList.remove("warn", "danger");
  if (clamped >= 92) el.classList.add("danger");
  else if (clamped >= 75) el.classList.add("warn");
}

function renderQuotaModal() {
  const usage = loadMonthlySfuUsage();
  const usedGb = usage.bytes / (1000 * 1000 * 1000);
  const leftGb = Math.max(0, LIVEKIT_MONTHLY_GB_LIMIT - usedGb);
  const usedMins = usage.mins;
  const leftMins = Math.max(0, LIVEKIT_MONTHLY_MINS_LIMIT - usedMins);

  if (els.quotaSessionSummary) {
    els.quotaSessionSummary.textContent = `This Session: ${formatDataSize(state.sessionSfuBytes)} · ${Math.round(state.sessionSfuMins)} mins`;
  }
  if (els.quotaScopeBadge) {
    els.quotaScopeBadge.textContent = isHost() ? "Whole Room (Host)" : "This Device (Viewer)";
  }

  if (els.quotaGbText) els.quotaGbText.textContent = `${usedGb.toFixed(2)} / ${LIVEKIT_MONTHLY_GB_LIMIT.toFixed(2)} GB`;
  if (els.quotaGbLeftText) els.quotaGbLeftText.textContent = `${leftGb.toFixed(2)} GB remaining this month`;
  setProgressBar(els.quotaGbBar, (usedGb / LIVEKIT_MONTHLY_GB_LIMIT) * 100);

  if (els.quotaMinsText) els.quotaMinsText.textContent = `${Math.round(usedMins).toLocaleString()} / ${LIVEKIT_MONTHLY_MINS_LIMIT.toLocaleString()} mins`;
  if (els.quotaMinsLeftText) els.quotaMinsLeftText.textContent = `${Math.round(leftMins).toLocaleString()} participant-mins remaining`;
  setProgressBar(els.quotaMinsBar, (usedMins / LIVEKIT_MONTHLY_MINS_LIMIT) * 100);

  if (!els.quotaMoviesList) return;
  const totalPeople = Math.max(2, parseInt((els.quotaPeopleSelect && els.quotaPeopleSelect.value) || "4", 10));
  const viewers = Math.max(1, totalPeople - 1);
  const hours = parseFloat((els.quotaDurationSelect && els.quotaDurationSelect.value) || "2");
  const minsPerMovie = totalPeople * hours * 60;

  const modes = [
    { name: "1080p Ultra Sharp (6 Mbps)", mbps: 6.0 },
    { name: "720p+ Crisp HD (3.5 Mbps)", mbps: 3.5 },
    { name: "Data Saver (1.2 Mbps)", mbps: 1.2 },
  ];

  const rowsHtml = modes
    .map((m) => {
      // 1 Mbps * 3600s / 8 bits / 1000 MB per GB = 0.45 GB per hour per viewer
      const gbPerMovie = m.mbps * 0.45 * hours * viewers;
      const byData = gbPerMovie > 0 ? Math.floor(leftGb / gbPerMovie) : 999;
      const byMins = minsPerMovie > 0 ? Math.floor(leftMins / minsPerMovie) : 999;
      const moviesLeft = Math.max(0, Math.min(byData, byMins));
      const bottleneck = byData <= byMins ? "50 GB cap" : "5k mins cap";
      const lowCls = moviesLeft <= 2 ? " low" : "";
      return `
        <div class="quota-movie-row">
          <div>
            <strong>${m.name}</strong>
            <div class="quota-movie-meta">~${gbPerMovie.toFixed(1)} GB &amp; ${Math.round(minsPerMovie)} mins / movie</div>
          </div>
          <span class="quota-movie-count${lowCls}">~${moviesLeft} movies (${bottleneck})</span>
        </div>
      `;
    })
    .join("");

  const voiceHrsLeft = Math.floor(leftMins / Math.max(1, totalPeople) / 60);
  const localSyncRow = `
    <div class="quota-movie-row">
      <div>
        <strong>Local Sync (Mode 1) — Full 4K/1080p</strong>
        <div class="quota-movie-meta">0 GB movie video on SFU · Voice ~${voiceHrsLeft} hrs left</div>
      </div>
      <span class="quota-movie-count">Unlimited ♾️</span>
    </div>
  `;

  els.quotaMoviesList.innerHTML = rowsHtml + localSyncRow;
}

async function sampleTrackStatBytes(track, key, fieldName) {
  if (!track || typeof track.getRTCStatsReport !== "function") return 0;
  try {
    const stats = await track.getRTCStatsReport();
    let total = 0;
    stats.forEach((report) => {
      const val = Number(report[fieldName] || 0);
      if (val > 0 && ((fieldName === "bytesSent" && report.type === "outbound-rtp") || (fieldName === "bytesReceived" && report.type === "inbound-rtp"))) {
        total += val;
      }
    });
    const prev = state.lkLastByteCounters.get(key);
    state.lkLastByteCounters.set(key, total);
    if (prev !== undefined && total >= prev) {
      return total - prev;
    }
  } catch {
    // ignore stats error
  }
  return 0;
}

async function tickLivekitQuota() {
  if (!isLivekitActive()) return;
  const intervalSecs = 10;
  const peopleCount = Math.max(1, state.peers.size);
  const addedMins = isHost() ? (intervalSecs / 60) * peopleCount : intervalSecs / 60;

  let addedBytes = 0;
  if (isHost()) {
    const viewerCount = Math.max(0, peopleCount - 1);
    if (viewerCount > 0) {
      for (const pub of state.lkMoviePublications) {
        if (pub && pub.track) {
          const delta = await sampleTrackStatBytes(pub.track, `out_${pub.trackSid || pub.track.name}`, "bytesSent");
          addedBytes += delta * viewerCount;
        }
      }
    }
    // Also count incoming friend voice audio received by Host
    for (const [sid, entry] of state.lkRemoteAudioEls.entries()) {
      if (entry && entry.track) {
        addedBytes += await sampleTrackStatBytes(entry.track, `in_aud_${sid}`, "bytesReceived");
      }
    }
  } else {
    for (const [sid, pub] of state.lkRemoteVideoPubs.entries()) {
      if (pub && pub.track) {
        addedBytes += await sampleTrackStatBytes(pub.track, `in_vid_${sid}`, "bytesReceived");
      }
    }
    for (const [sid, entry] of state.lkRemoteAudioEls.entries()) {
      if (entry && entry.track) {
        addedBytes += await sampleTrackStatBytes(entry.track, `in_aud_${sid}`, "bytesReceived");
      }
    }
  }

  state.sessionSfuMins += addedMins;
  state.sessionSfuBytes += addedBytes;

  const usage = loadMonthlySfuUsage();
  usage.mins += addedMins;
  usage.bytes += addedBytes;
  saveMonthlySfuUsage(usage);
  updateQuotaPill();

  if (els.quotaDialog && els.quotaDialog.open) {
    renderQuotaModal();
  }
}

function startLivekitQuotaTracker() {
  stopLivekitQuotaTracker();
  state.lkLastByteCounters.clear();
  updateQuotaPill();
  state.lkQuotaTimer = setInterval(() => {
    tickLivekitQuota();
  }, 10000);
}

function stopLivekitQuotaTracker() {
  if (state.lkQuotaTimer) {
    clearInterval(state.lkQuotaTimer);
    state.lkQuotaTimer = null;
  }
  state.lkLastByteCounters.clear();
}

function initQuotaTrackerUi() {
  updateQuotaPill();
  if (els.openQuotaBtn && els.quotaDialog) {
    els.openQuotaBtn.addEventListener("click", () => {
      if (els.quotaPeopleSelect && state.peers.size >= 2) {
        const opts = [2, 3, 4, 5, 6, 8];
        const closest = opts.find((v) => v >= state.peers.size) || 8;
        els.quotaPeopleSelect.value = String(closest);
      }
      const usage = loadMonthlySfuUsage();
      if (els.calUsedGbInput) els.calUsedGbInput.value = (usage.bytes / (1000 * 1000 * 1000)).toFixed(2);
      if (els.calUsedMinsInput) els.calUsedMinsInput.value = String(Math.round(usage.mins));
      renderQuotaModal();
      els.quotaDialog.showModal();
    });
  }
  if (els.closeQuotaBtn && els.quotaDialog) {
    els.closeQuotaBtn.addEventListener("click", () => els.quotaDialog.close());
    els.quotaDialog.addEventListener("click", (e) => {
      if (e.target === els.quotaDialog) els.quotaDialog.close();
    });
  }
  if (els.quotaPeopleSelect) {
    els.quotaPeopleSelect.addEventListener("change", renderQuotaModal);
  }
  if (els.quotaDurationSelect) {
    els.quotaDurationSelect.addEventListener("change", renderQuotaModal);
  }
  if (els.saveQuotaCalBtn) {
    els.saveQuotaCalBtn.addEventListener("click", () => {
      const gbVal = Math.max(0, Math.min(LIVEKIT_MONTHLY_GB_LIMIT, parseFloat(els.calUsedGbInput.value) || 0));
      const minsVal = Math.max(0, Math.min(LIVEKIT_MONTHLY_MINS_LIMIT, parseFloat(els.calUsedMinsInput.value) || 0));
      const updated = {
        monthKey: getCurrentMonthKey(),
        bytes: Math.round(gbVal * 1000 * 1000 * 1000),
        mins: minsVal,
      };
      saveMonthlySfuUsage(updated);
      updateQuotaPill();
      renderQuotaModal();
      showToast("Monthly quota synced with your numbers");
    });
  }
  if (els.resetQuotaBtn) {
    els.resetQuotaBtn.addEventListener("click", () => {
      const reset = { monthKey: getCurrentMonthKey(), bytes: 0, mins: 0 };
      saveMonthlySfuUsage(reset);
      state.sessionSfuBytes = 0;
      state.sessionSfuMins = 0;
      if (els.calUsedGbInput) els.calUsedGbInput.value = "0.00";
      if (els.calUsedMinsInput) els.calUsedMinsInput.value = "0";
      updateQuotaPill();
      renderQuotaModal();
      showToast("Monthly counter reset to 0");
    });
  }
}

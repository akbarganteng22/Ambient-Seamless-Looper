// Application Data
const THEMES = {
  "rain_asmr": {
    "id": "rain_asmr",
    "name": "Rain ASMR", 
    "description": "Cool tones, slight vignette, gentle noise reduction",
    "colors": {
      "temperature": -200,
      "tint": 50,
      "exposure": -0.2,
      "contrast": 0.1,
      "highlights": -0.3,
      "shadows": 0.2
    },
    "effects": ["vignette", "noise_reduction"]
  },
  "jazz_cafe": {
    "id": "jazz_cafe",
    "name": "Jazz Cafe",
    "description": "Warm tungsten, subtle film grain, soft vignette", 
    "colors": {
      "temperature": 300,
      "tint": -20,
      "exposure": 0.1,
      "contrast": 0.15,
      "highlights": -0.2,
      "shadows": 0.3
    },
    "effects": ["film_grain", "vignette"]
  },
  "fireplace": {
    "id": "fireplace",
    "name": "Fireplace",
    "description": "Warm/high contrast, gentle glow",
    "colors": {
      "temperature": 400,
      "tint": -50,
      "exposure": 0.2,
      "contrast": 0.4,
      "highlights": -0.1,
      "shadows": 0.4
    },
    "effects": ["glow", "warmth"]
  },
  "ocean": {
    "id": "ocean",
    "name": "Ocean",
    "description": "Cool/teal, moderate clarity",
    "colors": {
      "temperature": -300,
      "tint": 100,
      "exposure": 0,
      "contrast": 0.2,
      "highlights": -0.2,
      "shadows": 0.1
    },
    "effects": ["clarity", "cool_tone"]
  }
};

const RESOLUTIONS = {
  "720p": {"name": "720p", "width": 1280, "height": 720},
  "1080p": {"name": "1080p", "width": 1920, "height": 1080}, 
  "4K": {"name": "4K", "width": 3840, "height": 2160}
};

// Updated duration presets for ambient content
const DURATION_PRESETS = [
  { seconds: 900, label: "15m" },   // 15 minutes
  { seconds: 1800, label: "30m" },  // 30 minutes
  { seconds: 3600, label: "60m" }   // 60 minutes
];

// Application State
let appState = {
  video: null,
  duration: 1800, // Default demo duration set to 30 minutes
  currentTime: 0,
  isPlaying: false,
  loopIn: 0,
  loopOut: 900, // Default loop out time set to 15 minutes
  crossfadeDuration: 2,
  crossfadeCurve: 'linear',
  previewCrossfade: true,
  zoomLevel: 1,
  demoMode: false,
  colorSettings: {
    exposure: 0,
    temperature: 0,
    tint: 0,
    contrast: 0,
    highlights: 0,
    shadows: 0
  },
  audioSettings: {
    normalization: -16,
    codec: 'aac_256',
    fadeDuration: 500
  },
  exportSettings: {
    resolution: '1080p',
    scalingMode: 'letterbox',
    bitrate: 5000,
    colorProfile: 'rec709',
    keyframeInterval: 2
  }
};

// DOM Elements
let elements = {};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing Ambient Seamless Looper...');
  initializeElements();
  setupEventListeners();
  initializeSliders();
  initializeInterface();
  showToast('Ambient Seamless Looper loaded successfully', 'success');
});

function initializeElements() {
  elements = {
    // Upload elements
    uploadSection: document.getElementById('uploadSection'),
    uploadZone: document.getElementById('uploadZone'),
    videoFile: document.getElementById('videoFile'),
    videoUrl: document.getElementById('videoUrl'),
    chooseFileBtn: document.getElementById('chooseFileBtn'),
    loadUrlBtn: document.getElementById('loadUrlBtn'),
    
    // Video elements
    videoSection: document.getElementById('videoSection'),
    videoPlayer: document.getElementById('videoPlayer'),
    playPause: document.getElementById('playPause'),
    currentTime: document.getElementById('currentTime'),
    duration: document.getElementById('duration'),
    timeline: document.getElementById('timeline'),
    timelineProgress: document.getElementById('timelineProgress'),
    timelineHandle: document.getElementById('timelineHandle'),
    loopRegion: document.getElementById('loopRegion'),
    muteToggle: document.getElementById('muteToggle'),
    volumeSlider: document.getElementById('volumeSlider'),
    zoomIn: document.getElementById('zoomIn'),
    zoomOut: document.getElementById('zoomOut'),
    zoomLevel: document.getElementById('zoomLevel'),
    
    // Loop controls
    loopInTime: document.getElementById('loopInTime'),
    loopOutTime: document.getElementById('loopOutTime'),
    crossfadeDuration: document.getElementById('crossfadeDuration'),
    crossfadeDurationValue: document.getElementById('crossfadeDurationValue'),
    crossfadeCurve: document.getElementById('crossfadeCurve'),
    previewCrossfade: document.getElementById('previewCrossfade'),
    customDuration: document.getElementById('customDuration'),
    
    // Theme controls
    themePreset: document.getElementById('themePreset'),
    colorControls: document.getElementById('colorControls'),
    exposure: document.getElementById('exposure'),
    temperature: document.getElementById('temperature'),
    tint: document.getElementById('tint'),
    contrast: document.getElementById('contrast'),
    highlights: document.getElementById('highlights'),
    shadows: document.getElementById('shadows'),
    resetColors: document.getElementById('resetColors'),
    
    // Audio controls
    audioFile: document.getElementById('audioFile'),
    audioUrl: document.getElementById('audioUrl'),
    audioNormalization: document.getElementById('audioNormalization'),
    audioCodec: document.getElementById('audioCodec'),
    audioFade: document.getElementById('audioFade'),
    audioFadeValue: document.getElementById('audioFadeValue'),
    
    // Export controls
    resolution: document.getElementById('resolution'),
    scalingMode: document.getElementById('scalingMode'),
    videoBitrate: document.getElementById('videoBitrate'),
    bitrateValue: document.getElementById('bitrateValue'),
    colorProfile: document.getElementById('colorProfile'),
    keyframeInterval: document.getElementById('keyframeInterval'),
    keyframeValue: document.getElementById('keyframeValue'),
    
    // Modal elements
    commandModal: document.getElementById('commandModal'),
    ffmpegCommand: document.getElementById('ffmpegCommand'),
    copyCommand: document.getElementById('copyCommand'),
    generateCommand: document.getElementById('generateCommand'),
    resetAll: document.getElementById('resetAll'),
    
    // Demo elements
    demoSection: document.getElementById('demoSection'),
    enableDemo: document.getElementById('enableDemo'),
    
    // Toast container
    toastContainer: document.getElementById('toastContainer')
  };
  console.log('Elements initialized:', Object.keys(elements).length);
}

function initializeInterface() {
  // Show video section by default for testing
  if (elements.videoSection) {
    elements.videoSection.style.display = 'grid';
  }
  
  // Initialize default values
  updateLoopInputs();
  updateLoopRegion();
  
  if (elements.duration) {
    elements.duration.textContent = formatTime(appState.duration);
  }
  
  console.log('Interface initialized');
}

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Choose File Button
  if (elements.chooseFileBtn) {
    elements.chooseFileBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Choose file button clicked');
      if (elements.videoFile) {
        elements.videoFile.click();
      }
    });
  }
  
  // Load URL Button
  if (elements.loadUrlBtn) {
    elements.loadUrlBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Load URL button clicked');
      handleUrlInput();
    });
  }
  
  // Upload events
  if (elements.uploadZone) {
    elements.uploadZone.addEventListener('dragover', handleDragOver);
    elements.uploadZone.addEventListener('dragleave', handleDragLeave);
    elements.uploadZone.addEventListener('drop', handleDrop);
  }
  
  if (elements.videoFile) {
    elements.videoFile.addEventListener('change', handleFileSelect);
  }
  
  if (elements.videoUrl) {
    elements.videoUrl.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleUrlInput();
      }
    });
  }
  
  // Demo mode
  if (elements.enableDemo) {
    elements.enableDemo.addEventListener('click', enableDemoMode);
  }
  
  // Video player events
  if (elements.videoPlayer) {
    elements.videoPlayer.addEventListener('loadedmetadata', handleVideoLoaded);
    elements.videoPlayer.addEventListener('timeupdate', handleTimeUpdate);
    elements.videoPlayer.addEventListener('ended', handleVideoEnded);
    elements.videoPlayer.addEventListener('error', handleVideoError);
  }
  
  if (elements.playPause) {
    elements.playPause.addEventListener('click', togglePlayPause);
  }
  
  if (elements.muteToggle) {
    elements.muteToggle.addEventListener('click', toggleMute);
  }
  
  if (elements.volumeSlider) {
    elements.volumeSlider.addEventListener('input', handleVolumeChange);
  }
  
  // Timeline events
  if (elements.timeline) {
    elements.timeline.addEventListener('click', handleTimelineClick);
    elements.timeline.addEventListener('mousedown', startTimelineDrag);
  }
  
  // Zoom controls - updated levels for longer content
  if (elements.zoomIn) {
    elements.zoomIn.addEventListener('click', () => adjustZoom(1));
  }
  if (elements.zoomOut) {
    elements.zoomOut.addEventListener('click', () => adjustZoom(-1));
  }
  
  // Loop control events
  if (elements.crossfadeDuration) {
    elements.crossfadeDuration.addEventListener('input', updateCrossfadeDuration);
  }
  if (elements.crossfadeCurve) {
    elements.crossfadeCurve.addEventListener('change', updateCrossfadeCurve);
  }
  if (elements.previewCrossfade) {
    elements.previewCrossfade.addEventListener('change', updatePreviewCrossfade);
  }
  if (elements.customDuration) {
    elements.customDuration.addEventListener('input', handleCustomDuration);
  }
  if (elements.loopInTime) {
    elements.loopInTime.addEventListener('change', handleLoopTimeChange);
  }
  if (elements.loopOutTime) {
    elements.loopOutTime.addEventListener('change', handleLoopTimeChange);
  }
  
  // Preset duration buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', handlePresetDuration);
  });
  
  // Theme and color events
  if (elements.themePreset) {
    elements.themePreset.addEventListener('change', handleThemeChange);
  }
  if (elements.resetColors) {
    elements.resetColors.addEventListener('click', resetColorSettings);
  }
  
  // Export settings events
  if (elements.videoBitrate) {
    elements.videoBitrate.addEventListener('input', updateBitrateValue);
  }
  if (elements.keyframeInterval) {
    elements.keyframeInterval.addEventListener('input', updateKeyframeValue);
  }
  if (elements.audioFade) {
    elements.audioFade.addEventListener('input', updateAudioFadeValue);
  }
  
  // Modal events
  if (elements.generateCommand) {
    elements.generateCommand.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Generate command button clicked');
      showCommandModal();
    });
  }
  if (elements.copyCommand) {
    elements.copyCommand.addEventListener('click', copyCommandToClipboard);
  }
  if (elements.resetAll) {
    elements.resetAll.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Reset all button clicked');
      resetAllSettings();
    });
  }
  
  // Modal close events
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-backdrop')) {
      closeModal();
    }
  });
  
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !elements.commandModal.classList.contains('hidden')) {
      closeModal();
    }
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', handleKeyboardShortcuts);
  
  console.log('Event listeners setup complete');
}

function initializeSliders() {
  // Color control sliders
  const colorSliders = ['exposure', 'temperature', 'tint', 'contrast', 'highlights', 'shadows'];
  colorSliders.forEach(slider => {
    const element = elements[slider];
    const valueElement = document.getElementById(slider + 'Value');
    if (element && valueElement) {
      element.addEventListener('input', function() {
        valueElement.textContent = this.value;
        appState.colorSettings[slider] = parseFloat(this.value);
        applyColorGrading();
      });
    }
  });
  console.log('Sliders initialized');
}

// Demo Mode
function enableDemoMode() {
  appState.demoMode = true;
  appState.duration = 1800; // 30 minutes for demo
  appState.loopOut = 900; // 15 minutes default loop out
  
  if (elements.uploadSection) {
    elements.uploadSection.style.display = 'none';
  }
  if (elements.demoSection) {
    elements.demoSection.style.display = 'none';
  }
  if (elements.videoSection) {
    elements.videoSection.style.display = 'grid';
  }
  
  updateLoopInputs();
  updateLoopRegion();
  
  if (elements.duration) {
    elements.duration.textContent = formatTime(appState.duration);
  }
  
  showToast('Demo mode enabled - all controls are functional', 'success');
}

// Upload Handlers
function handleDragOver(e) {
  e.preventDefault();
  if (elements.uploadZone) {
    elements.uploadZone.classList.add('dragover');
  }
}

function handleDragLeave(e) {
  e.preventDefault();
  if (elements.uploadZone) {
    elements.uploadZone.classList.remove('dragover');
  }
}

function handleDrop(e) {
  e.preventDefault();
  if (elements.uploadZone) {
    elements.uploadZone.classList.remove('dragover');
  }
  
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    const file = files[0];
    if (file.type.startsWith('video/')) {
      loadVideoFile(file);
    } else {
      showToast('Please select a valid video file (MP4, MOV)', 'error');
    }
  }
}

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file) {
    console.log('File selected:', file.name);
    loadVideoFile(file);
  }
}

function handleUrlInput() {
  const url = elements.videoUrl ? elements.videoUrl.value.trim() : '';
  console.log('URL input:', url);
  
  if (url && isValidUrl(url)) {
    loadVideoUrl(url);
  } else if (url) {
    showToast('Please enter a valid video URL', 'error');
  } else {
    showToast('Please enter a video URL', 'error');
  }
}

function loadVideoFile(file) {
  try {
    const url = URL.createObjectURL(file);
    if (elements.videoPlayer) {
      elements.videoPlayer.src = url;
      showVideoSection();
      appState.demoMode = false;
      showToast('Video file loaded successfully', 'success');
    }
  } catch (error) {
    showToast('Error loading video file', 'error');
    console.error('Video load error:', error);
  }
}

function loadVideoUrl(url) {
  try {
    if (elements.videoPlayer) {
      elements.videoPlayer.src = url;
      showVideoSection();
      appState.demoMode = false;
      showToast('Video URL loaded successfully', 'success');
    }
  } catch (error) {
    showToast('Error loading video URL', 'error');
    console.error('Video URL load error:', error);
  }
}

function showVideoSection() {
  if (elements.uploadSection) {
    elements.uploadSection.style.display = 'none';
  }
  if (elements.demoSection) {
    elements.demoSection.style.display = 'none';
  }
  if (elements.videoSection) {
    elements.videoSection.style.display = 'grid';
  }
}

// Video Player Handlers
function handleVideoLoaded() {
  if (elements.videoPlayer && elements.videoPlayer.duration) {
    appState.duration = elements.videoPlayer.duration;
    appState.demoMode = false;
    
    if (elements.duration) {
      elements.duration.textContent = formatTime(appState.duration);
    }
    
    // Set default loop points - 15 minutes or video duration if shorter
    appState.loopOut = Math.min(900, appState.duration);
    updateLoopInputs();
    updateLoopRegion();
    
    showToast(`Video loaded. Duration: ${formatTime(appState.duration)}`, 'info');
  }
}

function handleVideoError(e) {
  showToast('Error loading video. Please check the file format or URL.', 'error');
  console.error('Video error:', e);
}

function handleTimeUpdate() {
  if (!elements.videoPlayer || (!elements.videoPlayer.duration && !appState.demoMode)) return;
  
  appState.currentTime = elements.videoPlayer.currentTime || 0;
  if (elements.currentTime) {
    elements.currentTime.textContent = formatTime(appState.currentTime);
  }
  
  // Update timeline progress
  const duration = appState.demoMode ? appState.duration : elements.videoPlayer.duration;
  const progress = (appState.currentTime / duration) * 100;
  if (elements.timelineProgress) {
    elements.timelineProgress.style.width = progress + '%';
  }
  if (elements.timelineHandle) {
    elements.timelineHandle.style.left = progress + '%';
  }
  
  // Handle looping
  if (appState.previewCrossfade && appState.currentTime >= appState.loopOut && elements.videoPlayer) {
    elements.videoPlayer.currentTime = appState.loopIn;
  }
}

function handleVideoEnded() {
  appState.isPlaying = false;
  if (elements.playPause) {
    elements.playPause.textContent = '▶';
  }
}

function togglePlayPause() {
  if (appState.demoMode) {
    // Demo mode - just toggle state
    appState.isPlaying = !appState.isPlaying;
    if (elements.playPause) {
      elements.playPause.textContent = appState.isPlaying ? '⏸' : '▶';
    }
    showToast(appState.isPlaying ? 'Demo: Playing' : 'Demo: Paused', 'info');
    return;
  }
  
  if (!elements.videoPlayer) return;
  
  if (appState.isPlaying) {
    elements.videoPlayer.pause();
    if (elements.playPause) {
      elements.playPause.textContent = '▶';
    }
  } else {
    elements.videoPlayer.play().catch(e => {
      showToast('Error playing video', 'error');
      console.error('Play error:', e);
    });
    if (elements.playPause) {
      elements.playPause.textContent = '⏸';
    }
  }
  appState.isPlaying = !appState.isPlaying;
}

function toggleMute() {
  if (appState.demoMode) {
    showToast('Demo: Mute toggled', 'info');
    return;
  }
  
  if (!elements.videoPlayer) return;
  
  elements.videoPlayer.muted = !elements.videoPlayer.muted;
  if (elements.muteToggle) {
    elements.muteToggle.textContent = elements.videoPlayer.muted ? '🔇' : '🔊';
  }
}

function handleVolumeChange() {
  if (appState.demoMode) {
    showToast(`Demo: Volume ${elements.volumeSlider.value}%`, 'info');
    return;
  }
  
  if (!elements.videoPlayer || !elements.volumeSlider) return;
  
  elements.videoPlayer.volume = elements.volumeSlider.value / 100;
}

// Timeline Handlers
function handleTimelineClick(e) {
  const duration = appState.demoMode ? appState.duration : (elements.videoPlayer ? elements.videoPlayer.duration : 0);
  if (!duration) return;
  
  const rect = elements.timeline.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const percentage = clickX / rect.width;
  const newTime = percentage * duration;
  
  if (appState.demoMode) {
    appState.currentTime = newTime;
    if (elements.currentTime) {
      elements.currentTime.textContent = formatTime(appState.currentTime);
    }
    showToast(`Demo: Seek to ${formatTime(newTime)}`, 'info');
  } else if (elements.videoPlayer) {
    elements.videoPlayer.currentTime = newTime;
  }
}

function startTimelineDrag(e) {
  e.preventDefault();
  
  function onMouseMove(e) {
    handleTimelineClick(e);
  }
  
  function onMouseUp() {
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  }
  
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', onMouseUp);
}

// Updated zoom levels for longer content
function adjustZoom(direction) {
  const zoomLevels = [0.25, 0.5, 1, 2];
  const currentIndex = zoomLevels.indexOf(appState.zoomLevel);
  let newIndex = currentIndex + direction;
  
  if (newIndex < 0) newIndex = 0;
  if (newIndex >= zoomLevels.length) newIndex = zoomLevels.length - 1;
  
  appState.zoomLevel = zoomLevels[newIndex];
  if (elements.zoomLevel) {
    elements.zoomLevel.textContent = appState.zoomLevel + 'x';
  }
  showToast(`Timeline zoom: ${appState.zoomLevel}x`, 'info');
}

// Loop Control Handlers - FIXED
function handlePresetDuration(e) {
  const duration = parseInt(e.target.dataset.duration);
  console.log('Preset duration clicked:', duration);
  
  if (duration) {
    // Set the loop out time to the loop in time plus the preset duration
    const maxDuration = appState.demoMode ? appState.duration : (elements.videoPlayer ? elements.videoPlayer.duration : 7200);
    appState.loopOut = Math.min(appState.loopIn + duration, maxDuration);
    
    console.log('Updated loop out to:', appState.loopOut);
    
    updateLoopInputs();
    updateLoopRegion();
    
    // Update button states
    document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    const preset = DURATION_PRESETS.find(p => p.seconds === duration);
    const durationText = preset ? preset.label : formatTime(duration);
    showToast(`Loop duration set to ${durationText}`, 'success');
    
    console.log('Loop duration set successfully');
  }
}

function handleCustomDuration() {
  const duration = parseInt(elements.customDuration.value);
  if (duration > 0) {
    const maxDuration = appState.demoMode ? appState.duration : (elements.videoPlayer ? elements.videoPlayer.duration : 7200);
    appState.loopOut = Math.min(appState.loopIn + duration, maxDuration);
    updateLoopInputs();
    updateLoopRegion();
    
    // Clear preset button states
    document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
    
    showToast(`Custom loop duration: ${formatTime(duration)}`, 'success');
  }
}

function handleLoopTimeChange() {
  const inTime = parseTimeString(elements.loopInTime.value) || 0;
  const outTime = parseTimeString(elements.loopOutTime.value) || 900;
  const maxDuration = appState.demoMode ? appState.duration : (elements.videoPlayer ? elements.videoPlayer.duration : 7200);
  
  appState.loopIn = Math.max(0, Math.min(inTime, maxDuration));
  appState.loopOut = Math.max(appState.loopIn + 1, Math.min(outTime, maxDuration));
  
  updateLoopInputs();
  updateLoopRegion();
  
  showToast('Loop points updated', 'success');
}

function updateCrossfadeDuration() {
  appState.crossfadeDuration = parseFloat(elements.crossfadeDuration.value);
  if (elements.crossfadeDurationValue) {
    elements.crossfadeDurationValue.textContent = appState.crossfadeDuration;
  }
}

function updateCrossfadeCurve() {
  appState.crossfadeCurve = elements.crossfadeCurve.value;
  showToast(`Crossfade curve: ${appState.crossfadeCurve}`, 'info');
}

function updatePreviewCrossfade() {
  appState.previewCrossfade = elements.previewCrossfade.checked;
  showToast(`Preview crossfade: ${appState.previewCrossfade ? 'enabled' : 'disabled'}`, 'info');
}

function updateLoopInputs() {
  if (elements.loopInTime) {
    elements.loopInTime.value = formatTimeInput(appState.loopIn);
  }
  if (elements.loopOutTime) {
    elements.loopOutTime.value = formatTimeInput(appState.loopOut);
  }
}

function updateLoopRegion() {
  const duration = appState.demoMode ? appState.duration : (elements.videoPlayer ? elements.videoPlayer.duration : 1800);
  if (!duration || !elements.loopRegion) return;
  
  const startPercent = (appState.loopIn / duration) * 100;
  const widthPercent = ((appState.loopOut - appState.loopIn) / duration) * 100;
  
  elements.loopRegion.style.left = startPercent + '%';
  elements.loopRegion.style.width = widthPercent + '%';
}

// Theme and Color Handlers
function handleThemeChange() {
  const themeId = elements.themePreset.value;
  
  if (themeId && THEMES[themeId]) {
    const theme = THEMES[themeId];
    
    // Apply theme colors
    Object.keys(theme.colors).forEach(key => {
      if (elements[key]) {
        elements[key].value = theme.colors[key];
        const valueElement = document.getElementById(key + 'Value');
        if (valueElement) {
          valueElement.textContent = theme.colors[key];
        }
        appState.colorSettings[key] = theme.colors[key];
      }
    });
    
    // Disable manual controls
    if (elements.colorControls) {
      elements.colorControls.classList.add('disabled');
    }
    
    showToast(`Applied ${theme.name} theme`, 'success');
  } else {
    // Enable manual controls
    if (elements.colorControls) {
      elements.colorControls.classList.remove('disabled');
    }
    showToast('Custom color grading enabled', 'info');
  }
  
  applyColorGrading();
}

function resetColorSettings() {
  Object.keys(appState.colorSettings).forEach(key => {
    appState.colorSettings[key] = 0;
    if (elements[key]) {
      elements[key].value = 0;
      const valueElement = document.getElementById(key + 'Value');
      if (valueElement) {
        valueElement.textContent = '0';
      }
    }
  });
  
  if (elements.themePreset) {
    elements.themePreset.value = '';
  }
  if (elements.colorControls) {
    elements.colorControls.classList.remove('disabled');
  }
  applyColorGrading();
  
  showToast('Color settings reset to defaults', 'info');
}

function applyColorGrading() {
  if (!elements.videoPlayer) return;
  
  const { exposure, temperature, tint, contrast, highlights, shadows } = appState.colorSettings;
  
  // Apply CSS filters to simulate color grading
  let filters = [];
  
  if (exposure !== 0) {
    filters.push(`brightness(${1 + exposure})`);
  }
  
  if (contrast !== 0) {
    filters.push(`contrast(${1 + contrast})`);
  }
  
  if (temperature !== 0) {
    // Simulate temperature adjustment with hue-rotate and sepia
    const tempValue = temperature / 500;
    if (tempValue > 0) {
      filters.push(`sepia(${tempValue * 0.3}) saturate(${1 + tempValue * 0.2})`);
    } else {
      filters.push(`hue-rotate(${tempValue * 20}deg) saturate(${1 + Math.abs(tempValue) * 0.1})`);
    }
  }
  
  elements.videoPlayer.style.filter = filters.join(' ');
  
  if (filters.length > 0) {
    showToast('Color grading applied', 'info');
  }
}

// Export Setting Handlers
function updateBitrateValue() {
  if (elements.bitrateValue && elements.videoBitrate) {
    elements.bitrateValue.textContent = elements.videoBitrate.value;
    appState.exportSettings.bitrate = parseInt(elements.videoBitrate.value);
  }
}

function updateKeyframeValue() {
  if (elements.keyframeValue && elements.keyframeInterval) {
    elements.keyframeValue.textContent = elements.keyframeInterval.value;
    appState.exportSettings.keyframeInterval = parseInt(elements.keyframeInterval.value);
  }
}

function updateAudioFadeValue() {
  if (elements.audioFadeValue && elements.audioFade) {
    elements.audioFadeValue.textContent = elements.audioFade.value;
    appState.audioSettings.fadeDuration = parseInt(elements.audioFade.value);
  }
}

// FFmpeg Command Generation - FIXED
function showCommandModal() {
  console.log('Showing command modal...');
  
  if (!elements.commandModal || !elements.ffmpegCommand) {
    console.error('Modal elements not found');
    showToast('Modal elements not found', 'error');
    return;
  }
  
  try {
    const command = generateFFmpegCommand();
    console.log('Generated command:', command);
    elements.ffmpegCommand.textContent = command;
    
    // Ensure modal is visible
    elements.commandModal.classList.remove('hidden');
    elements.commandModal.style.display = 'flex';
    
    showToast('FFmpeg command generated', 'success');
    console.log('Modal should now be visible');
  } catch (error) {
    showToast('Error generating command', 'error');
    console.error('Command generation error:', error);
  }
}

function generateFFmpegCommand() {
  const resolution = RESOLUTIONS[appState.exportSettings.resolution];
  const { crossfadeDuration, crossfadeCurve } = appState;
  const loopDuration = appState.loopOut - appState.loopIn;
  
  let command = 'ffmpeg -i input.mp4';
  
  // Video filters
  let videoFilters = [];
  
  // Loop with crossfade
  if (crossfadeDuration > 0) {
    const fadeInDuration = crossfadeDuration;
    const fadeOutStart = loopDuration - crossfadeDuration;
    
    videoFilters.push(`fade=t=in:st=${appState.loopIn}:d=${fadeInDuration}`);
    videoFilters.push(`fade=t=out:st=${appState.loopIn + fadeOutStart}:d=${fadeInDuration}`);
  }
  
  // Color grading
  const { exposure, temperature, contrast, highlights, shadows } = appState.colorSettings;
  
  if (temperature !== 0) {
    const kelvin = 6500 + temperature;
    videoFilters.push(`colortemperature=${kelvin}`);
  }
  
  if (exposure !== 0 || contrast !== 0) {
    const brightness = exposure;
    const contrastValue = 1 + contrast;
    videoFilters.push(`eq=brightness=${brightness}:contrast=${contrastValue}`);
  }
  
  // Scale to target resolution
  if (appState.exportSettings.scalingMode === 'letterbox') {
    videoFilters.push(`scale=${resolution.width}:${resolution.height}:force_original_aspect_ratio=decrease`);
    videoFilters.push(`pad=${resolution.width}:${resolution.height}:(ow-iw)/2:(oh-ih)/2`);
  } else {
    videoFilters.push(`scale=${resolution.width}:${resolution.height}`);
  }
  
  // Apply video filters
  if (videoFilters.length > 0) {
    command += ` -filter_complex "[0:v]${videoFilters.join(',')}[v]"`;
    command += ' -map "[v]"';
  }
  
  // Audio settings
  const audioCodec = appState.audioSettings.codec === 'aac_320' ? '320k' : '256k';
  command += ` -map 0:a -c:a aac -b:a ${audioCodec}`;
  
  // Video encoding settings
  command += ` -c:v libx264 -preset medium -crf 18`;
  command += ` -g ${appState.exportSettings.keyframeInterval * 30}`; // Assuming 30fps
  command += ` -keyint_min ${appState.exportSettings.keyframeInterval * 30}`;
  
  // Output settings
  command += ' -movflags +faststart';
  command += ` -ss ${appState.loopIn} -t ${loopDuration}`;
  command += ' output.mp4';
  
  return command;
}

function copyCommandToClipboard() {
  if (!elements.ffmpegCommand) return;
  
  const command = elements.ffmpegCommand.textContent;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(command).then(() => {
      showToast('FFmpeg command copied to clipboard', 'success');
    }).catch(() => {
      showToast('Failed to copy command', 'error');
    });
  } else {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = command;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showToast('FFmpeg command copied to clipboard', 'success');
  }
}

// FIXED - Modal close functionality
function closeModal() {
  console.log('Closing modal...');
  if (elements.commandModal) {
    elements.commandModal.classList.add('hidden');
    elements.commandModal.style.display = 'none';
    console.log('Modal closed');
  }
}

// Reset functionality
function resetAllSettings() {
  console.log('Resetting all settings...');
  
  // Reset video
  if (elements.videoPlayer) {
    elements.videoPlayer.src = '';
  }
  if (elements.uploadSection) {
    elements.uploadSection.style.display = 'block';
  }
  if (elements.videoSection) {
    elements.videoSection.style.display = 'none';
  }
  if (elements.demoSection) {
    elements.demoSection.style.display = 'block';
  }
  
  // Reset state with new default values
  appState = {
    video: null,
    duration: 1800, // 30 minutes
    currentTime: 0,
    isPlaying: false,
    loopIn: 0,
    loopOut: 900, // 15 minutes
    crossfadeDuration: 2,
    crossfadeCurve: 'linear',
    previewCrossfade: true,
    zoomLevel: 1,
    demoMode: false,
    colorSettings: {
      exposure: 0,
      temperature: 0,
      tint: 0,
      contrast: 0,
      highlights: 0,
      shadows: 0
    },
    audioSettings: {
      normalization: -16,
      codec: 'aac_256',
      fadeDuration: 500
    },
    exportSettings: {
      resolution: '1080p',
      scalingMode: 'letterbox',
      bitrate: 5000,
      colorProfile: 'rec709',
      keyframeInterval: 2
    }
  };
  
  // Reset form elements
  resetColorSettings();
  if (elements.themePreset) elements.themePreset.value = '';
  if (elements.crossfadeDuration) elements.crossfadeDuration.value = 2;
  if (elements.crossfadeDurationValue) elements.crossfadeDurationValue.textContent = '2';
  if (elements.crossfadeCurve) elements.crossfadeCurve.value = 'linear';
  if (elements.previewCrossfade) elements.previewCrossfade.checked = true;
  if (elements.customDuration) elements.customDuration.value = '';
  if (elements.videoUrl) elements.videoUrl.value = '';
  
  document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
  
  showToast('All settings reset', 'info');
}

// Keyboard shortcuts
function handleKeyboardShortcuts(e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  
  switch(e.code) {
    case 'Space':
      e.preventDefault();
      togglePlayPause();
      break;
    case 'ArrowLeft':
      e.preventDefault();
      if (appState.demoMode) {
        appState.currentTime = Math.max(0, appState.currentTime - 5);
        if (elements.currentTime) {
          elements.currentTime.textContent = formatTime(appState.currentTime);
        }
      } else if (elements.videoPlayer && elements.videoPlayer.currentTime > 0) {
        elements.videoPlayer.currentTime -= 5;
      }
      break;
    case 'ArrowRight':
      e.preventDefault();
      if (appState.demoMode) {
        appState.currentTime = Math.min(appState.duration, appState.currentTime + 5);
        if (elements.currentTime) {
          elements.currentTime.textContent = formatTime(appState.currentTime);
        }
      } else if (elements.videoPlayer && elements.videoPlayer.currentTime < elements.videoPlayer.duration) {
        elements.videoPlayer.currentTime += 5;
      }
      break;
    case 'KeyM':
      e.preventDefault();
      toggleMute();
      break;
  }
}

// Utility Functions - Updated for HH:MM:SS format
function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '00:00:00';
  
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function formatTimeInput(seconds) {
  if (!seconds || isNaN(seconds)) return '00:00:00.000';
  
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
}

function parseTimeString(timeString) {
  if (!timeString) return 0;
  
  const parts = timeString.split(':');
  if (parts.length === 3) {
    const [hours, mins, secsMs] = parts;
    const [secs, ms] = secsMs.split('.');
    return parseInt(hours) * 3600 + parseInt(mins) * 60 + parseFloat(secs) + (ms ? parseFloat('0.' + ms) : 0);
  } else if (parts.length === 2) {
    const [mins, secsMs] = parts;
    const [secs, ms] = secsMs.split('.');
    return parseInt(mins) * 60 + parseFloat(secs) + (ms ? parseFloat('0.' + ms) : 0);
  }
  return 0;
}

function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

function showToast(message, type = 'info') {
  if (!elements.toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  
  const messageEl = document.createElement('span');
  messageEl.className = 'toast__message';
  messageEl.textContent = message;
  
  const closeBtn = document.createElement('button');
  closeBtn.className = 'toast__close';
  closeBtn.textContent = '×';
  closeBtn.onclick = () => toast.remove();
  
  toast.appendChild(messageEl);
  toast.appendChild(closeBtn);
  
  elements.toastContainer.appendChild(toast);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      toast.remove();
    }
  }, 5000);
}

// Initialize modal close functionality globally
window.closeModal = closeModal;
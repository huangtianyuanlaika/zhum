const stage = document.querySelector("#pet-stage");
const status = document.querySelector("#pet-status");
const styles = new Set(["cat", "bunny", "dog"]);
const petNames = { cat: "小猫", bunny: "兔兔", dog: "小狗" };

let selectedStyle = "cat";
let petCount = 1;
let petNodes = [];

function catArtwork(id, style = "cat") {
  const fur = `fur-${id}`;
  const lightFur = `light-fur-${id}`;
  const innerEar = `inner-ear-${id}`;
  const shadow = `shadow-${id}`;
  return `
    <defs>
      <linearGradient id="${fur}" x1="0" y1="0" x2="0.82" y2="1">
        <stop offset="0" stop-color="#f8c58a"/>
        <stop offset=".58" stop-color="#e8a65f"/>
        <stop offset="1" stop-color="#c97b43"/>
      </linearGradient>
      <linearGradient id="${lightFur}" x1="0" y1="0" x2=".35" y2="1">
        <stop offset="0" stop-color="#fff5e8"/>
        <stop offset="1" stop-color="#ead5bd"/>
      </linearGradient>
      <linearGradient id="${innerEar}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f1b1a6"/>
        <stop offset="1" stop-color="#d88785"/>
      </linearGradient>
      <radialGradient id="${shadow}">
        <stop offset="0" stop-color="#62402e" stop-opacity=".2"/>
        <stop offset="1" stop-color="#62402e" stop-opacity="0"/>
      </radialGradient>
      <filter id="soft-shadow-${id}" x="-40%" y="-30%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
    </defs>
    <ellipse cx="120" cy="266" rx="66" ry="10" fill="url(#${shadow})" filter="url(#soft-shadow-${id})"/>
    ${style === "bunny" ? `
      <g class="tail-group bunny-tail">
        <circle cx="182" cy="212" r="14" fill="#c5ad8d"/>
        <circle cx="182" cy="210" r="11" fill="url(#${lightFur})"/>
        <circle cx="177" cy="205" r="3" fill="#fff" fill-opacity=".72"/>
      </g>` : style === "dog" ? `
      <g class="tail-group dog-tail">
        <path d="M151 210 C174 212 184 200 190 184 C195 170 202 162 212 164"
          fill="none" stroke="#75533e" stroke-width="17" stroke-linecap="round"/>
        <path d="M151 207 C173 209 182 198 187 183 C192 170 199 165 208 167"
          fill="none" stroke="url(#${fur})" stroke-width="13" stroke-linecap="round"/>
        <path d="M184 194 C189 187 190 181 194 175" fill="none"
          stroke="#f2d1af" stroke-opacity=".58" stroke-width="2.5" stroke-linecap="round"/>
      </g>` : `
      <g class="tail-group">
        <path d="M151 209 C182 213 193 197 188 176 C184 157 194 147 207 153"
          fill="none" stroke="#bd7444" stroke-width="18" stroke-linecap="round"/>
        <path d="M151 205 C179 207 188 193 183 177 C179 161 188 154 200 157"
          fill="none" stroke="url(#${fur})" stroke-width="14" stroke-linecap="round"/>
        <path d="M178 194 C184 188 184 181 181 175" fill="none"
          stroke="#f8d3a6" stroke-opacity=".62" stroke-width="2.5" stroke-linecap="round"/>
      </g>`}
    <g class="body-group">
        <ellipse cx="120" cy="215" rx="57" ry="63" fill="#bd7444"/>
        <ellipse cx="120" cy="211" rx="55" ry="61" fill="url(#${fur})"/>
      <ellipse cx="84" cy="225" rx="20" ry="27" transform="rotate(-23 84 225)" fill="#d58b50"/>
      <ellipse cx="156" cy="225" rx="20" ry="27" transform="rotate(23 156 225)" fill="#d58b50"/>
      <path d="M70 244 C70 235 77 230 86 232 C94 233 100 240 99 248
        C98 255 91 259 82 257 C74 256 69 251 70 244Z" fill="url(#${lightFur})"/>
      <path d="M121 247 C120 238 127 233 136 234 C145 235 151 241 150 249
        C149 256 141 260 132 259 C125 258 121 254 121 247Z" fill="url(#${lightFur})"/>
      <g class="front-paws">
        <path d="M96 183 C92 197 93 219 94 239 C95 250 103 254 109 249
          C114 245 112 237 112 228 L111 187Z" fill="#d78c50"/>
        <path d="M97 241 C98 235 103 233 108 235 C114 236 117 241 115 247
          C113 253 106 255 101 252 C98 250 96 246 97 241Z" fill="url(#${lightFur})"/>
        <path d="M129 187 L128 228 C128 238 126 245 132 249 C139 254 147 250 148 241
          C149 221 147 199 144 183Z" fill="#d78c50"/>
        <path d="M126 242 C126 236 131 233 136 235 C142 236 145 241 143 247
          C141 253 134 255 130 252 C127 250 125 246 126 242Z" fill="url(#${lightFur})"/>
      </g>
      <path d="M120 179 C139 179 149 193 149 211 C149 229 138 241 120 243
        C102 241 91 229 91 211 C91 193 101 179 120 179Z"
        fill="url(#${lightFur})"/>
    </g>
    <g class="head-group">
      <g class="ears">
        <g class="ear ear-left">
          <path d="M76 90 C72 73 66 44 72 35 C77 28 85 43 94 52
            C101 59 105 67 106 78Z" fill="#c47b49"/>
          <path d="M79 79 C76 64 72 46 75 40 C79 40 85 53 91 59
            C96 65 99 70 100 77Z" fill="url(#${innerEar})"/>
          <path d="M77 46 C78 57 81 67 84 73" fill="none" stroke="#ffdfbd"
            stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g class="ear ear-right">
          <path d="M164 90 C168 73 174 44 168 35 C163 28 155 43 146 52
            C139 59 135 67 134 78Z" fill="#c47b49"/>
          <path d="M161 79 C164 64 168 46 165 40 C161 40 155 53 149 59
            C144 65 141 70 140 77Z" fill="url(#${innerEar})"/>
          <path d="M163 46 C162 57 159 67 156 73" fill="none" stroke="#ffdfbd"
            stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
        </g>
      </g>
      <path d="M72 96 C72 70 91 56 120 56 C149 56 168 70 168 96
        C168 124 152 154 120 157 C88 154 72 124 72 96Z"
        fill="#bf7544" transform="translate(0 3)"/>
      <path d="M73 94 C73 69 92 55 120 55 C148 55 167 69 167 94
        C167 121 151 151 120 154 C89 151 73 121 73 94Z" fill="url(#${fur})"/>
      <path d="M78 90 C83 69 101 61 119 61" fill="none" stroke="#ffe0bd"
        stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>
      <path d="M103 65 C107 62 111 60 115 59 M125 59 C130 60 134 62 137 65"
        fill="none" stroke="#bf7544" stroke-opacity=".58" stroke-width="2.4"
        stroke-linecap="round"/>
      <g class="eyes">
        <g class="eye eye-left">
          <path d="M88 91 C91 83 101 81 107 87 C111 92 109 104 102 107
            C94 110 87 102 88 91Z" fill="#fff5df"/>
          <ellipse cx="100" cy="96" rx="5.6" ry="8.2" fill="#b77b35"/>
          <ellipse cx="100" cy="96" rx="2.1" ry="6.4" fill="#30241e"/>
          <ellipse cx="97.5" cy="92.5" rx="1.7" ry="2.2" fill="#fff"/>
          <circle cx="102.5" cy="99.5" r="1" fill="#fff" fill-opacity=".85"/>
        </g>
        <g class="eye eye-right">
          <path d="M132 87 C138 81 148 83 151 91 C152 102 145 110 137 107
            C130 104 128 92 132 87Z" fill="#fff5df"/>
          <ellipse cx="140" cy="96" rx="5.6" ry="8.2" fill="#b77b35"/>
          <ellipse cx="140" cy="96" rx="2.1" ry="6.4" fill="#30241e"/>
          <ellipse cx="137.5" cy="92.5" rx="1.7" ry="2.2" fill="#fff"/>
          <circle cx="142.5" cy="99.5" r="1" fill="#fff" fill-opacity=".85"/>
        </g>
      </g>
      <path d="M79 83 C85 78 92 78 98 80 M142 80 C148 78 155 79 161 84"
        fill="none" stroke="#b56e40" stroke-width="2.3" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="103" cy="119" rx="17" ry="12" fill="url(#${lightFur})"/>
      <ellipse cx="137" cy="119" rx="17" ry="12" fill="url(#${lightFur})"/>
      <path d="M115 108 C116 105 124 105 125 108 C125 112 122 115 120 115
        C118 115 115 112 115 108Z" fill="#b86e69"/>
      <path d="M120 114 L120 119 M120 119 C116 124 112 124 109 122
        M120 119 C124 124 128 124 131 122" fill="none" stroke="#68463a"
        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M89 119 C76 116 68 115 60 117 M89 124 C77 125 71 127 65 131
        M151 119 C164 116 172 115 180 117 M151 124 C163 125 169 127 175 131"
        fill="none" stroke="#fff1df" stroke-opacity=".95" stroke-width="1.4"
        stroke-linecap="round"/>
      <g class="yawn-mouth">
        <ellipse cx="120" cy="127" rx="7" ry="2" fill="#552f32"/>
        <path d="M117 128 Q120 133 123 128" fill="#e68688"/>
      </g>
    </g>`;
}

function bunnyArtwork(id) {
  return catArtwork(id, "bunny")
    .replaceAll("#f8c58a", "#fff4df")
    .replaceAll("#e8a65f", "#e7d4b8")
    .replaceAll("#c97b43", "#c5ad8d")
    .replaceAll("#bd7444", "#c5ad8d")
    .replaceAll("#d58b50", "#dfcaa9")
    .replaceAll("#d78c50", "#dfcaa9")
    .replaceAll("#c47b49", "#c5ad8d")
    .replaceAll("#bf7544", "#bda382")
    .replaceAll("#b77b35", "#916e47")
    .replaceAll("#b56e40", "#ad9679")
    .replaceAll(
      '<g class="ears">',
      '<g class="ears bunny-ears"><g class="bunny-ear-left"><path d="M88 78 C77 61 70 22 82 13 C95 5 107 48 109 75Z" fill="#c5ad8d"/><path d="M91 68 C83 48 78 24 83 20 C89 20 97 52 102 70Z" fill="#e7a5a1"/></g><g class="bunny-ear-right"><path d="M152 78 C163 61 170 22 158 13 C145 5 133 48 131 75Z" fill="#c5ad8d"/><path d="M149 68 C157 48 162 24 157 20 C151 20 143 52 138 70Z" fill="#e7a5a1"/></g></g><g class="face-ears-hidden">')
    .replace("</g>\n      <path d=\"M72 96", "</g><path d=\"M72 96");
}

function dogArtwork(id) {
  return catArtwork(id, "dog")
    .replaceAll("#f8c58a", "#d9a270")
    .replaceAll("#e8a65f", "#b77e53")
    .replaceAll("#c97b43", "#81573f")
    .replaceAll("#bd7444", "#81573f")
    .replaceAll("#d58b50", "#a86e49")
    .replaceAll("#d78c50", "#a86e49")
    .replaceAll("#c47b49", "#81573f")
    .replaceAll("#bf7544", "#81573f")
    .replaceAll("#b77b35", "#795537")
    .replaceAll("#b56e40", "#75533e")
    .replaceAll("#b86e69", "#654337")
    .replace(
      '<g class="ears">',
      '<g class="ears"><g class="ear ear-left"><path d="M82 75 C57 59 47 86 55 113 C60 132 76 139 90 120Z" fill="#81573f"/><path d="M79 82 C64 73 57 91 64 111 C68 122 77 124 84 113Z" fill="#d78f82"/></g><g class="ear ear-right"><path d="M158 75 C183 59 193 86 185 113 C180 132 164 139 150 120Z" fill="#81573f"/><path d="M161 82 C176 73 183 91 176 111 C172 122 163 124 156 113Z" fill="#d78f82"/></g></g><g class="original-ears">')
    .replace(
      '<path d="M115 108 C116 105 124 105 125 108 C125 112 122 115 120 115 C118 115 115 112 115 108Z" fill="#654337"/>',
      '<path d="M113 108 C114 104 126 104 127 108 C127 113 123 116 120 116 C117 116 113 113 113 108Z" fill="#654337"/>'
    )
    .replace(
      '<ellipse cx="103" cy="119" rx="17" ry="12" fill="url(#light-fur-' + id + ')"/>',
      '<ellipse cx="103" cy="119" rx="20" ry="16" fill="url(#light-fur-' + id + ')"/>'
    )
    .replace(
      '<g class="yawn-mouth">',
      '<path d="M116 123 C118 126 122 126 124 123 C124 129 122 132 120 132 C117 131 116 128 116 123Z" fill="#d78f82"/><g class="yawn-mouth">'
    );
}

const artworkFor = { cat: catArtwork, bunny: bunnyArtwork, dog: dogArtwork };

function createPetElement(style, index) {
  const pet = document.createElement("div");
  pet.className = `pet pet-${style}`;
  pet.dataset.style = style;
  pet.dataset.index = String(index);
  pet.setAttribute("role", "img");
  pet.setAttribute("aria-label", petNames[style]);
  pet.innerHTML = `<svg class="pet-art" viewBox="0 0 240 280" aria-hidden="true">${artworkFor[style](index)}</svg>`;
  pet.style.setProperty("--pet-delay", `${index * -0.55}s`);
  pet.style.setProperty("--pet-index", String(index));
  return pet;
}

function rebuildPets() {
  petNodes = [];
  stage.replaceChildren();
  for (let index = 0; index < petCount; index += 1) {
    const pet = createPetElement(selectedStyle, index);
    stage.append(pet);
    petNodes.push(pet);
    scheduleBehavior(pet, 800 + Math.random() * 1800);
  }
  stage.dataset.count = String(petCount);
}

function scheduleBehavior(pet, delay) {
  window.setTimeout(() => {
    if (!pet.isConnected) return;
    const behavior = ["grooming", "stretching", "looking", "yawning"][
      Math.floor(Math.random() * 4)
    ];
    pet.classList.add(`doing-${behavior}`);
    const duration = behavior === "grooming" ? 1900 : behavior === "stretching" ? 1450 : 1350;
    window.setTimeout(() => {
      if (!pet.isConnected) return;
      pet.classList.remove(`doing-${behavior}`);
      scheduleBehavior(pet, 1400 + Math.random() * 2400);
    }, duration);
  }, delay);
}

function setSettings(settings) {
  if (!styles.has(settings.style) || ![1, 2, 3].includes(settings.count)) return;
  if (selectedStyle === settings.style && petCount === settings.count && petNodes.length) return;
  selectedStyle = settings.style;
  petCount = settings.count;
  rebuildPets();
}

window.petApp.onSettings(setSettings);
rebuildPets();

const press = {
  timer: null,
  startX: 0,
  startY: 0,
  active: false,
  dragging: false,
  hidden: false,
  pet: null
};
const longPressDelay = 700;

stage.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  const pet = event.target.closest(".pet");
  if (!pet) return;
  event.preventDefault();
  stage.setPointerCapture(event.pointerId);
  press.startX = event.screenX;
  press.startY = event.screenY;
  press.active = true;
  press.dragging = false;
  press.hidden = false;
  press.pet = pet;
  press.timer = window.setTimeout(() => {
    press.hidden = true;
    status.textContent = "正在隐藏桌面宠物";
    window.petApp.hide();
  }, longPressDelay);
});

stage.addEventListener("pointermove", (event) => {
  const dx = event.screenX - press.startX;
  const dy = event.screenY - press.startY;
  if (press.active && !press.hidden && !press.dragging && dx * dx + dy * dy > 64) {
    window.clearTimeout(press.timer);
    press.timer = null;
    press.dragging = true;
    window.petApp.startDrag();
  }
  if (press.active && press.dragging) window.petApp.moveDrag();
  const bounds = stage.getBoundingClientRect();
  const lookX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 9;
  const lookY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 5;
  stage.style.setProperty("--look-x", `${lookX}px`);
  stage.style.setProperty("--look-y", `${lookY}px`);
});

function finishPointer(event) {
  if (!press.active) return;
  if (press.timer) window.clearTimeout(press.timer);
  press.timer = null;
  if (press.dragging) {
    window.petApp.endDrag();
  } else if (!press.hidden && press.pet) {
    press.pet.classList.remove("doing-hop");
    void press.pet.offsetWidth;
    press.pet.classList.add("doing-hop");
  }
  press.active = false;
  press.dragging = false;
  press.pet = null;
  if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
}

stage.addEventListener("pointerup", finishPointer);
stage.addEventListener("pointercancel", finishPointer);
stage.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  window.petApp.openMenu();
});

window.addEventListener("beforeunload", () => {
  if (press.timer) window.clearTimeout(press.timer);
});

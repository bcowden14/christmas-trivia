/**
 * Custom MP3 Audio Manager (IndexedDB-backed)
 *
 * Allows teachers to upload one or more custom MP3/audio files for:
 * - 'win'   : Correct answer / round win
 * - 'wrong' : Wrong answer
 * - 'wheel' : Wheel spin sound
 *
 * When multiple clips are uploaded for a slot, playback alternates (round-robin)
 * through them automatically. Persists locally in IndexedDB across refreshes.
 */

const DB_NAME = 'christmas-trivia-custom-audio-v1';
const STORE_NAME = 'clips';
export const AUDIO_SLOTS = ['win', 'correct', 'wrong', 'wheel'];

class CustomAudioManager {
  constructor() {
    this.dbPromise = null;
    this.clipsBySlot = { win: [], correct: [], wrong: [], wheel: [] };
    this.nextIndex = { win: 0, correct: 0, wrong: 0, wheel: 0 };
    this.activeWheelAudio = null;
    this.activeSfxAudio = null;
    this.readyPromise = this.init();
  }

  openDb() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }).catch((err) => {
      console.warn('CustomAudioManager IndexedDB unavailable:', err);
      return null;
    });
    return this.dbPromise;
  }

  async init() {
    const db = await this.openDb();
    if (!db) return;

    const all = await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });

    // Sort by createdAt so alternation order matches upload order
    all.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    for (const slot of AUDIO_SLOTS) {
      this.clipsBySlot[slot] = [];
    }
    for (const item of all) {
      if (!AUDIO_SLOTS.includes(item.slot) || !item.blob) continue;
      this.clipsBySlot[item.slot].push({
        id: item.id,
        slot: item.slot,
        name: item.name,
        url: URL.createObjectURL(item.blob),
        createdAt: item.createdAt || 0,
      });
    }
  }

  hasClips(slot) {
    return Array.isArray(this.clipsBySlot[slot]) && this.clipsBySlot[slot].length > 0;
  }

  getClips(slot) {
    return this.clipsBySlot[slot] || [];
  }

  getNextIndex(slot) {
    const list = this.clipsBySlot[slot] || [];
    if (list.length === 0) return 0;
    return this.nextIndex[slot] % list.length;
  }

  async addFiles(slot, fileList) {
    if (!AUDIO_SLOTS.includes(slot) || !fileList || fileList.length === 0) return 0;
    await this.readyPromise;
    const db = await this.openDb();
    let added = 0;

    for (const file of Array.from(fileList)) {
      if (!file) continue;
      const id = `${slot}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const record = {
        id,
        slot,
        name: file.name || 'Custom Audio.mp3',
        type: file.type || 'audio/mpeg',
        blob: file,
        createdAt: Date.now() + added,
      };

      if (db) {
        await new Promise((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(record);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        });
      }

      this.clipsBySlot[slot].push({
        id: record.id,
        slot: record.slot,
        name: record.name,
        url: URL.createObjectURL(record.blob),
        createdAt: record.createdAt,
      });
      added += 1;
    }
    return added;
  }

  async removeClip(slot, clipId) {
    if (!AUDIO_SLOTS.includes(slot)) return;
    await this.readyPromise;
    const list = this.clipsBySlot[slot] || [];
    const target = list.find((c) => c.id === clipId);
    if (target && target.url) {
      try {
        URL.revokeObjectURL(target.url);
      } catch {}
    }
    this.clipsBySlot[slot] = list.filter((c) => c.id !== clipId);
    if (this.clipsBySlot[slot].length === 0) {
      this.nextIndex[slot] = 0;
    } else {
      this.nextIndex[slot] = this.nextIndex[slot] % this.clipsBySlot[slot].length;
    }

    const db = await this.openDb();
    if (db) {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(clipId);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  }

  /** Play the next clip in round-robin order for 'win', 'wrong', or 'wheel'. Returns true if a custom clip played. */
  playNext(slot, { muted = false, loop = false } = {}) {
    if (muted) return false;
    const list = this.clipsBySlot[slot] || [];
    if (list.length === 0) return false;

    const idx = this.nextIndex[slot] % list.length;
    const clip = list[idx];
    this.nextIndex[slot] = (idx + 1) % list.length;

    return this.playClipObject(slot, clip, { loop });
  }

  previewClip(slot, clipId, { muted = false } = {}) {
    if (muted) return false;
    const clip = (this.clipsBySlot[slot] || []).find((c) => c.id === clipId);
    if (!clip) return false;
    return this.playClipObject(slot, clip, { loop: false });
  }

  playClipObject(slot, clip, { loop = false } = {}) {
    try {
      if (slot === 'wheel') {
        this.stopWheelAudio();
        const audio = new Audio(clip.url);
        audio.loop = loop;
        audio.volume = 0.9;
        this.activeWheelAudio = audio;
        audio.play().catch(() => {});
        return true;
      }

      this.stopSfxAudio();
      const audio = new Audio(clip.url);
      audio.volume = 0.95;
      this.activeSfxAudio = audio;
      audio.play().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  stopWheelAudio() {
    if (this.activeWheelAudio) {
      try {
        this.activeWheelAudio.pause();
        this.activeWheelAudio.currentTime = 0;
      } catch {}
      this.activeWheelAudio = null;
    }
  }

  stopSfxAudio() {
    if (this.activeSfxAudio) {
      try {
        this.activeSfxAudio.pause();
        this.activeSfxAudio.currentTime = 0;
      } catch {}
      this.activeSfxAudio = null;
    }
  }

  stopAll() {
    this.stopWheelAudio();
    this.stopSfxAudio();
  }
}

export const customAudio = new CustomAudioManager();

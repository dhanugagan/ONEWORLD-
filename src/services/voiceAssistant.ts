/**
 * Web Speech API Voice Readout Engine
 * Speaks threat intelligence briefings, scam verdicts, and security alerts aloud
 */

class VoiceAssistant {
  private isSpeaking: boolean = false;
  private voiceEnabled: boolean = true;

  constructor() {
    const saved = localStorage.getItem('oneworld_voice_enabled');
    if (saved !== null) {
      this.voiceEnabled = saved === 'true';
    }
  }

  public isEnabled(): boolean {
    return this.voiceEnabled;
  }

  public setEnabled(val: boolean): void {
    this.voiceEnabled = val;
    localStorage.setItem('oneworld_voice_enabled', String(val));
    if (!val) {
      this.stop();
    }
  }

  public speak(text: string, onEnd?: () => void): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;

      // Select natural sounding voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha')));
      if (preferred) {
        utterance.voice = preferred;
      }

      this.isSpeaking = true;
      utterance.onend = () => {
        this.isSpeaking = false;
        if (onEnd) onEnd();
      };
      utterance.onerror = () => {
        this.isSpeaking = false;
        if (onEnd) onEnd();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      this.isSpeaking = false;
    }
  }

  public stop(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  public speaking(): boolean {
    return this.isSpeaking;
  }
}

export const voiceAssistant = new VoiceAssistant();

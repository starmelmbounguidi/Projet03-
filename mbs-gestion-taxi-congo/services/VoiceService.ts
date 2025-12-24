
class VoiceService {
  private static instance: VoiceService;
  private synth: SpeechSynthesis;
  private isEnabled: boolean = true;

  private constructor() {
    this.synth = window.speechSynthesis;
  }

  public static getInstance(): VoiceService {
    if (!VoiceService.instance) {
      VoiceService.instance = new VoiceService();
    }
    return VoiceService.instance;
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  public announce(message: string) {
    if (!this.isEnabled) return;
    
    // The specific prompt requirement: "Boss Starmel Bikinda Lugel"
    const fullMessage = `Boss Starmel Bikinda Lugel, ${message}`;
    
    const utterance = new SpeechSynthesisUtterance(fullMessage);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    
    // Stop current speech before starting new one
    this.synth.cancel();
    this.synth.speak(utterance);
  }
}

export const voiceService = VoiceService.getInstance();

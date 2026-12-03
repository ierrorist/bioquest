export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export interface PWAInstallState {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
}

class OnlineStatusMonitor {
  private isOnline: boolean = typeof navigator !== 'undefined' ? navigator.onLine : true;
  private listeners = new Set<(online: boolean) => void>();

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => this.update(true));
      window.addEventListener('offline', () => this.update(false));
    }
  }

  private update(online: boolean): void {
    if (this.isOnline === online) return;
    this.isOnline = online;
    for (const listener of this.listeners) {
      listener(this.isOnline);
    }
  }

  getStatus(): boolean {
    return this.isOnline;
  }

  subscribe(listener: (online: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

class PWAInstallManager {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private isInstalled = false;
  private isIOS = false;
  private listeners = new Set<(state: PWAInstallState) => void>();

  constructor() {
    if (typeof window !== 'undefined') {
      const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      this.isInstalled = isStandalone;

      const userAgent = window.navigator.userAgent.toLowerCase();
      this.isIOS = /iphone|ipad|ipod/.test(userAgent);

      window.addEventListener('beforeinstallprompt', (e: Event) => {
        e.preventDefault();
        this.deferredPrompt = e as BeforeInstallPromptEvent;
        this.notify();
      });

      window.addEventListener('appinstalled', () => {
        this.isInstalled = true;
        this.deferredPrompt = null;
        this.notify();
      });
    }
  }

  getState(): PWAInstallState {
    return {
      isInstallable: !!this.deferredPrompt,
      isInstalled: this.isInstalled,
      isIOS: this.isIOS,
    };
  }

  subscribe(listener: (state: PWAInstallState) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const state = this.getState();
    for (const listener of this.listeners) {
      listener(state);
    }
  }

  install = async (): Promise<boolean> => {
    if (!this.deferredPrompt) return false;
    await this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      this.isInstalled = true;
      this.deferredPrompt = null;
      this.notify();
      return true;
    }
    return false;
  };
}

export const onlineStatusMonitor = new OnlineStatusMonitor();
export const pwaInstallManager = new PWAInstallManager();

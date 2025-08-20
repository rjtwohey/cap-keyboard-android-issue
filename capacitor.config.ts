import type { CapacitorConfig } from '@capacitor/cli';
import { KeyboardResize } from '@capacitor/keyboard';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'cap7AndroidBug',
  webDir: 'www',
  android: {
    // Fix for EdgeToEdge. If set to disable or auto, the statusbar and android OS bottom navigationbar, will overlap the webview/ionic app
    adjustMarginsForEdgeToEdge: 'force',
  },
  plugins: {
    Keyboard: {
      resize: KeyboardResize.Body,
      // This is necessary since Cap7, otherwise input will be hidden by the keyboard
      resizeOnFullScreen: true,
    },
  },
};

export default config;

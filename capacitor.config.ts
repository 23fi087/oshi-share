import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.b06a8b579faa45eeb6dbcb7f4c12a255',
  appName: 'oshi-share-hub',
  webDir: 'dist',
  server: {
    url: 'https://b06a8b57-9faa-45ee-b6db-cb7f4c12a255.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#8B5CF6",
      showSpinner: false
    }
  }
};

export default config;
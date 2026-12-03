import { registerSW } from 'virtual:pwa-register';
import { mountBioQuestApp } from './app';
import './index.css';

registerSW({ immediate: true });

const root = document.getElementById('root');
if (root) {
  mountBioQuestApp(root);
}

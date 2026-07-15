import { startCamera } from './camera.js';

const preview = document.getElementById('preview');
const startButton = document.getElementById('startCamera');

startButton.addEventListener('click', async () => {
    const stream = await startCamera();
    preview.srcObject = stream;
});

const preview = document.getElementById('preview');
const startButton = document.getElementById('startCamera');

let stream=null;

startButton.addEventListener('click', startCamera);

async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: true,
            audio: false 
        });
        preview.srcObject = stream;
    }
    catch (err) {
        console.error('Error accessing camera:', err);
        alert(error.message);
    }
}
let stream = null;

export async function startCamera() {
    try {
        return await navigator.mediaDevices.getUserMedia({ 
            video: true,
        });
    }
    catch (err) {
        console.error('Error accessing camera:', err);
        alert(err.message);
    }
}


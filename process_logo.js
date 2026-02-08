const Jimp = require('jimp');

async function processLogo() {
    try {
        const image = await Jimp.read('public/images/logo.jpg');

        // Scan every pixel
        image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
            const red = this.bitmap.data[idx + 0];
            const green = this.bitmap.data[idx + 1];
            const blue = this.bitmap.data[idx + 2];
            const alpha = this.bitmap.data[idx + 3];

            // Detect White Background (Tolerance: >230 on all channels)
            if (red > 230 && green > 230 && blue > 230) {
                // Make Transparent
                this.bitmap.data[idx + 3] = 0;
            }
            // Detect Black Text (Tolerance: <50 on all channels)
            else if (red < 50 && green < 50 && blue < 50) {
                // Convert to White (to see on dark background)
                this.bitmap.data[idx + 0] = 255;
                this.bitmap.data[idx + 1] = 255;
                this.bitmap.data[idx + 2] = 255;
                // Keep Alpha 255
            }
            // Leave Colors (Orange) alone
        });

        await image.writeAsync('public/images/logo-transparent.png');
        console.log('Successfully processed logo to public/images/logo-transparent.png');
    } catch (err) {
        console.error('Error processing logo:', err);
    }
}

processLogo();

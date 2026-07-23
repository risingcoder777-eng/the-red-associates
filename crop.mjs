import { Jimp } from 'jimp';

async function cropLogos() {
  try {
    const image = await Jimp.read('public/logo.png');
    const w = image.bitmap.width;
    const h = image.bitmap.height;

    // Navbar logo: top half, maybe? The montage has 3 rows.
    // Top row: 0 to h*0.40 (Main logo)
    // Middle row: h*0.40 to h*0.69
    //   - Left: 0 to w*0.52
    //   - Right: w*0.52 to w
    // Bottom row: h*0.69 to h
    //   - Middle: w*0.42 to w*0.65 (Icon)

    // Navbar: Top main logo is also good. Let's use Top Logo.
    const topLogo = image.clone().crop({ x: 0, y: 0, w, h: h * 0.40 });
    await topLogo.write('public/logo-navbar.png');

    // Footer: Middle Right (Red background with white text)
    const footerLogo = image.clone().crop({ x: w * 0.5, y: h * 0.40, w: w * 0.5, h: h * 0.29 });
    await footerLogo.write('public/logo-footer.png');

    // Icon: Bottom Middle
    const iconWidth = w * 0.23;
    const iconHeight = h * 0.31;
    const icon = image.clone().crop({ x: w * 0.41, y: h * 0.69, w: iconWidth, h: iconHeight }); 
    await icon.write('src/app/icon.png');
    
    console.log('Done cropping!');
  } catch (err) {
    console.error(err);
  }
}

cropLogos();

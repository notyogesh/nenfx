const fs = require('fs');
const path = require('path');

const indexHtmlPath = 'c:/Users/yogesh/Documents/yo/nenfx/nenfx/index.html';
const htmlFiles = fs.readdirSync('c:/Users/yogesh/Documents/yo/nenfx/nenfx').filter(f => f.endsWith('.html'));
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// regex to extract snippets
const headerMatch = indexHtml.match(/<!-- Header -->([\s\S]*?)<!-- \/Header -->/);
const footerMatch = indexHtml.match(/<!-- footer -->([\s\S]*?)<!-- \/footer -->/);
const mobileMenuMatch = indexHtml.match(/<!-- Mobile Menu -->([\s\S]*?)<!-- \/Mobile Menu -->/);

if (!headerMatch || !footerMatch || !mobileMenuMatch) {
    console.error("Could not find all snippets.");
    process.exit(1);
}

// Remove the "active" class from header and footer to make it universal.
// We'll dynamically assign "active" class based on current page url.
let headerContent = headerMatch[0];
headerContent = headerContent.replace(/class="item-link link1 active"/g, 'class="item-link link1"');

// Create the JS components with document.write
const makeJs = (html) => {
    return `document.write(\`\n${html.replace(/`/g, '\\`')}\n\`);
    
    // Tiny script to add active class based on URL
    setTimeout(() => {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('a[href="' + path + '"]').forEach(a => {
            if (a.classList.contains('item-link')) {
                a.classList.add('active');
            }
        });
    }, 100);
    `;
};

const makeJsSimple = (html) => {
    return `document.write(\`\n${html.replace(/`/g, '\\`')}\n\`);`;
};

const jsDir = 'c:/Users/yogesh/Documents/yo/nenfx/nenfx/assets/js';
fs.writeFileSync(path.join(jsDir, 'header.js'), makeJs(headerContent));
fs.writeFileSync(path.join(jsDir, 'footer.js'), makeJsSimple(footerMatch[0]));
fs.writeFileSync(path.join(jsDir, 'mobile-menu.js'), makeJsSimple(mobileMenuMatch[0]));

// Go through all HTML files and apply replacements
htmlFiles.forEach(file => {
    const filePath = path.join('c:/Users/yogesh/Documents/yo/nenfx/nenfx', file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace header 
    const headerPattern = /<!-- Header -->([\s\S]*?)<!-- \/Header -->/;
    if (headerPattern.test(content)) {
        content = content.replace(headerPattern, '<!-- Header -->\n<script src="assets/js/header.js"></script>\n<!-- /Header -->');
    }

    // Replace footer
    const footerPattern = /<!-- footer -->([\s\S]*?)<!-- \/footer -->/;
    if (footerPattern.test(content)) {
        content = content.replace(footerPattern, '<!-- footer -->\n<script src="assets/js/footer.js"></script>\n<!-- /footer -->');
    }

    // Replace mobile menu
    const mobileMenuPattern = /<!-- Mobile Menu -->([\s\S]*?)<!-- \/Mobile Menu -->/;
    if (mobileMenuPattern.test(content)) {
        content = content.replace(mobileMenuPattern, '<!-- Mobile Menu -->\n<script src="assets/js/mobile-menu.js"></script>\n<!-- /Mobile Menu -->');
    }

    // Remove Left Bar & Setting Color entirely 
    const settingColorPattern = /<!-- Left Bar -->([\s\S]*?)<!-- \/Setting Color -->/;
    if (settingColorPattern.test(content)) {
        content = content.replace(settingColorPattern, '');
    }
    // Just in case they are separated
    const leftBarPattern = /<!-- Left Bar -->([\s\S]*?)<!-- Left Bar -->/g;
    content = content.replace(leftBarPattern, '');
    const offCanvasPattern = /<!-- Setting Color -->([\s\S]*?)<!-- \/Setting Color -->/g;
    content = content.replace(offCanvasPattern, '');

    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
});

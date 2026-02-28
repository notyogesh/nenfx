
const fs = require('fs');
const cssFilePath = 'c:/Users/yogesh/Documents/yo/nenfx/nenfx/assets/css/styles.css';

let css = fs.readFileSync(cssFilePath, 'utf8');

const navStyles = `

/* Making Navbar Fixed */
.tf-header.header2, .tf-header {
    position: fixed !important;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000 !important;
    background-color: rgba(9, 9, 11, 0.95) !important;
    backdrop-filter: blur(10px) !important;
    padding-top: 15px !important;
    padding-bottom: 15px !important;
    margin-bottom: 0 !important;
}

body {
    padding-top: 80px; 
}
`;

if (!css.includes('/* Making Navbar Fixed */')) {
    fs.appendFileSync(cssFilePath, navStyles);
}

const fs = require('fs');

const blogFiles = ['blog-standard.html', 'blog-single.html', 'index.html'];

blogFiles.forEach(file => {
    try {
        const filePath = 'c:/Users/yogesh/Documents/yo/nenfx/nenfx/' + file;
        if (!fs.existsSync(filePath)) return;
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Exact string replacements to align with digital marketing in chennai
        content = content.replace(/Helve Tica Website Redesign/g, 'Top Web Development Practices in Chennai');
        content = content.replace(/X-direct Mobile App/g, 'Digital Marketing Strategies for 2026');
        content = content.replace(/UIXOR Agency Website/g, 'Local SEO Benefits for Chennai Businesses');
        content = content.replace(/Website Design/g, 'Web Development');

        // Tags Update
        content = content.replace(/Stakeholder/g, 'Digital Marketing');
        content = content.replace(/Value model/g, 'SEO Strategy');
        content = content.replace(/Data readiness/g, 'Web Apps');
        
        fs.writeFileSync(filePath, content);
        console.log("Updated blog texts in " + file);
    } catch(e) {
        console.error(e);
    }
});

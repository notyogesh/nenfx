const fs = require('fs');

// 1. Update about.html FAQ
let aboutHtml = fs.readFileSync('c:/Users/yogesh/Documents/yo/nenfx/nenfx/about.html', 'utf8');

const newFaqContent = `
                            <div class="accordion-asked-item effectFade fadeRotateX">
                                <div class="accordion-asked-title" id="asked1">
                                    <button class="accordion-button text-body-1 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                                        Why choose Nenfx as your web development company?
                                        <span class="right-icon"></span>
                                    </button>
                                </div>
                                <div id="collapse1" role="region" class="accordion-collapse collapse show" aria-labelledby="asked1" data-bs-parent="#accordion-asked">
                                    <div class="accordion-body">
                                        As a premier web development company, we combine deep technical expertise with stunning design to deliver robust, scalable websites. Our solutions are custom-tailored to enhance your digital presence and drive business success.
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-asked-item effectFade fadeRotateX" data-delay="0.1">
                                <div class="accordion-asked-title" id="asked2">
                                    <button class="accordion-button text-body-1 fw-semibold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                                        How long does a web development company usually take to build a site?
                                        <span class="right-icon"></span>
                                    </button>
                                </div>
                                <div id="collapse2" role="region" class="accordion-collapse collapse" aria-labelledby="asked2" data-bs-parent="#accordion-asked">
                                    <div class="accordion-body">
                                        The timeline varies depending on the complexity of the project, but as an agile web development company, we typically launch v1 within 4 to 8 weeks after the initial strategy phase.
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-asked-item effectFade fadeRotateX" data-delay="0.2">
                                <div class="accordion-asked-title" id="asked3">
                                    <button class="accordion-button text-body-1 fw-semibold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                                        What technologies does your web development company use?
                                        <span class="right-icon"></span>
                                    </button>
                                </div>
                                <div id="collapse3" role="region" class="accordion-collapse collapse" aria-labelledby="asked3" data-bs-parent="#accordion-asked">
                                    <div class="accordion-body">
                                        We utilize a modern, full-stack approach including React, Next.js, Node.js, and robust backend systems to ensure your product is fast, secure, and ready to scale.
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-asked-item effectFade fadeRotateX" data-delay="0.3">
                                <div class="accordion-asked-title" id="asked4">
                                    <button class="accordion-button text-body-1 fw-semibold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                                        Do you provide ongoing support after launch?
                                        <span class="right-icon"></span>
                                    </button>
                                </div>
                                <div id="collapse4" role="region" class="accordion-collapse collapse" aria-labelledby="asked4" data-bs-parent="#accordion-asked">
                                    <div class="accordion-body">
                                        Absolutely. A reliable web development company doesn't stop at deployment. We offer continuous maintenance, SEO optimization, and feature updates to keep your platform running smoothly.
                                    </div>
                                </div>
                            </div>
`;

// Extract FAQ container replacing its content
const faqPattern = /<div class="accordion-asked-item effectFade fadeRotateX">[\s\S]*?(?=<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<!-- \/section-faqs -->)/;
if (faqPattern.test(aboutHtml)) {
    aboutHtml = aboutHtml.replace(faqPattern, newFaqContent);
    fs.writeFileSync('c:/Users/yogesh/Documents/yo/nenfx/nenfx/about.html', aboutHtml);
    console.log("Updated about.html FAQs");
}

// 2. Update blog titles/texts across all blog files
const blogFiles = ['blog-standard.html', 'blog-single.html', 'blog-two-columns.html', 'blog-three-columns.html', 'index.html'];

blogFiles.forEach(file => {
    try {
        const filePath = 'c:/Users/yogesh/Documents/yo/nenfx/nenfx/' + file;
        if (!fs.existsSync(filePath)) return;
        let content = fs.readFileSync(filePath, 'utf8');
        
        // General text replacements for blog excerpts/titles to focus on digital marketing & web dev in chennai
        content = content.replace(/12 mistakes to avoid when building AI features/gi, '12 Mistakes to Avoid in Web Development Projects');
        content = content.replace(/AI adoption in enterprise/gi, 'Digital Marketing Trends in Chennai');
        content = content.replace(/How to evaluate LLM accuracy/gi, 'Top SEO Strategies for Chennai Businesses');
        content = content.replace(/Top 5 LLM use cases/gi, 'Top 5 Local SEO Tactics for Chennai');
        content = content.replace(/From prototype to production/gi, 'Why Your Chennai Business Needs a New Website');
        content = content.replace(/Enterprise AI strategy/gi, 'Digital Marketing Strategy for Local Brands');
        content = content.replace(/AI strategy/gi, 'Digital Marketing');
        content = content.replace(/AI features/gi, 'Web Development Features');
        content = content.replace(/LLM/gi, 'Digital Marketing');
        
        fs.writeFileSync(filePath, content);
        console.log("Updated " + file);
    } catch(e) {
        console.error(e);
    }
});

console.log('Done!');

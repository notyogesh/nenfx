const fs = require('fs');
const path = require('path');
const dir = path.resolve('c:/Users/yogesh/Documents/yo/nenfx/nenfx');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

for(const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  
  // Home
  content = content.replace(/<li class="menu-item has-child">\s*<a href="#" class="item-link link1(.*?)">Home<\/a>[\s\S]*?<\/ul>\s*<\/li>/g, 
    '<li class="menu-item">\n                            <a href="index.html" class="item-link link1$1">Home</a>\n                        </li>');
    
  // Services
  content = content.replace(/<li class="menu-item has-child">\s*<a href="#" class="item-link link1(.*?)">Services<\/a>[\s\S]*?<\/ul>\s*<\/li>/g, 
    '<li class="menu-item">\n                            <a href="service.html" class="item-link link1$1">Services</a>\n                        </li>');

  // Works
  content = content.replace(/<li class="menu-item has-child">\s*<a href="#" class="item-link link1(.*?)">Works<\/a>[\s\S]*?<\/ul>\s*<\/li>/g, 
    '<li class="menu-item">\n                            <a href="work.html" class="item-link link1$1">Works</a>\n                        </li>');

  // Blog
  content = content.replace(/<li class="menu-item has-child">\s*<a href="#" class="item-link link1(.*?)">Blog<\/a>[\s\S]*?<\/ul>\s*<\/li>/g, 
    '<li class="menu-item">\n                            <a href="blog-standard.html" class="item-link link1$1">Blog</a>\n                        </li>');

  // Mobile Menu adjustments
  content = content.replace(/<div class="has-sub-menu">\s*<a href="#dropdown-menu-index"(.*?)>\s*<span class="text">Home<\/span>\s*<\/a>[\s\S]*?<\/div>\s*<\/div>/g, 
    '<a href="index.html" class="mb-menu-link text-display-1">\n                                        <span class="text">Home</span>\n                                    </a>');

  content = content.replace(/<div class="has-sub-menu">\s*<a href="#dropdown-menu-1"(.*?)>\s*<span class="text">Works<\/span>\s*<\/a>[\s\S]*?<\/div>\s*<\/div>/g, 
    '<a href="work.html" class="mb-menu-link text-display-1">\n                                        <span class="text">Works</span>\n                                    </a>');
    
  content = content.replace(/<div class="has-sub-menu">\s*<a href="#dropdown-menu-2"(.*?)>\s*<span class="text">Services<\/span>\s*<\/a>[\s\S]*?<\/div>\s*<\/div>/g, 
    '<a href="service.html" class="mb-menu-link text-display-1">\n                                        <span class="text">Services</span>\n                                    </a>');
    
  content = content.replace(/<div class="has-sub-menu">\s*<a href="#dropdown-menu-3"(.*?)>\s*<span class="text">Blog<\/span>\s*<\/a>[\s\S]*?<\/div>\s*<\/div>/g, 
    '<a href="blog-standard.html" class="mb-menu-link text-display-1">\n                                        <span class="text">Blog</span>\n                                    </a>');

  fs.writeFileSync(path.join(dir, file), content);
}

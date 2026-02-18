
const posts = [
    {
        title: "The Future of Web Assembly",
        excerpt: "WebAssembly (Wasm) is changing the game for web performance. It allows code written in languages like C++ and Rust to run on the web at near-native speed. This opens up possibilities for complex applications like video editing and 3D rendering directly in the browser.",
        date: "Feb 12, 2026",
        tag: "Performance"
    },
    {
        title: "Understanding CSS Grid",
        excerpt: "CSS Grid Layout excels at dividing a page into major regions or defining the relationship in terms of size, position, and layer, between parts of a control built from HTML primitives. It is the most powerful layout system available in CSS.",
        date: "Feb 15, 2026",
        tag: "Design"
    },
    {
        title: "JavaScript vs. TypeScript",
        excerpt: "While JavaScript remains the core language of the web, TypeScript has seen massive adoption. By adding static typing, TypeScript helps developers catch errors early and improves code maintainability in large codebases.",
        date: "Feb 18, 2026",
        tag: "Development"
    }
];


function renderContent() {
    const container = document.getElementById('content-container');

    
        
        posts.forEach(post => {
            
            const article = document.createElement('article');
            article.className = 'card';

            
            const h2 = document.createElement('h2');
            h2.textContent = post.title;

            
            const p = document.createElement('p');
            p.textContent = post.excerpt;

            
            const metaDiv = document.createElement('div');
            metaDiv.className = 'card-meta';

            
            const dateSpan = document.createElement('span');
            dateSpan.textContent = `Posted: ${post.date}`;

            
            const tagSpan = document.createElement('span');
            tagSpan.className = 'tag';
            tagSpan.textContent = post.tag;

            
            metaDiv.appendChild(dateSpan);
            metaDiv.appendChild(tagSpan);
            
            article.appendChild(h2);
            article.appendChild(p);
            article.appendChild(metaDiv);

            
            container.appendChild(article);
        });

    
}


document.addEventListener('DOMContentLoaded', renderContent);
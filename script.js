// Since publications are now directly in HTML for SEO, 
// we only need JavaScript for optional enhancements

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Highlight your name in author lists for better visibility
    highlightAuthorName("Can Gümeli");
    
    // You can add more interactive features here
    // For example, filtering publications by year or venue
});

// Function to highlight your name in author lists
function highlightAuthorName(authorName) {
    const authorElements = document.querySelectorAll('.publication-authors');
    authorElements.forEach(element => {
        const text = element.innerHTML;
        const highlightedText = text.replace(
            new RegExp(`\\b${authorName}\\b`, 'g'),
            `<strong>${authorName}</strong>`
        );
        element.innerHTML = highlightedText;
    });
}

// Optional: Add smooth scrolling to publications section
function scrollToPublications() {
    const publicationsSection = document.querySelector('.publications-section');
    if (publicationsSection) {
        publicationsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Optional: Add publication filtering functionality
function filterPublicationsByYear(year) {
    const publications = document.querySelectorAll('.publication-item');
    publications.forEach(pub => {
        const pubYear = pub.querySelector('.publication-year').textContent;
        if (year === 'all' || pubYear === year) {
            pub.style.display = 'block';
        } else {
            pub.style.display = 'none';
        }
    });
}

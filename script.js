// Get all necessary elements from the DOM
const form = document.getElementById('profile-form');
const nameInput = document.getElementById('name');
const jobTitleInput = document.getElementById('job-title');
const bioInput = document.getElementById('bio');
const pictureInput = document.getElementById('profile-picture');
const colorInput = document.getElementById('card-color');
const likeBtn = document.getElementById('like-btn');

const card = document.getElementById('profile-card');
const cardName = document.getElementById('card-name');
const cardJobTitle = document.getElementById('card-job-title');
const cardBio = document.getElementById('card-bio');
const cardImg = document.getElementById('card-img');
const likeCountSpan = document.getElementById('like-count');

// Initialize like counter
let likeCount = 0;

// Set initial placeholder values
cardName.textContent = 'Your Name';
cardJobTitle.textContent = 'Your Job Title';
cardBio.textContent = 'Your bio will appear here.';

// Set initial card border style to be invisible
card.style.border = '2px solid transparent';

// --- EVENT LISTENERS ---

/**
 * SUBMIT Event:
 * When the "Generate Profile Card" button is clicked, this function runs.
 * It prevents the form from reloading the page and updates the card with all input values.
 */
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission (page reload)
    
    // Update card with the final values from the form
    cardName.textContent = nameInput.value;
    cardJobTitle.textContent = jobTitleInput.value;
    cardBio.textContent = bioInput.value;
    
    // Update border style with selected color
    card.style.border = `2px solid ${colorInput.value}`;
    
    // Update like button background color to match selected color
    likeBtn.style.backgroundColor = colorInput.value;
    // Add contrasting text color for better visibility
    likeBtn.style.color = getContrastColor(colorInput.value);
    
    // Handle profile picture
    const file = pictureInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            cardImg.src = e.target.result;
        }
        reader.readAsDataURL(file);
    }
});

// Add this helper function to determine contrasting text color
function getContrastColor(hexcolor) {
    // Remove the # if present
    hexcolor = hexcolor.replace('#', '');
    
    // Convert hex to RGB
    const r = parseInt(hexcolor.substr(0,2),16);
    const g = parseInt(hexcolor.substr(2,2),16);
    const b = parseInt(hexcolor.substr(4,2),16);
    
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b)/255;
    
    // Return black or white based on luminance
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

/**
 * CLICK Event:
 * When the "Like" button is clicked, this function increments the counter
 * and updates the display.
 */
likeBtn.addEventListener('click', () => {
    likeCount++; // Increment the like count
    likeCountSpan.textContent = `${likeCount} like${likeCount !== 1 ? 's' : ''}`; // Update text, handle plural 's'
});

/**
 * MOUSEOVER and MOUSEOUT Events:
 * These are handled purely by CSS using the ":hover" pseudo-class for better performance.
 * See the ".card:hover" rule in style.css. It adds a subtle lift and shadow effect when you
 * move your mouse over the card (mouseover) and removes it when you move the mouse away (mouseout).
 */
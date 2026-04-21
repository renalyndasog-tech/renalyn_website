 

// Get all menu buttons
const menuButtons = document.querySelectorAll('.menu-btn');
        
// Get the active line element
const activeLine = document.querySelector('.active-line');

// Add event listener to each menu button
menuButtons.forEach(button => {
  button.addEventListener('click', function() {
    // Remove 'active' class from all menu buttons
    menuButtons.forEach(button => button.classList.remove('active'));
    // Add 'active' class to the clicked menu button
    this.classList.add('active');
    // Move the active line to the clicked menu button
    const buttonRect = this.getBoundingClientRect();
    activeLine.style.width = buttonRect.width + 'px';
    activeLine.style.transform = `translateX(${buttonRect.left}px)`;
  });
});
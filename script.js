// Select all minus and plus buttons
const minusButtons = document.querySelectorAll('.qty-btn.minus');
const plusButtons = document.querySelectorAll('.qty-btn.plus');

// Add event listeners to all minus buttons
minusButtons.forEach(button => {
    button.addEventListener('click', function() {
        const qtySpan = this.nextElementSibling;
        let currentQty = parseInt(qtySpan.textContent);
        
        if (currentQty > 1) {
            qtySpan.textContent = currentQty - 1;
        }
    });
});

// Add event listeners to all plus buttons
plusButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Find the specific quantity span next to this button (previous sibling for plus)
        const qtySpan = this.previousElementSibling;
        let currentQty = parseInt(qtySpan.textContent);
        
        qtySpan.textContent = currentQty + 1;
    });
});
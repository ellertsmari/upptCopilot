// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Todo list loaded successfully!');
    
    // Handle todo item clicks to open modals
    const todoItems = document.querySelectorAll('.todo-item');
    
    todoItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't open modal if clicking the checkbox
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL') {
                return;
            }
            
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.classList.add('active');
            }
        });
    });
    
    // Handle checkbox changes
    const checkboxes = document.querySelectorAll('.todo-checkbox input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function(e) {
            e.stopPropagation();
            const todoItem = this.closest('.todo-item');
            const todoText = todoItem.querySelector('.todo-text');
            
            if (this.checked) {
                todoText.style.textDecoration = 'line-through';
                todoText.style.opacity = '0.6';
            } else {
                todoText.style.textDecoration = 'none';
                todoText.style.opacity = '1';
            }
        });
    });
    
    // Close modal when clicking the X
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
        });
    });
    
    // Close modal when clicking outside the modal dialog
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        }
    });
    
    // Handle image loading errors
    const images = document.querySelectorAll('.modal-image');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.error(`Failed to load image: ${this.src}`);
            this.style.display = 'none';
            const modalBody = this.closest('.modal-body');
            if (modalBody) {
                const notice = document.createElement('div');
                notice.style.padding = '20px';
                notice.style.background = '#f0f0f0';
                notice.style.borderRadius = '8px';
                notice.style.marginBottom = '1.5rem';
                notice.style.textAlign = 'center';
                notice.style.color = '#666';
                notice.textContent = 'Mynd ekki fundin';
                modalBody.insertBefore(notice, modalBody.firstChild);
            }
        });
    });
});

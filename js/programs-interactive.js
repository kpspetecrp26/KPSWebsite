document.addEventListener('DOMContentLoaded', function () {

    const categoryButtons = document.querySelectorAll(
        '.program-category-btn[data-program]'
    );

    const programPanels = document.querySelectorAll(
        '.program-panel[data-panel]'
    );

    const detailsWrap = document.querySelector('.program-details-wrap');

    if (!categoryButtons.length || !programPanels.length || !detailsWrap) {
        return;
    }

    categoryButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const targetId = this.getAttribute('aria-controls');
            const targetPanel = document.getElementById(targetId);

            if (!targetPanel) return;

            // Show the programme content container
            detailsWrap.hidden = false;

            // Hide all programme panels
            programPanels.forEach(function (panel) {
                panel.hidden = true;
            });

            // Reset all category buttons
            categoryButtons.forEach(function (item) {
                item.setAttribute('aria-expanded', 'false');
            });

            // Display the selected category
            targetPanel.hidden = false;
            this.setAttribute('aria-expanded', 'true');

            // Scroll to the selected content
            detailsWrap.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        });

    });

});
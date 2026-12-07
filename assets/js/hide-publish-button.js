/**
 * Masque définitivement le bouton "Publier" pour les posts archivés
 */
wp.domReady(() => {
    const { select, subscribe } = wp.data;

    // Observer les changements d'état dans l'éditeur
    const unsubscribe = subscribe(() => {
        const postStatus = select('core/editor').getCurrentPost()?.status;

        if (postStatus === 'archived') {
            // Cacher le bouton principal
            const publishButton = document.querySelector('.editor-post-publish-button__button, [aria-label="Publier"]');
            if (publishButton) publishButton.style.display = 'none';

            // Optionnel : Désactiver le clic pour éviter toute action cachée
            publishButton?.setAttribute('disabled', 'true');

            // Cacher le panneau latéral (si nécessaire)
            const publishPanel = document.querySelector('.editor-post-publish-panel__toggle');
            if (publishPanel) publishPanel.style.display = 'none';
        }
    });
});
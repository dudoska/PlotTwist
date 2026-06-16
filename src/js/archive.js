document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('archive-grid');
    if (!grid) return;

    try {
        const response = await fetch('/api/events');
        if (!response.ok) throw new Error('Ошибка сети при получении архива');
        const events = await response.json();

        grid.innerHTML = '';

        events.forEach((eventText) => {
            const card = document.createElement('div');
            card.className = 'archive-card';

            const textEl = document.createElement('p');
            textEl.className = 'card-text';
            textEl.textContent = eventText;
            card.appendChild(textEl);

            const reactionsWrapper = document.createElement('div');
            reactionsWrapper.className = 'reactions-wrapper';

            const reactions = [
                { type: 'epic', emoji: '⚡', count: Math.floor(Math.random() * 35) + 5 },
                { type: 'stupid', emoji: '🤡', count: Math.floor(Math.random() * 20) + 2 },
                { type: 'romantic', emoji: '❤️', count: Math.floor(Math.random() * 25) + 3 }
            ];

            reactions.forEach(reaction => {
                const btn = document.createElement('button');
                btn.className = 'reaction-btn';
                btn.innerHTML = `<span>${reaction.emoji}</span><span class="count">${reaction.count}</span>`;

                let clicked = false;
                btn.addEventListener('click', () => {
                    const countSpan = btn.querySelector('.count');
                    if (!clicked) {
                        reaction.count++;
                        btn.classList.add('active');
                        clicked = true;
                    } else {
                        reaction.count--;
                        btn.classList.remove('active');
                        clicked = false;
                    }
                    countSpan.textContent = reaction.count;
                });

                reactionsWrapper.appendChild(btn);
            });

            card.appendChild(reactionsWrapper);
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Ошибка при загрузке событий архива:', error);
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--color-red-alert); font-family: var(--font-console);">Не удалось загрузить архив событий. Убедитесь, что сервер запущен.</p>`;
    }
});
// ui.js — Title screen, HUD, game over, win screen
const UI = (() => {

    // Simple pixel font — draw text using canvas fillRect for retro look
    // We'll use the built-in canvas font but styled retro
    function drawText(ctx, text, x, y, size = 16, color = '#FFFFFF', align = 'left') {
        ctx.save();
        ctx.font = `bold ${size}px monospace`;
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';

        // Drop shadow
        ctx.fillStyle = '#00000088';
        ctx.fillText(text, x + 2, y + 2);

        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
        ctx.restore();
    }

    function drawTitleScreen(ctx, w, h, frame) {
        // Background
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1A0E08');
        grad.addColorStop(0.5, '#4A2E1A');
        grad.addColorStop(1, '#8B5E3C');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Animated stars
        ctx.fillStyle = '#FFD700';
        for (let i = 0; i < 30; i++) {
            const sx = (i * 73 + frame * 0.2) % w;
            const sy = (i * 47 + Math.sin(frame * 0.02 + i) * 10) % (h * 0.5);
            const size = (Math.sin(frame * 0.05 + i) + 1) * 1.5 + 1;
            ctx.fillRect(sx, sy, size, size);
        }

        // Title
        const bounce = Math.sin(frame * 0.04) * 8;
        drawText(ctx, 'PIZZA QUEST', w / 2, 100 + bounce, 48, '#FFD700', 'center');
        drawText(ctx, 'Flames of the', w / 2, 155, 20, '#E8A040', 'center');
        drawText(ctx, 'Enchanted Forest', w / 2, 180, 28, '#C87533', 'center');

        // Draw a big pizza sprite in the center
        const pizzaX = w / 2 - 8 * Sprites.SCALE;
        const pizzaY = 210 + Math.sin(frame * 0.03) * 5;
        Sprites.render(ctx, Sprites.data.pizzaRight, pizzaX, pizzaY);

        // Instructions
        const blink = Math.floor(frame / 30) % 2;
        if (blink) {
            drawText(ctx, 'PRESS ENTER OR SPACE TO START', w / 2, 330, 16, '#FFFFFF', 'center');
        }

        // Controls info
        drawText(ctx, 'CONTROLS:', w / 2, 370, 14, '#DAA520', 'center');
        drawText(ctx, 'Arrow Keys / WASD = Move & Jump', w / 2, 390, 12, '#D4884A', 'center');
        drawText(ctx, 'F or Z = Pepperoni Fireball', w / 2, 408, 12, '#D4884A', 'center');

        // Credits
        drawText(ctx, 'Designed by the Mann Family', w / 2, 445, 11, '#8B5E3C', 'center');
        drawText(ctx, 'April \u2022 Justin \u2022 Nick \u2022 Connor', w / 2, 462, 11, '#A67B5B', 'center');
    }

    function drawHUD(ctx, w, player, levelIndex, levelName) {
        // Semi-transparent bar
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, w, 36);

        // Lives (hearts)
        for (let i = 0; i < player.lives; i++) {
            Sprites.render(ctx, Sprites.data.heart, 8 + i * 36, 4, 3);
        }

        // Score
        drawText(ctx, `SCORE: ${player.score}`, 140, 18, 14, '#FFD700', 'left');

        // Level name
        const levelLabel = levelIndex === -1 ? 'SECRET!' : `LV ${levelIndex + 1}`;
        drawText(ctx, levelLabel, w / 2, 12, 12, '#E8A040', 'center');
        drawText(ctx, levelName, w / 2, 28, 10, '#D4884A', 'center');

        // Fireball cooldown indicator
        if (player.fireCooldown > 0) {
            const pct = player.fireCooldown / 20;
            ctx.fillStyle = '#333';
            ctx.fillRect(w - 70, 8, 60, 8);
            ctx.fillStyle = '#E74C3C';
            ctx.fillRect(w - 70, 8, 60 * (1 - pct), 8);
        } else {
            drawText(ctx, '[F] FIRE!', w - 40, 22, 10, '#E74C3C', 'center');
        }
    }

    function drawGameOver(ctx, w, h, player, frame) {
        // Dark overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(0, 0, w, h);

        const shake = Math.sin(frame * 0.1) * 2;
        drawText(ctx, 'GAME OVER', w / 2 + shake, h / 2 - 60, 48, '#E74C3C', 'center');
        drawText(ctx, `Final Score: ${player.score}`, w / 2, h / 2, 20, '#FFD700', 'center');

        const blink = Math.floor(frame / 25) % 2;
        if (blink) {
            drawText(ctx, 'PRESS ENTER OR SPACE TO RETRY', w / 2, h / 2 + 60, 16, '#FFFFFF', 'center');
        }
    }

    function drawWinScreen(ctx, w, h, player, frame) {
        // Victory gradient
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1A0533');
        grad.addColorStop(0.3, '#2C1810');
        grad.addColorStop(1, '#DAA520');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Confetti
        for (let i = 0; i < 50; i++) {
            const cx = (i * 61 + frame * 1.5) % w;
            const cy = (i * 43 + frame * 0.8 + Math.sin(frame * 0.03 + i) * 20) % h;
            const colors = ['#FFD700', '#E74C3C', '#2ECC71', '#3498DB', '#F39C12'];
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillRect(cx, cy, 4, 4);
        }

        const bounce = Math.sin(frame * 0.05) * 5;
        drawText(ctx, 'YOU WIN!', w / 2, 80 + bounce, 52, '#FFD700', 'center');
        drawText(ctx, 'The Enchanted Forest is Saved!', w / 2, 130, 18, '#E8A040', 'center');

        // Pizza hero celebration
        Sprites.render(ctx, Sprites.data.pizzaRight, w / 2 - 32, 155 + Math.sin(frame * 0.06) * 8);

        drawText(ctx, `Final Score: ${player.score}`, w / 2, 240, 24, '#FFFFFF', 'center');

        // Family credits
        drawText(ctx, '--- DESIGNED BY ---', w / 2, 290, 14, '#DAA520', 'center');
        drawText(ctx, 'April \u2022 Justin \u2022 Nick \u2022 Connor', w / 2, 312, 16, '#FFD700', 'center');
        drawText(ctx, 'The Mann Family', w / 2, 335, 14, '#E8A040', 'center');

        drawText(ctx, 'Theme: April | Genre: Justin', w / 2, 365, 10, '#A67B5B', 'center');
        drawText(ctx, 'Hero: Nick | Powers: Connor', w / 2, 380, 10, '#A67B5B', 'center');
        drawText(ctx, 'Style: April | Enemies: Justin', w / 2, 395, 10, '#A67B5B', 'center');
        drawText(ctx, 'Goal: Nick | Secret: Connor', w / 2, 410, 10, '#A67B5B', 'center');

        const blink = Math.floor(frame / 30) % 2;
        if (blink) {
            drawText(ctx, 'PRESS ENTER TO PLAY AGAIN', w / 2, 450, 14, '#FFFFFF', 'center');
        }
    }

    function drawLevelIntro(ctx, w, h, levelName, levelIndex, frame) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, w, h);

        const label = levelIndex === -1 ? 'SECRET LEVEL' : `LEVEL ${levelIndex + 1}`;
        const scale = Math.min(1, frame / 20);
        ctx.save();
        ctx.translate(w / 2, h / 2 - 20);
        ctx.scale(scale, scale);
        drawText(ctx, label, 0, 0, 36, '#FFD700', 'center');
        ctx.restore();
        drawText(ctx, levelName, w / 2, h / 2 + 30, 18, '#E8A040', 'center');
    }

    function drawSecretMessage(ctx, w, h, frame) {
        const alpha = Math.max(0, 1 - frame / 120);
        if (alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        drawText(ctx, 'SECRET WARP ZONE FOUND!', w / 2, h / 2, 28, '#D2B4DE', 'center');
        drawText(ctx, "Connor's Bonus Level!", w / 2, h / 2 + 35, 20, '#9B59B6', 'center');
        ctx.restore();
    }

    return {
        drawTitleScreen,
        drawHUD,
        drawGameOver,
        drawWinScreen,
        drawLevelIntro,
        drawSecretMessage,
        drawText,
    };
})();

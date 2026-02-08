// sprites.js — Pixel art sprite definitions
// All sprites are 16x16 pixel grids (or noted otherwise), rendered at 4x scale
// '_' = transparent, colors are hex strings
// Warm autumn palette: golds, oranges, deep reds, browns, greens

const Sprites = (() => {
    const SCALE = 4;
    const TILE = 16;
    const _ = null; // transparent

    // Warm Autumn Palette
    const P = {
        // Pizza colors
        crust:    '#D4A054',
        crustDk:  '#B8863C',
        cheese:   '#F5D442',
        cheeseDk: '#D4B832',
        sauce:    '#C0392B',
        pep:      '#E74C3C',
        pepDk:    '#A93226',
        eye:      '#FFFFFF',
        pupil:    '#2C1810',
        mouth:    '#8B3A2A',

        // Forest / ground
        grass:    '#6B8C42',
        grassDk:  '#4A6B2A',
        dirt:     '#8B5E3C',
        dirtDk:   '#6B4226',
        dirtLt:   '#A67B5B',
        trunk:    '#6B4226',
        trunkDk:  '#4A2E1A',
        leaf:     '#C87533',
        leafDk:   '#A65D22',
        leafLt:   '#E8A040',
        leafRed:  '#C0392B',
        leafGold: '#DAA520',

        // Sky / BG
        skyTop:   '#4A6FA5',
        skyBot:   '#D4884A',
        sunset:   '#E8A040',

        // Mushroom enemies
        mushCap:  '#C0392B',
        mushCapLt:'#E74C3C',
        mushSpot: '#F5D442',
        mushStem: '#F0E6D2',
        mushStemDk:'#D4C8B4',
        mushEye:  '#2C1810',

        // Collectibles
        gold:     '#FFD700',
        goldDk:   '#DAA520',
        goldLt:   '#FFE44D',

        // Boss
        bossCap:  '#6B1A1A',
        bossCapLt:'#8B2A2A',
        bossEye:  '#FF4444',

        // UI
        white:    '#FFFFFF',
        black:    '#2C1810',
        heart:    '#E74C3C',

        // Secret portal
        portal1:  '#9B59B6',
        portal2:  '#8E44AD',
        portal3:  '#D2B4DE',
    };

    // Pizza hero - facing right (16x16)
    const pizzaRight = [
        [_,_,_,_,_,_,_,P.cheese,P.cheese,_,_,_,_,_,_,_],
        [_,_,_,_,_,_,P.cheese,P.cheese,P.cheese,P.cheese,_,_,_,_,_,_],
        [_,_,_,_,_,P.crust,P.cheese,P.cheese,P.cheese,P.cheese,P.crust,_,_,_,_,_],
        [_,_,_,_,P.crust,P.cheese,P.cheese,P.sauce,P.cheese,P.cheese,P.cheese,P.crust,_,_,_,_],
        [_,_,_,P.crust,P.cheese,P.cheese,P.pep,P.sauce,P.sauce,P.cheese,P.cheese,P.cheese,P.crust,_,_,_],
        [_,_,P.crust,P.cheese,P.cheese,P.sauce,P.sauce,P.cheese,P.sauce,P.pep,P.cheese,P.cheese,P.cheese,P.crust,_,_],
        [_,P.crust,P.cheese,P.cheese,P.eye,P.eye,P.cheese,P.cheese,P.cheese,P.cheese,P.eye,P.eye,P.cheese,P.cheese,P.crust,_],
        [_,P.crust,P.cheese,P.cheese,P.pupil,P.eye,P.cheese,P.cheese,P.cheese,P.cheese,P.pupil,P.eye,P.cheese,P.cheese,P.crust,_],
        [P.crustDk,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.crustDk],
        [P.crustDk,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.mouth,P.mouth,P.mouth,P.mouth,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.crustDk],
        [_,P.crustDk,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crustDk,_],
        [_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],
        [_,_,_,P.crustDk,P.crustDk,_,_,_,_,_,_,P.crustDk,P.crustDk,_,_,_],
        [_,_,P.crustDk,P.crust,P.crust,P.crustDk,_,_,_,_,P.crustDk,P.crust,P.crust,P.crustDk,_,_],
        [_,_,P.crustDk,P.crust,P.crust,P.crustDk,_,_,_,_,P.crustDk,P.crust,P.crust,P.crustDk,_,_],
        [_,P.crustDk,P.crustDk,P.crustDk,P.crustDk,P.crustDk,_,_,_,_,P.crustDk,P.crustDk,P.crustDk,P.crustDk,P.crustDk,_],
    ];

    // Pizza hero - facing left (mirror)
    const pizzaLeft = pizzaRight.map(row => [...row].reverse());

    // Pizza jumping frame (squished vertically, arms up)
    const pizzaJump = [
        [_,_,_,_,_,_,_,P.cheese,P.cheese,_,_,_,_,_,_,_],
        [_,_,_,_,_,P.crust,P.cheese,P.cheese,P.cheese,P.cheese,P.crust,_,_,_,_,_],
        [_,_,_,P.crust,P.cheese,P.cheese,P.cheese,P.sauce,P.cheese,P.cheese,P.cheese,P.crust,_,_,_,_],
        [_,_,P.crust,P.cheese,P.cheese,P.pep,P.sauce,P.sauce,P.pep,P.cheese,P.cheese,P.cheese,P.crust,_,_,_],
        [_,P.crust,P.cheese,P.cheese,P.eye,P.eye,P.cheese,P.cheese,P.cheese,P.eye,P.eye,P.cheese,P.cheese,P.crust,_,_],
        [_,P.crust,P.cheese,P.cheese,P.pupil,P.eye,P.cheese,P.cheese,P.cheese,P.pupil,P.eye,P.cheese,P.cheese,P.crust,_,_],
        [P.crustDk,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.crustDk,_],
        [P.crustDk,P.cheese,P.cheese,P.cheese,P.cheese,P.mouth,P.mouth,P.mouth,P.mouth,P.cheese,P.cheese,P.cheese,P.cheese,P.cheese,P.crustDk,_],
        [_,P.crustDk,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crust,P.crustDk,_,_],
        [_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],
        [_,_,_,_,P.crustDk,P.crustDk,_,_,_,_,P.crustDk,P.crustDk,_,_,_,_],
        [_,_,_,P.crustDk,P.crust,P.crust,P.crustDk,_,P.crustDk,P.crust,P.crust,P.crustDk,_,_,_,_],
        [_,_,_,P.crustDk,P.crust,P.crust,P.crustDk,_,P.crustDk,P.crust,P.crust,P.crustDk,_,_,_,_],
        [_,_,_,_,P.crustDk,P.crustDk,_,_,_,P.crustDk,P.crustDk,_,_,_,_,_],
        [_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],
        [_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],
    ];

    // Pepperoni fireball (8x8)
    const pepperoni = [
        [_,_,P.pepDk,P.pepDk,P.pepDk,P.pepDk,_,_],
        [_,P.pepDk,P.pep,P.pep,P.pep,P.pep,P.pepDk,_],
        [P.pepDk,P.pep,P.pep,P.cheese,P.pep,P.pep,P.pep,P.pepDk],
        [P.pepDk,P.pep,P.cheese,P.cheese,P.pep,P.pep,P.pep,P.pepDk],
        [P.pepDk,P.pep,P.pep,P.pep,P.pep,P.cheese,P.pep,P.pepDk],
        [P.pepDk,P.pep,P.pep,P.pep,P.cheese,P.cheese,P.pep,P.pepDk],
        [_,P.pepDk,P.pep,P.pep,P.pep,P.pep,P.pepDk,_],
        [_,_,P.pepDk,P.pepDk,P.pepDk,P.pepDk,_,_],
    ];

    // Basic mushroom enemy (16x16)
    const mushroom = [
        [_,_,_,_,_,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,_,_,_,_,_],
        [_,_,_,P.mushCap,P.mushCap,P.mushCap,P.mushCapLt,P.mushCapLt,P.mushCap,P.mushCap,P.mushCap,P.mushCap,_,_,_,_],
        [_,_,P.mushCap,P.mushCap,P.mushSpot,P.mushSpot,P.mushCapLt,P.mushCap,P.mushCap,P.mushSpot,P.mushSpot,P.mushCap,P.mushCap,_,_,_],
        [_,P.mushCap,P.mushCap,P.mushSpot,P.mushSpot,P.mushSpot,P.mushCap,P.mushCap,P.mushCap,P.mushSpot,P.mushSpot,P.mushSpot,P.mushCap,P.mushCap,_,_],
        [_,P.mushCap,P.mushCap,P.mushCap,P.mushSpot,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushSpot,P.mushCap,P.mushCap,P.mushCap,_,_],
        [P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,_],
        [P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,P.mushCap,_],
        [_,_,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,_,_],
        [_,_,_,P.mushStem,P.mushStem,P.mushEye,P.mushEye,P.mushStem,P.mushStem,P.mushEye,P.mushEye,P.mushStem,P.mushStem,_,_,_],
        [_,_,_,P.mushStem,P.mushStem,P.mushStem,P.mushEye,P.mushStem,P.mushStem,P.mushStem,P.mushEye,P.mushStem,P.mushStem,_,_,_],
        [_,_,_,P.mushStemDk,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStemDk,_,_,_],
        [_,_,_,_,P.mushStemDk,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStemDk,_,_,_,_],
        [_,_,_,_,P.mushStemDk,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStemDk,_,_,_,_],
        [_,_,_,_,P.mushStemDk,P.mushStemDk,P.mushStem,P.mushStem,P.mushStem,P.mushStem,P.mushStemDk,P.mushStemDk,_,_,_,_],
        [_,_,_,P.mushStemDk,P.mushStemDk,_,_,_,_,_,_,P.mushStemDk,P.mushStemDk,_,_,_],
        [_,_,P.mushStemDk,P.mushStemDk,_,_,_,_,_,_,_,_,P.mushStemDk,P.mushStemDk,_,_],
    ];

    // Bouncing mushroom (slightly different colors - blue-ish spots)
    const bounceMushroom = mushroom.map(row => row.map(c => {
        if (c === P.mushSpot) return '#5DADE2';
        if (c === P.mushCapLt) return '#E74C3C';
        return c;
    }));

    // Spore mushroom (purple cap)
    const sporeMushroom = mushroom.map(row => row.map(c => {
        if (c === P.mushCap) return '#8E44AD';
        if (c === P.mushCapLt) return '#9B59B6';
        if (c === P.mushSpot) return '#D2B4DE';
        return c;
    }));

    // Spore projectile (6x6)
    const spore = [
        [_,_,P.portal1,P.portal1,_,_],
        [_,P.portal1,P.portal3,P.portal3,P.portal1,_],
        [P.portal1,P.portal3,P.portal3,P.portal3,P.portal3,P.portal1],
        [P.portal1,P.portal3,P.portal3,P.portal3,P.portal3,P.portal1],
        [_,P.portal1,P.portal3,P.portal3,P.portal1,_],
        [_,_,P.portal1,P.portal1,_,_],
    ];

    // Boss Mushroom King (32x32) - simplified to key shapes
    // We'll draw this procedurally in the render function for flexibility
    const bossData = {
        capColor: P.bossCap,
        capLight: P.bossCapLt,
        spotColor: P.leafGold,
        stemColor: P.mushStem,
        stemDark: P.mushStemDk,
        eyeColor: P.bossEye,
        width: 32,
        height: 32,
    };

    // Gold coin collectible (8x8)
    const coin = [
        [_,_,P.goldDk,P.goldDk,P.goldDk,P.goldDk,_,_],
        [_,P.goldDk,P.gold,P.gold,P.gold,P.gold,P.goldDk,_],
        [P.goldDk,P.gold,P.goldLt,P.gold,P.gold,P.gold,P.gold,P.goldDk],
        [P.goldDk,P.gold,P.goldLt,P.gold,P.gold,P.gold,P.gold,P.goldDk],
        [P.goldDk,P.gold,P.gold,P.gold,P.gold,P.goldLt,P.gold,P.goldDk],
        [P.goldDk,P.gold,P.gold,P.gold,P.gold,P.goldLt,P.gold,P.goldDk],
        [_,P.goldDk,P.gold,P.gold,P.gold,P.gold,P.goldDk,_],
        [_,_,P.goldDk,P.goldDk,P.goldDk,P.goldDk,_,_],
    ];

    // Heart (lives) (8x8)
    const heart = [
        [_,P.heart,P.heart,_,_,P.heart,P.heart,_],
        [P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart],
        [P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart],
        [P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart],
        [_,P.heart,P.heart,P.heart,P.heart,P.heart,P.heart,_],
        [_,_,P.heart,P.heart,P.heart,P.heart,_,_],
        [_,_,_,P.heart,P.heart,_,_,_],
        [_,_,_,_,_,_,_,_],
    ];

    // Ground tile (16x16)
    const groundTile = (() => {
        const t = [];
        for (let y = 0; y < 16; y++) {
            const row = [];
            for (let x = 0; x < 16; x++) {
                if (y < 2) {
                    row.push((x + y) % 3 === 0 ? P.grassDk : P.grass);
                } else if (y < 4) {
                    row.push(x % 5 === 0 ? P.grass : (x % 3 === 0 ? P.dirtLt : P.dirt));
                } else {
                    row.push((x + y) % 4 === 0 ? P.dirtDk : ((x * y) % 7 === 0 ? P.dirtLt : P.dirt));
                }
            }
            t.push(row);
        }
        return t;
    })();

    // Platform tile (16x16) - wooden platform
    const platformTile = (() => {
        const t = [];
        for (let y = 0; y < 16; y++) {
            const row = [];
            for (let x = 0; x < 16; x++) {
                if (y < 3) {
                    row.push(x % 8 === 0 ? P.trunkDk : P.trunk);
                } else if (y < 5) {
                    row.push(P.trunkDk);
                } else {
                    row.push(_);
                }
            }
            t.push(row);
        }
        return t;
    })();

    // Secret portal (16x16)
    const portal = (() => {
        const t = [];
        for (let y = 0; y < 16; y++) {
            const row = [];
            for (let x = 0; x < 16; x++) {
                const cx = x - 7.5, cy = y - 7.5;
                const dist = Math.sqrt(cx * cx + cy * cy);
                if (dist < 3) row.push(P.portal3);
                else if (dist < 5) row.push(P.portal1);
                else if (dist < 7) row.push(P.portal2);
                else if (dist < 8) row.push(P.portal1);
                else row.push(_);
            }
            t.push(row);
        }
        return t;
    })();

    // Pre-render sprite to offscreen canvas for performance
    const spriteCache = new Map();

    function renderSprite(ctx, sprite, x, y, scale = SCALE) {
        const key = sprite.toString() + scale;
        let cached = spriteCache.get(key);
        if (!cached) {
            const w = sprite[0].length;
            const h = sprite.length;
            const offscreen = document.createElement('canvas');
            offscreen.width = w * scale;
            offscreen.height = h * scale;
            const offCtx = offscreen.getContext('2d');
            for (let py = 0; py < h; py++) {
                for (let px = 0; px < w; px++) {
                    const color = sprite[py][px];
                    if (color) {
                        offCtx.fillStyle = color;
                        offCtx.fillRect(px * scale, py * scale, scale, scale);
                    }
                }
            }
            cached = offscreen;
            spriteCache.set(key, cached);
        }
        ctx.drawImage(cached, Math.round(x), Math.round(y));
    }

    // Draw the boss procedurally (scaled 2x of normal enemies = 32px * SCALE)
    function renderBoss(ctx, x, y, frame, health, maxHealth) {
        const s = SCALE;
        const bossScale = s; // each pixel = SCALE px
        const w = 32, h = 32;

        // Animate: slight bob
        const bob = Math.sin(frame * 0.05) * 2 * s;

        // Cap
        ctx.fillStyle = bossData.capColor;
        for (let py = 0; py < 12; py++) {
            const spread = Math.min(py + 4, 16);
            const sx = (w / 2 - spread) * bossScale + x;
            const ew = spread * 2 * bossScale;
            ctx.fillRect(sx, py * bossScale + y + bob, ew, bossScale);
        }

        // Cap highlights
        ctx.fillStyle = bossData.capLight;
        ctx.fillRect((w / 2 - 4) * bossScale + x, 2 * bossScale + y + bob, 8 * bossScale, 2 * bossScale);

        // Spots on cap
        ctx.fillStyle = bossData.spotColor;
        const spots = [[6, 3], [20, 4], [10, 7], [24, 6], [15, 2]];
        spots.forEach(([sx, sy]) => {
            ctx.fillRect(sx * bossScale + x, sy * bossScale + y + bob, 3 * bossScale, 3 * bossScale);
        });

        // Stem
        ctx.fillStyle = bossData.stemColor;
        ctx.fillRect((w / 2 - 6) * bossScale + x, 12 * bossScale + y + bob, 12 * bossScale, 14 * bossScale);

        // Stem shading
        ctx.fillStyle = bossData.stemDark;
        ctx.fillRect((w / 2 - 6) * bossScale + x, 12 * bossScale + y + bob, 2 * bossScale, 14 * bossScale);
        ctx.fillRect((w / 2 + 4) * bossScale + x, 12 * bossScale + y + bob, 2 * bossScale, 14 * bossScale);

        // Eyes (angry)
        ctx.fillStyle = bossData.eyeColor;
        ctx.fillRect((w / 2 - 5) * bossScale + x, 15 * bossScale + y + bob, 3 * bossScale, 3 * bossScale);
        ctx.fillRect((w / 2 + 2) * bossScale + x, 15 * bossScale + y + bob, 3 * bossScale, 3 * bossScale);

        // Angry eyebrows
        ctx.fillStyle = P.black;
        ctx.fillRect((w / 2 - 6) * bossScale + x, 14 * bossScale + y + bob, 5 * bossScale, bossScale);
        ctx.fillRect((w / 2 + 1) * bossScale + x, 14 * bossScale + y + bob, 5 * bossScale, bossScale);

        // Mouth
        ctx.fillStyle = P.black;
        ctx.fillRect((w / 2 - 4) * bossScale + x, 20 * bossScale + y + bob, 8 * bossScale, 2 * bossScale);

        // Feet
        ctx.fillStyle = bossData.stemDark;
        ctx.fillRect((w / 2 - 8) * bossScale + x, 26 * bossScale + y + bob, 5 * bossScale, 4 * bossScale);
        ctx.fillRect((w / 2 + 3) * bossScale + x, 26 * bossScale + y + bob, 5 * bossScale, 4 * bossScale);

        // Health bar above
        const barW = w * bossScale;
        const barH = 3 * bossScale;
        const barX = x;
        const barY = y + bob - 6 * bossScale;
        ctx.fillStyle = '#333';
        ctx.fillRect(barX, barY, barW, barH);
        ctx.fillStyle = health > maxHealth * 0.3 ? '#2ECC71' : '#E74C3C';
        ctx.fillRect(barX, barY, barW * (health / maxHealth), barH);
        ctx.strokeStyle = P.black;
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, barY, barW, barH);
    }

    return {
        SCALE,
        TILE,
        palette: P,
        data: {
            pizzaRight,
            pizzaLeft,
            pizzaJump,
            pepperoni,
            mushroom,
            bounceMushroom,
            sporeMushroom,
            spore,
            coin,
            heart,
            groundTile,
            platformTile,
            portal,
        },
        bossData,
        render: renderSprite,
        renderBoss,
        clearCache() { spriteCache.clear(); },
    };
})();

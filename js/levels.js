// levels.js — Level data: tile maps, enemies, collectibles
// Tile codes: 0=air, 1=ground, 2=platform, 3=coin, 4=portal (secret warp)
// Level width is variable, height = 7.5 tiles (480px / 64px per tile)
// Each tile = 16px * 4 scale = 64px

const Levels = (() => {
    const TILE_S = Sprites.TILE * Sprites.SCALE; // 64

    // Level 1: Gentle Forest — learn to move, jump, and shoot
    const level1 = {
        name: "The Gentle Glade",
        bgColor1: '#4A6FA5',  // sky top
        bgColor2: '#D4884A',  // sky bottom (sunset)
        treeColor: '#C87533',
        tiles: [
            //  0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1],
        ],
        enemies: [
            { type: 'basic', x: 11, y: 5 },
            { type: 'basic', x: 16, y: 5 },
            { type: 'basic', x: 24, y: 5 },
            { type: 'basic', x: 35, y: 5 },
        ],
        coins: [
            { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 5 },
            { x: 10, y: 2 }, { x: 11, y: 2 },
            { x: 15, y: 1 }, { x: 16, y: 1 }, { x: 17, y: 1 },
            { x: 22, y: 2 }, { x: 23, y: 2 }, { x: 24, y: 2 },
            { x: 28, y: 1 }, { x: 29, y: 1 }, { x: 30, y: 1 },
            { x: 34, y: 2 }, { x: 35, y: 2 },
            { x: 37, y: 5 }, { x: 38, y: 5 },
        ],
        playerStart: { x: 1, y: 5 },
        exitX: 39, // reach this tile X to complete level
        portalX: -1, // no portal in level 1
    };

    // Level 2: Deeper Forest — more enemies, trickier jumps
    const level2 = {
        name: "The Twisted Thicket",
        bgColor1: '#3A5A8A',
        bgColor2: '#C07830',
        treeColor: '#A65D22',
        tiles: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
        ],
        enemies: [
            { type: 'basic', x: 4, y: 5 },
            { type: 'basic', x: 10, y: 5 },
            { type: 'bouncer', x: 17, y: 5 },
            { type: 'basic', x: 24, y: 5 },
            { type: 'spore', x: 31, y: 5 },
            { type: 'bouncer', x: 36, y: 5 },
            { type: 'basic', x: 42, y: 5 },
        ],
        coins: [
            { x: 2, y: 5 }, { x: 3, y: 5 },
            { x: 9, y: 1 }, { x: 10, y: 1 },
            { x: 14, y: 2 }, { x: 15, y: 2 },
            { x: 18, y: 1 }, { x: 19, y: 1 }, { x: 20, y: 1 },
            { x: 23, y: 2 }, { x: 24, y: 2 },
            { x: 26, y: 3 }, { x: 27, y: 3 },
            { x: 30, y: 1 }, { x: 31, y: 1 },
            { x: 34, y: 2 }, { x: 35, y: 2 },
            { x: 37, y: 1 }, { x: 38, y: 1 },
            { x: 42, y: 5 }, { x: 43, y: 5 },
        ],
        playerStart: { x: 1, y: 5 },
        exitX: 44,
        portalX: 26, // Secret portal at tile 26! (on the floating platform)
        portalY: 3,
    };

    // Level 3: Boss Arena — fight the Mushroom King!
    const level3 = {
        name: "The Mushroom King's Throne",
        bgColor1: '#2C1810',
        bgColor2: '#6B1A1A',
        treeColor: '#4A2E1A',
        tiles: [
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ],
        enemies: [
            { type: 'boss', x: 9, y: 4 },
        ],
        coins: [
            { x: 4, y: 2 }, { x: 5, y: 2 },
            { x: 14, y: 2 }, { x: 15, y: 2 },
            { x: 9, y: 4 }, { x: 10, y: 4 },
        ],
        playerStart: { x: 2, y: 5 },
        exitX: -1, // no exit — beat the boss to win
        portalX: -1,
        isBossLevel: true,
    };

    // Secret Bonus Level — Connor's warp zone!
    const secretLevel = {
        name: "Connor's Secret Pizza Party!",
        bgColor1: '#1A0533',
        bgColor2: '#4A1A6B',
        treeColor: '#9B59B6',
        tiles: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ],
        enemies: [], // No enemies — pure coin collection!
        coins: [
            // Tons of coins everywhere!
            { x: 2, y: 3 }, { x: 4, y: 1 }, { x: 5, y: 3 }, { x: 7, y: 1 },
            { x: 8, y: 3 }, { x: 10, y: 1 }, { x: 11, y: 3 }, { x: 13, y: 1 },
            { x: 14, y: 3 }, { x: 16, y: 1 }, { x: 17, y: 3 }, { x: 19, y: 1 },
            { x: 20, y: 3 }, { x: 22, y: 5 },
            // Ground row
            { x: 3, y: 5 }, { x: 6, y: 5 }, { x: 9, y: 5 }, { x: 12, y: 5 },
            { x: 15, y: 5 }, { x: 18, y: 5 }, { x: 21, y: 5 },
            // Extra scattered
            { x: 1, y: 5 }, { x: 5, y: 5 }, { x: 10, y: 5 }, { x: 16, y: 5 },
        ],
        playerStart: { x: 0, y: 5 },
        exitX: 24,
        portalX: -1,
        isSecret: true,
    };

    function loadLevel(levelIndex) {
        const levelDefs = [level1, level2, level3];
        const def = levelIndex === -1 ? secretLevel : levelDefs[levelIndex];
        if (!def) return null;

        // Deep copy the level data so we can modify it
        const level = {
            name: def.name,
            bgColor1: def.bgColor1,
            bgColor2: def.bgColor2,
            treeColor: def.treeColor,
            tiles: def.tiles.map(row => [...row]),
            exitX: def.exitX,
            portalX: def.portalX || -1,
            portalY: def.portalY || -1,
            isBossLevel: def.isBossLevel || false,
            isSecret: def.isSecret || false,
            width: def.tiles[0].length * TILE_S,
            height: def.tiles.length * TILE_S,
        };

        // Create enemy instances
        level.enemies = def.enemies.map(e => Enemies.create(e.type, e.x, e.y));

        // Create coin instances
        level.coins = def.coins.map(c => ({
            x: c.x * TILE_S + TILE_S / 2 - 4 * Sprites.SCALE,
            y: c.y * TILE_S + TILE_S / 2 - 4 * Sprites.SCALE,
            width: 8 * Sprites.SCALE,
            height: 8 * Sprites.SCALE,
            collected: false,
        }));

        // Player start position
        level.playerStartX = def.playerStart.x * TILE_S;
        level.playerStartY = def.playerStart.y * TILE_S;

        return level;
    }

    function renderBackground(ctx, level, cameraX, canvasW, canvasH) {
        // Gradient sky
        const grad = ctx.createLinearGradient(0, 0, 0, canvasH);
        grad.addColorStop(0, level.bgColor1);
        grad.addColorStop(1, level.bgColor2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvasW, canvasH);

        // Parallax trees in background
        const treeColor = level.treeColor;
        const parallax = cameraX * 0.3;
        ctx.fillStyle = treeColor;
        for (let i = 0; i < 15; i++) {
            const tx = i * 120 - (parallax % 120);
            const th = 80 + (i * 37) % 60;
            // Trunk
            ctx.fillRect(tx + 15, canvasH - th - 20, 10, th + 20);
            // Canopy (triangle-ish)
            ctx.beginPath();
            ctx.moveTo(tx - 10, canvasH - th + 20);
            ctx.lineTo(tx + 20, canvasH - th - 40);
            ctx.lineTo(tx + 50, canvasH - th + 20);
            ctx.fill();
            // Second layer
            ctx.beginPath();
            ctx.moveTo(tx - 5, canvasH - th);
            ctx.lineTo(tx + 20, canvasH - th - 20);
            ctx.lineTo(tx + 45, canvasH - th);
            ctx.fill();
        }

        // Distant mountains (very back)
        ctx.fillStyle = level.bgColor1 + '44';
        const mp = cameraX * 0.1;
        ctx.beginPath();
        ctx.moveTo(0, canvasH);
        for (let x = 0; x <= canvasW + 50; x += 50) {
            const h = 100 + Math.sin((x + mp) * 0.01) * 60 + Math.sin((x + mp) * 0.023) * 30;
            ctx.lineTo(x, canvasH - h);
        }
        ctx.lineTo(canvasW, canvasH);
        ctx.fill();
    }

    function renderTiles(ctx, level, cameraX, canvasW) {
        const tiles = level.tiles;
        const ts = TILE_S;

        const startCol = Math.max(0, Math.floor(cameraX / ts));
        const endCol = Math.min(tiles[0].length, Math.ceil((cameraX + canvasW) / ts) + 1);

        for (let y = 0; y < tiles.length; y++) {
            for (let x = startCol; x < endCol; x++) {
                const tile = tiles[y][x];
                if (tile === 1) {
                    Sprites.render(ctx, Sprites.data.groundTile, x * ts - cameraX, y * ts);
                } else if (tile === 2) {
                    Sprites.render(ctx, Sprites.data.platformTile, x * ts - cameraX, y * ts);
                }
            }
        }

        // Render portal if present
        if (level.portalX >= 0 && level.portalY >= 0) {
            const px = level.portalX * ts - cameraX;
            const py = level.portalY * ts;
            // Pulsing glow
            const glow = Math.sin(Date.now() * 0.005) * 0.3 + 0.5;
            ctx.globalAlpha = glow;
            Sprites.render(ctx, Sprites.data.portal, px, py);
            ctx.globalAlpha = 1;
            Sprites.render(ctx, Sprites.data.portal, px, py);
        }
    }

    function renderCoins(ctx, level, cameraX) {
        for (const coin of level.coins) {
            if (!coin.collected) {
                // Slight bob animation
                const bob = Math.sin(Date.now() * 0.005 + coin.x * 0.1) * 3;
                Sprites.render(ctx, Sprites.data.coin, coin.x - cameraX, coin.y + bob);
            }
        }
    }

    return {
        TILE_S,
        load: loadLevel,
        renderBackground,
        renderTiles,
        renderCoins,
        totalLevels: 3,
    };
})();

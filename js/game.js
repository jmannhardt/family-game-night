// game.js — Main game loop, state management, collision orchestration
(() => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;  // 640
    const H = canvas.height; // 480

    // Game states
    const STATE = {
        TITLE: 'title',
        LEVEL_INTRO: 'level_intro',
        PLAYING: 'playing',
        GAME_OVER: 'game_over',
        WIN: 'win',
        SECRET_MSG: 'secret_msg',
    };

    let state = STATE.TITLE;
    let frame = 0;
    let stateFrame = 0;
    let currentLevelIndex = 0;
    let level = null;
    let player = null;
    let fireballs = [];
    let sporeProjectiles = [];
    let cameraX = 0;
    let audioInitialized = false;
    let visitedSecret = false;
    let returnLevelIndex = 0; // level to return to after secret

    // Input
    const keys = {
        left: false,
        right: false,
        jump: false,
        fire: false,
        start: false,
    };

    let firePressed = false; // edge detection for fire

    window.addEventListener('keydown', (e) => {
        if (!audioInitialized) {
            Audio.init();
            audioInitialized = true;
        }
        switch (e.code) {
            case 'ArrowLeft': case 'KeyA':
                keys.left = true; e.preventDefault(); break;
            case 'ArrowRight': case 'KeyD':
                keys.right = true; e.preventDefault(); break;
            case 'ArrowUp': case 'KeyW': case 'Space':
                keys.jump = true; e.preventDefault(); break;
            case 'KeyF': case 'KeyZ':
                keys.fire = true; e.preventDefault(); break;
            case 'Enter':
                keys.start = true; e.preventDefault(); break;
        }
        // Space also counts as start for menus
        if (e.code === 'Space') keys.start = true;
    });

    window.addEventListener('keyup', (e) => {
        switch (e.code) {
            case 'ArrowLeft': case 'KeyA':
                keys.left = false; break;
            case 'ArrowRight': case 'KeyD':
                keys.right = false; break;
            case 'ArrowUp': case 'KeyW': case 'Space':
                keys.jump = false; break;
            case 'KeyF': case 'KeyZ':
                keys.fire = false; firePressed = false; break;
            case 'Enter':
                keys.start = false; break;
        }
        if (e.code === 'Space') keys.start = false;
    });

    function startGame() {
        currentLevelIndex = 0;
        visitedSecret = false;
        loadCurrentLevel();
    }

    function loadCurrentLevel() {
        level = Levels.load(currentLevelIndex);
        if (!level) return;
        fireballs = [];
        sporeProjectiles = [];
        cameraX = 0;

        if (!player || player.dead) {
            player = Player.create(level.playerStartX, level.playerStartY);
        } else {
            // Keep score and lives between levels
            player.x = level.playerStartX;
            player.y = level.playerStartY;
            player.vx = 0;
            player.vy = 0;
            player.onGround = false;
            player.fireCooldown = 0;
            player.invulnerable = 0;
            player.dead = false;
        }

        state = STATE.LEVEL_INTRO;
        stateFrame = 0;
    }

    function goToSecretLevel() {
        returnLevelIndex = currentLevelIndex + 1;
        currentLevelIndex = -1;
        Audio.secretFound();
        state = STATE.SECRET_MSG;
        stateFrame = 0;
    }

    function returnFromSecret() {
        currentLevelIndex = returnLevelIndex;
        visitedSecret = true;
        loadCurrentLevel();
    }

    // Main update
    function update() {
        frame++;
        stateFrame++;

        switch (state) {
            case STATE.TITLE:
                if (keys.start) {
                    keys.start = false;
                    Audio.menuSelect();
                    startGame();
                }
                break;

            case STATE.LEVEL_INTRO:
                if (stateFrame > 90 || keys.start) {
                    keys.start = false;
                    state = STATE.PLAYING;
                    stateFrame = 0;
                }
                break;

            case STATE.SECRET_MSG:
                if (stateFrame > 120) {
                    currentLevelIndex = -1;
                    loadCurrentLevel();
                }
                break;

            case STATE.PLAYING:
                updatePlaying();
                break;

            case STATE.GAME_OVER:
                if (keys.start && stateFrame > 30) {
                    keys.start = false;
                    state = STATE.TITLE;
                    stateFrame = 0;
                }
                break;

            case STATE.WIN:
                if (keys.start && stateFrame > 30) {
                    keys.start = false;
                    state = STATE.TITLE;
                    stateFrame = 0;
                }
                break;
        }
    }

    function updatePlaying() {
        if (!level || !player) return;

        // Fire button (edge-triggered)
        if (keys.fire && !firePressed) {
            firePressed = true;
            Player.shootFireball(player, fireballs);
        }

        // Update player
        Player.update(player, keys, level);

        // Update fireballs
        Player.updateFireballs(fireballs, level);

        // Update enemies
        for (const enemy of level.enemies) {
            Enemies.update(enemy, level, player.x, sporeProjectiles);
        }

        // Update spore projectiles
        Enemies.updateSporeProjectiles(sporeProjectiles);

        // --- Collision Detection ---

        // Player vs Enemies
        if (player.invulnerable <= 0 && !player.dead) {
            for (const enemy of level.enemies) {
                if (!enemy.alive) continue;
                if (boxCollide(player, enemy, 6)) {
                    Player.playerHit(player);
                    break;
                }
            }
        }

        // Player vs Spore projectiles
        if (player.invulnerable <= 0 && !player.dead) {
            for (let i = sporeProjectiles.length - 1; i >= 0; i--) {
                if (boxCollide(player, sporeProjectiles[i], 4)) {
                    Player.playerHit(player);
                    sporeProjectiles.splice(i, 1);
                    break;
                }
            }
        }

        // Fireballs vs Enemies
        for (let fi = fireballs.length - 1; fi >= 0; fi--) {
            const fb = fireballs[fi];
            for (const enemy of level.enemies) {
                if (!enemy.alive) continue;
                if (boxCollide(fb, enemy, 2)) {
                    const killed = Enemies.hitEnemy(enemy);
                    if (killed) {
                        player.score += enemy.type === Enemies.TYPE.BOSS ? 500 : 100;
                    }
                    fireballs.splice(fi, 1);
                    break;
                }
            }
        }

        // Player vs Coins
        for (const coin of level.coins) {
            if (!coin.collected && boxCollide(player, coin, 4)) {
                coin.collected = true;
                player.score += 50;
                Audio.collect();
            }
        }

        // Player vs Portal (secret warp)
        if (level.portalX >= 0 && level.portalY >= 0 && !visitedSecret) {
            const portalBox = {
                x: level.portalX * Levels.TILE_S,
                y: level.portalY * Levels.TILE_S,
                width: Sprites.TILE * Sprites.SCALE,
                height: Sprites.TILE * Sprites.SCALE,
            };
            if (boxCollide(player, portalBox, 8)) {
                goToSecretLevel();
                return;
            }
        }

        // Check win condition for boss level
        if (level.isBossLevel) {
            const boss = level.enemies.find(e => e.type === Enemies.TYPE.BOSS);
            if (boss && !boss.alive && boss.deathTimer <= 0) {
                state = STATE.WIN;
                stateFrame = 0;
                Audio.win();
                return;
            }
        }

        // Check level exit
        if (level.exitX > 0) {
            const exitPixel = level.exitX * Levels.TILE_S;
            if (player.x + player.width >= exitPixel) {
                if (level.isSecret) {
                    // Return from secret level
                    Audio.levelComplete();
                    returnFromSecret();
                    return;
                }
                // Next level
                currentLevelIndex++;
                if (currentLevelIndex >= Levels.totalLevels) {
                    state = STATE.WIN;
                    stateFrame = 0;
                    Audio.win();
                } else {
                    Audio.levelComplete();
                    loadCurrentLevel();
                }
                return;
            }
        }

        // Check death
        if (player.dead) {
            state = STATE.GAME_OVER;
            stateFrame = 0;
            Audio.gameOver();
            return;
        }

        // Camera
        updateCamera();
    }

    function boxCollide(a, b, margin = 0) {
        return (
            a.x + margin < b.x + b.width - margin &&
            a.x + a.width - margin > b.x + margin &&
            a.y + margin < b.y + b.height - margin &&
            a.y + a.height - margin > b.y + margin
        );
    }

    function updateCamera() {
        // Follow player, centered horizontally
        const targetX = player.x - W / 2 + player.width / 2;
        cameraX += (targetX - cameraX) * 0.1;

        // Clamp camera
        if (cameraX < 0) cameraX = 0;
        const maxCam = level.width - W;
        if (maxCam > 0 && cameraX > maxCam) cameraX = maxCam;
    }

    // Main render
    function render() {
        ctx.clearRect(0, 0, W, H);

        switch (state) {
            case STATE.TITLE:
                UI.drawTitleScreen(ctx, W, H, frame);
                break;

            case STATE.LEVEL_INTRO:
                renderGameWorld();
                UI.drawLevelIntro(ctx, W, H, level.name, currentLevelIndex, stateFrame);
                break;

            case STATE.SECRET_MSG:
                if (level) renderGameWorld();
                UI.drawSecretMessage(ctx, W, H, stateFrame);
                break;

            case STATE.PLAYING:
                renderGameWorld();
                UI.drawHUD(ctx, W, player, currentLevelIndex, level.name);
                break;

            case STATE.GAME_OVER:
                renderGameWorld();
                UI.drawGameOver(ctx, W, H, player, stateFrame);
                break;

            case STATE.WIN:
                UI.drawWinScreen(ctx, W, H, player, stateFrame);
                break;
        }
    }

    function renderGameWorld() {
        if (!level) return;

        // Background (sky, mountains, trees)
        Levels.renderBackground(ctx, level, cameraX, W, H);

        // Tiles
        Levels.renderTiles(ctx, level, cameraX, W);

        // Coins
        Levels.renderCoins(ctx, level, cameraX);

        // Enemies
        for (const enemy of level.enemies) {
            Enemies.render(ctx, enemy, cameraX);
        }

        // Spore projectiles
        Enemies.renderSporeProjectiles(ctx, sporeProjectiles, cameraX);

        // Player
        Player.render(ctx, player, cameraX);

        // Fireballs
        Player.renderFireballs(ctx, fireballs, cameraX);
    }

    // Game loop
    function gameLoop() {
        update();
        render();
        requestAnimationFrame(gameLoop);
    }

    // Disable image smoothing for crisp pixels
    ctx.imageSmoothingEnabled = false;

    // Start!
    gameLoop();
})();

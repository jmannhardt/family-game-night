// player.js — Pizza hero: controls, physics, abilities
const Player = (() => {
    const GRAVITY = 0.5;
    const JUMP_FORCE = -10;
    const MOVE_SPEED = 3.5;
    const MAX_FALL = 10;
    const FIREBALL_SPEED = 7;
    const FIREBALL_COOLDOWN = 20; // frames
    const INVULN_TIME = 90; // frames of invulnerability after hit

    // Movement feel tuning
    const ACCEL = 0.6;          // ground acceleration per frame
    const DECEL = 0.45;         // ground friction when no input
    const AIR_ACCEL = 0.4;      // air acceleration (less responsive)
    const AIR_DECEL = 0.1;      // very little air friction (committed to momentum)
    const COYOTE_FRAMES = 7;    // frames after leaving edge where jump still works
    const JUMP_BUFFER = 8;      // frames before landing that a jump press is remembered
    const JUMP_CUT_MULT = 0.4;  // multiply vy by this when jump released early (variable height)

    function create(x, y) {
        return {
            x, y,
            vx: 0,
            vy: 0,
            width: 16 * Sprites.SCALE,
            height: 16 * Sprites.SCALE,
            facing: 1, // 1 = right, -1 = left
            onGround: false,
            lives: 3,
            score: 0,
            fireCooldown: 0,
            invulnerable: 0,
            animFrame: 0,
            dead: false,
            coyoteTimer: 0,     // frames left where jump is still allowed after leaving ground
            jumpBufferTimer: 0, // frames left of a buffered jump request
            jumpHeld: false,    // is the jump key currently held?
            wasOnGround: false, // was on ground last frame (for coyote time tracking)
        };
    }

    function update(player, keys, level) {
        if (player.dead) return;

        // --- Coyote time tracking ---
        if (player.onGround) {
            player.coyoteTimer = COYOTE_FRAMES;
        } else if (player.coyoteTimer > 0) {
            player.coyoteTimer--;
        }

        // --- Jump buffer: remember jump press ---
        if (keys.jump && !player.jumpHeld) {
            // Fresh press
            player.jumpBufferTimer = JUMP_BUFFER;
        }
        if (player.jumpBufferTimer > 0) {
            player.jumpBufferTimer--;
        }
        player.jumpHeld = keys.jump;

        // --- Horizontal movement with acceleration ---
        const accel = player.onGround ? ACCEL : AIR_ACCEL;
        const decel = player.onGround ? DECEL : AIR_DECEL;

        if (keys.left) {
            player.vx = Math.max(player.vx - accel, -MOVE_SPEED);
            player.facing = -1;
        } else if (keys.right) {
            player.vx = Math.min(player.vx + accel, MOVE_SPEED);
            player.facing = 1;
        } else {
            // Decelerate toward zero
            if (Math.abs(player.vx) < decel) {
                player.vx = 0;
            } else {
                player.vx -= Math.sign(player.vx) * decel;
            }
        }

        // --- Jump (with coyote time + buffer) ---
        const canJump = player.onGround || player.coyoteTimer > 0;
        if (player.jumpBufferTimer > 0 && canJump) {
            player.vy = JUMP_FORCE;
            player.onGround = false;
            player.coyoteTimer = 0;
            player.jumpBufferTimer = 0;
            Audio.jump();
        }

        // --- Variable jump height: cut upward velocity on release ---
        if (!keys.jump && player.vy < JUMP_FORCE * JUMP_CUT_MULT) {
            player.vy *= JUMP_CUT_MULT;
        }

        // Gravity
        player.vy += GRAVITY;
        if (player.vy > MAX_FALL) player.vy = MAX_FALL;

        // Move X and check collisions
        player.x += player.vx;
        resolveCollisionX(player, level);

        // Move Y and check collisions
        player.y += player.vy;
        player.onGround = false;
        resolveCollisionY(player, level);

        // Keep in bounds (left edge)
        if (player.x < 0) player.x = 0;

        // Fall off bottom = death
        const canvasH = 480;
        if (player.y > canvasH) {
            playerHit(player);
            if (!player.dead) {
                // Respawn at last safe position
                player.y = 0;
                player.vy = 0;
            }
        }

        // Invulnerability timer
        if (player.invulnerable > 0) player.invulnerable--;

        // Fire cooldown
        if (player.fireCooldown > 0) player.fireCooldown--;

        // Animation
        player.animFrame++;
    }

    function resolveCollisionX(player, level) {
        const tiles = level.tiles;
        const tileSize = Sprites.TILE * Sprites.SCALE;

        // Check all corners of the player hitbox (slightly inset)
        const inset = 4;
        const left = player.x + inset;
        const right = player.x + player.width - inset;
        const top = player.y + inset;
        const bottom = player.y + player.height - inset;

        const points = [
            [left, top], [right, top],
            [left, bottom], [right, bottom],
            [left, (top + bottom) / 2], [right, (top + bottom) / 2],
        ];

        for (const [px, py] of points) {
            const tx = Math.floor(px / tileSize);
            const ty = Math.floor(py / tileSize);
            if (isSolid(tiles, tx, ty)) {
                if (player.vx > 0) {
                    player.x = tx * tileSize - player.width + inset;
                } else if (player.vx < 0) {
                    player.x = (tx + 1) * tileSize - inset;
                }
                player.vx = 0;
                break;
            }
        }
    }

    function resolveCollisionY(player, level) {
        const tiles = level.tiles;
        const tileSize = Sprites.TILE * Sprites.SCALE;

        const inset = 4;
        const left = player.x + inset;
        const right = player.x + player.width - inset;
        const top = player.y + inset;
        const bottom = player.y + player.height - 1;

        // Check bottom points (landing)
        const bottomPoints = [[left, bottom], [right, bottom], [(left + right) / 2, bottom]];
        const topPoints = [[left, top], [right, top], [(left + right) / 2, top]];

        if (player.vy >= 0) {
            for (const [px, py] of bottomPoints) {
                const tx = Math.floor(px / tileSize);
                const ty = Math.floor(py / tileSize);
                if (isSolid(tiles, tx, ty)) {
                    player.y = ty * tileSize - player.height;
                    player.vy = 0;
                    player.onGround = true;
                    break;
                }
            }
        } else {
            for (const [px, py] of topPoints) {
                const tx = Math.floor(px / tileSize);
                const ty = Math.floor(py / tileSize);
                if (isSolid(tiles, tx, ty)) {
                    player.y = (ty + 1) * tileSize - inset;
                    player.vy = 0;
                    break;
                }
            }
        }
    }

    function isSolid(tiles, tx, ty) {
        if (ty < 0) return false;
        if (tx < 0 || !tiles[0] || tx >= tiles[0].length) return false;
        if (ty >= tiles.length) return false;
        const t = tiles[ty][tx];
        return t === 1 || t === 2; // 1 = ground, 2 = platform
    }

    function shootFireball(player, fireballs) {
        if (player.fireCooldown > 0 || player.dead) return;
        player.fireCooldown = FIREBALL_COOLDOWN;
        Audio.fireball();
        fireballs.push({
            x: player.x + (player.facing === 1 ? player.width : -8 * Sprites.SCALE),
            y: player.y + player.height / 2 - 4 * Sprites.SCALE,
            vx: FIREBALL_SPEED * player.facing,
            width: 8 * Sprites.SCALE,
            height: 8 * Sprites.SCALE,
            life: 120, // frames before disappearing
        });
    }

    function playerHit(player) {
        if (player.invulnerable > 0 || player.dead) return;
        player.lives--;
        Audio.hit();
        if (player.lives <= 0) {
            player.dead = true;
        } else {
            player.invulnerable = INVULN_TIME;
        }
    }

    function render(ctx, player, cameraX) {
        if (player.dead) return;

        // Blink when invulnerable
        if (player.invulnerable > 0 && Math.floor(player.invulnerable / 4) % 2 === 0) return;

        const sx = player.x - cameraX;
        const sy = player.y;

        let sprite;
        if (!player.onGround) {
            sprite = Sprites.data.pizzaJump;
        } else if (player.facing === 1) {
            sprite = Sprites.data.pizzaRight;
        } else {
            sprite = Sprites.data.pizzaLeft;
        }

        Sprites.render(ctx, sprite, sx, sy);
    }

    function renderFireballs(ctx, fireballs, cameraX) {
        for (const fb of fireballs) {
            const sx = fb.x - cameraX;
            Sprites.render(ctx, Sprites.data.pepperoni, sx, fb.y);
        }
    }

    function updateFireballs(fireballs, level) {
        const tileSize = Sprites.TILE * Sprites.SCALE;
        for (let i = fireballs.length - 1; i >= 0; i--) {
            const fb = fireballs[i];
            fb.x += fb.vx;
            fb.life--;

            // Check wall collision
            const tx = Math.floor((fb.x + fb.width / 2) / tileSize);
            const ty = Math.floor((fb.y + fb.height / 2) / tileSize);
            if (isSolid(level.tiles, tx, ty) || fb.life <= 0) {
                fireballs.splice(i, 1);
            }
        }
    }

    return {
        create,
        update,
        shootFireball,
        playerHit,
        render,
        renderFireballs,
        updateFireballs,
    };
})();

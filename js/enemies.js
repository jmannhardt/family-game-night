// enemies.js — Enchanted mushroom enemies and Mushroom King boss
const Enemies = (() => {
    const TILE_S = Sprites.TILE * Sprites.SCALE;

    // Enemy types
    const TYPE = {
        BASIC: 'basic',       // Walks back and forth
        BOUNCER: 'bouncer',   // Hops around
        SPORE: 'spore',       // Shoots spore projectiles
        BOSS: 'boss',         // Mushroom King
    };

    function createEnemy(type, x, y) {
        const base = {
            type,
            x: x * TILE_S,
            y: y * TILE_S,
            vx: 0,
            vy: 0,
            width: 16 * Sprites.SCALE,
            height: 16 * Sprites.SCALE,
            alive: true,
            facing: -1,
            animFrame: 0,
            deathTimer: 0,
        };

        switch (type) {
            case TYPE.BASIC:
                base.vx = -1.2;
                base.health = 1;
                break;
            case TYPE.BOUNCER:
                base.vx = -1.5;
                base.health = 1;
                base.bounceTimer = 0;
                break;
            case TYPE.SPORE:
                base.vx = -0.8;
                base.health = 2;
                base.shootTimer = 120;
                break;
            case TYPE.BOSS:
                base.width = 32 * Sprites.SCALE;
                base.height = 32 * Sprites.SCALE;
                base.x = x * TILE_S;
                base.y = y * TILE_S - 16 * Sprites.SCALE; // Boss is taller
                base.health = 20;
                base.maxHealth = 20;
                base.phase = 1;
                base.attackTimer = 60;
                base.chargeTimer = 0;
                base.charging = false;
                base.vx = -1;
                break;
        }
        return base;
    }

    function update(enemy, level, playerX, sporeProjectiles) {
        if (!enemy.alive) {
            enemy.deathTimer--;
            return;
        }
        enemy.animFrame++;

        switch (enemy.type) {
            case TYPE.BASIC:
                updateBasic(enemy, level);
                break;
            case TYPE.BOUNCER:
                updateBouncer(enemy, level);
                break;
            case TYPE.SPORE:
                updateSpore(enemy, level, playerX, sporeProjectiles);
                break;
            case TYPE.BOSS:
                updateBoss(enemy, level, playerX, sporeProjectiles);
                break;
        }
    }

    function updateBasic(enemy, level) {
        enemy.x += enemy.vx;
        enemy.vy += 0.4; // gravity
        if (enemy.vy > 8) enemy.vy = 8;
        enemy.y += enemy.vy;

        // Ground collision
        resolveEnemyY(enemy, level);

        // Wall collision / edge detection — turn around
        if (checkWallOrEdge(enemy, level)) {
            enemy.vx *= -1;
            enemy.facing *= -1;
        }
    }

    function updateBouncer(enemy, level) {
        enemy.bounceTimer++;
        enemy.x += enemy.vx;
        enemy.vy += 0.4;
        if (enemy.vy > 8) enemy.vy = 8;

        // Bounce every ~60 frames when on ground
        if (enemy.bounceTimer > 60) {
            const onGround = isOnGround(enemy, level);
            if (onGround) {
                enemy.vy = -8;
                enemy.bounceTimer = 0;
            }
        }

        enemy.y += enemy.vy;
        resolveEnemyY(enemy, level);

        if (checkWallOrEdge(enemy, level)) {
            enemy.vx *= -1;
            enemy.facing *= -1;
        }
    }

    function updateSpore(enemy, level, playerX, sporeProjectiles) {
        enemy.x += enemy.vx;
        enemy.vy += 0.4;
        if (enemy.vy > 8) enemy.vy = 8;
        enemy.y += enemy.vy;

        resolveEnemyY(enemy, level);

        if (checkWallOrEdge(enemy, level)) {
            enemy.vx *= -1;
            enemy.facing *= -1;
        }

        // Shoot spores towards player
        enemy.shootTimer--;
        if (enemy.shootTimer <= 0) {
            enemy.shootTimer = 150;
            const dir = playerX > enemy.x ? 1 : -1;
            sporeProjectiles.push({
                x: enemy.x + enemy.width / 2,
                y: enemy.y + enemy.height / 3,
                vx: 3 * dir,
                vy: -1,
                width: 6 * Sprites.SCALE,
                height: 6 * Sprites.SCALE,
                life: 180,
            });
        }
    }

    function updateBoss(enemy, level, playerX, sporeProjectiles) {
        // Phase transitions
        if (enemy.health <= enemy.maxHealth * 0.6 && enemy.phase < 2) {
            enemy.phase = 2;
            enemy.vx = enemy.vx > 0 ? 1.5 : -1.5;
        }
        if (enemy.health <= enemy.maxHealth * 0.3 && enemy.phase < 3) {
            enemy.phase = 3;
            enemy.vx = enemy.vx > 0 ? 2 : -2;
        }

        // Movement
        if (enemy.charging) {
            enemy.chargeTimer--;
            enemy.x += enemy.vx * 3;
            if (enemy.chargeTimer <= 0) {
                enemy.charging = false;
                enemy.vx = Math.abs(enemy.vx) * (playerX > enemy.x ? 1 : -1);
            }
        } else {
            enemy.x += enemy.vx;
        }

        enemy.vy += 0.4;
        if (enemy.vy > 8) enemy.vy = 8;
        enemy.y += enemy.vy;
        resolveEnemyY(enemy, level);

        // Bounce off walls
        const rightEdge = level.tiles[0].length * TILE_S;
        if (enemy.x <= 0 || enemy.x + enemy.width >= rightEdge) {
            enemy.vx *= -1;
            if (enemy.x <= 0) enemy.x = 1;
            if (enemy.x + enemy.width >= rightEdge) enemy.x = rightEdge - enemy.width - 1;
        }

        // Attack patterns
        enemy.attackTimer--;
        if (enemy.attackTimer <= 0) {
            if (enemy.phase >= 2 && Math.random() < 0.3) {
                // Charge attack
                enemy.charging = true;
                enemy.chargeTimer = 30;
                enemy.vx = (playerX > enemy.x ? 1 : -1) * Math.abs(enemy.vx);
                enemy.attackTimer = 90;
            } else {
                // Shoot spores
                const count = enemy.phase >= 3 ? 5 : (enemy.phase >= 2 ? 3 : 2);
                for (let i = 0; i < count; i++) {
                    const angle = (Math.PI / (count + 1)) * (i + 1);
                    sporeProjectiles.push({
                        x: enemy.x + enemy.width / 2,
                        y: enemy.y + enemy.height / 3,
                        vx: Math.cos(angle) * 3,
                        vy: -Math.sin(angle) * 4,
                        width: 6 * Sprites.SCALE,
                        height: 6 * Sprites.SCALE,
                        life: 200,
                    });
                }
                enemy.attackTimer = enemy.phase >= 3 ? 50 : (enemy.phase >= 2 ? 70 : 100);
            }
        }
    }

    function resolveEnemyY(enemy, level) {
        const tiles = level.tiles;
        const bottom = enemy.y + enemy.height;
        const left = enemy.x + 4;
        const right = enemy.x + enemy.width - 4;

        if (enemy.vy >= 0) {
            const points = [[left, bottom], [right, bottom], [(left + right) / 2, bottom]];
            for (const [px, py] of points) {
                const tx = Math.floor(px / TILE_S);
                const ty = Math.floor(py / TILE_S);
                if (ty >= 0 && ty < tiles.length && tx >= 0 && tx < tiles[0].length) {
                    if (tiles[ty][tx] === 1 || tiles[ty][tx] === 2) {
                        enemy.y = ty * TILE_S - enemy.height;
                        enemy.vy = 0;
                        return;
                    }
                }
            }
        }
    }

    function isOnGround(enemy, level) {
        const tiles = level.tiles;
        const bottom = enemy.y + enemy.height + 2;
        const cx = enemy.x + enemy.width / 2;
        const tx = Math.floor(cx / TILE_S);
        const ty = Math.floor(bottom / TILE_S);
        if (ty >= 0 && ty < tiles.length && tx >= 0 && tx < tiles[0].length) {
            return tiles[ty][tx] === 1 || tiles[ty][tx] === 2;
        }
        return false;
    }

    function checkWallOrEdge(enemy, level) {
        const tiles = level.tiles;
        const dir = enemy.vx > 0 ? 1 : -1;

        // Check wall ahead
        const checkX = dir > 0 ? enemy.x + enemy.width + 2 : enemy.x - 2;
        const midY = enemy.y + enemy.height / 2;
        const tx = Math.floor(checkX / TILE_S);
        const ty = Math.floor(midY / TILE_S);
        if (tx < 0 || tx >= tiles[0].length) return true;
        if (ty >= 0 && ty < tiles.length && (tiles[ty][tx] === 1 || tiles[ty][tx] === 2)) {
            return true;
        }

        // Check for edge (no ground ahead)
        const feetX = dir > 0 ? enemy.x + enemy.width + 2 : enemy.x - 2;
        const feetY = enemy.y + enemy.height + 4;
        const ftx = Math.floor(feetX / TILE_S);
        const fty = Math.floor(feetY / TILE_S);
        if (fty >= 0 && fty < tiles.length && ftx >= 0 && ftx < tiles[0].length) {
            if (tiles[fty][ftx] !== 1 && tiles[fty][ftx] !== 2) {
                return true; // No ground ahead, turn around
            }
        }

        return false;
    }

    function hitEnemy(enemy, damage = 1) {
        if (!enemy.alive) return false;
        enemy.health -= damage;
        if (enemy.health <= 0) {
            enemy.alive = false;
            enemy.deathTimer = 20;
            if (enemy.type === TYPE.BOSS) {
                Audio.win();
            } else {
                Audio.enemyDeath();
            }
            return true; // killed
        }
        if (enemy.type === TYPE.BOSS) {
            Audio.bossHit();
        }
        return false;
    }

    function render(ctx, enemy, cameraX) {
        const sx = enemy.x - cameraX;
        const sy = enemy.y;

        if (!enemy.alive) {
            // Death animation: shrink and fade
            if (enemy.deathTimer > 0) {
                ctx.globalAlpha = enemy.deathTimer / 20;
                const scale = enemy.deathTimer / 20;
                ctx.save();
                ctx.translate(sx + enemy.width / 2, sy + enemy.height / 2);
                ctx.scale(scale, scale);
                ctx.translate(-enemy.width / 2, -enemy.height / 2);
                if (enemy.type !== TYPE.BOSS) {
                    const sprite = getSpriteForType(enemy.type);
                    Sprites.render(ctx, sprite, 0, 0);
                }
                ctx.restore();
                ctx.globalAlpha = 1;
            }
            return;
        }

        if (enemy.type === TYPE.BOSS) {
            Sprites.renderBoss(ctx, sx, sy, enemy.animFrame, enemy.health, enemy.maxHealth);
            return;
        }

        const sprite = getSpriteForType(enemy.type);
        Sprites.render(ctx, sprite, sx, sy);
    }

    function getSpriteForType(type) {
        switch (type) {
            case TYPE.BOUNCER: return Sprites.data.bounceMushroom;
            case TYPE.SPORE: return Sprites.data.sporeMushroom;
            default: return Sprites.data.mushroom;
        }
    }

    function renderSporeProjectiles(ctx, spores, cameraX) {
        for (const sp of spores) {
            Sprites.render(ctx, Sprites.data.spore, sp.x - cameraX, sp.y);
        }
    }

    function updateSporeProjectiles(spores) {
        for (let i = spores.length - 1; i >= 0; i--) {
            const sp = spores[i];
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.1; // slight gravity on spores
            sp.life--;
            if (sp.life <= 0) {
                spores.splice(i, 1);
            }
        }
    }

    return {
        TYPE,
        create: createEnemy,
        update,
        hitEnemy,
        render,
        renderSporeProjectiles,
        updateSporeProjectiles,
    };
})();

<?php
// backend/components/skills.php
$config = require __DIR__ . '/../config.php';
?>
<section id="skills">
    <div class="section-header reveal">
        <span class="label">Keahlian</span>
        <h2>Tech Stack Saya</h2>
    </div>
    <div class="skills-grid">
        <?php foreach($config['skills'] as $skill): ?>
        <div class="skill-card reveal tilt" data-level="<?= $skill['level'] ?>">
            <span class="skill-icon"><?= $skill['icon'] ?></span>
            <span class="skill-name"><?= e($skill['name']) ?></span>
            <div class="skill-bar">
                <div class="skill-fill" data-width="<?= $skill['level'] ?>"></div>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
</section>
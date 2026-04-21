<?php
// backend/components/skills.php
$config = require __DIR__ . '/../config.php';
?>
<section id="skills">
    <div class="section-header reveal">
        <div class="label">Keahlian</div>
        <h2>Teknologi yang Saya Kuasai</h2>
    </div>
    <div class="skills-grid">
        <?php foreach($config['skills'] as $skill): ?>
        <div class="skill-card reveal tilt" data-level="<?= $skill['level'] ?>">
            <!-- 🟢 GAMBAR ICON DARI FOLDER ICONS -->
            <img src="frontend/images/icons/<?= $skill['image'] ?>" 
                 alt="<?= e($skill['name']) ?> icon" 
                 class="skill-icon"
                 onerror="this.src='frontend/images/icons/default.png'"> <!-- Fallback jika gambar error -->
            
            <span class="skill-name"><?= e($skill['name']) ?></span>
            
            <div class="skill-bar">
                <div class="skill-fill" data-width="<?= $skill['level'] ?>"></div>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
</section>
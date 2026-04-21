<?php
// backend/components/projects.php
$config = require __DIR__ . '/../config.php';
?>
<section id="projects">
    <div class="section-header reveal">
        <span class="label">Proyek</span>
        <h2>Karya Terbaru</h2>
    </div>
    <div class="projects-grid">
        <?php foreach($config['projects'] as $project): ?>
        <div class="project-card reveal tilt">
            <div class="proj-media">
                <img src="<?= e($project['image']) ?>" alt="<?= e($project['title']) ?>" 
                     onerror="this.src='https://placehold.co/600x400/0a0a0a/00ff88?text=<?= urlencode($project['title']) ?>'">
                <div class="proj-overlay">
                    <a href="<?= e($project['link']) ?>" class="btn btn-sm">Lihat Detail →</a>
                </div>
            </div>
            <div class="proj-info">
                <div class="tags">
                    <?php foreach($project['tags'] as $tag): ?>
                    <span class="tag"><?= e($tag) ?></span>
                    <?php endforeach; ?>
                </div>
                <h3><?= e($project['title']) ?></h3>
                <p><?= e($project['desc']) ?></p>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
</section>
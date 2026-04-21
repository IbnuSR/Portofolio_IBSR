<?php
$config = require __DIR__ . '/../config.php';
?>
<section id="projects">
    <div class="section-header reveal">
        <div class="label">Proyek</div>
        <h2>Karya Terbaik Saya</h2>
    </div>
    <div class="projects-grid">
        <?php foreach($config['projects'] as $project): ?>
        <div class="project-card reveal tilt-card">
            <div class="project-image-wrapper">
                <img class="project-image" src="<?= e($project['image']) ?>" alt="<?= e($project['title']) ?>" onerror="this.src='https://placehold.co/600x400/1a1a2e/6c5ce7?text=<?= urlencode($project['title']) ?>'">
                <div class="project-overlay">
                    <a href="<?= e($project['link']) ?>" class="btn btn-primary" style="font-size:0.8rem;padding:0.6rem 1.5rem;">Lihat Detail →</a>
                </div>
            </div>
            <div class="project-info">
                <div class="project-tags">
                    <?php foreach($project['tags'] as $tag): ?>
                    <span class="project-tag"><?= e($tag) ?></span>
                    <?php endforeach; ?>
                </div>
                <h3><?= e($project['title']) ?></h3>
                <p><?= e($project['desc']) ?></p>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
</section>
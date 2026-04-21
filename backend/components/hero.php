<?php
$config = require __DIR__ . '/../config.php';
?>
<section class="hero" id="home">
    <div class="glow-orb" style="width:400px;height:400px;background:var(--primary);top:10%;left:10%;"></div>
    <div class="glow-orb" style="width:300px;height:300px;background:var(--accent);bottom:10%;right:10%;"></div>
    <div class="hero-content">
        <div class="hero-badge"><span class="dot"></span> <?= e($config['personal']['status']) ?></div>
        <h1>Halo, Saya <span class="gradient-text" id="typewriter"></span><span class="cursor-blink">|</span></h1>
        <p>Seorang developer kreatif yang bersemangat membangun pengalaman digital yang menakjubkan dan berkesan.</p>
        <div class="hero-buttons">
            <a href="#projects" class="btn btn-primary">🚀 Lihat Proyek</a>
            <a href="#contact" class="btn btn-secondary">💬 Hubungi Saya</a>
        </div>
    </div>
    <a href="#about" class="scroll-indicator"><span></span></a>
</section>
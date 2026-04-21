<?php
// backend/components/hero.php
$config = require __DIR__ . '/../config.php';
?>
<section class="hero" id="home">
    <div class="glow-orb orb-green"></div>
    <div class="glow-orb orb-dark"></div>
    <div class="hero-content">
        <div class="hero-badge">
            <span class="dot"></span> <?= e($config['personal']['status']) ?>
        </div>
        <h1>
            Halo, Saya 
            <span class="gradient-text" id="typewriter"></span>
            <span class="blink">|</span>
        </h1>
        <p>Developer kreatif yang bersemangat membangun pengalaman digital modern, cepat, dan berkesan.</p>
        <div class="hero-buttons">
            <a href="#projects" class="btn btn-glow">🚀 Lihat Proyek</a>
            <a href="#contact" class="btn btn-outline">💬 Hubungi Saya</a>
        </div>
    </div>
    <a href="#about" class="scroll-indicator"><span></span></a>
</section>
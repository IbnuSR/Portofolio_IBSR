<?php
// backend/components/footer.php
$config = require __DIR__ . '/../config.php';
?>
        <!-- Visitor Counter -->
        <?php include __DIR__ . '/visitor.php'; ?>

        <!-- Footer -->
        <footer>
            <div class="socials">
                <a href="<?= e($config['social']['github']) ?>" class="s-link" aria-label="GitHub" target="_blank">🐙</a>
                <a href="<?= e($config['social']['linkedin']) ?>" class="s-link" aria-label="LinkedIn" target="_blank">💼</a>
                <a href="<?= e($config['social']['instagram']) ?>" class="s-link" aria-label="Instagram" target="_blank">📷</a>
            </div>
            <p>© <?= date('Y') ?> <?= e($config['personal']['name']) ?>. Dibuat dengan ❤️ dan ☕</p>
        </footer>
    </div>

    <!-- Three.js CDN -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <!-- Main JS -->
    <script src="frontend/js/main.js"></script>
</body>
</html>
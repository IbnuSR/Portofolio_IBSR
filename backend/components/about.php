<?php
$config = require __DIR__ . '/../config.php';
?>
<section id="contact">
    <div class="section-header reveal">
        <div class="label">Kontak</div>
        <h2>Mari Bekerja Sama</h2>
    </div>
    <div class="contact-container">
        <div class="contact-info reveal">
            <div class="contact-item">
                <div class="contact-icon">📧</div>
                <div>
                    <div class="c-label">Email</div>
                    <div class="c-value"><?= e($config['personal']['email']) ?></div>
                </div>
            </div>
            <div class="contact-item">
                <div class="contact-icon">📱</div>
                <div>
                    <div class="c-label">Telepon</div>
                    <div class="c-value"><?= e($config['personal']['phone']) ?></div>
                </div>
            </div>
            <div class="contact-item">
                <div class="contact-icon">📍</div>
                <div>
                    <div class="c-label">Lokasi</div>
                    <div class="c-value"><?= e($config['personal']['location']) ?></div>
                </div>
            </div>
            <div class="contact-item">
                <div class="contact-icon">💼</div>
                <div>
                    <div class="c-label">Freelance</div>
                    <div class="c-value" style="color: var(--accent);">Tersedia ✓</div>
                </div>
            </div>
        </div>
        <form class="contact-form reveal" onsubmit="handleSubmit(event)">
            <div class="form-group">
                <input type="text" name="name" placeholder="Nama Anda" required>
            </div>
            <div class="form-group">
                <input type="email" name="email" placeholder="Email Anda" required>
            </div>
            <div class="form-group">
                <input type="text" name="subject" placeholder="Subjek">
            </div>
            <div class="form-group">
                <textarea name="message" placeholder="Pesan Anda..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">🚀 Kirim Pesan</button>
        </form>
    </div>
</section>
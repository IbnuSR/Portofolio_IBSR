<?php
// backend/components/visitor.php - Widget counter
require_once __DIR__ . '/../functions.php';
$visitorCount = getVisitorCount();
?>
<div class="visitor-wrap reveal">
    <div class="visitor-pill">
        <span class="eye">👁️</span>
        <span class="v-count" id="visitor-count"><?= formatNumber($visitorCount) ?></span>
        <span class="v-label">pengunjung</span>
    </div>
</div>
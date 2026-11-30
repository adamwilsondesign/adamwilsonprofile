<script setup lang="ts">
import { mentorship } from '~/content/copy'
import { mentorshipLogos } from '~/content/logos'
</script>

<template>
  <section class="mentor section r-surface" aria-labelledby="mentor-title">
    <div class="wrap">
      <p id="mentor-title" class="mentor__line" data-reveal="text">
        <strong>{{ mentorship.lead }}</strong> {{ mentorship.body }}
      </p>
      <LogoRow class="mentor__logos" :slugs="mentorshipLogos" :size="46" label="Mentoring and teaching" />
    </div>
  </section>
</template>

<style scoped>
.mentor {
  background: var(--bg);
  color: var(--ink);
}
.mentor__line {
  font-size: clamp(28px, 3.8vw, 60px);
  line-height: 1.08;
  max-width: 26ch;
  margin-bottom: clamp(36px, 4vw, 56px);
}
.mentor__line strong {
  font-weight: 400;
  font-style: italic;
}
.mentor__logos {
  gap: 24px clamp(32px, 4vw, 64px);
}
</style>

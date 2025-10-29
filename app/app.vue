<template>
  <div>
    {{ items }}
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
  </div>
</template>

<script setup lang="ts">
import {
  ExperienceMapper,
  type ExperienceLike,
} from "@ninetailed/experience.js-utils";

const items = ([{ id: "1" }] as ExperienceLike[])
  .filter(ExperienceMapper.isExperienceEntry)
  .map(ExperienceMapper.mapExperience);
</script>

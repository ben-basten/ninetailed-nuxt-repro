<template>
  <div>
    {{ $ninetailed.profileState.status }}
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
const { $ninetailed } = useNuxtApp();

onMounted(() => {
  $ninetailed.onSelectVariant(
    { baseline: { id: "test" }, experiences: [] },
    (variant) => {
      console.log(variant);
    }
  );
});
</script>

<script setup>

</script>

<template>
  <section class="undergraduate-nav">
    <div class="links">
      <router-link :to="{ name: 'undergraduate-advising' } ">Advising</router-link>
      <router-link :to="{ name: 'undergraduate-requirements' } ">Requirements</router-link>
      <router-link :to="{ name: 'undergraduate-scholarships' } ">Scholarships</router-link>
      <router-link :to="{ name: 'undergraduate-graduation' } ">Graduation</router-link>
      <router-link :to="{ name: 'undergraduate-handbook' } ">Handbook</router-link>
      <router-link :to="{ name: 'undergraduate-SAC' } ">Student Advisory Committee</router-link>
      <router-link :to="{ name: 'undergraduate-PAT' } ">Phi Alpha Theta</router-link>
    </div>
  </section>

</template>

<style scoped>
section.undergraduate-nav {
  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 6px;

    a {
      color: var(--black);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-active {
        font-weight: bold;
      }
    }

    .indented {
      margin-left: 1rem;
      display: flex;
      flex-direction: column;

      a {
        color: var(--burgundy);
      }
    }
  }
}
</style>
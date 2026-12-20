<script setup>

</script>

<template>
  <section class="undergraduate-nav">
    <div class="links">
      <a href="#">Advising</a>
      <a href="#">Requirements</a>
      <a href="#">Scholarships</a>
    </div>
  </section>

</template>

<style scoped>
section.undergraduate-nav {
  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 4px;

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
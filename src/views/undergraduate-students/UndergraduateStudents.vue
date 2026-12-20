<script setup>
import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergraduateNav from "@/views/undergraduate-students/UndergraduateNav.vue";
</script>

<template>
  <InnerLayout>
    <h1>UNDERGRADUATE STUDENTS</h1>

    <TwoColumnLayout>
      <template #left-top>
        <UndergraduateNav/>
      </template>

      <template #left-bottom>
        bottom of left side
      </template>

      <template #right>
        right side content
      </template>
    </TwoColumnLayout>
  </InnerLayout>
</template>

<style scoped>
h1 {
  color: #c9272c;
  font-size: 30px;
  font-weight: bold;
  border-bottom: 1px solid #c9272c;
  text-align: center;
}
h1::after {
  content: "";
  display: block;
  width: 100%;
  height: 8px;
  background-color: #c9272c;
  margin-top: -7px;
}
</style>
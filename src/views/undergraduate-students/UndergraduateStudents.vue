<script setup>
import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergraduateNav from "@/views/undergraduate-students/UndergraduateNav.vue";
import UndergraduateAdvising from "@/views/undergraduate-students/UndergraduateAdvising.vue";
import UndergraduateScholarships from "@/views/undergraduate-students/UndergraduateScholarships.vue";
import UndergraduateStudentsMain from "@/views/undergraduate-students/UndergraduateStudentsMain.vue";

</script>

<template>
  <InnerLayout>
    <h1>Undergraduate Students</h1>

    <TwoColumnLayout>
      <template #left-top>
        <UndergraduateNav/>
      </template>

      <template #left-bottom>
        <UndergraduateNv/>
      </template>

      <template #right-side>
        <router-view/>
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
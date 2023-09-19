<script setup lang="ts">
import { ref } from 'vue'

defineProps()

const count = ref(0)
const alifkalima = "ف"
const aynkalima = "ع"
const lamkalima = "ل"
</script>

<template>
  <div>
    <button type="button" @click="count++">count is {{ count }}</button>
    {{ alifkalima }}{{ aynkalima }}{{ lamkalima }}
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <p class="kalima">
  <label for="faa">فاء كلمة</label>
  <select name="faa" id="faa" value="ف">
    <option value="ء">ء</option>
    <option value="ب">ب</option>
    <option value="ت">ت</option>
    <option value="ث">ث</option>
    <option value="ج">ج</option>
    <option value="ح">ح</option>
    <option value="خ">خ</option>
    <option value="د">د</option>
    <option value="ذ">ذ</option>
    <option value="ر">ر</option>
    <option value="ز">ز</option>
    <option value="س">س</option>
    <option value="ش">ش</option>
    <option value="ص">ص</option>
    <option value="ض">ض</option>
    <option value="ط">ط</option>
    <option value="ظ">ظ</option>
    <option value="ع">ع</option>
    <option value="غ">غ</option>
    <option value="ف" SELECTED>ف</option>
    <option value="ق">ق</option>
    <option value="ك">ك</option>
    <option value="ل">ل</option>
    <option value="م">م</option>
    <option value="ن">ن</option>
    <option value="و">و</option>
    <option value="ه">ه</option>
    <option value="ي">ي</option>
  </select>
</p>

<p class="kalima">

<label for="ayn">عين كلمة</label>
<select name="ayn" id="ayn" value="ع">
  <option value="ء">ء</option>
  <option value="ب">ب</option>
  <option value="ت">ت</option>
  <option value="ث">ث</option>
  <option value="ج">ج</option>
  <option value="ح">ح</option>
  <option value="خ">خ</option>
  <option value="د">د</option>
  <option value="ذ">ذ</option>
  <option value="ر">ر</option>
  <option value="ز">ز</option>
  <option value="س">س</option>
  <option value="ش">ش</option>
  <option value="ص">ص</option>
  <option value="ض">ض</option>
  <option value="ط">ط</option>
  <option value="ظ">ظ</option>
  <option value="ع" SELECTED>ع</option>
  <option value="غ">غ</option>
  <option value="ف">ف</option>
  <option value="ق">ق</option>
  <option value="ك">ك</option>
  <option value="ل">ل</option>
  <option value="م">م</option>
  <option value="ن">ن</option>
  <option value="و">و</option>
  <option value="ه">ه</option>
  <option value="ي">ي</option>
</select>
</p>

<p class="kalima">
<label for="lam">لام كلمة</label>
<select name="lam" id="lam">
  <option value="ء">ء</option>
  <option value="ب">ب</option>
  <option value="ت">ت</option>
  <option value="ث">ث</option>
  <option value="ج">ج</option>
  <option value="ح">ح</option>
  <option value="خ">خ</option>
  <option value="د">د</option>
  <option value="ذ">ذ</option>
  <option value="ر">ر</option>
  <option value="ز">ز</option>
  <option value="س">س</option>
  <option value="ش">ش</option>
  <option value="ص">ص</option>
  <option value="ض">ض</option>
  <option value="ط">ط</option>
  <option value="ظ">ظ</option>
  <option value="ع">ع</option>
  <option value="غ">غ</option>
  <option value="ف">ف</option>
  <option value="ق">ق</option>
  <option value="ك">ك</option>
  <option value="ل" SELECTED>ل</option>
  <option value="م">م</option>
  <option value="ن">ن</option>
  <option value="و">و</option>
  <option value="ه">ه</option>
  <option value="ي">ي</option>
</select>
</p>


</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>

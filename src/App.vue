<script setup lang="ts">
import { ref } from 'vue'
import { doSarf } from './sarf';
import Bab from './components/Bab.vue'

const faa = ref("ف");
const ayn = ref("ع");
const lam = ref("ل");

let mushtaqat: Record<string, any> = {};
const sarrafa = ref<string | any>({});
const qaatala = ref<string | any>({});
const akrama = ref<string | any>({});
const taqabbala = ref<string | any>({});
const taqaabala = ref<string | any>({});
const infatara = ref<string | any>({});
const ijtanaba = ref<string | any>({});
const ihmarra = ref<string | any>({});
const istansara = ref<string | any>({});
const ikhshawshana = ref<string | any>({});
const idhaamma = ref<string | any>({});
const ijlawwadha = ref<string |any>({});

mushtaqat = doSarf(faa.value, ayn.value, lam.value);
sarrafa.value = mushtaqat["sarrafa"];
qaatala.value = mushtaqat["qaatala"];
akrama.value = mushtaqat["akrama"];
taqabbala.value = mushtaqat["taqabbala"];
taqaabala.value = mushtaqat["taqaabala"];
infatara.value = mushtaqat["infatara"];
ijtanaba.value = mushtaqat["ijtanaba"];
ihmarra.value = mushtaqat["ihmarra"];
istansara.value = mushtaqat["istansara"];
ikhshawshana.value = mushtaqat["ikhshawshana"];
idhaamma.value = mushtaqat["idhaamma"];
ijlawwadha.value = mushtaqat["ijlawwadha"];

function changeUrl() {
  let changedUrl = window.location.href.split('?')[0] + "?";

  if (faa.value !== null && faa.value != "ف") {
    changedUrl += 'f=' + faa.value;

  }
  if (ayn.value !== null && ayn.value != "ع") {
    changedUrl += '&a=' + ayn.value;
  }
  if (lam.value !== null && lam.value != "ل") {
    changedUrl += '&l=' + lam.value;
  }

  window.history.replaceState(null, "", changedUrl);
}


function runSarf(this: any) {
  mushtaqat = doSarf(faa.value, ayn.value, lam.value);
  sarrafa.value = mushtaqat["sarrafa"];
  qaatala.value = mushtaqat["qaatala"];
  akrama.value = mushtaqat["akrama"];
  taqabbala.value = mushtaqat["taqabbala"];
  taqaabala.value = mushtaqat["taqaabala"];
  infatara.value = mushtaqat["infatara"];
  ijtanaba.value = mushtaqat["ijtanaba"];
  ihmarra.value = mushtaqat["ihmarra"];
  istansara.value = mushtaqat["istansara"];
  ikhshawshana.value = mushtaqat["ikhshawshana"];
  idhaamma.value = mushtaqat["idhaamma"];
  ijlawwadha.value = mushtaqat["ijlawwadha"];
  changeUrl();
}

</script>

<template>
  <div>
    <p class="kalima">
      <label for="faa">فاء كلمة</label>
      <select name="faa" id="faa" v-model="faa" @change="runSarf" >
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
        <option value="ظ">ظ</option>es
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

      <label for="mudaif">مضاعف</label>
      <input type="checkbox" id="mudaif">

      <label for="ayn">عين كلمة</label>
      <select name="ayn" id="ayn" v-model="ayn" @change="runSarf">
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
      <select name="lam" id="lam" v-model="lam" @change="runSarf">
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

    <p>
      <label>Talilaat Ruleset Selection</label>
      <select name="ruleset" id="ruleset">
        <option value="mandatory" SELECTED>Mandatory Rules Only</option>
        <option value="optional">Optional Rules Included</option>
        <option value="disabled">Disable All Rules</option>
      </select>
    </p>
  </div>
  <Bab babname="باب أَكْرَمَ - Form 2" :mushtaq=sarrafa />
  <Bab babname="باب قَاتَلَ - Form 3" :mushtaq=qaatala />
  <Bab babname="باب أَكْرَمَ - Form 4" :mushtaq=akrama />
  <Bab babname="باب تَقَبَّلَ - Form 5" :mushtaq=taqabbala />
  <Bab babname="باب تَقَابَلَ - Form 6" :mushtaq=taqaabala />
  <Bab babname="باب إِنْفَطَرَ - Form 7" :mushtaq=infatara />
  <Bab babname="باب إِجْتَنَبَ - Form 8" :mushtaq=ijtanaba />
  <Bab babname="باب إِحْمَرَّ - Form 9" :mushtaq=ihmarra />
  <Bab babname="باب إِسْتَنْصَرَ - Form 10" :mushtaq=istansara />
  <Bab babname="باب إِخْشَوْشَنَ" :mushtaq=ikhshawshana />
  <Bab babname="باب إِدْهَامَّ" :mushtaq=idhaamma />
  <Bab babname="باب إِجْلَوَّذَ" :mushtaq=ijlawwadha />

</template>

<style scoped>
h1 {
  font-family: 'Amiri Quran', serif;
}

select, option {
  font-family: 'Amiri', serif;
  text-align: right;
  font-size: 30px;
}
</style>

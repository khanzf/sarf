<script lang="ts">
import { doSarf } from './sarf';
import Bab from './components/Bab.vue'
import { routeLocationKey } from 'vue-router';

export default {
  data() {
    return {
      faa: 'ف',
      ayn: 'ع',
      lam: 'ل',
      sarrafa: <string | any>({}),
      qaatala: <string | any>({}),
      akrama: <string | any>({}),
      taqabbala: <string | any>({}),
      taqaabala: <string | any>({}),
      infatara: <string | any>({}),
      ijtanaba: <string | any>({}),
      ihmarra: <string | any>({}),
      istansara: <string | any>({}),
      ikhshawshana: <string | any>({}),
      idhaamma: <string | any>({}),
      ijlawwadha: <string | any>({})
    }
  },
  methods: {
    changeUrl() {
      let changedUrl = window.location.href.split('?')[0] + "?";

      if (this.faa !== null && this.faa != "ف") {
        changedUrl += 'f=' + this.faa;

      }
      if (this.ayn !== null && this.ayn != "ع") {
        changedUrl += '&a=' + this.ayn;
      }
      if (this.lam !== null && this.lam != "ل") {
        changedUrl += '&l=' + this.lam;
      }

      window.history.replaceState(null, "", changedUrl);
    },
    runSarf() {
      let mushtaqat = doSarf(this.faa, this.ayn, this.lam);
      this.sarrafa = mushtaqat["sarrafa"];
      this.qaatala = mushtaqat["qaatala"];
      this.akrama = mushtaqat["akrama"];
      this.taqabbala = mushtaqat["taqabbala"];
      this.taqaabala = mushtaqat["taqaabala"];
      this.infatara = mushtaqat["infatara"];
      this.ijtanaba = mushtaqat["ijtanaba"];
      this.ihmarra = mushtaqat["ihmarra"];
      this.istansara = mushtaqat["istansara"];
      this.ikhshawshana = mushtaqat["ikhshawshana"];
      this.idhaamma = mushtaqat["idhaamma"];
      this.ijlawwadha = mushtaqat["ijlawwadha"];
      this.changeUrl();
    }
  },
  beforeMount() {
    if (this.$route.query.f !== undefined && this.$route.query.f !== null) {
      this.faa = String(this.$route.query.f);
    }
    if (this.$route.query.a !== undefined && this.$route.query.a !== null) {
      this.ayn = String(this.$route.query.a);
    }
    if (this.$route.query.l !== undefined && this.$route.query.l !== null) {
      this.lam = String(this.$route.query.l);
    }
    this.runSarf();
  },
  components: {
    Bab,
  }
}
</script>

<template>
  <div class="container">
    <div class="input-section">
      <div class="dropdown-container">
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

        <p class="kalima">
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
      </div>

      <p class="kalima">
        <label for="mudaif">مضاعف</label>
        <input type="checkbox" id="mudaif">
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

    <div class="results-section">
      <div class="bab-container">
        <Bab babname="باب تَفْعِيلَ - Form 2" :mushtaq=sarrafa />
      </div>
      <div class="bab-container">
        <Bab babname="باب قَاتَلَ - Form 3" :mushtaq=qaatala />
      </div>
      <div class="bab-container">
        <Bab babname="باب أَكْرَمَ - Form 4" :mushtaq=akrama />
      </div>
      <div class="bab-container">
        <Bab babname="باب تَقَبَّلَ - Form 5" :mushtaq=taqabbala />
      </div>
      <div class="bab-container">
        <Bab babname="باب تَقَابَلَ - Form 6" :mushtaq=taqaabala />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِنْفَطَرَ - Form 7" :mushtaq=infatara />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِجْتَنَبَ - Form 8" :mushtaq=ijtanaba />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِحْمَرَّ - Form 9" :mushtaq=ihmarra />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِسْتَنْصَرَ - Form 10" :mushtaq=istansara />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِخْشَوْشَنَ" :mushtaq=ikhshawshana />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِدْهَامَّ" :mushtaq=idhaamma />
      </div>
      <div class="bab-container">
        <Bab babname="باب إِجْلَوَّذَ" :mushtaq=ijlawwadha />
      </div>
    </div>
  </div>

</template>

<style scoped>
h1, label {
  font-family: 'Amiri Quran', serif;
  color: rgba(255, 255, 255, 0.95);
}

select, option {
  font-family: 'Amiri', serif;
  text-align: right;
  font-size: 1.2em; /* Adjusted font size */
  padding: 8px; /* Added padding */
  border: 1px solid #ccc; /* Added border */
  border-radius: 4px; /* Added border radius */
  background-color: #f9f9f9; /* Light background */
  color: #333;
  cursor: pointer; /* Indicate clickable */
}

select {
  margin-left: 10px; /* Spacing for select */
}

.container {
  max-width: 1200px;
  margin: 20px auto;
  padding: 20px;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.input-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  width: 100%;
  max-width: 600px; /* Limit width for better readability */
}

.dropdown-container {
  display: flex;
  flex-direction: row;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
}

.dropdown-container .kalima {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.kalima label {
  font-size: 1.1em;
  font-weight: bold;
}

.kalima input[type="checkbox"] {
  transform: scale(1.2); /* Make checkbox slightly larger */
  margin-left: 5px;
}

.results-section {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  justify-content: center;
  padding: 1rem 0;
}

.results-section .bab-container {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  width: 100%;
  box-sizing: border-box;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .dropdown-container {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    direction: rtl;
    gap: 0.5rem;
    flex-wrap: nowrap;
  }

  .dropdown-container .kalima {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .dropdown-container .kalima label {
    font-size: 0.85rem;
    margin-bottom: 0.25rem;
    white-space: nowrap;
  }

  select, option {
    font-size: 0.9em;
    width: 100%;
    max-width: 75px;
    padding: 0.4rem 0.2rem;
    text-align: center;
  }

  .container {
    margin: 5px;
    padding: 10px;
    width: calc(100vw - 10px);
    box-sizing: border-box;
  }

  .input-section {
    gap: 10px;
    width: 100%;
    padding: 0;
  }

  .results-section {
    grid-template-columns: 1fr;
    gap: 1rem;
    width: 100%;
    padding: 0.5rem 0;
  }

  .results-section .bab-container {
    padding: 1rem;
    margin: 0;
  }
}
</style>
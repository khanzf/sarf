<script setup lang="ts">
defineProps<{ babname: string, mushtaq: Record <string, any> }>()
</script>

<template>

  <h3 class="bab">{{ babname }}</h3>
  <div class="gardanbox">
    <p id="gardan_sarrafa" class="gardan">
      {{ mushtaq.hazir_madi.word }} {{ mushtaq.hazir_mudari.word }} {{ mushtaq.hazir_masdar.word }} فَهُوَ {{ mushtaq.hazir_fail.word }}
      وَ
      <template v-if="mushtaq.majhul_madi">{{ mushtaq.majhul_madi.word }} {{ mushtaq.majhul_mudari.word }} {{ mushtaq.majhul_masdar.word }} فَهُوَ {{ mushtaq.majhul_fail.word }}</template>
      الْأَمْرُ مِنْهُ {{ mushtaq.hazir_amr_0.word }}
      <template v-if="mushtaq.hazir_amr_1"> وَ {{ mushtaq.hazir_amr_1.word }}</template>
      <template v-if="mushtaq.hazir_amr_2"> وَ {{ mushtaq.hazir_amr_2.word }}</template>
      النَّهْيُ عَنْهُ لاَ {{ mushtaq.hazir_nahi_0.word }}
      <template v-if="mushtaq.hazir_amr_1"> وَ لاَ {{ mushtaq.hazir_nahi_1.word }}</template>
      <template v-if="mushtaq.hazir_amr_2"> وَ لاَ {{ mushtaq.hazir_nahi_2.word }}</template>
    </p>
  </div>

</template>

<style scoped>
div.gardanbox {
  font-family: 'Amiri Quran', serif;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 1.5rem;
  box-sizing: border-box;
}

h3.bab {
  font-family: 'Amiri Quran', serif;
  text-align: center;
  font-size: clamp(20px, 4vw, 35px);
  margin: 0 0 1rem 0;
  line-height: 1.2;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  width: 100%;
}

p.gardan {
  font-family: 'Amiri Quran', serif;
  text-align: right;
  font-size: clamp(18px, 3.5vw, 32px);
  line-height: 1.4;
  margin: 0;
  padding: 0;
  direction: rtl;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
}

@media (max-width: 768px) {
  div.gardanbox {
    padding: 1rem;
    max-width: 100%;
  }
  
  h3.bab {
    font-size: clamp(16px, 4vw, 24px);
    margin-bottom: 0.75rem;
  }
  
  p.gardan {
    font-size: clamp(14px, 3.5vw, 20px);
    line-height: 1.3;
  }
}

@media (max-width: 480px) {
  div.gardanbox {
    padding: 0.75rem;
  }
  
  h3.bab {
    font-size: clamp(14px, 4vw, 18px);
    margin-bottom: 0.5rem;
  }
  
  p.gardan {
    font-size: clamp(12px, 3.5vw, 16px);
  }
}
</style>

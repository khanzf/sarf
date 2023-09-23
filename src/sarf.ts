const FATHA = "\u064E";
const DHAMMA = "\u064F";
const KASRA = "\u0650";

const FATHATAYN = "\u064B";
const DHAMMATAYN = "\u064C";
const KASRATAYN = "\u064D";

const SUKOON = "\u0652";
const SHADDA = "\u0651";

const ALIF = "\u0627";
const TAH = "\u062A";
const TAHMARBUTA = "\u0629";
const HAMZA = "\u0621";
const HAMZAALIF = "\u0623";
const HAMZAALIFBOT = "\u0625";
const HAMZAWAOW = "\u0624";
const HAMZAYAH = "\u0626";
const RAA = "\u0631";
const ALIFMAQSURA = "\u0649";

const YAH = "\u064A";
const SIN = "\u0633";
const WAOW = "\u0648";
const MEEM = "\u0645";
const NUN = "\u0646";

class MushtaqBase {
  faa: string;
  ayn: string;
  lam: string;
  tense: string; 
  word: string;
  form: string;
  munsarif: string;
  gender: boolean;

  faa_locations: Array<number>;
  ayn_locations: Array<number>;
  lam_locations: Array<number>;

  constructor(faa: string, ayn: string, lam: string, tense: string) {
    this.faa = faa;
    this.ayn = ayn;
    this.lam = lam;
    this.word = "";
    this.form = "";

    this.faa_locations = [];
    this.ayn_locations = [];
    this.lam_locations = [];
    this.munsarif = "munsarif";

    this.tense = tense;

    this.gender = true; // True = Masculine, False = Feminine
  }
}

class MushtaqFormTwoSarrafa extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Two - Sarrafa
    switch(this.tense) {
      case "hazir_madi":
        this.word = this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [2];
        this.lam_locations = [5];
        break;
      case "hazir_mudari":
        this.word = YAH + DHAMMA + this.faa + FATHA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + KASRA + YAH + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + FATHA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "majhul_madi":
        this.word = this.faa + DHAMMA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [2];
        this.lam_locations = [5];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA  + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_amr_0":
        this.word = this.faa + FATHA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [2];
        this.lam_locations = [5];
        break;
      case "hazir_nahi_0":
        this.word = TAH + DHAMMA + this.faa + FATHA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
    }
  }
}

class MushtaqFormThreeQaatala extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Three - Qaatala
    switch(this.tense) {
      case "hazir_madi":
        this.word = this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [3];
        this.lam_locations = [5];
        break;
      case "hazir_mudari":
        this.word = YAH + DHAMMA + this.faa + FATHA + ALIF + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = MEEM + DHAMMA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam + FATHA + TAHMARBUTA;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        this.gender = false;
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + FATHA + ALIF + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "majhul_madi":
        this.word = this.faa + DHAMMA + WAOW + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "hazir_amr_0":
        this.word = this.faa + FATHA + ALIF + this.ayn + KASRA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [3];
        this.lam_locations = [5];
        break;
      case "hazir_nahi_0":
        this.word = MEEM + DHAMMA + this.faa + FATHA + ALIF + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
    }
  }
}

class MushtaqFormFourAkrama extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Four - Akrama
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIF + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "hazir_mudari":
        this.word = YAH + DHAMMA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "majhul_madi":
        this.word = this.faa + DHAMMA + WAOW + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [0];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "majhul_mudari":
        this.word = HAMZAALIF + DHAMMA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [5];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIF + FATHA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "hazir_nahi_0":
        this.word = TAH + DHAMMA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
    }
  }
}

class MushtaqFormFiveTaqabbala extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Five - Taqabbala
    switch(this.tense) {
      case "hazir_madi":
        this.word = TAH + FATHA + this.faa + FATHA + this.ayn + SHADDA + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + TAH + FATHA + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [9];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = TAH + FATHA + this.faa + FATHA + this.ayn + DHAMMA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + TAH + FATHA + this.faa + FATHA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [9];
        break;
      case "majhul_madi":
        this.word = TAH + DHAMMA + this.faa + DHAMMA + this.ayn + KASRA + SHADDA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + TAH + FATHA + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [9];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + TAH + FATHA + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [9];
        break;
      case "hazir_amr_0":
        this.word = TAH + FATHA + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + this.faa + FATHA + this.ayn + FATHA + SHADDA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
    }
  }
}

class MushtaqFormSixTaqaabala extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Five - Taqabbala
    switch(this.tense) {
      case "hazir_madi":
        this.word = TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [7];
        this.lam_locations = [9];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + DHAMMA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + KASRA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [7];
        this.lam_locations = [9];
        break;
      case "majhul_madi":
        this.word = TAH + DHAMMA + this.faa + DHAMMA + WAOW + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [7];
        this.lam_locations = [9];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [7];
        this.lam_locations = [9];
        break;
      case "hazir_amr_0":
        this.word = TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [5];
        this.lam_locations = [7];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + TAH + FATHA + this.faa + ALIF + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [7];
        this.lam_locations = [9];
        break;
    }
  }
}

class MushtaqFormSevenInfatara extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Five - Taqabbala
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + NUN + SUKOON + this.faa + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + NUN + SUKOON + this.faa + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + KASRA + NUN + SUKOON + this.faa + KASRA + this.ayn + FATHA + ALIF + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [9];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + NUN + SUKOON + this.faa + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_madi":
        this.word = HAMZAALIF + DHAMMA + NUN + SUKOON + this.faa + DHAMMA + this.ayn + KASRA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + NUN + SUKOON + this.faa + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + NUN + SUKOON + this.faa + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIFBOT + KASRA + NUN + SUKOON + this.faa + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + NUN + SUKOON + this.faa + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [4];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
    }
  }
}

class MushtaqFormEightIjtanaba extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Five - Taqabbala
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + TAH + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + this.faa + SUKOON + TAH + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + TAH + KASRA + this.ayn + FATHA + ALIF + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [9];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + TAH + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_madi":
        this.word = HAMZAALIF + DHAMMA + this.faa + SUKOON + TAH + DHAMMA + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + this.faa + SUKOON + TAH + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + TAH + FATHA + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + TAH + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + this.faa + SUKOON + TAH + FATHA + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [8];
        break;
    }
  }
}

class MushtaqFormNineIhmarra extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Nine - Ihmarra
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA;
        this.faa_locations = [2];
        this.ayn_locations = [6];
        this.lam_locations = [6];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + KASRA + this.lam + FATHA + ALIF + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6, 9];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA + FATHA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        this.munsarif = "ghayrmunsarif";
        break;
      case "hazir_amr_1":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA + KASRA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        this.munsarif = "ghayrmunsarif";
        break;
      case "hazir_amr_2":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + this.lam + KASRA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6, 8];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA + FATHA;
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA + FATHA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        this.munsarif = "ghayrmunsarif";
        break;
      case "hazir_nahi_1":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam + SHADDA + KASRA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6];
        this.munsarif = "ghayrmunsarif";
        break;
      case "hazir_nahi_2":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam + KASRA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [6, 8];
        break;
    }
  }
}

class MushtaqFormTenIstansara extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Nine - Istansara
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "hazir_mudari":
        this.word = YAH + KASRA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + FATHA + SIN + SUKOON + TAH + KASRA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [11];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + SIN + SUKOON + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [9];
        this.lam_locations = [11];
        break;
      case "majhul_madi":
        this.word = HAMZAALIF + DHAMMA + SIN + SUKOON + TAH + DHAMMA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + SIN + SUKOON + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [9];
        this.lam_locations = [11];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIFBOT + KASRA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
    }
  }
}

class MushtaqFormIkhshawshana extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Ikhshawshana
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SUKOON + this.ayn + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4, 8];
        this.lam_locations = [10];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4, 8];
        this.lam_locations = [10];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + KASRA + YAH + SUKOON + this.ayn + FATHA + ALIF +  this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4, 8];
        this.lam_locations = [11];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4, 8];
        this.lam_locations = [10];
        break;
      case "majhul_madi":
        this.word = HAMZAALIF + DHAMMA + SIN + SUKOON + TAH + DHAMMA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "majhul_mudari":
        this.word = YAH + DHAMMA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "majhul_fail":
        this.word = MEEM + DHAMMA + SIN + SUKOON + TAH + FATHA + this.faa + FATHA + ALIF + this.ayn + FATHA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [9];
        this.lam_locations = [11];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIFBOT + KASRA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + SIN + SUKOON + TAH + FATHA + this.faa + SUKOON + this.ayn + KASRA + this.lam;
        this.faa_locations = [6];
        this.ayn_locations = [8];
        this.lam_locations = [10];
        break;
    }
  }
}

class MushtaqFormIdhaamma extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    // Form Idhaamma
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_masdar":
      case "majhul_masdar":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + KASRA + YAH + SUKOON + this.ayn + FATHA + ALIF + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4, 8];
        this.lam_locations = [11];
        break;
      case "hazir_fail":
        this.word = MEEM + DHAMMA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_amr_0":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA + FATHA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_amr_1":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA + KASRA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        this.munsarif = "ghayrmunsarif";
        break;
      case "hazir_amr_2":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + KASRA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7, 9];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA + FATHA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_nahi_1":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + SHADDA + KASRA;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7];
        break;
      case "hazir_nahi_2":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + ALIF + this.lam + KASRA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [7, 9];
        break;
    }
  }
}


class MushtaqFormIjlawwadha extends MushtaqBase {
  constructor(faa: string, ayn: string, lam: string, tense: string) {
    super(faa, ayn, lam, tense);
    this.buildword();
  }

  buildword() {
    switch(this.tense) {
      case "hazir_madi":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SHADDA + FATHA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [9];
        break;
      case "hazir_mudari":
        this.word = YAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SHADDA + KASRA + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [9];
        break;
      case "hazir_masdar":
        this.word = HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + KASRA + WAOW + SHADDA + FATHA + ALIF + this.lam;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [10];
        break;
      case "hazir_fail":
        this.word = MEEM + this.faa + SUKOON + this.ayn + FATHA + WAOW + SHADDA + KASRA + this.lam + SHADDA;
        this.faa_locations = [1];
        this.ayn_locations = [3];
        this.lam_locations = [8];
        break;
      case "hazir_amr_0":
        this.word =HAMZAALIFBOT + KASRA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SHADDA + KASRA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [9];
        break;
      case "hazir_nahi_0":
        this.word = TAH + FATHA + this.faa + SUKOON + this.ayn + FATHA + WAOW + SHADDA + KASRA + this.lam + SUKOON;
        this.faa_locations = [2];
        this.ayn_locations = [4];
        this.lam_locations = [9];
        break;
    }
  }
}


export function doSarf(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaqat: Record <string, any> = {};
  mushtaqat["sarrafa"]      = sarfformTwo_sarrafa(faa, ayn, lam);
  mushtaqat["qaatala"]      = sarfformThree_qaatala(faa, ayn, lam);
  mushtaqat["akrama"]       = sarfformFour_akrama(faa, ayn, lam);
  mushtaqat["taqabbala"]    = sarfformFive_taqabbala(faa, ayn, lam);
  mushtaqat["taqaabala"]    = sarfformSix_taqaabala(faa, ayn, lam);
  mushtaqat["infatara"]     = sarfformSeven_infatara(faa, ayn, lam);
  mushtaqat["ijtanaba"]     = sarfformEight_ijtanaba(faa, ayn, lam);
  mushtaqat["ihmarra"]      = sarfformNine_ihmarra(faa, ayn, lam);
  mushtaqat["istansara"]    = sarfformTen_istansara(faa, ayn, lam);
  mushtaqat["ikhshawshana"] = sarfform_ikhshawshana(faa, ayn, lam);
  mushtaqat["idhaamma"]     = sarfform_idhaamma(faa, ayn, lam);
  mushtaqat["ijlawwadha"]   = sarfform_ijlawwadha(faa, ayn, lam);
  return mushtaqat
}

export function sarfformTwo_sarrafa(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormTwoSarrafa(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormTwoSarrafa(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormTwoSarrafa(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormTwoSarrafa(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormTwoSarrafa(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormTwoSarrafa(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormTwoSarrafa(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormTwoSarrafa(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormTwoSarrafa(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormTwoSarrafa(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}


export function sarfformThree_qaatala(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormThreeQaatala(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormThreeQaatala(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormThreeQaatala(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormThreeQaatala(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormThreeQaatala(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormThreeQaatala(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormThreeQaatala(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormThreeQaatala(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormThreeQaatala(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormThreeQaatala(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfformFour_akrama(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormFourAkrama(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormFourAkrama(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormFourAkrama(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormFourAkrama(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormFourAkrama(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormFourAkrama(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormFourAkrama(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormFourAkrama(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormFourAkrama(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormFourAkrama(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfformFive_taqabbala(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormFiveTaqabbala(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfformSix_taqaabala(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormSixTaqaabala(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormSixTaqaabala(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormSixTaqaabala(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormSixTaqaabala(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormSixTaqaabala(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormSixTaqaabala(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormSixTaqaabala(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormSixTaqaabala(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormSixTaqaabala(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormSixTaqaabala(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfformSeven_infatara(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormSevenInfatara(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormSevenInfatara(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormSevenInfatara(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormSevenInfatara(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormSevenInfatara(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormSevenInfatara(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormSevenInfatara(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormSevenInfatara(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormSevenInfatara(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormSevenInfatara(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfformEight_ijtanaba(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormEightIjtanaba(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormEightIjtanaba(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormEightIjtanaba(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormEightIjtanaba(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormEightIjtanaba(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormEightIjtanaba(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormEightIjtanaba(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormEightIjtanaba(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormEightIjtanaba(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormEightIjtanaba(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfformNine_ihmarra(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_amr_1"]   = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_amr_1");
  mushtaq["hazir_amr_2"]   = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_amr_2");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_nahi_0");
  mushtaq["hazir_nahi_1"]  = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_nahi_1");
  mushtaq["hazir_nahi_2"]  = new MushtaqFormNineIhmarra(faa, ayn, lam, "hazir_nahi_2");

  return mushtaq;
}

export function sarfformTen_istansara(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormTenIstansara(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormTenIstansara(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormTenIstansara(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormTenIstansara(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormTenIstansara(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormTenIstansara(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormTenIstansara(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormTenIstansara(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormTenIstansara(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormTenIstansara(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfform_ikhshawshana(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormIkhshawshana(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormIkhshawshana(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormIkhshawshana(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormIkhshawshana(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormIkhshawshana(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormIkhshawshana(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormIkhshawshana(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormIkhshawshana(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormIkhshawshana(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormIkhshawshana(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfform_idhaamma(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormIdhaamma(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormIdhaamma(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormIdhaamma(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormIdhaamma(faa, ayn, lam, "hazir_fail");
  mushtaq["majhul_madi"]   = new MushtaqFormIdhaamma(faa, ayn, lam, "majhul_madi");
  mushtaq["majhul_mudari"] = new MushtaqFormIdhaamma(faa, ayn, lam, "majhul_mudari");
  mushtaq["majhul_masdar"] = new MushtaqFormIdhaamma(faa, ayn, lam, "majhul_masdar");
  mushtaq["majhul_fail"]   = new MushtaqFormIdhaamma(faa, ayn, lam, "majhul_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormIdhaamma(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormIdhaamma(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}

export function sarfform_ijlawwadha(faa: string, ayn: string, lam: string): Record <string, any> {
  let mushtaq: Record <string, any> = {};

  mushtaq["hazir_madi"]    = new MushtaqFormIjlawwadha(faa, ayn, lam, "hazir_madi");
  mushtaq["hazir_mudari"]  = new MushtaqFormIjlawwadha(faa, ayn, lam, "hazir_mudari");
  mushtaq["hazir_masdar"]  = new MushtaqFormIjlawwadha(faa, ayn, lam, "hazir_masdar");
  mushtaq["hazir_fail"]    = new MushtaqFormIjlawwadha(faa, ayn, lam, "hazir_fail");
  mushtaq["hazir_amr_0"]   = new MushtaqFormIjlawwadha(faa, ayn, lam, "hazir_amr_0");
  mushtaq["hazir_nahi_0"]  = new MushtaqFormIjlawwadha(faa, ayn, lam, "hazir_nahi_0");

  return mushtaq;
}
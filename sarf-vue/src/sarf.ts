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

// Words
const FAHUWA = 'فَهُوَ';
const WA = 'وَ'
const ALAMR = 'الْأَمْرُ';
const MINHU = 'مِنْهُ';
const NAHI = 'النَّهْيُ';
const ANHU = 'عَنْهُ';
const LA = 'لاَ';
const ZARF = 'الظَّرْفُ';
const ALAALAT = 'الْآلَةُ';
const AFALA = 'أفْعَلُ';
const TAFDIL = 'التَّفْضِيلِ';
const MUANATH = 'الْمٌؤَنَّثُ';


class Mushtaq {
  faa: string;
  ayn: string;
  lam: string;
  tense: string; 
  word: string;
  form: string;

  faa_locations: Array<number>;
  ayn_locations: Array<number>;
  lam_locations: Array<number>;

  constructor(faa: string, ayn: string, lam: string, form: string, tense: string) {
    this.faa = faa;
    this.ayn = ayn;
    this.lam = lam;
    this.word = "";
    this.form = form;

    this.faa_locations = [];
    this.ayn_locations = [];
    this.lam_locations = [];

    this.tense = tense;

    this.buildword();
  }

  buildword() {
    // Form Two - Sarrafa
    if (this.form == "formTwo_sarrafa") {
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
          this.word = MEEM + DHAMMA + faa_kalima + FATHA + ayn_kalima + KASRA + SHADDA + lam_kalima;
          this.faa_locations = [2];
          this.ayn_locations = [4];
          this.lam_locations = [7];
          break;
        case "majhul_madi":
          this.word = faa_kalima + DHAMMA + ayn_kalima + KASRA + SHADDA + lam_kalima;
          this.faa_locations = [0];
          this.ayn_locations = [2];
          this.lam_locations = [5];
          break;
        case "majhul_mudari":
          this.word = YAH + DHAMMA  + faa_kalima + FATHA + ayn_kalima + FATHA + SHADDA + lam_kalima;
          this.faa_locations = [2];
          this.ayn_locations = [4];
          this.lam_locations = [7];
          break;
        case "majhul_fail":
          this.word = MEEM + DHAMMA + faa_kalima + FATHA + ayn_kalima + FATHA + SHADDA + lam_kalima;
          this.faa_locations = [2];
          this.ayn_locations = [4];
          this.lam_locations = [7];
          break;
        case "hazir_amr_0":
          this.word = faa_kalima + FATHA + ayn_kalima + KASRA + SHADDA + lam_kalima;
          this.faa_locations = [0];
          this.ayn_locations = [2];
          this.lam_locations = [5];
          break;
        case "hazir_nahi_0":
          this.word = TAH + DHAMMA + faa_kalima + FATHA + ayn_kalima + KASRA + SHADDA + lam_kalima;
          this.faa_locations = [2];
          this.ayn_locations = [4];
          this.lam_locations = [7];
          break;
      }
    } else {
      this.word = "Bab not supported!"
    }
  }
}

export function doSarf(faa: string, ayn: string, lam: string): void {
  sarfformTwo_sarrafa(faa, ayn, lam);
}

export function sarfformTwo_sarrafa(faa: string, ayn: string, lam: string): void {
  const hazir_madi    = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "hazir_madi");
  const hazir_mudari  = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "hazir_mudari");
  const hazir_masdar  = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "hazir_masdar");
  const hazir_fail    = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "hazir_fail");
  const majhul_madi   = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "majhul_madi");
  const majhul_mudari = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "majhul_mudari");
  const majhul_masdar = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "majhul_masdar");
  const majhul_fail   = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "majhul_fail");
  const hazir_amr_0   = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "hazir_amr_0");
  const hazir_nahi_0  = new Mushtaq(faa, ayn, lam, "formTwo_sarrafa", "hazir_nahi_0");
}

/**
 * SECUREDEAL — Liste complète des pays
 * Classés par continent, avec code ISO, drapeau emoji et indicatif téléphonique
 * Usage : window.SD_Countries
 */
(function(window) {
  'use strict';

  window.SD_Countries = [
    // ─── EUROPE ────────────────────────────────────────────────
    { code:'FR', name:'France',                  flag:'🇫🇷', phone:'+33',   continent:'Europe' },
    { code:'DE', name:'Allemagne',               flag:'🇩🇪', phone:'+49',   continent:'Europe' },
    { code:'BE', name:'Belgique',                flag:'🇧🇪', phone:'+32',   continent:'Europe' },
    { code:'CH', name:'Suisse',                  flag:'🇨🇭', phone:'+41',   continent:'Europe' },
    { code:'LU', name:'Luxembourg',              flag:'🇱🇺', phone:'+352',  continent:'Europe' },
    { code:'ES', name:'Espagne',                 flag:'🇪🇸', phone:'+34',   continent:'Europe' },
    { code:'PT', name:'Portugal',                flag:'🇵🇹', phone:'+351',  continent:'Europe' },
    { code:'IT', name:'Italie',                  flag:'🇮🇹', phone:'+39',   continent:'Europe' },
    { code:'NL', name:'Pays-Bas',                flag:'🇳🇱', phone:'+31',   continent:'Europe' },
    { code:'GB', name:'Royaume-Uni',             flag:'🇬🇧', phone:'+44',   continent:'Europe' },
    { code:'IE', name:'Irlande',                 flag:'🇮🇪', phone:'+353',  continent:'Europe' },
    { code:'AT', name:'Autriche',                flag:'🇦🇹', phone:'+43',   continent:'Europe' },
    { code:'PL', name:'Pologne',                 flag:'🇵🇱', phone:'+48',   continent:'Europe' },
    { code:'CZ', name:'République tchèque',      flag:'🇨🇿', phone:'+420',  continent:'Europe' },
    { code:'SK', name:'Slovaquie',               flag:'🇸🇰', phone:'+421',  continent:'Europe' },
    { code:'HU', name:'Hongrie',                 flag:'🇭🇺', phone:'+36',   continent:'Europe' },
    { code:'RO', name:'Roumanie',                flag:'🇷🇴', phone:'+40',   continent:'Europe' },
    { code:'BG', name:'Bulgarie',                flag:'🇧🇬', phone:'+359',  continent:'Europe' },
    { code:'HR', name:'Croatie',                 flag:'🇭🇷', phone:'+385',  continent:'Europe' },
    { code:'RS', name:'Serbie',                  flag:'🇷🇸', phone:'+381',  continent:'Europe' },
    { code:'GR', name:'Grèce',                   flag:'🇬🇷', phone:'+30',   continent:'Europe' },
    { code:'SE', name:'Suède',                   flag:'🇸🇪', phone:'+46',   continent:'Europe' },
    { code:'NO', name:'Norvège',                 flag:'🇳🇴', phone:'+47',   continent:'Europe' },
    { code:'DK', name:'Danemark',                flag:'🇩🇰', phone:'+45',   continent:'Europe' },
    { code:'FI', name:'Finlande',                flag:'🇫🇮', phone:'+358',  continent:'Europe' },
    { code:'IS', name:'Islande',                 flag:'🇮🇸', phone:'+354',  continent:'Europe' },
    { code:'EE', name:'Estonie',                 flag:'🇪🇪', phone:'+372',  continent:'Europe' },
    { code:'LV', name:'Lettonie',                flag:'🇱🇻', phone:'+371',  continent:'Europe' },
    { code:'LT', name:'Lituanie',                flag:'🇱🇹', phone:'+370',  continent:'Europe' },
    { code:'UA', name:'Ukraine',                 flag:'🇺🇦', phone:'+380',  continent:'Europe' },
    { code:'TR', name:'Turquie',                 flag:'🇹🇷', phone:'+90',   continent:'Europe' },
    { code:'RU', name:'Russie',                  flag:'🇷🇺', phone:'+7',    continent:'Europe' },
    { code:'MC', name:'Monaco',                  flag:'🇲🇨', phone:'+377',  continent:'Europe' },
    { code:'MT', name:'Malte',                   flag:'🇲🇹', phone:'+356',  continent:'Europe' },
    { code:'CY', name:'Chypre',                  flag:'🇨🇾', phone:'+357',  continent:'Europe' },

    // ─── AFRIQUE ───────────────────────────────────────────────
    { code:'MA', name:'Maroc',                   flag:'🇲🇦', phone:'+212',  continent:'Afrique' },
    { code:'DZ', name:'Algérie',                 flag:'🇩🇿', phone:'+213',  continent:'Afrique' },
    { code:'TN', name:'Tunisie',                 flag:'🇹🇳', phone:'+216',  continent:'Afrique' },
    { code:'LY', name:'Libye',                   flag:'🇱🇾', phone:'+218',  continent:'Afrique' },
    { code:'EG', name:'Égypte',                  flag:'🇪🇬', phone:'+20',   continent:'Afrique' },
    { code:'SN', name:'Sénégal',                 flag:'🇸🇳', phone:'+221',  continent:'Afrique' },
    { code:'ML', name:'Mali',                    flag:'🇲🇱', phone:'+223',  continent:'Afrique' },
    { code:'BF', name:'Burkina Faso',            flag:'🇧🇫', phone:'+226',  continent:'Afrique' },
    { code:'CI', name:'Côte d\'Ivoire',          flag:'🇨🇮', phone:'+225',  continent:'Afrique' },
    { code:'GH', name:'Ghana',                   flag:'🇬🇭', phone:'+233',  continent:'Afrique' },
    { code:'NG', name:'Nigeria',                 flag:'🇳🇬', phone:'+234',  continent:'Afrique' },
    { code:'CM', name:'Cameroun',                flag:'🇨🇲', phone:'+237',  continent:'Afrique' },
    { code:'GA', name:'Gabon',                   flag:'🇬🇦', phone:'+241',  continent:'Afrique' },
    { code:'CG', name:'Congo',                   flag:'🇨🇬', phone:'+242',  continent:'Afrique' },
    { code:'CD', name:'RD Congo',                flag:'🇨🇩', phone:'+243',  continent:'Afrique' },
    { code:'MG', name:'Madagascar',              flag:'🇲🇬', phone:'+261',  continent:'Afrique' },
    { code:'ET', name:'Éthiopie',                flag:'🇪🇹', phone:'+251',  continent:'Afrique' },
    { code:'KE', name:'Kenya',                   flag:'🇰🇪', phone:'+254',  continent:'Afrique' },
    { code:'TZ', name:'Tanzanie',                flag:'🇹🇿', phone:'+255',  continent:'Afrique' },
    { code:'ZA', name:'Afrique du Sud',          flag:'🇿🇦', phone:'+27',   continent:'Afrique' },
    { code:'GN', name:'Guinée',                  flag:'🇬🇳', phone:'+224',  continent:'Afrique' },
    { code:'TG', name:'Togo',                    flag:'🇹🇬', phone:'+228',  continent:'Afrique' },
    { code:'BJ', name:'Bénin',                   flag:'🇧🇯', phone:'+229',  continent:'Afrique' },
    { code:'NE', name:'Niger',                   flag:'🇳🇪', phone:'+227',  continent:'Afrique' },
    { code:'TD', name:'Tchad',                   flag:'🇹🇩', phone:'+235',  continent:'Afrique' },
    { code:'MR', name:'Mauritanie',              flag:'🇲🇷', phone:'+222',  continent:'Afrique' },
    { code:'SL', name:'Sierra Leone',            flag:'🇸🇱', phone:'+232',  continent:'Afrique' },
    { code:'LR', name:'Liberia',                 flag:'🇱🇷', phone:'+231',  continent:'Afrique' },
    { code:'GM', name:'Gambie',                  flag:'🇬🇲', phone:'+220',  continent:'Afrique' },
    { code:'GW', name:'Guinée-Bissau',           flag:'🇬🇼', phone:'+245',  continent:'Afrique' },
    { code:'CV', name:'Cap-Vert',                flag:'🇨🇻', phone:'+238',  continent:'Afrique' },
    { code:'SC', name:'Seychelles',              flag:'🇸🇨', phone:'+248',  continent:'Afrique' },
    { code:'MU', name:'Maurice',                 flag:'🇲🇺', phone:'+230',  continent:'Afrique' },
    { code:'RW', name:'Rwanda',                  flag:'🇷🇼', phone:'+250',  continent:'Afrique' },
    { code:'UG', name:'Ouganda',                 flag:'🇺🇬', phone:'+256',  continent:'Afrique' },

    // ─── AMÉRIQUE DU NORD ──────────────────────────────────────
    { code:'US', name:'États-Unis',              flag:'🇺🇸', phone:'+1',    continent:'Amérique du Nord' },
    { code:'CA', name:'Canada',                  flag:'🇨🇦', phone:'+1',    continent:'Amérique du Nord' },
    { code:'MX', name:'Mexique',                 flag:'🇲🇽', phone:'+52',   continent:'Amérique du Nord' },

    // ─── AMÉRIQUE CENTRALE & CARAÏBES ──────────────────────────
    { code:'PA', name:'Panama',                  flag:'🇵🇦', phone:'+507',  continent:'Amérique centrale' },
    { code:'CR', name:'Costa Rica',              flag:'🇨🇷', phone:'+506',  continent:'Amérique centrale' },
    { code:'CU', name:'Cuba',                    flag:'🇨🇺', phone:'+53',   continent:'Amérique centrale' },
    { code:'DO', name:'Rép. dominicaine',        flag:'🇩🇴', phone:'+1',    continent:'Amérique centrale' },
    { code:'HT', name:'Haïti',                   flag:'🇭🇹', phone:'+509',  continent:'Amérique centrale' },
    { code:'JM', name:'Jamaïque',                flag:'🇯🇲', phone:'+1',    continent:'Amérique centrale' },

    // ─── AMÉRIQUE DU SUD ───────────────────────────────────────
    { code:'BR', name:'Brésil',                  flag:'🇧🇷', phone:'+55',   continent:'Amérique du Sud' },
    { code:'AR', name:'Argentine',               flag:'🇦🇷', phone:'+54',   continent:'Amérique du Sud' },
    { code:'CO', name:'Colombie',                flag:'🇨🇴', phone:'+57',   continent:'Amérique du Sud' },
    { code:'CL', name:'Chili',                   flag:'🇨🇱', phone:'+56',   continent:'Amérique du Sud' },
    { code:'PE', name:'Pérou',                   flag:'🇵🇪', phone:'+51',   continent:'Amérique du Sud' },
    { code:'VE', name:'Venezuela',               flag:'🇻🇪', phone:'+58',   continent:'Amérique du Sud' },
    { code:'EC', name:'Équateur',                flag:'🇪🇨', phone:'+593',  continent:'Amérique du Sud' },
    { code:'BO', name:'Bolivie',                 flag:'🇧🇴', phone:'+591',  continent:'Amérique du Sud' },
    { code:'UY', name:'Uruguay',                 flag:'🇺🇾', phone:'+598',  continent:'Amérique du Sud' },
    { code:'PY', name:'Paraguay',                flag:'🇵🇾', phone:'+595',  continent:'Amérique du Sud' },
    { code:'GY', name:'Guyana',                  flag:'🇬🇾', phone:'+592',  continent:'Amérique du Sud' },

    // ─── MOYEN-ORIENT ──────────────────────────────────────────
    { code:'AE', name:'Émirats arabes unis',     flag:'🇦🇪', phone:'+971',  continent:'Moyen-Orient' },
    { code:'SA', name:'Arabie saoudite',         flag:'🇸🇦', phone:'+966',  continent:'Moyen-Orient' },
    { code:'QA', name:'Qatar',                   flag:'🇶🇦', phone:'+974',  continent:'Moyen-Orient' },
    { code:'KW', name:'Koweït',                  flag:'🇰🇼', phone:'+965',  continent:'Moyen-Orient' },
    { code:'BH', name:'Bahreïn',                 flag:'🇧🇭', phone:'+973',  continent:'Moyen-Orient' },
    { code:'OM', name:'Oman',                    flag:'🇴🇲', phone:'+968',  continent:'Moyen-Orient' },
    { code:'IL', name:'Israël',                  flag:'🇮🇱', phone:'+972',  continent:'Moyen-Orient' },
    { code:'LB', name:'Liban',                   flag:'🇱🇧', phone:'+961',  continent:'Moyen-Orient' },
    { code:'JO', name:'Jordanie',                flag:'🇯🇴', phone:'+962',  continent:'Moyen-Orient' },
    { code:'IQ', name:'Irak',                    flag:'🇮🇶', phone:'+964',  continent:'Moyen-Orient' },
    { code:'IR', name:'Iran',                    flag:'🇮🇷', phone:'+98',   continent:'Moyen-Orient' },

    // ─── ASIE ──────────────────────────────────────────────────
    { code:'CN', name:'Chine',                   flag:'🇨🇳', phone:'+86',   continent:'Asie' },
    { code:'JP', name:'Japon',                   flag:'🇯🇵', phone:'+81',   continent:'Asie' },
    { code:'KR', name:'Corée du Sud',            flag:'🇰🇷', phone:'+82',   continent:'Asie' },
    { code:'IN', name:'Inde',                    flag:'🇮🇳', phone:'+91',   continent:'Asie' },
    { code:'ID', name:'Indonésie',               flag:'🇮🇩', phone:'+62',   continent:'Asie' },
    { code:'MY', name:'Malaisie',                flag:'🇲🇾', phone:'+60',   continent:'Asie' },
    { code:'SG', name:'Singapour',               flag:'🇸🇬', phone:'+65',   continent:'Asie' },
    { code:'TH', name:'Thaïlande',               flag:'🇹🇭', phone:'+66',   continent:'Asie' },
    { code:'VN', name:'Vietnam',                 flag:'🇻🇳', phone:'+84',   continent:'Asie' },
    { code:'PH', name:'Philippines',             flag:'🇵🇭', phone:'+63',   continent:'Asie' },
    { code:'PK', name:'Pakistan',                flag:'🇵🇰', phone:'+92',   continent:'Asie' },
    { code:'BD', name:'Bangladesh',              flag:'🇧🇩', phone:'+880',  continent:'Asie' },
    { code:'LK', name:'Sri Lanka',               flag:'🇱🇰', phone:'+94',   continent:'Asie' },
    { code:'NP', name:'Népal',                   flag:'🇳🇵', phone:'+977',  continent:'Asie' },
    { code:'MM', name:'Myanmar',                 flag:'🇲🇲', phone:'+95',   continent:'Asie' },
    { code:'KH', name:'Cambodge',                flag:'🇰🇭', phone:'+855',  continent:'Asie' },
    { code:'LA', name:'Laos',                    flag:'🇱🇦', phone:'+856',  continent:'Asie' },
    { code:'MN', name:'Mongolie',                flag:'🇲🇳', phone:'+976',  continent:'Asie' },
    { code:'KZ', name:'Kazakhstan',              flag:'🇰🇿', phone:'+7',    continent:'Asie' },
    { code:'UZ', name:'Ouzbékistan',             flag:'🇺🇿', phone:'+998',  continent:'Asie' },
    { code:'TW', name:'Taïwan',                  flag:'🇹🇼', phone:'+886',  continent:'Asie' },
    { code:'HK', name:'Hong Kong',               flag:'🇭🇰', phone:'+852',  continent:'Asie' },

    // ─── OCÉANIE ───────────────────────────────────────────────
    { code:'AU', name:'Australie',               flag:'🇦🇺', phone:'+61',   continent:'Océanie' },
    { code:'NZ', name:'Nouvelle-Zélande',        flag:'🇳🇿', phone:'+64',   continent:'Océanie' },
    { code:'FJ', name:'Fidji',                   flag:'🇫🇯', phone:'+679',  continent:'Océanie' },
  ];

  /**
   * Génère les <optgroup> + <option> pour un <select>
   * @param {string} selectedCode — code ISO à pré-sélectionner
   * @param {string} placeholder  — texte du premier option vide
   */
  window.SD_Countries.buildOptions = function(selectedCode, placeholder) {
    var continents = {};
    window.SD_Countries.forEach(function(c) {
      if (!continents[c.continent]) continents[c.continent] = [];
      continents[c.continent].push(c);
    });
    var order = ['Europe','Afrique','Amérique du Nord','Amérique centrale','Amérique du Sud','Moyen-Orient','Asie','Océanie'];
    var html = placeholder ? '<option value="">' + placeholder + '</option>' : '';
    order.forEach(function(cont) {
      if (!continents[cont]) return;
      html += '<optgroup label="── ' + cont + ' ──">';
      continents[cont].forEach(function(c) {
        html += '<option value="' + c.code + '"' + (c.code === selectedCode ? ' selected' : '') + '>' +
          c.flag + ' ' + c.name + '</option>';
      });
      html += '</optgroup>';
    });
    return html;
  };

  /**
   * Remplit automatiquement tous les selects avec data-type="country"
   */
  window.SD_Countries.autoFill = function(selectedCode) {
    document.querySelectorAll('select[data-type="country"]').forEach(function(sel) {
      var ph = sel.getAttribute('data-placeholder') || 'Sélectionner un pays…';
      sel.innerHTML = window.SD_Countries.buildOptions(selectedCode || sel.value, ph);
    });
  };

  /**
   * Génère les options de l'indicatif téléphonique
   */
  window.SD_Countries.buildPhoneOptions = function(selectedPhone) {
    var seen = {};
    var html = '';
    window.SD_Countries.forEach(function(c) {
      var key = c.phone + '_' + c.code;
      if (seen[key]) return; seen[key] = true;
      html += '<option value="' + c.phone + '"' + (c.phone === selectedPhone ? ' selected' : '') + '>' +
        c.flag + ' ' + c.phone + '</option>';
    });
    return html;
  };

})(window);

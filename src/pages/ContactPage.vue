<template>
  <q-page>
    <div class="q-pa-md">
      <div class="page-title q-pa-xs text-primary text-center">Kontakt</div>
      <div class="row justify-center">
        <q-btn flat dense type="a" href="mailto:lumiakreativ@gmail.com">
          <img src="/logo/Mail.png" alt="E-Mail" style="width: 35px" />
          <q-tooltip>lumiakreativ@gmail.com</q-tooltip>
        </q-btn>
        <q-btn
          flat
          dense
          type="a"
          href="https://www.instagram.com/lumia_kreativ/"
          target="_blank"
          rel="noopener"
        >
          <img src="/logo/Instagram.png" alt="Instagram" style="width: 28px" />
          <q-tooltip>Instagram</q-tooltip>
        </q-btn>
      </div>
      <div class="text-subtitle1 text-primary text-center q-mt-lg">
        Raaf und Hochstatter GbR<br />
        Pfarrgasse 6, 73460 Hüttlingen<br />
        Telefon: +49 (0) 7975 9699993<br />
        E-Mail: <a href="mailto:lumiakreativ@gmail.com">lumiakreativ@gmail.com</a>
      </div>
      <div class="text-center q-mt-lg">
        <router-link to="/impressum">Impressum</router-link>
        ·
        <router-link to="/datenschutz">Datenschutz</router-link>
      </div>
    </div>
  </q-page>
</template>
